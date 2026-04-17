$nodePath = "C:\Users\Samuel Magnata\.antigravity\modelo exemplo\tools\node-v22.12.0-win-x64"
$env:PATH = "$nodePath;$env:PATH"
Write-Host "PATH set to: $env:PATH"
& "$nodePath\npm.cmd" install
