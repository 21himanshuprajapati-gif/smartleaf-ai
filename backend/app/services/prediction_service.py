import json
import logging
from pathlib import Path

import numpy as np

from app.core.config import settings
from app.services.image_service import preprocess

log = logging.getLogger("smartleaf")


class PredictionService:
    """Loads a trained model once. The API stays up when the model is missing."""

    def __init__(self) -> None:
        self.model = None
        self.classes: list[str] = []
        self.info: dict = {}
        self.error: str | None = None
        self.load()

    def load(self) -> None:
        self.model, self.error = None, None
        path = Path(settings.model_path)
        if not path.exists():
            self.error = f"Model file not found at {path}."
            log.warning(self.error)
            return
        try:
            self.classes = json.loads(Path(settings.classes_path).read_text())
            if Path(settings.class_info_path).exists():
                self.info = json.loads(Path(settings.class_info_path).read_text())
            if settings.model_framework == "torchscript":
                import torch

                self.model = torch.jit.load(str(path), map_location="cpu").eval()
            else:  # add other frameworks (onnx, tensorflow...) here
                raise NotImplementedError(f"Framework '{settings.model_framework}' is not implemented.")
            log.info("Model loaded: %s (%d classes)", path, len(self.classes))
        except Exception as e:  # noqa: BLE001
            self.model, self.error = None, f"Model failed to load: {e}"
            log.exception(self.error)

    @property
    def available(self) -> bool:
        return self.model is not None

    def predict(self, img) -> dict:
        import torch

        x = torch.from_numpy(preprocess(img, settings.input_size))
        with torch.no_grad():
            probs = torch.softmax(self.model(x)[0], dim=0).numpy()
        idx = int(np.argmax(probs))
        label = self.classes[idx]
        has_plant = "___" in label
        plant, _, disease = label.partition("___")  # "Tomato___Early_blight"
        disease = (disease if has_plant else label).replace("_", " ").strip()
        meta = self.info.get(label, {})
        return {
            "success": True,
            "plant": plant.replace("_", " ").strip() if has_plant else None,
            "disease": disease,
            "confidence": float(probs[idx]),
            "healthy": "healthy" in label.lower(),
            "description": meta.get("description"),
            "care_recommendations": meta.get("care", []),
            "model_name": settings.model_name,
            "model_available": True,
        }


service = PredictionService()
