import os
import re

base_path = r"c:/Users/ADMIN/Desktop/clothing website/src"

for root, dirs, files in os.walk(base_path):
    for f in files:
        if not f.endswith(".html"):
            continue
        
        filepath = os.path.join(root, f)
        
        with open(filepath, "r", encoding="utf-8") as file:
            content = file.read()
            
        # Is the file in src/pages or just src?
        is_in_pages = "pages" in root.replace("\\", "/")
        
        if is_in_pages:
            # Replace href="/pages/..." with href="./..."
            content = re.sub(r'href="/pages/([^"]+)"', r'href="./\1"', content)
            # Replace href="/index.html" with href="../index.html"
            content = re.sub(r'href="/index.html"', r'href="../index.html"', content)
        else:
            # Replace href="/pages/..." with href="./pages/..."
            content = re.sub(r'href="/pages/([^"]+)"', r'href="./pages/\1"', content)
            # Replace href="/index.html" with href="./index.html"
            content = re.sub(r'href="/index.html"', r'href="./index.html"', content)
            
        with open(filepath, "w", encoding="utf-8") as file:
            file.write(content)
            
print("Fix applied.")
