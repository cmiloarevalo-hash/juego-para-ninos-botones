param([Parameter(Mandatory=$true)][string]$Dist,[Parameter(Mandatory=$true)][string]$Output)
$ErrorActionPreference='Stop'
$env:JAVA_HOME=Split-Path (Split-Path (Get-Command javac.exe).Source)
if(Test-Path $Output){throw 'Use a new output directory'}
$src=$PSScriptRoot;$free=Join-Path $Dist 'free';if(!(Test-Path "$free\credits.html")){throw 'Use reviewed and packaged dist'}
$utf=New-Object System.Text.UTF8Encoding($false)
New-Item -ItemType Directory -Path $Output,"$Output\assets","$Output\res\drawable","$Output\classes","$Output\dex"|Out-Null
Get-ChildItem $free -Force|Where-Object Name -notin @('sw.js','offline.js','offline-pack.json','install.html','manifest.webmanifest')|Copy-Item -Destination "$Output\assets" -Recurse
Copy-Item "$free\icon-192.png" "$Output\res\drawable\copito_icon.png"
$p="$Output\assets\index.html";$s=[IO.File]::ReadAllText($p).Replace('<script src="offline.js"></script>','');$s=$s -replace '<link rel="manifest"[^>]+>','';[IO.File]::WriteAllText($p,$s,$utf)
$p="$Output\assets\expansion\commercial-ui.js";$s=[IO.File]::ReadAllText($p);$s=$s -replace "let privacy=el\('a','Privacidad del piloto'\);privacy.href='/privacidad.html';let home=el\('a','Información para padres'\);home.href='/';let offline=el\('a','Instalar o descargar juegos sin conexión'\);offline.href='install.html';","";$s=$s.Replace("let trial=el('button','Abrir prueba de pago para adultos');trial.onclick=()=>location.href='/adult.html';","el('p','Edición gratuita de evaluación incluida en la APK. Sin acceso a internet ni compras.');");[IO.File]::WriteAllText($p,$s,$utf)
$p="$Output\assets\expansion\paint.js";$s=[IO.File]::ReadAllText($p).Replace("async function artExport(canvas,name){","async function artExport(canvas,name){ if(window.CopitoNative){window.CopitoNative.exportPng(canvas.toDataURL('image/png'),name);return;}");[IO.File]::WriteAllText($p,$s,$utf)
$bt="$env:ANDROID_HOME\build-tools\35.0.0";$jar="$env:ANDROID_HOME\platforms\android-35\android.jar"
& "$bt\aapt.exe" package -f -M "$src\AndroidManifest.xml" -S "$Output\res" -A "$Output\assets" -I $jar -F "$Output\unsigned.apk";if($LASTEXITCODE){throw 'aapt'}
& javac.exe -encoding UTF-8 -source 8 -target 8 -classpath $jar -d "$Output\classes" "$src\MainActivity.java";if($LASTEXITCODE){throw 'javac'}
& jar.exe cf "$Output\classes.jar" -C "$Output\classes" .;if($LASTEXITCODE){throw 'jar'}
& "$bt\d8.bat" --min-api 23 --lib $jar --output "$Output\dex" "$Output\classes.jar";if($LASTEXITCODE){throw 'd8'}
Push-Location "$Output\dex";try{& "$bt\aapt.exe" add "$Output\unsigned.apk" classes.dex;if($LASTEXITCODE){throw 'dex'}}finally{Pop-Location}
& "$bt\zipalign.exe" -f 4 "$Output\unsigned.apk" "$Output\aligned.apk";if($LASTEXITCODE){throw 'align'}
$ks="$env:USERPROFILE\.android\debug.keystore";if(!(Test-Path $ks)){throw 'Debug signing key missing'}
$apk="$Output\Copito_Gratis_v0.8.4_piloto.apk"
& "$bt\apksigner.bat" sign --ks $ks --ks-pass pass:android --key-pass pass:android --ks-key-alias androiddebugkey --out $apk "$Output\aligned.apk";if($LASTEXITCODE){throw 'sign'}
& "$bt\apksigner.bat" verify --verbose $apk;if($LASTEXITCODE){throw 'verify'}
& "$bt\aapt.exe" dump badging $apk|Select-String 'package:|sdkVersion:|targetSdkVersion:|application-label:|uses-permission'
Get-FileHash $apk -Algorithm SHA256;Get-Item $apk|Select-Object Name,Length
