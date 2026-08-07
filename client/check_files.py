import os

base = r"c:\Users\ishwa\OneDrive\Attachments\Documents\Pictures\Desktop\INTERVIEW IQ\client\src\components\layout"

files_to_check = ["Navbar.tsx", "Footer.tsx", "Testimonials.tsx", "CTA.tsx"]

for fname in files_to_check:
    path = os.path.join(base, fname)
    with open(path, "r", encoding="utf-8") as f:
        content = f.read()
    lines = content.split("\n")
    print(f"=== {fname} ({len(lines)} lines) ===")
    # Count opening and closing tags
    opens = content.count("<div") - content.count("</div")
    print(f"  <div count: {content.count('<div')}")
    print(f"  </div> count: {content.count('</div>')}")
    print(f"  <header count: {content.count('<header')}")
    print(f"  </header> count: {content.count('</header>')}")
    print(f"  <footer count: {content.count('<footer')}")
    print(f"  </footer> count: {content.count('</footer>')}")
    # Show last 5 lines
    for i, line in enumerate(lines[-8:], max(0, len(lines)-7)):
        print(f"  L{i+1}: {line}")
    print()
