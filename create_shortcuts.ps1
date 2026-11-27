$WshShell = New-Object -ComObject WScript.Shell
$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
if (-not $scriptDir) { $scriptDir = (Get-Location).Path }

$vbsPath = "$scriptDir\Iniciar-Silencioso.vbs"
$icoPath = "$scriptDir\alina.ico"

# 1. En la carpeta del proyecto
$scFolder = $WshShell.CreateShortcut("$scriptDir\Punto de Venta Alina.lnk")
$scFolder.TargetPath = "wscript.exe"
$scFolder.Arguments = "`"$vbsPath`""
$scFolder.WorkingDirectory = $scriptDir
$scFolder.IconLocation = "$icoPath,0"
$scFolder.Description = "Iniciar Punto de Venta - Tienda Alina"
$scFolder.Save()

# 2. En el Escritorio de Windows de la computadora
$desktop = [System.Environment]::GetFolderPath('Desktop')
$scDesktop = $WshShell.CreateShortcut("$desktop\Punto de Venta Alina.lnk")
$scDesktop.TargetPath = "wscript.exe"
$scDesktop.Arguments = "`"$vbsPath`""
$scDesktop.WorkingDirectory = $scriptDir
$scDesktop.IconLocation = "$icoPath,0"
$scDesktop.Description = "Iniciar Punto de Venta - Tienda Alina"
$scDesktop.Save()

Write-Host "Acceso directo creado correctamente con el icono de Tienda Alina."
