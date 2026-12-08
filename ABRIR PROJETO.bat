@echo off
chcp 65001 >nul
cd /d "%~dp0"
title Milton Oliveira Junior - Real Estate Experience
echo.
echo  Iniciando a plataforma... (o navegador abrira automaticamente)
echo.
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0ferramentas\servidor-local.ps1"
if errorlevel 1 (
  echo.
  echo  Nao foi possivel iniciar o servidor local. Abrindo o arquivo diretamente...
  echo  Obs.: neste modo a textura da implantacao na maquete 3D pode nao carregar.
  start "" "%~dp0index.html"
  pause
)
