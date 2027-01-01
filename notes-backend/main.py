from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from openai import OpenAI
from agent import chat
import os
from rag.vector_store import delete_note_chroma, index_note
from llm import send_messages
from contextlib import closing
import sqlite3
from database import (
    add_note, delete_notes, keyword_search, retrive_conversations, retrieve_messages
)

from dotenv import load_dotenv
load_dotenv()

def initialize_notes_db(name: str = "notes.db"):
    conn = sqlite3.connect("notes.db")
    conn.execute("PRAGMA foreign_keys = ON")

    conn.execute("""
        CREATE TABLE IF NOT EXISTS conversations (
        conversation_id INTEGER PRIMARY KEY,
        title TEXT NOT NULL,
        summary TEXT NOT NULL,
        created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
        updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
        )
        """)

    conn.execute("""
CREATE TABLE IF NOT EXISTS messages (
chat_id INTEGER PRIMARY KEY,
conversation_id INTEGER NOT NULL REFERENCES conversations(conversation_id) 
    ON DELETE CASCADE ,
user_msg TEXT NOT NULL,
assistant_msg TEXT NOT NULL
)
""")
    conn.execute("""
CREATE TABLE IF NOT EXISTS notes (
id INTEGER PRIMARY KEY,
content TEXT NOT NULL
)
""")


    conn.commit()
    conn.close()



class NoteContent(BaseModel):
    content: str

class ChatContent(BaseModel):
    message: str

app = FastAPI()
initialize_notes_db()


origins = [
    "http://localhost:5173",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/notes")
def get_notes():
    conn = sqlite3.connect("notes.db")
    cursor = conn.execute("SELECT * FROM notes ORDER BY id;")
    data = cursor.fetchall()
    conn.close()

    return [{"id": dataum[0], "content": dataum[1]} for dataum in data]

@app.post("/notes")
def add_notes(note: NoteContent):
    return add_note(note.content)


@app.delete('/notes')
def clear_notes():
    conn = sqlite3.connect("notes.db")
    conn.execute("DELETE FROM notes;")
    conn.commit()
    conn.close()
    return {"message": "successful delete"}

@app.delete('/notes/{id}')
def delete_note(id:int):
    delete_notes(id)
    delete_note_chroma(id)
    return {"message": f"Delete note {id} successfully"}

@app.post("/notes/summary")
def summarize(note: NoteContent):
    client = OpenAI(
        api_key=os.environ.get('DEEPSEEK_API_KEY'),
        base_url="https://api.deepseek.com",
    )

    response = send_messages(
        [
            {"role": "system", "content": "You are a helpful assistant. You should summarize the provided content"},
            {"role": "user", "content": note.content},
        ]
    )

    return {"content": response.choices[0].message.content}

@app.post("/assistant")
def letsChat(content: ChatContent):
    return {"content": chat(content.message)}

@app.get("/conversations")
def get_conversations():
    return retrive_conversations()

@app.get("/messages/{id}")
def get_messages(id: int):
    return retrieve_messages(id)
