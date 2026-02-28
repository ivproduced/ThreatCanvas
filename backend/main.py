from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from agent import analyze_system
import uvicorn

app = FastAPI(title="ThreatCanvas API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class AnalyzeRequest(BaseModel):
    description: str
    context: str = ""  # optional extra context (compliance framework, industry, etc.)

class UpdateGraphRequest(BaseModel):
    threat_model: dict
    change_description: str  # e.g. "add a Redis cache between API and DB"

@app.get("/health")
def health():
    return {"status": "ok"}

@app.post("/api/analyze")
async def analyze(req: AnalyzeRequest):
    try:
        result = await analyze_system(req.description, req.context)
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/update")
async def update_graph(req: UpdateGraphRequest):
    """Re-analyze after user makes manual changes to the graph"""
    try:
        from agent import update_threat_model
        result = await update_threat_model(req.threat_model, req.change_description)
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
