from fastapi import FastAPI, Header, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import os
import re

# 🔹 Gemini explanation import
from gemini_explain import explain_sop

# ---------------------------
# App setup
# ---------------------------
app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # local dev
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

API_KEY = "supersecret123"

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

# ---------------------------
# Models
# ---------------------------
class Query(BaseModel):
    state: str
    city: str
    hospital: str
    question: str

# ---------------------------
# Health check
# ---------------------------
@app.get("/")
def root():
    return {"status": "backend running"}

# ---------------------------
# SOP utilities
# ---------------------------
def load_sop_text(state: str, city: str, hospital: str) -> str:
    """
    Robust SOP loader:
    handles spaces / underscores in hospital name
    """

    base_path = os.path.join(
        BASE_DIR,
        "data",
        "raw_sops",
        state,
        city
    )

    candidates = [
        hospital,
        hospital.replace("_", " "),
        hospital.replace(" ", "_"),
    ]

    for name in candidates:
        path = os.path.join(base_path, name, "sop.txt")
        if os.path.exists(path):
            with open(path, "r", encoding="utf-8") as f:
                return f.read()

    raise FileNotFoundError(
        f"SOP not found. Tried folders: {candidates} inside {base_path}"
    )


def retrieve_answer(sop_text: str, question: str):
    """
    SECTION-based grounded retrieval
    """

    pattern = re.compile(
        r"(SECTION\s+\d+[:\-]?.*?)(?=\nSECTION\s+\d+[:\-]?|\Z)",
        re.IGNORECASE | re.DOTALL
    )

    sections = pattern.findall(sop_text)
    question_lower = question.lower()

    best_score = 0
    best_section = None
    best_header = "Unknown Section"

    for block in sections:
        header = block.split("\n", 1)[0].strip()
        body = block.lower()

        score = sum(
            1 for word in question_lower.split()
            if word in body
        )

        if score > best_score:
            best_score = score
            best_section = block.strip()
            best_header = header

    if not best_section:
        return "No relevant SOP section found.", "Unknown Section"

    return best_section, best_header

# ---------------------------
# SOP Query Endpoint
# ---------------------------
@app.post("/ask")
def ask(query: Query, x_api_key: str = Header(None)):
    if x_api_key != API_KEY:
        raise HTTPException(status_code=401, detail="Invalid API Key")

    try:
        # Load SOP
        sop_text = load_sop_text(
            query.state,
            query.city,
            query.hospital
        )

        # Retrieve grounded answer
        answer, section = retrieve_answer(
            sop_text,
            query.question
        )

        # 🔹 Gemini explanation (SAFE LAYER)
        try:
            explanation = explain_sop(answer)
        except Exception:
            explanation = "Explanation unavailable."

        return {
            "answer": answer,
            "department": "Emergency",
            "evidence": section,
            "explanation": explanation
        }

    except FileNotFoundError as e:
        raise HTTPException(status_code=404, detail=str(e))

    except Exception as e:
        print("INTERNAL ERROR:", repr(e))
        raise HTTPException(status_code=500, detail="Internal Server Error")
