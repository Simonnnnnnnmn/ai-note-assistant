from sentence_transformers import SentenceTransformer

embedder = SentenceTransformer("all-MiniLM-L6-v2")

def get_embeddings(text: list[str]) -> list[list[float]]:
    vectors = embedder.encode(text)
    return vectors.tolist()

def get_embedding(text: str):
    vectors = embedder.encode(text)
    return vectors.tolist()
    