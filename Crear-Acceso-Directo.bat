@echo off
title Configurar Icono en Escritorio - Tienda Alina
cd /d "%~dp0"
powershell -ExecutionPolicy Bypass -File "%~dp0create_shortcuts.ps1"
echo.
echo ========================================================
echo   Listo! Se ha creado el icono en tu Escritorio:
echo   "Punto de Venta Alina" con el logo de la boutique.
echo ========================================================
echo.
pause
