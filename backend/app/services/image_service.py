import io

import numpy as np
from PIL import Image, UnidentifiedImageError

ALLOWED = {"image/jpeg", "image/png", "image/webp"}
MEAN = np.array([0.485, 0.456, 0.406], dtype=np.float32)
STD = np.array([0.229, 0.224, 0.225], dtype=np.float32)


class InvalidImage(ValueError):
    pass


def load_image(data: bytes, content_type: str | None, max_mb: int) -> Image.Image:
    if content_type not in ALLOWED:
        raise InvalidImage("Unsupported file type. Use JPG, PNG or WEBP.")
    if len(data) > max_mb * 1024 * 1024:
        raise InvalidImage(f"Image is larger than {max_mb} MB.")
    try:
        Image.open(io.BytesIO(data)).verify()
        return Image.open(io.BytesIO(data)).convert("RGB")
    except (UnidentifiedImageError, OSError):
        raise InvalidImage("The file is not a readable image.")


def preprocess(img: Image.Image, size: int) -> np.ndarray:
    """Resize + ImageNet normalisation -> float32 array (1, 3, H, W).
    Edit here if your model was trained with different preprocessing."""
    arr = np.asarray(img.resize((size, size)), dtype=np.float32) / 255.0
    arr = (arr - MEAN) / STD
    return np.transpose(arr, (2, 0, 1))[None, ...].astype(np.float32)
