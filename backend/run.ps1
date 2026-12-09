$ErrorActionPreference = 'Stop'
Set-Location $PSScriptRoot
if (-not $env:JAVA_HOME -and (Test-Path 'C:\Program Files\Java\jdk-21\bin\java.exe')) { $env:JAVA_HOME = 'C:\Program Files\Java\jdk-21' }
if (-not $env:DB_PASSWORD) {
  $secret = Read-Host 'PostgreSQL password' -AsSecureString
  $env:DB_PASSWORD = [System.Net.NetworkCredential]::new('', $secret).Password
}
if (Get-Command mvn.cmd -ErrorAction SilentlyContinue) { & mvn.cmd spring-boot:run; exit $LASTEXITCODE }
$version = '3.9.11'
$base = Join-Path $env:USERPROFILE '.todo-tools'
$maven = Join-Path $base "apache-maven-$version\bin\mvn.cmd"
if (-not (Test-Path $maven)) {
  New-Item -ItemType Directory -Force -Path $base | Out-Null
  $zip = Join-Path $base "apache-maven-$version-bin.zip"
  $url = "https://repo.maven.apache.org/maven2/org/apache/maven/apache-maven/$version/apache-maven-$version-bin.zip"
  Invoke-WebRequest -Uri $url -OutFile $zip
  $expected = (Invoke-RestMethod "$url.sha512").ToString().Trim().Split(' ')[0]
  if ((Get-FileHash $zip -Algorithm SHA512).Hash -ne $expected) { throw 'Maven checksum mismatch' }
  Expand-Archive -Path $zip -DestinationPath $base -Force
}
& $maven spring-boot:run
exit $LASTEXITCODE
