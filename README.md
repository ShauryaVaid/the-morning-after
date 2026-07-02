# The Morning After

A fast, dynamic application with a Next.js frontend and a FastAPI backend connected to Cognee Cloud Memory.

## Getting Started

- The backend is run via `main.py` (which also serves the static frontend files and opens a PyWebView window).
- Environment variables should be stored in the `.env` file in the root directory.
- For development, you can find the frontend code in the `frontend` directory and remaining backend utilities in `backend`.

### Running the Application

1. Make sure to install python dependencies (e.g., from `backend/requirements.txt`).
2. Build the frontend (if not already built in `frontend/out`).
3. Run `python main.py` in the root directory.
