from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from dotenv import load_dotenv
from pathlib import Path
import os
import json
from groq import Groq

# ---------- CORS ----------
from fastapi.middleware.cors import CORSMiddleware

# ---------- LOAD ENV ----------
BASE_DIR = Path(__file__).resolve().parent
ENV_PATH = BASE_DIR / ".env"

load_dotenv(ENV_PATH)

api_key = os.getenv("GROQ_API_KEY") or os.getenv("OPENAI_API_KEY")

print("KEY LOADED:", bool(api_key))

if not api_key:
    raise RuntimeError("API key not found in .env")

# ---------- APP ----------
app = FastAPI()

# ✅ CORS FIX (IMPORTANT)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

client = Groq(api_key=api_key)

# ---------- MODEL ----------
class CodeRequest(BaseModel):
    code: str
    language: str

# ---------- ROOT ----------
@app.get("/")
def root():
    return {"message": "Backend is running"}

# ---------- REVIEW ----------
@app.post("/review")
def review_code(request: CodeRequest):

    if not request.code.strip():
        raise HTTPException(status_code=400, detail="Code input is empty")

    try:
        response = client.chat.completions.create(
            model="llama-3.1-8b-instant",
            messages=[
                {
                    "role": "system",
                    "content": "You are a code reviewer. Always return ONLY valid JSON with keys: analysis, improvements, fixed_code."
                },
                {
                    "role": "user",
                    "content": f"""
Analyze the following {request.language} code and return JSON:

{{
  "analysis": "...",
  "improvements": "...",
  "fixed_code": "..."
}}

Code:
{request.code}
"""
                }
            ]
        )

        content = response.choices[0].message.content

        try:
            return json.loads(content)
        except json.JSONDecodeError:
            return {
                "analysis": content,
                "improvements": "Could not parse structured output",
                "fixed_code": request.code
            }

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))