package cl.copito.gratis;
import android.app.*;
import android.content.*;
import android.net.Uri;
import android.util.Base64;
import org.json.JSONObject;
import java.io.*;
import java.net.*;
import java.security.*;
import java.security.spec.X509EncodedKeySpec;
import java.util.Locale;
import java.util.zip.*;
import javax.net.ssl.HttpsURLConnection;
import androidx.credentials.*;
import com.google.android.libraries.identity.googleid.GetSignInWithGoogleOption;
import com.google.android.libraries.identity.googleid.GoogleIdTokenCredential;

final class Commercial {
 static final String ORIGIN="https://copito-commercial-test.asesoresdeingenieria-cl.workers.dev";
 private static final long LIMIT=100L*1024*1024;
 private final MainActivity a;
 private final android.content.SharedPreferences prefs;
 private final File root;
 private final String device;
 private volatile boolean busy=false,licensed=false,resumed=false; private final android.os.Handler handler=new android.os.Handler(android.os.Looper.getMainLooper()); private int checks=0;
 private volatile ZipFile zip;
 Commercial(MainActivity a){
  this.a=a;prefs=a.getSharedPreferences("copito-commercial",Context.MODE_PRIVATE);
  root=new File(a.getFilesDir(),"commercial");root.mkdirs();
  String d=prefs.getString("device",null);
  if(d==null||!d.matches("[a-f0-9]{64}")){d=random();prefs.edit().putString("device",d).commit();}
  device=d;
  try{loadInstalled();}catch(Exception ignored){licensed=false;}
 }
 boolean licensed(){return licensed;}
 static String hex(byte[] bytes){StringBuilder b=new StringBuilder();for(byte x:bytes)b.append(String.format(Locale.ROOT,"%02x",x&255));return b.toString();}
 static String random(){byte[] b=new byte[32];new SecureRandom().nextBytes(b);return hex(b);}
 static String hash(String s)throws Exception{return hex(MessageDigest.getInstance("SHA-256").digest(s.getBytes("UTF-8")));}
 static byte[] read(InputStream in,int limit)throws IOException{
  try(InputStream src=in;ByteArrayOutputStream out=new ByteArrayOutputStream()){
   byte[] buf=new byte[16384];int n;while((n=src.read(buf))!=-1){if(out.size()+n>limit)throw new IOException("size limit");out.write(buf,0,n);}return out.toByteArray();
  }
 }
 static String fileHash(File f)throws Exception{
  MessageDigest h=MessageDigest.getInstance("SHA-256");
  try(InputStream in=new FileInputStream(f)){byte[] b=new byte[65536];int n;while((n=in.read(b))!=-1)h.update(b,0,n);}
  return hex(h.digest());
 }
 private JSONObject validate(String receipt)throws Exception{
  if(receipt==null||receipt.length()>8192)throw new IOException("receipt");
  String[] p=receipt.split("\\.",-1);if(p.length!=3)throw new IOException("receipt structure");
  int flags=Base64.URL_SAFE|Base64.NO_PADDING|Base64.NO_WRAP;
  JSONObject header=new JSONObject(new String(Base64.decode(p[0],flags),"UTF-8"));
  if(!"RS256".equals(header.optString("alg"))||!"copito-license".equals(header.optString("typ")))throw new IOException("receipt header");
  byte[] key=read(a.getAssets().open("android-pilot-public.der"),4096);
  PublicKey pk=KeyFactory.getInstance("RSA").generatePublic(new X509EncodedKeySpec(key));
  Signature sig=Signature.getInstance("SHA256withRSA");sig.initVerify(pk);sig.update((p[0]+"."+p[1]).getBytes("US-ASCII"));
  if(!sig.verify(Base64.decode(p[2],flags)))throw new IOException("invalid signature");
  JSONObject m=new JSONObject(new String(Base64.decode(p[1],flags),"UTF-8"));
  if(!"copito-android-license-v1".equals(m.optString("type"))||!"sandbox".equals(m.optString("mode"))||!"full".equals(m.optString("edition"))||!device.equals(m.optString("device"))||!m.optString("sha256").matches("[a-f0-9]{64}")||m.optLong("bytes")<1||m.optLong("bytes")>LIMIT||m.optInt("parts")<1||m.optInt("parts")>20)throw new IOException("license claims");
  return m;
 }
 private void loadInstalled()throws Exception{
  File dir=new File(root,"installed"),pack=new File(dir,"full.zip"),receipt=new File(dir,"license.txt");
  if(!pack.isFile()||!receipt.isFile())return;
  JSONObject m=validate(new String(read(new FileInputStream(receipt),8192),"UTF-8"));
  if(pack.length()!=m.getLong("bytes")||!fileHash(pack).equals(m.getString("sha256")))throw new IOException("pack integrity");
  ZipFile z=new ZipFile(pack);if(z.getEntry("index.html")==null){z.close();throw new IOException("pack content");}
  zip=z;licensed=true;
 }
 byte[] asset(String name)throws IOException{
  ZipFile z=zip;if(!licensed||z==null)return null;
  ZipEntry entry=z.getEntry(name);if(entry==null||entry.isDirectory()||entry.getSize()>4000000)return null;
  return read(z.getInputStream(entry),4000000);
 }
 private JSONObject post(String path,JSONObject b)throws Exception{return post(path,b,null);}
 private JSONObject post(String path,JSONObject b,String session)throws Exception{
  HttpsURLConnection c=connection(path);c.setRequestMethod("POST");c.setDoOutput(true);c.setRequestProperty("Content-Type","application/json");if(session!=null)c.setRequestProperty("Authorization","Bearer "+session);
  byte[] data=b.toString().getBytes("UTF-8");c.setFixedLengthStreamingMode(data.length);
  try{try(OutputStream out=c.getOutputStream()){out.write(data);}int status=c.getResponseCode();JSONObject j=new JSONObject(new String(read(status<400?c.getInputStream():c.getErrorStream(),20000),"UTF-8"));if(status<200||status>=300)throw new ApiError(status,j.optString("error","Servidor no disponible"));return j;}finally{c.disconnect();}
 }
 private HttpsURLConnection connection(String path)throws Exception{
  HttpsURLConnection c=(HttpsURLConnection)new URL(ORIGIN+path).openConnection();c.setInstanceFollowRedirects(false);c.setConnectTimeout(15000);c.setReadTimeout(30000);c.setUseCaches(false);return c;
 }
 private static final class ApiError extends IOException {final int status;ApiError(int status,String text){super(text);this.status=status;}}
 private String session(){return prefs.getString("native-session",null);}
 private JSONObject deviceBody()throws Exception{return new JSONObject().put("device",device);}
 void show(){
  if(busy){a.showMessage("Copito","Hay una operación en curso.");return;}
  if(licensed){new AlertDialog.Builder(a).setTitle("Copito Completo").setMessage("100 juegos disponibles sin conexión. Licencia Sandbox de prueba.").setPositiveButton("Volver a jugar",(x,y)->{}).setNeutralButton("Quitar de este teléfono",(x,y)->new AlertDialog.Builder(a).setTitle("Quitar descarga").setMessage("Podrás recuperarla con tu cuenta de Google.").setNegativeButton("Cancelar",null).setPositiveButton("Quitar",(q,r)->remove()).show()).show();return;}
  if(session()==null){new AlertDialog.Builder(a).setTitle("Cuenta del adulto").setMessage("Inicia sesión con Google para comprar o recuperar Copito Completo. Los 20 juegos gratuitos no requieren cuenta.").setNegativeButton("Cancelar",null).setPositiveButton("Continuar con Google",(x,y)->signIn()).show();return;}
  checkAccount(true);
 }
 private void signIn(){
  if(busy)return;busy=true;
  new Thread(()->{try{
   JSONObject c=post("/api/native/challenge",deviceBody());
   String nonce=c.getString("nonce"),client=c.getString("clientId");
   a.runOnUiThread(()->{
    try{
     GetSignInWithGoogleOption option=new GetSignInWithGoogleOption.Builder(client).setNonce(nonce).build();
     GetCredentialRequest request=new GetCredentialRequest.Builder().addCredentialOption(option).build();
     CredentialManager.create(a).getCredentialAsync(a,request,new android.os.CancellationSignal(),command -> a.runOnUiThread(command),new CredentialManagerCallback<GetCredentialResponse,androidx.credentials.exceptions.GetCredentialException>(){
      @Override public void onResult(GetCredentialResponse result){
       try{Credential credential=result.getCredential();
        if(!GoogleIdTokenCredential.TYPE_GOOGLE_ID_TOKEN_CREDENTIAL.equals(credential.getType()))throw new IOException("Tipo de identificación");
        String token=GoogleIdTokenCredential.createFrom(credential.getData()).getIdToken();finishLogin(nonce,token);
       }catch(Exception ex){busy=false;a.showMessage("Copito","No se pudo identificar la cuenta. Inténtalo nuevamente.");}
      }
      @Override public void onError(androidx.credentials.exceptions.GetCredentialException ex){busy=false;a.showMessage("Copito","No se completó el inicio de sesión con Google. Puedes volver a intentarlo.");}
     });
    }catch(Exception ex){busy=false;a.showMessage("Copito","Google no está disponible en este teléfono.");}
   });
  }catch(Exception ex){busy=false;a.showMessage("Copito","No se pudo iniciar sesión. Comprueba Internet.");}}).start();
 }
 private void finishLogin(String nonce,String credential){
  new Thread(()->{try{
   JSONObject result=post("/api/native/login",deviceBody().put("nonce",nonce).put("credential",credential));
   String token=result.getString("session");if(!token.matches("[a-f0-9]{64}"))throw new IOException("session");
   prefs.edit().putString("native-session",token).commit();
   boolean paid=result.optBoolean("licensed");
   busy=false;a.runOnUiThread(()->accountReady(paid,true));
  }catch(Exception ex){busy=false;a.showMessage("Copito","No se pudo verificar Google. Inténtalo nuevamente.");}}).start();
 }
 private void accountReady(boolean paid,boolean interactive){
  if(a.isFinishing()||licensed)return;
  if(paid){prefs.edit().putBoolean("awaiting-payment",true).apply();download();return;}
  if(!interactive){scheduleCheck();return;}
  new AlertDialog.Builder(a).setTitle("Cuenta Google identificada").setMessage("Copito Completo: 100 juegos y 3.000 actividades. Pago único de prueba por $4.990 CLP. Sin cobro real.").setNegativeButton("Cerrar",null).setNeutralButton("Cambiar cuenta",(x,y)->logout()).setPositiveButton("Comprar",(x,y)->checkout()).show();
 }
 private void logout(){
  final String token=session();prefs.edit().remove("native-session").remove("awaiting-payment").apply();handler.removeCallbacks(poll);
  if(token!=null)new Thread(()->{try{post("/api/native/logout",deviceBody(),token);}catch(Exception ignored){}}).start();
  show();
 }
 private void checkout(){
  if(busy)return;busy=true;
  new Thread(()->{try{
   String url=post("/api/native/checkout",deviceBody(),session()).getString("url");
   Uri uri=Uri.parse(url);if(!"https".equals(uri.getScheme())||!Uri.parse(ORIGIN).getHost().equals(uri.getHost())||uri.getPort()!=-1||!"/android-checkout.html".equals(uri.getPath())||uri.getFragment()==null||!uri.getFragment().matches("ticket=[a-f0-9]{64}"))throw new IOException("checkout URL");
   prefs.edit().putBoolean("awaiting-payment",true).commit();checks=0;
   a.runOnUiThread(()->{try{a.startActivity(new Intent(Intent.ACTION_VIEW,uri));}catch(Exception ex){a.showMessage("Copito","No hay navegador disponible.");}});
  }catch(ApiError ex){if(ex.status==409){busy=false;a.runOnUiThread(()->checkAccount(true));return;}a.showMessage("Copito",ex.getMessage());}catch(Exception ex){a.showMessage("Copito","No se pudo abrir la compra.");}finally{busy=false;}}).start();
 }
 private final Runnable poll=()->checkAccount(false);
 void resume(){resumed=true;checks=0;if(!licensed&&session()!=null&&prefs.getBoolean("awaiting-payment",false)){handler.removeCallbacks(poll);handler.postDelayed(poll,500);}}
 void pause(){resumed=false;handler.removeCallbacks(poll);}
 private void scheduleCheck(){if(resumed&&!licensed&&prefs.getBoolean("awaiting-payment",false)&&checks++<24){handler.removeCallbacks(poll);handler.postDelayed(poll,5000);}}
 private void checkAccount(boolean interactive){
  if(busy){if(!interactive)scheduleCheck();return;}final String token=session();if(token==null)return;busy=true;
  new Thread(()->{try{
   boolean paid=post("/api/native/state",deviceBody(),token).optBoolean("licensed");busy=false;
   a.runOnUiThread(()->accountReady(paid,interactive));
  }catch(ApiError ex){busy=false;if(ex.status==401){prefs.edit().remove("native-session").remove("awaiting-payment").apply();if(interactive)a.runOnUiThread(()->show());}else if(interactive)a.showMessage("Copito",ex.getMessage());else a.runOnUiThread(()->scheduleCheck());}
  catch(Exception ex){busy=false;if(interactive)a.showMessage("Copito","No se pudo consultar la compra. Comprueba Internet.");else a.runOnUiThread(()->scheduleCheck());}}).start();
 }
 private void download(){
  final String tokenSession=session();if(tokenSession==null||busy||licensed)return;busy=true;
  final ProgressDialog progress=new ProgressDialog(a);progress.setTitle("Descargando Copito Completo");progress.setMessage("Verificando licencia…");progress.setProgressStyle(ProgressDialog.STYLE_HORIZONTAL);progress.setMax(100);progress.setCancelable(false);progress.show();
  new Thread(()->{
   File temp=new File(root,"staging");
   try{
    JSONObject result=post("/api/native/download",deviceBody(),tokenSession);
    if(result.optBoolean("pending")){a.showMessage("Copito","Aún no has autorizado el dispositivo. Regresa al navegador.");return;}
    String receipt=result.getString("license"),token=result.getString("downloadToken");
    JSONObject m=validate(receipt);if(!token.matches("[a-f0-9]{64}"))throw new IOException("download authorization");
    delete(temp);if(!temp.mkdirs())throw new IOException("storage");
    File pack=new File(temp,"full.zip");long total=0,expected=m.getLong("bytes");
    try(FileOutputStream out=new FileOutputStream(pack)){
     for(int i=0;i<m.getInt("parts");i++){
      HttpsURLConnection c=connection("/api/android/part/"+String.format(Locale.ROOT,"%02d",i));c.setRequestProperty("Authorization","Bearer "+token);
      try{if(c.getResponseCode()!=200)throw new IOException("download");try(InputStream in=c.getInputStream()){byte[] buf=new byte[65536];int n;while((n=in.read(buf))!=-1){total+=n;if(total>expected)throw new IOException("download size");out.write(buf,0,n);int pct=(int)(100*total/expected);a.runOnUiThread(()->progress.setProgress(pct));}}}finally{c.disconnect();}
     }out.getFD().sync();
    }
    if(total!=expected||!fileHash(pack).equals(m.getString("sha256")))throw new IOException("integrity");
    try(ZipFile z=new ZipFile(pack)){if(z.getEntry("index.html")==null)throw new IOException("pack content");}
    try(FileOutputStream out=new FileOutputStream(new File(temp,"license.txt"))){out.write(receipt.getBytes("UTF-8"));out.getFD().sync();}
    File installed=new File(root,"installed");delete(installed);if(!temp.renameTo(installed))throw new IOException("install");
    loadInstalled();if(!licensed)throw new IOException("license");
    prefs.edit().remove("verifier").remove("awaiting-payment").apply();
    a.runOnUiThread(()->{a.reloadEdition();a.showMessage("Copito Completo","Activado: 100 juegos y 3.000 actividades sin conexión.");});
   }catch(Exception ex){delete(temp);a.showMessage("Copito","No se pudo descargar o verificar el contenido. Vuelve al apartado Para padres para reintentar.");}
   finally{busy=false;a.runOnUiThread(()->{if(!a.isFinishing())progress.dismiss();});}
  }).start();
 }
 private void remove(){handler.removeCallbacks(poll);licensed=false;ZipFile old=zip;zip=null;try{if(old!=null)old.close();}catch(IOException ignored){}delete(new File(root,"installed"));prefs.edit().remove("verifier").remove("awaiting-payment").apply();a.reloadEdition();}
 static void delete(File f){if(f.isDirectory()){File[] children=f.listFiles();if(children!=null)for(File c:children)delete(c);}f.delete();}
}