from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", extra="ignore", protected_namespaces=())
    model_path: str = "./model/plant_disease_model.pt"
    classes_path: str = "./model/classes.json"
    class_info_path: str = "./model/class_info.json"  # optional descriptions/care text
    model_framework: str = "torchscript"
    model_name: str = "PlantDiseaseClassifier"
    input_size: int = 224
    max_upload_mb: int = 8
    cors_origins: str = "*"  # comma-separated list; restrict in production


settings = Settings()
