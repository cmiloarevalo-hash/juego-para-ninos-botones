param([Parameter(Mandatory=$true)][string]$Dist,[Parameter(Mandatory=$true)][string]$Output,[Parameter(Mandatory=$true)][string]$Gradle)
$ErrorActionPreference='Stop'
$env:JAVA_HOME=Split-Path (Split-Path (Get-Command javac.exe).Source)
if(Test-Path $Output){throw 'Use a new output directory'}
$src=$PSScriptRoot;$g=Join-Path $src 'native';$main=Join-Path $g 'src\main'
if(Test-Path $main){Remove-Item $main -Recurse -Force}
New-Item -ItemType Directory "$main\java","$main\res\drawable",$Output|Out-Null
Copy-Item "$src\MainActivity.java","$src\Commercial.java" "$main\java"
Copy-Item "$src\AndroidManifest.xml" "$main\AndroidManifest.xml"
node "$src\prepare-assets.cjs" "$Dist\free" "$main\assets";if($LASTEXITCODE){throw 'assets'}
Copy-Item "$src\android-pilot-public.der" "$main\assets"
Copy-Item "$Dist\free\icon-192.png" "$main\res\drawable\copito_icon.png"
& $Gradle -p $g assembleDebug;if($LASTEXITCODE){throw 'gradle'}
$apk=Join-Path $Output 'Copito_v0.9.1_comercial_piloto.apk'
Copy-Item "$g\build\outputs\apk\debug\CopitoAndroid-debug.apk" $apk
& "$env:ANDROID_HOME\build-tools\35.0.0\apksigner.bat" verify --verbose $apk;if($LASTEXITCODE){throw 'signature'}
Get-FileHash $apk -Algorithm SHA256