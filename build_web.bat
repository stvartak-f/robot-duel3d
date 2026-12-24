@echo off
setlocal
set ROOT=%~dp0
set GODOT_BIN=godot
where %GODOT_BIN% >nul 2>nul
if errorlevel 1 (
  echo Godot 4.3 CLI sa nenasiel. Pridaj godot.exe do PATH alebo uprav GODOT_BIN v tomto subore.
  exit /b 1
)
%GODOT_BIN% --headless --path "%ROOT%Godot_Project" --export-release "Web" "%ROOT%Godot_Project\web\index.html"
if errorlevel 1 exit /b 1
copy /Y "%ROOT%Godot_Project\web\index.html" "%ROOT%Web_Server\public\index.html" >nul
if errorlevel 1 exit /b 1
echo Web export je pripraveny v Web_Server\public\index.html
