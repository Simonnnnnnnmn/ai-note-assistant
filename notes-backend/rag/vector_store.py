import chromadb

from .chunking import chunk_document
from .embeddings import get_embeddings, get_embedding

client = chromadb.PersistentClient(path="./chroma_data")

collection = client.get_or_create_collection(
    name="notes_collection",
    embedding_function=None,
    configuration={
        "hnsw": {
            "space": "cosine"
        }
    }
)

def index_note(note: str, note_id: int):
    if not note:
        raise ValueError("Note cannot be an empty string")
    
    chunks = chunk_document(note)

    embedding = get_embeddings(chunks)

    collection.add(
    ids = [f"{note_id}_{i}" for i in range(len(chunks))],
    documents=chunks,
    embeddings=embedding,
    metadatas=[
        {"source": note_id} for chunk in chunks
    ]
)

def delete_note_chroma(note_id: int):
    collection.delete(where={"source": note_id})

def clear_notes():
    while True:
        result = collection.get(
            limit=500,
            include=[]
        )

        ids = result["ids"]

        if not ids:
            break;

        collection.delete(ids=ids)


def search_embedding(text: str, top_k: int):
    if collection.count() == 0:
        return None
    
    vector = get_embedding(text)
    results = collection.query(
        query_embeddings=vector,
        n_results = min(collection.count(), top_k),
        include = ["metadatas", "documents"]
    )

    return results