from fastapi import FastAPI
from pydantic import BaseModel
from openai import OpenAI
from dotenv import load_dotenv
import os

# Load environment variables
load_dotenv(dotenv_path="backend/.env")

app = FastAPI()

# Get API key
api_key = os.getenv("OPENAI_API_KEY")

# Debug (check key load ho rahi ya nahi)
print("API KEY:", api_key)

client = OpenAI(api_key=api_key)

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
You are a professional code reviewer.

Analyze the following {data.language} code and provide:
1. Issues
2. Improvements
3. Optimized code

Code:
{data.code}
"""

        response = client.chat.completions.create(
            model="gpt-4o-mini",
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