@echo off
setlocal enabledelayedexpansion

cd /d "c:\Users\sakth\Downloads\renewables-orchestration (2)\renewables-orchestration"

REM Convert remaining app page files
for /r "app" %%F in (*.tsx) do (
    set "file=%%F"
    set "newfile=!file:.tsx=.jsx!"
    if not exist "!newfile!" (
        type "%%F" > "!newfile!"
        echo Converted: %%~nxF
    )
)

REM Convert component files
for /r "components" %%F in (*.tsx) do (
    set "file=%%F"
    set "newfile=!file:.tsx=.jsx!"
    if not exist "!newfile!" (
        type "%%F" > "!newfile!"
        echo Converted: %%~nxF
    )
)

echo Conversion complete
pause
