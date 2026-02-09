import faiss
import pickle
import numpy as np
from sentence_transformers import SentenceTransformer
from gemini_explain import explain_sop


STATE = "Punjab"
CITY = "Jalandhar"
HOSPITAL = "Civil_Hospital"

MODEL_NAME = f"{STATE}_{CITY}_{HOSPITAL}"

model = SentenceTransformer("all-MiniLM-L6-v2")
index = faiss.read_index(f"models/{MODEL_NAME}.index")
df = pickle.load(open(f"models/{MODEL_NAME}_meta.pkl", "rb"))

documents = df["grounded_answer"].tolist()
evidence = df["evidence_section"].tolist()
department = df["department"].tolist()


def ask(query):
    # Convert query to embedding
    query_embedding = model.encode([query])

    # Search top 1 SOP answer
    D, I = index.search(np.array(query_embedding), k=1)

    idx = I[0][0]  # ✅ idx is defined HERE

    print("\n🔹 QUESTION:")
    print(query)

    print("\n✅ OFFICIAL SOP ANSWER:")
    print(documents[idx])

    print("\n📌 DEPARTMENT:")
    print(department[idx])

    print("\n📄 EVIDENCE:")
    print(evidence[idx])

    print("\n🟡 EXPLANATION (For understanding only):")
    try:
        explanation = explain_sop(documents[idx])  # ✅ idx exists
        print(explanation)
    except Exception as e:
        print("❌ Gemini error:", e)
ask("What should be done for chest pain patients?")



