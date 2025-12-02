$path = 'c:\Users\sakth\Downloads\renewables-orchestration (2)\renewables-orchestration'
Set-Location $path

if (Test-Path '.next') {
    Remove-Item -Path '.next' -Recurse -Force
    Write-Output '.next removed'
}

if (Test-Path 'pnpm-lock.yaml') {
    Remove-Item -Path 'pnpm-lock.yaml' -Force
    Write-Output 'pnpm-lock.yaml removed'
}

if (Test-Path 'styles') {
    Remove-Item -Path 'styles' -Recurse -Force
    Write-Output 'styles removed'
}

Write-Output 'Cleanup completed successfully'
