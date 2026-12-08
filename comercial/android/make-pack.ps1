param([Parameter(Mandatory=$true)][string]$Dist,[Parameter(Mandatory=$true)][string]$Output)
$ErrorActionPreference='Stop'
if(Test-Path $Output){throw 'Use new output directory'}
New-Item -ItemType Directory $Output|Out-Null
$prepared=Join-Path $Output 'full'
node "$PSScriptRoot\prepare-assets.cjs" "$Dist\full" $prepared
if($LASTEXITCODE){throw 'prepare full'}
Add-Type -AssemblyName System.IO.Compression,System.IO.Compression.FileSystem
$zip=Join-Path $Output 'full.zip'
$z=[IO.Compression.ZipFile]::Open($zip,[IO.Compression.ZipArchiveMode]::Create)
try{foreach($f in Get-ChildItem $prepared -Recurse -File|Sort-Object FullName){$rel=$f.FullName.Substring($prepared.Length+1).Replace('\','/');[IO.Compression.ZipFileExtensions]::CreateEntryFromFile($z,$f.FullName,$rel,[IO.Compression.CompressionLevel]::Optimal)|Out-Null}}finally{$z.Dispose()}
$target=Join-Path $Dist 'android-pack'
if(Test-Path $target){throw 'Use dist with no existing Android pack'}
New-Item -ItemType Directory $target|Out-Null
$stream=[IO.File]::OpenRead($zip);$buffer=New-Object byte[] (8*1024*1024);$i=0
try{while(($n=$stream.Read($buffer,0,$buffer.Length)) -gt 0){$f=Join-Path $target ('part-{0:D2}.bin' -f $i);$o=[IO.File]::Create($f);try{$o.Write($buffer,0,$n)}finally{$o.Dispose()};$i++}}finally{$stream.Dispose()}
$info=[ordered]@{sha256=(Get-FileHash $zip -Algorithm SHA256).Hash.ToLowerInvariant();bytes=(Get-Item $zip).Length;parts=$i;files=(Get-ChildItem $prepared -Recurse -File).Count}
[IO.File]::WriteAllText((Join-Path $Output 'manifest.json'),($info|ConvertTo-Json),(New-Object System.Text.UTF8Encoding($false)))
$info|ConvertTo-Json