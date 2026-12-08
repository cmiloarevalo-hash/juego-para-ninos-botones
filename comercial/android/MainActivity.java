package cl.copito.gratis;
import android.app.Activity;
import android.app.AlertDialog;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.util.Base64;
import android.view.View;
import android.webkit.*;
import android.widget.Toast;
import java.io.*;
import java.util.*;
import java.util.regex.*;

public class MainActivity extends Activity {
 private static final String HOST="appassets.androidplatform.net";
 private static final String START="https://"+HOST+"/assets/index.html";
 private static final int SAVE=490;
 private WebView web; private byte[] pendingPng; private Commercial commercial;
 private void immersive(){getWindow().getDecorView().setSystemUiVisibility(5894);}
 @Override public void onCreate(Bundle b){
  super.onCreate(b);commercial=new Commercial(this);immersive();web=new WebView(this);web.setBackgroundColor(0xffbce8fa);
  WebSettings s=web.getSettings();s.setJavaScriptEnabled(true);s.setBlockNetworkLoads(true);s.setDomStorageEnabled(true);s.setAllowFileAccess(false);s.setAllowContentAccess(false);
  s.setAllowFileAccessFromFileURLs(false);s.setAllowUniversalAccessFromFileURLs(false);s.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
  s.setMediaPlaybackRequiresUserGesture(true);s.setSupportMultipleWindows(false);s.setJavaScriptCanOpenWindowsAutomatically(false);
  if(android.os.Build.VERSION.SDK_INT>=26)s.setSafeBrowsingEnabled(true);
  web.addJavascriptInterface(new DrawingBridge(),"CopitoNative");
  web.setWebViewClient(new WebViewClient(){
   @Override public WebResourceResponse shouldInterceptRequest(WebView v,WebResourceRequest r){return asset(r);}
   @Override public boolean shouldOverrideUrlLoading(WebView v,WebResourceRequest r){
    Uri u=r.getUrl();if(local(u))return false;
    if(r.isForMainFrame()&&r.hasGesture()&&"https".equals(u.getScheme())&&v.getUrl()!=null&&v.getUrl().endsWith("/credits.html")&&allowedCredits(u)){
      runOnUiThread(()->new AlertDialog.Builder(MainActivity.this).setTitle("Abrir enlace de créditos").setMessage("Se abrirá el navegador fuera del juego.").setNegativeButton("Cancelar",null).setPositiveButton("Abrir",(a,b)->{try{startActivity(new Intent(Intent.ACTION_VIEW,u));}catch(Exception ex){toast("No hay navegador disponible.");}}).show());
    }return true;
   }
  });
  setContentView(web);web.loadUrl(START);
 }
 private static boolean local(Uri u){return "https".equals(u.getScheme())&&HOST.equals(u.getHost())&&u.getPort()==-1&&u.getPath()!=null&&u.getPath().startsWith("/assets/");}
 private static boolean allowedCredits(Uri u){String h=u.getHost();return h!=null&&Arrays.asList("commons.wikimedia.org","creativecommons.org","doi.org","www.openslr.org","huggingface.co").contains(h);}
 private WebResourceResponse error(int status,String reason){return new WebResourceResponse("text/plain","UTF-8",status,reason,Collections.emptyMap(),new ByteArrayInputStream(new byte[0]));}
 private WebResourceResponse asset(WebResourceRequest req){
  Uri u=req.getUrl();if(!local(u)||!"GET".equals(req.getMethod()))return error(403,"Forbidden");
  String f=u.getPath().substring("/assets/".length());if(f.isEmpty())f="index.html";
  if(f.contains("..")||f.contains("\\")||!f.matches("[A-Za-z0-9_./-]+"))return error(403,"Forbidden");
  String mime=f.endsWith(".html")?"text/html":f.endsWith(".js")?"application/javascript":f.endsWith(".css")?"text/css":f.endsWith(".png")?"image/png":f.endsWith(".wav")?"audio/wav":f.endsWith(".json")||f.endsWith(".webmanifest")?"application/json":f.endsWith(".md")?"text/plain":null;
  if(mime==null)return error(404,"Not Found");
  try{byte[] bytes=commercial.licensed()?commercial.asset(f):null;if(bytes==null){if(commercial.licensed())return error(404,"Not Found");bytes=Commercial.read(getAssets().open(f),4000000);}
    Map<String,String> headers=new HashMap<>();headers.put("Cache-Control","no-store");headers.put("X-Content-Type-Options","nosniff");headers.put("Accept-Ranges","bytes");
    String range=null;for(Map.Entry<String,String> e:req.getRequestHeaders().entrySet())if("range".equalsIgnoreCase(e.getKey()))range=e.getValue();
    int start=0,end=bytes.length-1,status=200;String reason="OK";
    if(range!=null){Matcher m=Pattern.compile("^bytes=(\\d*)-(\\d*)$").matcher(range);if(!m.matches())return error(416,"Range Not Satisfiable");try{if(m.group(1).isEmpty()){int count=Integer.parseInt(m.group(2));start=Math.max(0,bytes.length-count);}else{start=Integer.parseInt(m.group(1));if(!m.group(2).isEmpty())end=Math.min(end,Integer.parseInt(m.group(2)));}if(start<0||start>end)return error(416,"Range Not Satisfiable");}catch(NumberFormatException ex){return error(416,"Range Not Satisfiable");}status=206;reason="Partial Content";headers.put("Content-Range","bytes "+start+"-"+end+"/"+bytes.length);}
    headers.put("Content-Length",String.valueOf(end-start+1));return new WebResourceResponse(mime,mime.startsWith("text/")||mime.contains("javascript")||mime.contains("json")?"UTF-8":null,status,reason,headers,new ByteArrayInputStream(bytes,start,end-start+1));
  }catch(IOException ex){return error(404,"Not Found");}
 }
 private void toast(String text){Toast.makeText(this,text,Toast.LENGTH_SHORT).show();}
 void reloadEdition(){web.loadUrl(START);}
 void showMessage(String title,String message){runOnUiThread(()->{if(!isFinishing())new AlertDialog.Builder(this).setTitle(title).setMessage(message).setPositiveButton("Aceptar",null).show();});}
 public final class DrawingBridge{
  @JavascriptInterface public void openCommercial(){runOnUiThread(()->{if(web!=null&&web.getUrl()!=null&&local(Uri.parse(web.getUrl())))commercial.show();});}
  @JavascriptInterface public void exportPng(String data,String name){
   if(data==null||data.length()>6000000||!data.startsWith("data:image/png;base64,"))return;
   try{byte[] png=Base64.decode(data.substring(22),Base64.DEFAULT);if(png.length<8||png.length>4000000||png[0]!=(byte)137||png[1]!=80||png[2]!=78||png[3]!=71)return;
    runOnUiThread(()->{if(web==null||web.getUrl()==null||!local(Uri.parse(web.getUrl()))||pendingPng!=null)return;pendingPng=png;Intent i=new Intent(Intent.ACTION_CREATE_DOCUMENT);i.addCategory(Intent.CATEGORY_OPENABLE);i.setType("image/png");i.putExtra(Intent.EXTRA_TITLE,(name!=null&&name.matches("[A-Za-z0-9-]{1,80}")?name:"Copito-dibujo")+".png");try{startActivityForResult(i,SAVE);}catch(Exception ex){pendingPng=null;toast("No se pudo abrir el guardado.");}});
   }catch(IllegalArgumentException ex){}
  }
 }
 @Override protected void onActivityResult(int request,int result,Intent data){super.onActivityResult(request,result,data);if(request!=SAVE)return;byte[] png=pendingPng;pendingPng=null;if(result==RESULT_OK&&data!=null&&data.getData()!=null&&png!=null){try(OutputStream out=getContentResolver().openOutputStream(data.getData())){if(out==null)throw new IOException();out.write(png);toast("Dibujo guardado.");}catch(IOException ex){toast("No se pudo guardar el dibujo.");}}}
 @Override public void onBackPressed(){web.evaluateJavascript("(function(){let modal=document.querySelector('.commercial-modal');if(modal){modal.remove();return true}if(location.pathname.endsWith('/credits.html')){location.href='index.html';return true}if(typeof view==='undefined')return false;if(view==='catalog')return false;if(view==='ex-play'){if(exState?.finished)catalog();else if(exState?.paused)exMap(exGame);else exPause();return true}if(view==='ex-map'){catalog();return true}if(typeof androidBack==='function'){androidBack();return true}catalog();return true})()",v->{if("false".equals(v))finish();});}
 @Override public void onPause(){super.onPause();if(commercial!=null)commercial.pause();if(web!=null){web.evaluateJavascript("if(typeof exActive==='function'&&exActive())exPause();else if(typeof active==='function'&&active())pause()",null);web.onPause();}}
 @Override public void onResume(){super.onResume();immersive();if(web!=null)web.onResume();if(commercial!=null)commercial.resume();}
 @Override protected void onNewIntent(Intent intent){super.onNewIntent(intent);if(commercial!=null)commercial.resume();}
 @Override public void onWindowFocusChanged(boolean has){super.onWindowFocusChanged(has);if(has)immersive();}
}
