param([Parameter(Mandatory=$true)][string]$Output,[switch]$Inspect)
$ErrorActionPreference='Stop'
if (Test-Path -LiteralPath $Output) { throw 'Use a new output directory' }
$Output=[IO.Path]::GetFullPath($Output)
$root=Resolve-Path "$PSScriptRoot\..\..\v080"
$bt="$env:ANDROID_HOME\build-tools\35.0.0"
$jar="$env:ANDROID_HOME\platforms\android-35\android.jar"
$ks="$env:USERPROFILE\.android\debug.keystore"
if (!(Test-Path -LiteralPath $ks)) { throw 'Debug signing key missing' }
New-Item -ItemType Directory $Output,"$Output\assets","$Output\res\drawable","$Output\classes","$Output\dex" | Out-Null
Get-ChildItem -LiteralPath $root | Where-Object Name -NotIn evidence,tests,sw.js,manifest.webmanifest | Copy-Item -Destination "$Output\assets" -Recurse
Copy-Item "$root\icon-192.png" "$Output\res\drawable\copito_icon.png"
$manifest=[IO.File]::ReadAllText("$PSScriptRoot\AndroidManifest.xml")
if ($Inspect) { $manifest=$manifest.Replace('android:allowBackup=', 'android:debuggable="true" android:allowBackup=') }
[IO.File]::WriteAllText("$Output\AndroidManifest.xml",$manifest,(New-Object Text.UTF8Encoding($false)))
function Run($exe,[string[]]$argv) {
 & $exe @argv
 if ($LASTEXITCODE -ne 0) { throw "$exe exited with $LASTEXITCODE" }
}
Run "$bt\aapt.exe" @('package','-f','-M',"$Output\AndroidManifest.xml",'-S',"$Output\res",'-A',"$Output\assets",'-I',$jar,'-F',"$Output\unsigned.apk")
Run 'javac.exe' @('-encoding','UTF-8','-source','8','-target','8','-classpath',$jar,'-d',"$Output\classes","$PSScriptRoot\MainActivity.java")
Run 'jar.exe' @('cf',"$Output\classes.jar",'-C',"$Output\classes",'.')
Run "$bt\d8.bat" @('--min-api','23','--lib',$jar,'--output',"$Output\dex","$Output\classes.jar")
Push-Location "$Output\dex"
try { Run "$bt\aapt.exe" @('add',"$Output\unsigned.apk",'classes.dex') } finally { Pop-Location }
Run "$bt\zipalign.exe" @('-f','4',"$Output\unsigned.apk","$Output\aligned.apk")
$name=if($Inspect){'Copito_Marin_ES_DIAGNOSTICO_PARCIAL.apk'}else{'Copito_Marin_ES_VALIDACION_PARCIAL.apk'}
$apk=Join-Path $Output $name
Run "$bt\apksigner.bat" @('sign','--ks',$ks,'--ks-pass','pass:android','--key-pass','pass:android','--ks-key-alias','androiddebugkey','--out',$apk,"$Output\aligned.apk")
Run "$bt\apksigner.bat" @('verify','--verbose',$apk)
& "$bt\aapt.exe" dump badging $apk | Select-String 'package:|application-label:|launchable|uses-permission'
Get-FileHash -Algorithm SHA256 $apk
Get-Item $apk | Select-Object FullName,Length