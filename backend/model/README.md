# Connecting your trained model
Put these files in this folder:
1. `plant_disease_model.pt` – a **TorchScript** classifier (`torch.jit.script/trace(model).save(...)`) taking (1,3,224,224) ImageNet-normalised input and returning logits.
2. `classes.json` – JSON list of class names in the model's output order, e.g. `["Tomato___Early_blight", "Tomato___healthy"]`. The `Plant___Disease` format splits plant and disease automatically.
3. (optional) `class_info.json` – `{"Tomato___Early_blight": {"description": "...", "care": ["..."]}}`. Without it, no description or care text is shown.
Restart the backend. `GET /api/model-status` should report `model_available: true`.
