$projectPath = 'c:\Users\sakth\Downloads\renewables-orchestration (2)\renewables-orchestration'

Get-ChildItem -Path $projectPath -Recurse -Filter '*.tsx' | Where-Object { $_.FullName -notmatch '\.next' -and $_.FullName -notmatch 'node_modules' } | ForEach-Object {
    $tsxPath = $_.FullName
    $jsxPath = $tsxPath -replace '\.tsx$', '.jsx'
    
    $content = Get-Content -Path $tsxPath -Raw
    
    # Remove TypeScript interfaces and types
    $content = $content -replace 'interface\s+\w+\s*\{[^}]*\}', ''
    $content = $content -replace 'type\s+\w+\s*=\s*[^;]+;', ''
    
    # Remove import type statements
    $content = $content -replace 'import\s+type\s+\{[^}]*\}\s+from\s+["`'`"][^"`'`"]*["`'`"];?\r?\n?', ''
    $content = $content -replace 'import\s+type\s+\w+\s+from\s+["`'`"][^"`'`"]*["`'`"];?\r?\n?', ''
    
    # Remove type annotations
    $content = $content -replace ':\s*\w+\[\]', ''
    $content = $content -replace ':\s*\w+\s+\|', ' |'
    $content = $content -replace ':\s*\{[^}]*\}', ''
    $content = $content -replace ':\s*\w+(?=\s*[,\)\]])', ''
    
    # Remove as keyword type casts
    $content = $content -replace '\s+as\s+\w+(?=[\s;,\)])', ''
    $content = $content -replace '\s+as\s+\w+\s*&\s*\w+', ''
    $content = $content -replace '\s+as\s+any', ''
    
    # Remove Readonly wrapper
    $content = $content -replace 'Readonly<\{', '{'
    $content = $content -replace '\}>', '}'
    
    # Save converted file
    Set-Content -Path $jsxPath -Value $content -Encoding UTF8
    Write-Host "✓ Converted: $(Split-Path $tsxPath -Leaf) → $(Split-Path $jsxPath -Leaf)"
}

Write-Host "`nAll .tsx files converted to .jsx"
