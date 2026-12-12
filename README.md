# My Notes

My Notes is a full-stack note-taking application with an AI assistant. It combines a React interface and a Python API with SQLite storage, and lets users ask an assistant to search, create, or delete notes using natural language.

## Features

- Create, view, delete, and clear notes stored in SQLite.
- Summarize a note using the configured language model.
- Chat with an assistant that can call tools to search notes by keyword, create notes, and delete notes by ID.
- Use either DeepSeek or a locally hosted Ollama model for model requests.

## Technology stack

| Layer | Technologies | Purpose |
| --- | --- | --- |
| Frontend | React, JavaScript, Vite, CSS | Interactive note and chat interface |
| Backend | Python, FastAPI, Pydantic | HTTP endpoints and validation of assistant tool arguments |
| Storage | SQLite | Persistent notes and conversation history |
| AI | OpenAI Python client, DeepSeek or Ollama | Summaries and assistant responses using an OpenAI-compatible API |

## How it works

The React client sends HTTP requests to the FastAPI backend. The backend reads and writes notes in SQLite and sends summary and chat requests to the configured model. For assistant requests, the backend provides tools for keyword search, creation, and deletion; it validates tool arguments with Pydantic before executing them. The assistant includes up to ten previous conversation exchanges as context and limits each request to ten tool-calling rounds.

## Run locally

### Prerequisites

- Node.js and npm compatible with the versions of Vite in `notes/package-lock.json` (Node.js 20.19+ or 22.12+).
- Python 3 and pip.
- A DeepSeek API key, or Ollama running locally with the `qwen3:4b` model available.

### Backend

From the repository root, set up a virtual environment and install the backend dependencies:

```sh
cd notes-backend
python3 -m venv .venv
source .venv/bin/activate
python -m pip install fastapi uvicorn openai python-dotenv
```

Create `notes-backend/.env` for one of the following providers:

```dotenv
# DeepSeek
LLM_PROVIDER=deepseek
DEEPSEEK_API_KEY=your_api_key
```

For Ollama, set `LLM_PROVIDER=ollama` and make sure the Ollama server is listening at `http://localhost:11434` with `qwen3:4b` installed. The current backend also initializes a DeepSeek client even in Ollama mode, so set `DEEPSEEK_API_KEY` to a nonempty placeholder in that mode.

Start the API from `notes-backend/`:

```sh
uvicorn main:app --reload
```

The API runs at `http://localhost:8000` by default. Starting it from this directory ensures that all database operations use the same `notes.db` file; the application creates its tables on startup.

### Frontend

In another terminal, create `notes/.env` with the API address:

```dotenv
VITE_API_URL=http://localhost:8000
```

Then install dependencies and start Vite:

```sh
cd notes
npm ci
npm run dev
```

Open `http://localhost:5173`. The backend currently allows requests from this development origin.

## Project structure

```text
notes/                 React frontend
  src/                 Components, styles, and imported assets
  public/              Static assets
notes-backend/         FastAPI application and SQLite database
  main.py              API endpoints and database initialization
  agent.py             Assistant tool calling and conversation history
  note_service.py      Note database operations
  llm.py               Model provider configuration
```

## Checks

From `notes/`, run `npm run lint` to check the frontend with Oxlint and `npm run build` to create a production bundle. The repository does not currently include a committed automated test suite; manually exercise the note and assistant flows when making changes.
