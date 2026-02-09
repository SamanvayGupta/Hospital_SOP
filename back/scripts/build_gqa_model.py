import pandas as pd
import numpy as np
import faiss
import os
from sentence_transformers import SentenceTransformer

df = pd.read_csv("data/synthetic_dataset/sop_qa.csv")
model = SentenceTransformer("all-MiniLM-L6-v2")

grouped = df.groupby(["state", "city", "hospital"])

os.makedirs("models", exist_ok=True)

for (state, city, hospital), group in grouped:
    documents = group["grounded_answer"].tolist()
    embeddings = model.encode(documents, show_progress_bar=False)

    index = faiss.IndexFlatL2(embeddings.shape[1])
    index.add(np.array(embeddings))

    model_name = f"{state}_{city}_{hospital}"
    faiss.write_index(index, f"models/{model_name}.index")
    group.to_pickle(f"models/{model_name}_meta.pkl")

    print(f"Model built for {model_name} | Entries: {len(documents)}")
