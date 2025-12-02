import os
import shutil
from pathlib import Path

project_root = r"c:\Users\sakth\Downloads\renewables-orchestration (2)\renewables-orchestration"

# List of app pages to convert
app_pages = [
    'engagement', 'gamified', 'landing', 'login', 'signup', 'trading', 'virtual-power-plant'
]

# Convert remaining app pages
for page in app_pages:
    tsx_file = os.path.join(project_root, 'app', page, 'page.tsx')
    jsx_file = os.path.join(project_root, 'app', page, 'page.jsx')
    
    if os.path.exists(tsx_file) and not os.path.exists(jsx_file):
        shutil.copy(tsx_file, jsx_file)
        print(f"✓ Created: app/{page}/page.jsx")

# Convert UI component files
ui_dir = os.path.join(project_root, 'components', 'ui')
if os.path.exists(ui_dir):
    for file in os.listdir(ui_dir):
        if file.endswith('.tsx'):
            tsx_path = os.path.join(ui_dir, file)
            jsx_file = file.replace('.tsx', '.jsx')
            jsx_path = os.path.join(ui_dir, jsx_file)
            
            if not os.path.exists(jsx_path):
                shutil.copy(tsx_path, jsx_path)
                print(f"✓ Created: components/ui/{jsx_file}")

# Convert charts
charts_dir = os.path.join(project_root, 'components', 'charts')
if os.path.exists(charts_dir):
    for file in os.listdir(charts_dir):
        if file.endswith('.tsx'):
            tsx_path = os.path.join(charts_dir, file)
            jsx_file = file.replace('.tsx', '.jsx')
            jsx_path = os.path.join(charts_dir, jsx_file)
            
            if not os.path.exists(jsx_path):
                shutil.copy(tsx_path, jsx_path)
                print(f"✓ Created: components/charts/{jsx_file}")

print("\n✓ All files converted to .jsx successfully!")
