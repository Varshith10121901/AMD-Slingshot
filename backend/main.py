from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from pydantic import BaseModel
from typing import List, Optional
from gemini_service import analyze_food
import os

app = FastAPI(title="Eat Healthy AI Backend")

# Enable CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Get the path to the parent directory (AMD Slingshot)
FRONTEND_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))

# Serve the main index.html on the root path
@app.get("/")
def serve_index():
    return FileResponse(os.path.join(FRONTEND_DIR, "index.html"))

class UserContext(BaseModel):
    age: int
    conditions: List[str]
    medications: List[str]
    weather_temp: int
    vitals_sugar: int

class AnalysisRequest(BaseModel):
    query: str
    image_base64: Optional[str] = None
    mime_type: Optional[str] = "image/jpeg"
    context: UserContext



@app.post("/api/analyze")
async def analyze_meal(request: AnalysisRequest):
    """
    Endpoint to analyze food input using Google Gemini.
    Takes user health context and food query/image.
    """
    try:
        # Call the Gemini service to get nutrition and risk assessment
        result = await analyze_food(
            query=request.query,
            image=request.image_base64,
            mime_type=request.mime_type,
            context=request.context.dict()
        )
        return {"status": "success", "data": result}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# Mount static files (like app.js, styles.css) last so it doesn't override API routes
app.mount("/", StaticFiles(directory=FRONTEND_DIR), name="static")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
