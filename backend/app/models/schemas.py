from pydantic import BaseModel, ConfigDict, Field


class PredictionResponse(BaseModel):
    model_config = ConfigDict(protected_namespaces=())
    success: bool
    plant: str | None = None
    disease: str
    confidence: float = Field(ge=0, le=1)
    healthy: bool | None = None
    description: str | None = None
    care_recommendations: list[str] = []
    model_name: str
    model_available: bool = True


class ModelStatus(BaseModel):
    model_config = ConfigDict(protected_namespaces=())
    model_available: bool
    model_name: str
    framework: str
    model_path: str
    num_classes: int
    message: str


class ClassesResponse(BaseModel):
    classes: list[str]
