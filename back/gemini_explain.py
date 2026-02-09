import os
from google import genai

# Explicitly read API key from environment
API_KEY = os.getenv("GEMINI_API_KEY")

if not API_KEY:
    raise RuntimeError("GEMINI_API_KEY is not set")

client = genai.Client(api_key=API_KEY)

def explain_sop(sop_text: str) -> str:
    """
    Uses Gemini ONLY to explain the SOP.
    SOP remains the source of truth.
    """

    prompt = f"""
Summarise the following hospital SOP in one-line,
very short-easy-to-understand language for hospital staff.

Rules:
- Do NOT add new steps
- Do NOT change meaning
- Keep it concise (2-3 points only)

SOP:
{sop_text}
"""

    response = client.models.generate_content(
        model="gemini-2.5-flash",
        contents=prompt
    )

    return response.text.strip()
