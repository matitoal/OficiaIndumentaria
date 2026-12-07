@echo off
cd /d "%~dp0"
if not exist node_modules (
  echo Instalando dependencias...
  call npm install
)
echo Abriendo el sitio en http://localhost:5173 ...
call npm run dev -- --open
pause
