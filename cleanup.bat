@echo off
cd /d "c:\Users\sakth\Downloads\renewables-orchestration (2)\renewables-orchestration"

echo Removing unwanted directories and files...

REM Remove .next directory
if exist ".next" (
    echo Removing .next...
    rmdir /s /q ".next"
)

REM Remove pnpm-lock.yaml
if exist "pnpm-lock.yaml" (
    echo Removing pnpm-lock.yaml...
    del "pnpm-lock.yaml"
)

REM Remove styles directory
if exist "styles" (
    echo Removing styles directory...
    rmdir /s /q "styles"
)

echo Cleanup completed!
pause
