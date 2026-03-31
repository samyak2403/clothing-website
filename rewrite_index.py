import re

with open('src/index.html', 'r', encoding='utf-8') as f:
    html = f.read()

start_marker = '<div class="shop-grid" style="margin-top: 2rem">'

# We want to find the shop-grid in index.html (there is only one instance of this exact marker)
parts = html.split(start_marker)
if len(parts) == 2:
    end_parts = parts[1].split('</section>')
    # take all but the first part
    rest = '</section>'.join(end_parts[1:])
    
    new_html = parts[0] + '<div id="live-store-feed-home" class="shop-grid" style="margin-top: 2rem">\n            <!-- Live Products Loaded Here -->\n          </div>\n        </div>\n      </section>' + rest
    
    with open('src/index.html', 'w', encoding='utf-8') as f:
        f.write(new_html)
    print("Success")
else:
    print(f"Could not find marker. Parts found: {len(parts)}")
