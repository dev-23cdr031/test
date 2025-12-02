
$projectPath = 'c:\Users\sakth\Downloads\renewables-orchestration (2)\renewables-orchestration'

Get-ChildItem -Path $projectPath -Recurse -Filter '*.tsx' -Exclude 'layout.tsx', 'page.tsx' | Where-Object { $_.FullName -notmatch '\.next' -and $_.FullName -notmatch 'node_modules' } | ForEach-Object {
    $tsxPath = $_.FullName
    $jsxPath = $tsxPath -replace '\.tsx$', '.jsx'
    
    $content = Get-Content -Path $tsxPath -Raw
    
    # Remove import type statements
    $content = $content -replace 'import\s+type\s+\{[^}]*\}\s+from\s+["`'`"][^"`'`"]*["`'`"];\r?\n?', ''
    $content = $content -replace 'import\s+type\s+\w+\s+from\s+["`'`"][^"`'`"]*["`'`"];\r?\n?', ''
    
    # Remove interface declarations
    $content = $content -replace 'interface\s+\w+\s*\{[^}]*\}', ''
    $content = $content -replace 'type\s+\w+\s*=\s*[^;]+;', ''
    
    # Save converted file
    Set-Content -Path $jsxPath -Value $content -Encoding UTF8
    Write-Host "✓ Converted: $tsxPath → $jsxPath"
}

# Convert layout.tsx files
Get-ChildItem -Path $projectPath -Recurse -Filter 'layout.tsx' | Where-Object { $_.FullName -notmatch '\.next' -and $_.FullName -notmatch 'node_modules' } | ForEach-Object {
    $tsxPath = $_.FullName
    $jsxPath = $tsxPath -replace '\.tsx$', '.jsx'
    
    $content = Get-Content -Path $tsxPath -Raw
    $content = $content -replace 'import\s+type\s+[^;]+;', ''
    $content = $content -replace 'interface\s+\w+\s*\{[^}]*\}', ''
    $content = $content -replace 'Readonly<\{', '{' -replace '\}>', '}'
    
    Set-Content -Path $jsxPath -Value $content -Encoding UTF8
    Write-Host "✓ Converted: $tsxPath → $jsxPath"
}

# Convert page.tsx files (app pages)
Get-ChildItem -Path $projectPath -Recurse -Filter 'page.tsx' | Where-Object { $_.FullName -notmatch '\.next' -and $_.FullName -notmatch 'node_modules' } | ForEach-Object {
    $tsxPath = $_.FullName
    $jsxPath = $tsxPath -replace '\.tsx$', '.jsx'
    
    $content = Get-Content -Path $tsxPath -Raw
    $content = $content -replace 'import\s+type\s+[^;]+;', ''
    $content = $content -replace 'interface\s+\w+\s*\{[^}]*\}', ''
    $content = $content -replace '\s+as\s+\w+', ''
    
    Set-Content -Path $jsxPath -Value $content -Encoding UTF8
    Write-Host "✓ Converted: $tsxPath → $jsxPath"
}

Write-Host "`nConversion complete!"
