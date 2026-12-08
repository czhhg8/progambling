# Build & Sign professional-gambling.apk using local Android SDK + Android Studio JDK (Zero Gradle needed!)
$ErrorActionPreference = 'Stop'

$Root = Split-Path -Parent $MyInvocation.MyCommand.Path
$ProjectRoot = Split-Path -Parent $Root
$Sdk = "$env:LOCALAPPDATA\Android\Sdk"
$PlatformJar = (Get-ChildItem "$Sdk\platforms\*\android.jar" | Select-Object -First 1).FullName
$BuildTools = (Get-ChildItem "$Sdk\build-tools" -Directory | Sort-Object Name -Descending | Select-Object -First 1).FullName
$JdkBin = "C:\Program Files\Android\Android Studio\jbr\bin"

$Aapt2 = Join-Path $BuildTools "aapt2.exe"
$D8 = Join-Path $BuildTools "d8.bat"
$Zipalign = Join-Path $BuildTools "zipalign.exe"
$Apksigner = Join-Path $BuildTools "apksigner.bat"
$Javac = Join-Path $JdkBin "javac.exe"
$Keytool = Join-Path $JdkBin "keytool.exe"
$env:JAVA_HOME = "C:\Program Files\Android\Android Studio\jbr"
$env:PATH = "$JdkBin;$env:PATH"

$BuildDir = Join-Path $Root "build"
if (Test-Path $BuildDir) { Remove-Item -Recurse -Force $BuildDir }
New-Item -ItemType Directory -Path "$BuildDir\res_compiled", "$BuildDir\gen", "$BuildDir\classes", "$BuildDir\dex", "$BuildDir\assets\www" | Out-Null

Write-Host "1/6 Copying web app assets..."
Copy-Item -Recurse -Force "$ProjectRoot\public\*" "$BuildDir\assets\www\"

Write-Host "2/6 Compiling Android resources (aapt2)..."
& $Aapt2 compile --dir "$Root\res" -o "$BuildDir\res_compiled\res.zip"
if ($LASTEXITCODE -ne 0) { throw "aapt2 compile failed" }

Write-Host "3/6 Linking base APK + R.java..."
& $Aapt2 link `
  -o "$BuildDir\unaligned.apk" `
  -I $PlatformJar `
  --manifest "$Root\AndroidManifest.xml" `
  --java "$BuildDir\gen" `
  "$BuildDir\res_compiled\res.zip"
if ($LASTEXITCODE -ne 0) { throw "aapt2 link failed" }

Write-Host "4/6 Compiling MainActivity.java..."
$JavaFiles = @(
  "$Root\src\com\professionalgambling\quant\MainActivity.java"
) + (Get-ChildItem "$BuildDir\gen" -Recurse -Filter "*.java" | ForEach-Object { $_.FullName })

& $Javac --release 11 -classpath $PlatformJar -d "$BuildDir\classes" @JavaFiles
if ($LASTEXITCODE -ne 0) { throw "javac failed" }

Write-Host "5/6 Dexing classes (d8) and adding classes.dex to APK..."
$ClassFiles = Get-ChildItem "$BuildDir\classes" -Recurse -Filter "*.class" | ForEach-Object { $_.FullName }
& $D8 --min-api 24 --lib $PlatformJar --output "$BuildDir\dex" @ClassFiles
if ($LASTEXITCODE -ne 0) { throw "d8 failed" }

Add-Type -AssemblyName System.IO.Compression.FileSystem
$zip = [System.IO.Compression.ZipFile]::Open("$BuildDir\unaligned.apk", 'Update')
[System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile($zip, "$BuildDir\dex\classes.dex", "classes.dex", 'Optimal') | Out-Null

# Add all web assets with strict POSIX forward slashes (required by Android AssetManager)
$wwwRoot = (Resolve-Path "$BuildDir\assets\www").Path
Get-ChildItem -Path $wwwRoot -Recurse -File | ForEach-Object {
  $rel = $_.FullName.Substring($wwwRoot.Length + 1).Replace('\', '/')
  [System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile($zip, $_.FullName, "assets/www/$rel", 'Optimal') | Out-Null
}
$zip.Dispose()

Write-Host "6/6 Zipaligning and signing APK..."
& $Zipalign -f -p 4 "$BuildDir\unaligned.apk" "$BuildDir\aligned.apk"
if ($LASTEXITCODE -ne 0) { throw "zipalign failed" }

$Keystore = Join-Path $Root "debug.keystore"
if (-not (Test-Path $Keystore)) {
  & $Keytool -genkeypair -v -keystore $Keystore -storepass android -alias androiddebugkey -keypass android -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=ProfessionalGambling,O=Quant,C=SG"
}

$OutApk = Join-Path $Root "professional-gambling.apk"
& $Apksigner sign --ks $Keystore --ks-pass pass:android --key-pass pass:android --out $OutApk "$BuildDir\aligned.apk"
if ($LASTEXITCODE -ne 0) { throw "apksigner failed" }

& $Apksigner verify --verbose $OutApk | Select-Object -First 6
Write-Host "`nSUCCESS! APK built at: $OutApk"
