# Repository Guidelines

## Project Structure & Module Organization

`notes/` contains the React and Vite frontend. UI components live in `notes/src/` alongside `App.css` and `index.css`; imported images are in `src/assets/`, and static files are in `public/`. `notes-backend/` contains the FastAPI application (`main.py`), note operations (`note_service.py`), assistant logic (`agent.py`), and model configuration (`llm.py`). SQLite stores notes and chat history in `notes.db`.

## Build, Test, and Development Commands

Run frontend commands from `notes/`:

- `npm ci` installs dependencies from the lockfile.
- `npm run dev` starts the Vite development server.
- `npm run build` creates the production bundle in `dist/`.
- `npm run lint` runs Oxlint; `npm run preview` serves the production build locally.

For the backend, create a Python virtual environment and install `fastapi`, `uvicorn`, `openai`, and `python-dotenv`. From `notes-backend/`, run `uvicorn main:app --reload` so the database is created in the expected directory.

## Coding Style & Naming Conventions

Follow the surrounding code: use two-space indentation in JSX and CSS, and four spaces in Python. Name React components and their files in PascalCase (for example, `NoteCard.jsx`); use camelCase for JavaScript variables and functions, and snake_case for Python functions and modules. Keep components focused and run Oxlint before submitting frontend changes.

## Testing Guidelines

There is currently no committed automated test suite or coverage requirement. For changes, run the frontend lint and build commands and manually exercise affected note and assistant flows with both servers running. When adding tests, place them near the relevant code or in a clearly named test directory and document how to run them.

## Commit & Pull Request Guidelines

Recent commits use short, lowercase, imperative descriptions, such as `implement context management`. Keep commits focused and describe the behavior changed. Pull requests should explain the change and its motivation, list verification performed, link relevant issues, and include screenshots for visible UI changes.

## Configuration

Set `VITE_API_URL` for the frontend and `LLM_PROVIDER` to `deepseek` or `ollama` for the backend. DeepSeek also requires `DEEPSEEK_API_KEY`; Ollama uses the local `qwen3:4b` model. Keep credentials and local database files out of commits.
