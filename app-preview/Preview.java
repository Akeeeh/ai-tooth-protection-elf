package com.akeeeh.toothelf.preview;

import android.app.Activity;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.print.PrintManager;
import android.util.Base64;
import android.webkit.*;
import android.widget.Toast;
import java.io.*;
import java.util.Locale;

public final class Preview extends Activity {
    private static final String HOST = "appassets.androidplatform.net";
    private static final String ROOT = "https://" + HOST + "/design_preview/";
    private static final int PICK = 1, SAVE = 2;
    private WebView view, report;
    private ValueCallback<Uri[]> picker;
    private byte[] image;

    private static boolean local(Uri u) {
        return "https".equals(u.getScheme()) && HOST.equals(u.getAuthority());
    }

    private static String mime(String path) {
        if (path.endsWith(".js")) return "application/javascript";
        if (path.endsWith(".svg")) return "image/svg+xml";
        if (path.endsWith(".glb")) return "model/gltf-binary";
        String type = MimeTypeMap.getSingleton().getMimeTypeFromExtension(
            path.substring(path.lastIndexOf('.') + 1).toLowerCase(Locale.ROOT));
        return type == null ? "application/octet-stream" : type;
    }

    private class Assets extends WebViewClient {
        @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
            Uri u = r.getUrl();
            String p = u.getPath();
            if (local(u) && p != null && !p.contains("..") &&
                    (p.startsWith("/design_preview/") || p.startsWith("/assets/"))) {
                try {
                    return new WebResourceResponse(mime(p), null, getAssets().open(p.substring(1)));
                } catch (IOException ignored) { }
            }
            return new WebResourceResponse("text/plain", "UTF-8", 404, "Unavailable",
                null, new ByteArrayInputStream(new byte[0]));
        }
        @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
            Uri u = r.getUrl();
            if (local(u) || (!r.isForMainFrame() && "about".equals(u.getScheme()))) return false;
            if ("https".equals(u.getScheme()) && r.hasGesture() && r.isForMainFrame())
                openExternal(u);
            return true;
        }
    }

    private void openExternal(Uri u) {
        try { startActivity(new Intent(Intent.ACTION_VIEW, u)); }
        catch (android.content.ActivityNotFoundException e) { note("请安装浏览器 / Browser required"); }
    }
    private void note(String text) { Toast.makeText(this, text, Toast.LENGTH_LONG).show(); }

    @Override public void onCreate(Bundle state) {
        super.onCreate(state);
        getWindow().setStatusBarColor(0xff315c50);
        getWindow().setNavigationBarColor(0xff315c50);
        view = new WebView(this);
        view.setBackgroundColor(0xffeffaf6);
        setContentView(view);
        WebSettings s = view.getSettings();
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setDomStorageEnabled(true);
        s.setJavaScriptEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(true);
        view.setWebViewClient(new Assets());
        view.setWebChromeClient(new WebChromeClient() {
            @Override public boolean onShowFileChooser(WebView w, ValueCallback<Uri[]> cb, FileChooserParams p) {
                if (picker != null) picker.onReceiveValue(null);
                picker = cb;
                try {
                    startActivityForResult(new Intent(Intent.ACTION_OPEN_DOCUMENT)
                        .addCategory(Intent.CATEGORY_OPENABLE).setType("image/*"), PICK);
                } catch (android.content.ActivityNotFoundException e) {
                    picker = null;
                    cb.onReceiveValue(null);
                }
                return true;
            }
        });
        view.setDownloadListener((url, agent, disposition, mime, length) -> {
            if (url.startsWith("https://github.com/Akeeeh/ai-tooth-protection-elf/releases/download/"))
                openExternal(Uri.parse(url));
        });
        view.addJavascriptInterface(new Actions(), "OfflineAndroid");
        view.loadUrl(ROOT + "index.html?phone=1#home");
    }

    public final class Actions {
        @JavascriptInterface public void png(String url) {
            if (!url.startsWith("data:image/png;base64,") || url.length() > 24000000) return;
            final byte[] bytes;
            try { bytes = Base64.decode(url.substring(22), Base64.DEFAULT); }
            catch (IllegalArgumentException e) { return; }
            runOnUiThread(() -> {
                if (image != null) return;
                image = bytes;
                try {
                    startActivityForResult(new Intent(Intent.ACTION_CREATE_DOCUMENT)
                        .addCategory(Intent.CATEGORY_OPENABLE).setType("image/png")
                        .putExtra(Intent.EXTRA_TITLE, "dental.png"), SAVE);
                } catch (android.content.ActivityNotFoundException e) {
                    image = null;
                    note("无法打开文件管理器 / No file picker");
                }
            });
        }

        @JavascriptInterface public void printHtml(String html) {
            runOnUiThread(() -> {
                if (report != null) report.destroy();
                report = new WebView(Preview.this);
                report.getSettings().setAllowFileAccess(false);
                report.getSettings().setAllowContentAccess(false);
                report.setWebViewClient(new Assets() {
                    boolean sent;
                    @Override public void onPageFinished(WebView w, String url) {
                        if (sent || report != w) return;
                        sent = true;
                        PrintManager pm = (PrintManager)getSystemService(PRINT_SERVICE);
                        if (pm != null) pm.print("Tooth-Elf", w.createPrintDocumentAdapter("Tooth-Elf"), null);
                        else note("未启用打印服务 / Printing unavailable");
                    }
                });
                report.loadDataWithBaseURL(ROOT, html, "text/html", "UTF-8", null);
            });
        }
    }

    @Override protected void onActivityResult(int code, int result, Intent data) {
        super.onActivityResult(code, result, data);
        Uri u = result == RESULT_OK && data != null ? data.getData() : null;
        if (u != null && !"content".equals(u.getScheme())) u = null;
        if (code == PICK && picker != null) {
            picker.onReceiveValue(u == null ? null : new Uri[]{u});
            picker = null;
        } else if (code == SAVE && image != null) {
            final byte[] bytes = image;
            image = null;
            if (u == null) return;
            final Uri dest = u;
            new Thread(() -> {
                try (OutputStream out = getContentResolver().openOutputStream(dest, "wt")) {
                    if (out == null) throw new IOException();
                    out.write(bytes);
                } catch (Exception e) { runOnUiThread(() -> note("保存失败 / Save failed")); }
            }).start();
        }
    }

    @Override public void onBackPressed() {
        view.evaluateJavascript("Boolean(window.previewBack && previewBack())", value -> {
            if (!"true".equals(value)) {
                if (view.canGoBack()) view.goBack();
                else moveTaskToBack(true);
            }
        });
    }

    @Override protected void onDestroy() {
        if (report != null) report.destroy();
        view.destroy();
        super.onDestroy();
    }
}
