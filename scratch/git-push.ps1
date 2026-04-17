$gitExe = "C:\Users\Samuel Magnata\.antigravity\modelo exemplo\tools\PortableGit\cmd\git.exe"

# Init repo if needed
& $gitExe init

# Configure user
& $gitExe config user.email "xandaotattoo@email.com"
& $gitExe config user.name "Xandao Tattoo"

# Add all files
& $gitExe add -A

# Commit
& $gitExe commit -m "feat: site Xandão Tattoo - paleta preto e dourado, portfolio real, bio e avaliações"

Write-Host ""
Write-Host "=== COMMIT FEITO COM SUCESSO ==="
Write-Host ""
Write-Host "Agora precisamos criar o repositorio no GitHub."
Write-Host "Para continuar, voce precisa:"
Write-Host "1. Criar um repositorio novo no GitHub (https://github.com/new)"
Write-Host "2. Me informar a URL do repositorio (ex: https://github.com/seuusuario/xandao-tattoo.git)"
Write-Host ""
