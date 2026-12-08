param([Parameter(Mandatory=$true)][string]$Dist,[Parameter(Mandatory=$true)][string]$Output,[string]$FixturePublicKey)
$ErrorActionPreference='Stop'
$env:JAVA_HOME=Split-Path (Split-Path (Get-Command javac.exe).Source)
if(Test-Path $Output){throw 'Use a new output directory'}
$src=$PSScriptRoot;$free=Join-Path $Dist 'free';if(!(Test-Path "$free\credits.html")){throw 'Use reviewed and packaged dist'}
$utf=New-Object System.Text.UTF8Encoding($false)
New-Item -ItemType Directory -Path $Output,"$Output\assets","$Output\res\drawable","$Output\classes","$Output\dex"|Out-Null
node "$src\prepare-assets.cjs" $free "$Output\assets"
if($LASTEXITCODE){throw 'prepare assets'}
$publicKey="$src\android-pilot-public.der";$manifest="$src\AndroidManifest.xml"
if($FixturePublicKey){
 $publicKey=$FixturePublicKey;$manifest="$Output\AndroidManifest.xml"
 $x=[IO.File]::ReadAllText("$src\AndroidManifest.xml").Replace('package="cl.copito.gratis"','package="cl.copito.gratis.fixture"').Replace('android:name=".MainActivity"','android:name="cl.copito.gratis.MainActivity"').Replace('android:label="Copito"','android:label="Copito QA NO DISTRIBUIR" android:debuggable="true"')
 [IO.File]::WriteAllText($manifest,$x,$utf)
}
Copy-Item $publicKey "$Output\assets\android-pilot-public.der"
Copy-Item "$free\icon-192.png" "$Output\res\drawable\copito_icon.png"
$bt="$env:ANDROID_HOME\build-tools\35.0.0";$jar="$env:ANDROID_HOME\platforms\android-35\android.jar"
& "$bt\aapt.exe" package -f -M $manifest -S "$Output\res" -A "$Output\assets" -I $jar -F "$Output\unsigned.apk";if($LASTEXITCODE){throw 'aapt'}
& javac.exe -encoding UTF-8 -source 8 -target 8 -classpath $jar -d "$Output\classes" "$src\MainActivity.java" "$src\Commercial.java";if($LASTEXITCODE){throw 'javac'}
& jar.exe cf "$Output\classes.jar" -C "$Output\classes" .;if($LASTEXITCODE){throw 'jar'}
& "$bt\d8.bat" --min-api 23 --lib $jar --output "$Output\dex" "$Output\classes.jar";if($LASTEXITCODE){throw 'd8'}
Push-Location "$Output\dex";try{& "$bt\aapt.exe" add "$Output\unsigned.apk" classes.dex;if($LASTEXITCODE){throw 'dex'}}finally{Pop-Location}
& "$bt\zipalign.exe" -f 4 "$Output\unsigned.apk" "$Output\aligned.apk";if($LASTEXITCODE){throw 'align'}
$ks="$env:USERPROFILE\.android\debug.keystore";if(!(Test-Path $ks)){throw 'Debug signing key missing'}
$apk=if($FixturePublicKey){"$Output\Copito_QA_NO_DISTRIBUIR.apk"}else{"$Output\Copito_v0.9.0_comercial_piloto.apk"}
& "$bt\apksigner.bat" sign --ks $ks --ks-pass pass:android --key-pass pass:android --ks-key-alias androiddebugkey --out $apk "$Output\aligned.apk";if($LASTEXITCODE){throw 'sign'}
& "$bt\apksigner.bat" verify --verbose $apk;if($LASTEXITCODE){throw 'verify'}
& "$bt\aapt.exe" dump badging $apk|Select-String 'package:|sdkVersion:|targetSdkVersion:|application-label:|uses-permission'
Get-FileHash $apk -Algorithm SHA256;Get-Item $apk|Select-Object Name,Length
