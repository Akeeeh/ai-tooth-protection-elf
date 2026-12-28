package com.example.ai_tooth_protection_elf;

import android.content.Intent;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.net.Uri;
import io.flutter.embedding.android.FlutterActivity;
import io.flutter.embedding.engine.FlutterEngine;
import io.flutter.plugin.common.MethodChannel;
import java.io.ByteArrayOutputStream;
import java.io.InputStream;

public final class MainActivity extends FlutterActivity {
    private MethodChannel.Result pending;
    @Override public void configureFlutterEngine(FlutterEngine engine) {
        super.configureFlutterEngine(engine);
        new MethodChannel(engine.getDartExecutor().getBinaryMessenger(), "elf/local_image")
            .setMethodCallHandler((call, result) -> {
                if (!call.method.equals("pick")) { result.notImplemented(); return; }
                if (pending != null) { result.error("busy","Picker busy",null); return; }
                pending = result;
                try {
                    startActivityForResult(new Intent(Intent.ACTION_OPEN_DOCUMENT)
                        .addCategory(Intent.CATEGORY_OPENABLE).setType("image/*"), 804);
                } catch (Exception e) {
                    pending=null;
                    result.error("picker","No image picker",null);
                }
            });
    }

    @Override protected void onActivityResult(int request, int result, Intent intent) {
        super.onActivityResult(request,result,intent);
        if (request!=804 || pending==null) return;
        MethodChannel.Result callback=pending;
        pending=null;
        Uri uri=result==RESULT_OK && intent!=null ? intent.getData() : null;
        if (uri==null || !"content".equals(uri.getScheme())) { callback.success(null); return; }
        new Thread(() -> {
            try {
                BitmapFactory.Options opt=new BitmapFactory.Options();
                opt.inJustDecodeBounds=true;
                try (InputStream in=getContentResolver().openInputStream(uri)) {
                    BitmapFactory.decodeStream(in,null,opt);
                }
                if (opt.outWidth<=0 || opt.outHeight<=0) throw new IllegalArgumentException();
                opt.inJustDecodeBounds=false;
                opt.inSampleSize=1;
                while (Math.max(opt.outWidth,opt.outHeight)/opt.inSampleSize>2400) opt.inSampleSize*=2;
                try (InputStream in=getContentResolver().openInputStream(uri)) {
                    Bitmap bmp=BitmapFactory.decodeStream(in,null,opt);
                    if (bmp==null) throw new IllegalArgumentException();
                    ByteArrayOutputStream out=new ByteArrayOutputStream();
                    bmp.compress(Bitmap.CompressFormat.JPEG,94,out);
                    bmp.recycle();
                    byte[] data=out.toByteArray();
                    runOnUiThread(() -> callback.success(data));
                }
            } catch (Exception e) { runOnUiThread(() -> callback.error("image","Invalid image",null)); }
        }).start();
    }
}
