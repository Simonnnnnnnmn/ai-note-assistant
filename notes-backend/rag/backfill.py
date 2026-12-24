import sqlite3
import chromadb
from pathlib import Path

from rag.vector_store import index_note

NOTES_PATH = Path(__file__).parents[1] / "notes/db"


def backfill():
    with sqlite3.connect(str(NOTES_PATH)) as conn:
        cursor = conn.execute(
            """SELECT * FROM notes"""
        )

        rows = cursor.fetchall()

    for id, content in rows:
        index_note(content, id)
        
if __name__ == "__main__":
    backfill()

