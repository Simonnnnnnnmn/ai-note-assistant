import sqlite3
from pathlib import Path
from contextlib import closing

DB_PATH = Path(__file__).parent / "notes.db"

def keyword_search(keyword: str):
    with closing(sqlite3.connect(DB_PATH)) as conn:
        conn.row_factory = sqlite3.Row

        cursor = conn.execute("""
SELECT id, content FROM notes
where instr(lower(content), lower(?)) > 0
ORDER BY id;""", (keyword,))

        return [dict(row) for row in cursor.fetchall()]

def add_note(content: str):
    with closing(sqlite3.connect(DB_PATH)) as conn:
        cursor = conn.execute("""
INSERT INTO notes (content) VALUES (?);
        """, (content,))

        note = {
            "id": cursor.lastrowid,
            "content": content
        }

        conn.commit()

        return note

def delete_notes(id: int):
    with closing(sqlite3.connect(DB_PATH)) as conn:
        conn.execute("""
DELETE FROM notes where id = (?);
""", (id,))
        conn.commit()


def retrive_conversations():
    with closing(sqlite3.connect(DB_PATH)) as conn:
        cursor = conn.execute("""
SELECT conversation_id, title FROM conversations ORDER BY
updated_at DESC
""")
        rows = cursor.fetchall()

        conversations = []

        for id, title in rows:
            conversations.append(
                {
                    "id": id,
                    "title": title
                }
            )


    return conversations

def retrieve_messages(conversation_id: int):
    with closing(sqlite3.connect(DB_PATH)) as conn:
        cursor = conn.execute("""
    SELECT chat_id, user_msg, assistant_msg FROM messages
    WHERE conversation_id = ? ORDER BY chat_id ASC
    """, (conversation_id,))
        rows = cursor.fetchall()

        messages = []

        for chat_id, user_msg, assistant_msg in rows:
            messages.append(
                {
                    "id": f"{chat_id}-user",
                    "role": "user",
                    "content": user_msg
                }
            )

            messages.append(
                {
                    "id": f"{chat_id}-assistant",
                    "role": "assistant",
                    "content": assistant_msg
                }
            )


    return messages




    
