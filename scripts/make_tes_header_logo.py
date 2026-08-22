from pathlib import Path

from PIL import Image, ImageChops

source = Path("/home/ubuntu/webdev-static-assets/tes/client-original/tes-client-original-logo.png")
destination = Path("/home/ubuntu/webdev-static-assets/tes/brand/tes-header-icon.webp")

image = Image.open(source).convert("RGBA")
pixels = image.load()

for y in range(image.height):
    for x in range(image.width):
        red, green, blue, alpha = pixels[x, y]
        if red > 244 and green > 244 and blue > 244:
            pixels[x, y] = (red, green, blue, 0)

alpha = image.getchannel("A")
bounds = alpha.getbbox() or (0, 0, image.width, image.height)

cropped = image.crop(bounds)
cropped.thumbnail((192, 192), Image.Resampling.LANCZOS)
destination.parent.mkdir(parents=True, exist_ok=True)
cropped.save(destination, "WEBP", quality=90, method=6)

print(f"source={image.size} bounds={bounds} output={cropped.size} path={destination}")
