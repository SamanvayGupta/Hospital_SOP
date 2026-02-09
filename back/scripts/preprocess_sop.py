import os

BASE_RAW = "data/raw_sops"
BASE_PROCESSED = "data/processed_sops"

for state in os.listdir(BASE_RAW):
    state_path = os.path.join(BASE_RAW, state)
    for city in os.listdir(state_path):
        city_path = os.path.join(state_path, city)
        for hospital in os.listdir(city_path):
            hospital_path = os.path.join(city_path, hospital)
            sop_file = os.path.join(hospital_path, "sop.txt")

            if not os.path.exists(sop_file):
                continue

            with open(sop_file, "r", encoding="utf-8") as f:
                text = f.read()

            chunks = [c.strip() for c in text.split("\n\n") if c.strip()]

            out_dir = os.path.join(BASE_PROCESSED, state, city, hospital)
            os.makedirs(out_dir, exist_ok=True)

            out_file = os.path.join(out_dir, "sop_chunks.txt")
            with open(out_file, "w", encoding="utf-8") as f:
                for chunk in chunks:
                    f.write(chunk + "\n---\n")

            print(f"Processed SOP for {state}/{city}/{hospital} | Chunks: {len(chunks)}")
