import sqlite3
from contextlib import closing
from pathlib import Path

NOTE_PATH = Path.cwd().parent / "notes.db"

def retrive_rolling_summary(conversation_id: int):
    with closing(sqlite3.connect(str(NOTE_PATH))) as conn:
        cursor = conn.execute("""
SELECT summary, last_summarized_id FROM conversations WHERE conversation_id = ?
""", (conversation_id,))

        row = cursor.fetchone()

        return row[0], row[1]

def retrive_recent_conversations(last_summarized_id: int, conversation_id: int):

    with closing(sqlite3.connect(str(NOTE_PATH))) as conn:
        cursor = conn.execute("""
SELECT user_msg, assistant_msg FROM messages WHERE chat_id > ? AND conversation_id = ?
""", (last_summarized_id,conversation_id))

        rows = cursor.fetchall()

        recent_messages = []

        for user_msg, assistant_msg in rows:
            recent_messages.append({
                "role": "user",
                "content": user_msg
            })

            recent_messages.append({
                "role": "assistant",
                "content": assistant_msg
            })

    return recent_messages


    
