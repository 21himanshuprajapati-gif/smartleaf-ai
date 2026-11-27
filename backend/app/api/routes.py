import logging

from fastapi import APIRouter, File, HTTPException, UploadFile

from app.core.config import settings
from app.models.schemas import ClassesResponse, ModelStatus, PredictionResponse
from app.services.image_service import InvalidImage, load_image
from app.services.prediction_service import service

router = APIRouter(prefix="/api")
log = logging.getLogger("smartleaf")


@router.get("/health")
def health():
    return {"status": "ok"}


@router.get("/model-status", response_model=ModelStatus)
def model_status():
    return ModelStatus(
        model_available=service.available,
        model_name=settings.model_name,
        framework=settings.model_framework,
        model_path=settings.model_path,
        num_classes=len(service.classes),
        message="Model ready." if service.available else f"AI model is not connected. {service.error}",
    )


@router.get("/classes", response_model=ClassesResponse)
def classes():
    return ClassesResponse(classes=service.classes)


@router.post("/predict", response_model=PredictionResponse)
async def predict(file: UploadFile = File(...)):
    if not service.available:
        raise HTTPException(503, "AI model is not connected. The backend is running but the model file is missing or failed to load.")
    try:
        img = load_image(await file.read(), file.content_type, settings.max_upload_mb)
    except InvalidImage as e:
        raise HTTPException(400, str(e))
    try:
        return service.predict(img)
    except Exception:  # noqa: BLE001
        log.exception("Inference failed")
        raise HTTPException(500, "Inference failed. Check the backend logs.")
