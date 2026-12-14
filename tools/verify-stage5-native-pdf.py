"""Inspect PDFs produced by the actual Flutter/Dart PDF service, not browser print."""
import json, hashlib, unicodedata
from pathlib import Path
from pypdf import PdfReader
import pypdfium2 as pdfium
from PIL import Image, ImageChops

out=Path('output/stage5_v2.0')
shots=Path('output/playwright/stage5_v2.0/pdf')
shots.mkdir(parents=True,exist_ok=True)
reports=[]
for name in ['native-report-zh','native-report-en','native-child-zh','native-pagination-50','native-empty-en']:
    source=out/(name+'.pdf'); reader=PdfReader(source); doc=pdfium.PdfDocument(str(source))
    contents=unicodedata.normalize('NFKC','\n'.join(p.extract_text() or '' for p in reader.pages))
    compact=''.join(contents.split()); assert '\ufffd' not in contents and '\x00' not in contents
    is_empty='empty' in name; is_en=name.endswith('-en')
    assert ('陈宇' if is_empty else '悠悠' if 'child' in name else '林沐') in contents
    for term in (['Memberinformation','Reportperiod','Devices','Detectionhistory','Unobservedregions'] if is_en else ['用户基本信息','报告时间范围','设备信息','检测历史','牙位分布与严重程度','未观测区域说明']):
        assert term in compact,(name,term)
    if not is_empty: assert 'v6-demo' in contents and 'FDI' in contents
    image_ids=set(); fonts=set(); page_ink=[]
    for i,page in enumerate(reader.pages):
        assert 'Demo' in (page.extract_text() or ''),(name,i,'missing Demo')
        resources=page['/Resources'].get_object()
        for ref in resources.get('/Font',{}).values():
            font=ref.get_object();fonts.add(str(font.get('/BaseFont')))
            for d in font.get('/DescendantFonts',[]):
                descriptor=d.get_object().get('/FontDescriptor').get_object()
                assert '/FontFile2' in descriptor,'Chinese font must be embedded TrueType'
        for ref in resources.get('/XObject',{}).values():
            obj=ref.get_object()
            if obj.get('/Subtype')=='/Image':image_ids.add(ref.idnum)
        image=doc[i].render(scale=1).to_pil().convert('RGB')
        bbox=ImageChops.difference(image,Image.new('RGB',image.size,'white')).getbbox()
        assert bbox is not None,(name,i,'blank page')
        # All page ink must remain inside a safe 10-point margin.
        assert bbox[0]>=10 and bbox[1]>=10 and bbox[2]<=image.width-10 and bbox[3]<=image.height-10,(name,i,bbox)
        page_ink.append(list(bbox));image.save(shots/(name+f'-{i+1:03}.png'))
    assert len(image_ids)==(0 if is_empty else 3),(name,'image count',len(image_ids))
    if 'pagination' in name: assert len(reader.pages)>10 and 'sample-lin-49' in compact
    (out/(name+'.txt')).write_text(contents,encoding='utf-8')
    reports.append({'file':str(source),'pages':len(reader.pages),'bytes':source.stat().st_size,'sha256':hashlib.sha256(source.read_bytes()).hexdigest(),'embeddedFonts':sorted(fonts),'modelImages':len(image_ids),'textVerified':True,'allPagesRendered':True,'safeInkBounds':True,'inkBounds':page_ink})
for name in ['lin-front','lin-left','lin-right','you-front','you-left','you-right']:
    im=Image.open(out/(name+'.png')).convert('RGBA');assert im.size==(960,720)
    # The adult source has a faint floor shadow (edge alpha <=41).
    # Check opaque teaching geometry, not the shadow plane, for clipping.
    bbox=im.getchannel('A').point(lambda a:255 if a>=64 else 0).getbbox()
    assert bbox and bbox[0]>0 and bbox[1]>0 and bbox[2]<960 and bbox[3]<720,(name,'visible geometry clipped or blank',bbox)
result={'scope':'Actual Dart pdf output: text/embedded Chinese+English font, images, all-page rendering, ink margins and 50-record pagination. Native print/share dialogs not device-tested.','reports':reports,'totalPages':sum(r['pages'] for r in reports),'passed':True}
(out/'pdf-verification.json').write_text(json.dumps(result,ensure_ascii=False,indent=2),encoding='utf-8')
print(json.dumps({k:v for k,v in result.items() if k!='reports'},ensure_ascii=False))
for r in reports:print(r['file'],r['pages'],'pages',r['modelImages'],'model images')
