package cl.copito.qa.marin.es;

import android.app.Activity;
import android.content.pm.ApplicationInfo;
import android.os.Bundle;
import android.webkit.WebView;

public final class MainActivity extends Activity {
  private WebView page;
  @Override public void onCreate(Bundle state) {
    super.onCreate(state);
    setVolumeControlStream(android.media.AudioManager.STREAM_MUSIC);
    WebView.setWebContentsDebuggingEnabled((getApplicationInfo().flags & ApplicationInfo.FLAG_DEBUGGABLE) != 0);
    page = new WebView(this);
    page.getSettings().setJavaScriptEnabled(true);
    page.getSettings().setDomStorageEnabled(true);
    page.getSettings().setAllowFileAccess(false);
    page.getSettings().setAllowContentAccess(false);
    page.getSettings().setBlockNetworkLoads(true);
    page.getSettings().setMediaPlaybackRequiresUserGesture(true);
    setContentView(page);
    page.loadUrl("file:///android_asset/index.html");
  }
  @Override public void onPause() {
    if (page != null) { page.onPause(); }
    super.onPause();
  }
  @Override public void onResume() {
    super.onResume();
    if (page != null) { page.onResume(); }
  }
  @Override public void onDestroy() {
    if (page != null) { page.destroy(); page = null; }
    super.onDestroy();
  }
}