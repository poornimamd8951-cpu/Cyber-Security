"""Reads text from a photo or screenshot. Images are processed in memory and never saved."""
import io
import os


def image_to_text(data):
    from PIL import Image, ImageOps
    import pytesseract

    cmd = os.getenv("TESSERACT_CMD")
    if cmd:
        pytesseract.pytesseract.tesseract_cmd = cmd
    img = ImageOps.exif_transpose(Image.open(io.BytesIO(data))).convert("L")
    img.thumbnail((2000, 2000))
    have = set(pytesseract.get_languages(config=""))
    langs = "+".join(l for l in ("eng", "kan", "hin") if l in have) or "eng"
    return pytesseract.image_to_string(img, lang=langs).strip()