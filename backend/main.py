from fastapi import FastAPI
from pydantic import BaseModel
from groq import Groq
from dotenv import load_dotenv
import os
from fastapi.middleware.cors import CORSMiddleware

load_dotenv(dotenv_path="backend/.env")

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 🔥 GROQ CLIENT
client = Groq(api_key=os.getenv("OPENAI_API_KEY"))

class CodeRequest(BaseModel):
    code: str
    language: str

@app.get("/")
def home():
    return {"message": "Backend is running 🚀"}

@app.post("/review")
def review_code(data: CodeRequest):
    try:
        prompt = f"""
You are a strict code reviewer.

1. Check if code matches language: {data.language}
2. If NOT → say "❌ Language mismatch detected"
3. Then give:
   - Issues
   - Improvements
   - Correct code

Code:
{data.code}
"""

    
        response = client.chat.completions.create(
    model="llama-3.1-8b-instant",
    messages=[{"role": "user", "content": prompt}]
)

        result = response.choices[0].message.content

        return {
            "analysis": result,
            "improvements": result,
            "fixed_code": result
        }

    except Exception as e:
        return {"error": str(e)}