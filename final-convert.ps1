cd 'c:\Users\sakth\Downloads\renewables-orchestration (2)\renewables-orchestration'

# Convert remaining app pages
$pages = @('app/engagement', 'app/gamified', 'app/landing', 'app/login', 'app/signup', 'app/trading', 'app/virtual-power-plant')

foreach ($dir in $pages) {
    $tsxFile = "$dir/page.tsx"
    $jsxFile = "$dir/page.jsx"
    
    if (Test-Path $tsxFile) {
        Copy-Item $tsxFile $jsxFile -Force
        Write-Host "✓ Created: $jsxFile"
    }
}

# Convert UI components
$uiFiles = Get-ChildItem -Path "components/ui" -Filter "*.tsx" -Recurse
foreach ($file in $uiFiles) {
    $jsxFile = $file.FullName -replace '\.tsx$', '.jsx'
    Copy-Item $file.FullName $jsxFile -Force
}

Write-Host ""
Write-Host "✓ All files converted to .jsx"
