import os
import re

def convert_tsx_to_jsx(file_path):
    """Convert a .tsx file to .jsx by removing TypeScript type annotations"""
    
    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # Remove import type statements
    content = re.sub(r'import\s+type\s+\{[^}]*\}\s+from\s+["\'][^"\']*["\'];\n?', '', content)
    content = re.sub(r'import\s+type\s+\w+\s+from\s+["\'][^"\']*["\'];\n?', '', content)
    
    # Remove : Type annotations from function parameters
    content = re.sub(r':\s*\{[^}]*\}(?=\s*[,\)])', '', content)
    content = re.sub(r':\s*React\.ReactNode', '', content)
    content = re.sub(r':\s*React\.\w+', '', content)
    content = re.sub(r':\s*\w+\[\](?=\s*[,\)])', '', content)
    content = re.sub(r':\s*\w+(?=\s*\|)', '', content)
    content = re.sub(r':\s*\w+(?=\s*=)', '', content)
    content = re.sub(r':\s*\w+(?=\s*[,\)])', '', content)
    
    # Remove interface and type declarations
    content = re.sub(r'interface\s+\w+\s*\{[^}]*\}\n?', '', content, flags=re.DOTALL)
    content = re.sub(r'type\s+\w+\s*=.*?(?=\n(?:interface|type|export|const|function|import|async))', '', content, flags=re.DOTALL)
    
    # Remove angle bracket generics like <Type>
    content = re.sub(r'<\s*\w+\s*>', '', content)
    content = re.sub(r'<\s*\w+\s*\[\s*\]>', '', content)
    
    # Remove as keyword type casts
    content = re.sub(r'\s+as\s+\w+(?=[\s;,\)])', '', content)
    content = re.sub(r'\s+as\s+\w+\s*&\s*\w+', '', content)
    content = re.sub(r'\s+as\s+any', '', content)
    
    # Remove Readonly<> wrapper
    content = re.sub(r'Readonly<\{([^}]*)\}>', r'{ \1 }', content)
    
    return content

def convert_file(src_path, dest_path):
    """Convert a single .tsx file to .jsx"""
    try:
        converted = convert_tsx_to_jsx(src_path)
        with open(dest_path, 'w', encoding='utf-8') as f:
            f.write(converted)
        print(f"✓ Converted: {src_path} → {dest_path}")
        return True
    except Exception as e:
        print(f"✗ Error converting {src_path}: {e}")
        return False

# Get project root
project_root = r"c:\Users\sakth\Downloads\renewables-orchestration (2)\renewables-orchestration"

# Find all .tsx files
tsx_files = []
for root, dirs, files in os.walk(project_root):
    # Skip .next, node_modules, etc.
    dirs[:] = [d for d in dirs if d not in ['.next', 'node_modules', '.git']]
    for file in files:
        if file.endswith('.tsx'):
            tsx_files.append(os.path.join(root, file))

print(f"Found {len(tsx_files)} .tsx files to convert\n")

# Convert each file
success_count = 0
for tsx_file in tsx_files:
    jsx_file = tsx_file[:-1]  # Remove 'x' from '.tsx' to get '.ts'
    jsx_file = jsx_file + 'sx'  # Add 'sx' to get '.jsx'
    if convert_file(tsx_file, jsx_file):
        success_count += 1

print(f"\n✓ Successfully converted {success_count}/{len(tsx_files)} files")
