"""Convert media/screenshots/*.png into 1440x900 WebP cards in public/images/projects."""
import os
from PIL import Image
SRC, DST = "media/screenshots", "public/images/projects"
os.makedirs(DST, exist_ok=True)
for f in sorted(os.listdir(SRC)):
    if not f.endswith(".png"): continue
    im = Image.open(os.path.join(SRC, f)).convert("RGB")
    w, h = im.size
    im = im.crop((0, 0, w, min(h, int(w * 900 / 1440)))).resize((1440, 900), Image.LANCZOS)
    out = os.path.join(DST, f[:-4] + ".webp")
    im.save(out, "WEBP", quality=80, method=6)
    print(out, os.path.getsize(out) // 1024, "KB")
