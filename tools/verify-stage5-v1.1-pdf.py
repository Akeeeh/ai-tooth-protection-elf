"""Inspect real Chromium-generated PDF text, fonts, bounds and rendered pages."""
import json
import unicodedata
from pathlib import Path
from pypdf import PdfReader
import pypdfium2 as pdfium
from PIL import Image, ImageDraw, ImageChops

out = Path('output/stage5_v1.1')
shots = Path('output/playwright/stage5_v1.1/pdf')
shots.mkdir(parents=True, exist_ok=True)
reports = []
for name in ['demo-report-zh', 'demo-report-en', 'pagination-stress', 'child-report-zh']:
    path = out / (name + '.pdf')
    reader = PdfReader(path)
    doc = pdfium.PdfDocument(str(path))
    text = unicodedata.normalize('NFKC', '\n'.join(page.extract_text() or '' for page in reader.pages))
    compact = ''.join(text.split())
    (out / (name + '.txt')).write_text(text, encoding='utf-8')
    assert len(reader.pages) >= 2, 'Expected real multipage report'
    assert 'Demo' in compact and 'FDI' in compact
    assert '\ufffd' not in text and '\x00' not in text
    assert ('牙位分布与严重程度' in compact if name != 'demo-report-en' else 'Toothdistributionandcategories' in compact)
    assert ('未观测区域说明' in compact if name != 'demo-report-en' else 'Unobservedregions' in compact)
    assert ('悠悠' if name == 'child-report-zh' else '林沐') in compact, 'Member name missing'
    assert 'v6-demo' in compact
    fonts = set()
    unembedded = set()
    visited_resources = set()
    def font_resources(resources):
        resources = resources.get_object()
        key = id(resources)
        if key in visited_resources:
            return
        visited_resources.add(key)
        yield from resources.get('/Font', {}).values()
        for obj in resources.get('/XObject', {}).values():
            obj = obj.get_object()
            if '/Resources' in obj:
                yield from font_resources(obj['/Resources'])
    for page in reader.pages:
        for obj in font_resources(page['/Resources']):
            font = obj.get_object()
            if font.get('/Subtype') == '/Type3':
                assert font.get('/CharProcs'), 'Type3 must contain embedded glyph programs'
                fonts.add('Type3 embedded glyphs / ToUnicode')
                assert font.get('/ToUnicode'), 'Chinese text must retain Unicode mapping'
                continue
            for f in font.get('/DescendantFonts', [font]):
                f = f.get_object()
                fonts.add(str(f.get('/BaseFont', '')))
                descriptor = f.get('/FontDescriptor')
                if descriptor:
                    descriptor = descriptor.get_object()
                    if not any(k in descriptor for k in ['/FontFile', '/FontFile2', '/FontFile3']):
                        unembedded.add(str(f.get('/BaseFont', '')))
    assert not unembedded, unembedded
    assert fonts, 'Expected embedded fonts or glyphs in page/form resources'
    import re
    expected_records = 50 if name == 'pagination-stress' else 8
    assert len(re.findall(r'\d{4}-\d{2}-\d{2}\d{2}:\d{2}', compact)) >= expected_records * 2, 'History or unobserved rows missing from PDF'
    embedded_images = [im for page in reader.pages for im in page.images if im.image.width == 960 and im.image.height == 720]
    assert len(embedded_images) == 3, (name, 'Expected exactly 3 model PNGs', len(embedded_images))
    labels = ['Front', 'Left-front60°', 'Right-front60°'] if name == 'demo-report-en' else ['正前', '左前60°', '右前60°']
    assert all(label in compact for label in labels), 'View captions missing'
    previews = []
    geometry_outliers = 0
    for index, page in enumerate(doc):
        w, h = page.get_size()
        assert 590 < w < 600 and 838 < h < 846, (w, h)
        text_page = page.get_textpage()
        assert text_page.count_chars() > 15, 'Blank or nearly empty page'
        for i in range(text_page.count_chars()):
            l,b,r,t = text_page.get_charbox(i)
            # PDFium Type3 glyph bounds may use glyph coordinates rather than page
            # coordinates. Record outliers; verify actual rendered ink below.
            geometry_outliers += int(not (l >= -1 and b >= -1 and r <= w+1 and t <= h+1))
        img = page.render(scale=1.25).to_pil().convert('RGB')
        ink = ImageChops.difference(img, Image.new('RGB', img.size, 'white')).convert('L')
        bbox = ink.point(lambda p: 255 if p > 20 else 0).getbbox()
        assert bbox and bbox[0] > 8 and bbox[1] > 8 and bbox[2] < img.width-8 and bbox[3] < img.height-8, (name,index,bbox)
        img.save(shots / f'{name}-{index+1:02}.png')
        thumb = img.copy()
        thumb.thumbnail((298,422))
        tile = Image.new('RGB',(318,452),'#e6eee8')
        tile.paste(thumb,((318-thumb.width)//2,8))
        ImageDraw.Draw(tile).text((10,432),f'{name} / {index+1}',fill='#1f2b24')
        previews.append(tile)
    cols = 3
    sheet = Image.new('RGB',(cols*318,((len(previews)+cols-1)//cols)*452),'#e6eee8')
    for i,tile in enumerate(previews):
        sheet.paste(tile,((i%cols)*318,(i//cols)*452))
    sheet.save(shots / (name+'-contact.png'))
    reports.append({'file':str(path),'pages':len(reader.pages),'bytes':path.stat().st_size,'characters':len(text),'embeddedFonts':sorted(fonts),'allRenderedInkWithinPageMargins':True,'allPagesRendered':True,'modelImages':len(embedded_images),'pdfiumGlyphBoundsOutliers':geometry_outliers,'boundsNote':'Type3 glyph coordinate outliers are not page clipping evidence; rendered ink margins are checked separately.'})
(out / 'pdf-verification.json').write_text(json.dumps({'reports':reports,'passed':True},ensure_ascii=False,indent=2),encoding='utf-8')
print(json.dumps(reports,ensure_ascii=False))
