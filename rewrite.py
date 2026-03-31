import re

with open('src/pages/shop.html', 'r', encoding='utf-8') as f:
    html = f.read()

start_marker = '<div class="shop-grid">'
end_marker = '</section>'

# We want to find the section containing shop-grid and replace the inside of the shop-grid div
# Since there is only one shop-grid, we can just split the string
parts = html.split(start_marker)
if len(parts) == 2:
    end_parts = parts[1].split('</section>')
    # take all but the first part
    rest = '</section>'.join(end_parts[1:])
    
    new_html = parts[0] + '<div id="live-store-feed" class="shop-grid">\n            <!-- Live Products Loaded Here -->\n          </div>\n        </div>\n      </section>' + rest
    
    with open('src/pages/shop.html', 'w', encoding='utf-8') as f:
        f.write(new_html)
    print("Success")
else:
    print("Could not find shop-grid")
