# Preserve the actual WebView JavaScript channel entry points in acceptance AOT builds.
-keepclassmembers class * {
    @android.webkit.JavascriptInterface <methods>;
}
