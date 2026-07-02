import os
import sys
import threading
from fastapi.staticfiles import StaticFiles

# Determine the base directory
if getattr(sys, 'frozen', False):
    # Running as PyInstaller bundle
    BASE_DIR = sys._MEIPASS
else:
    # Running as standard Python script
    BASE_DIR = os.path.dirname(os.path.abspath(__file__))

# Add the backend folder to sys.path so we can import the new FastAPI app
backend_dir = os.path.join(BASE_DIR, "backend")
if backend_dir not in sys.path:
    sys.path.insert(0, backend_dir)

# Import the new fully-featured backend app (from backend/app/main.py)
try:
    from app.main import app  # type: ignore
except ImportError as e:
    print(f"Failed to import backend app: {e}")
    sys.exit(1)

# --- Serve Static Frontend ---
static_dir = os.path.join(BASE_DIR, "frontend", "out")
if getattr(sys, 'frozen', False):
    static_dir = os.path.join(BASE_DIR, "out")

if os.path.exists(static_dir):
    app.mount("/", StaticFiles(directory=static_dir, html=True), name="static")
    print(f"Mounted static frontend at {static_dir}")
else:
    print(f"Warning: Static directory {static_dir} not found. Frontend will not be served.")


def run_server():
    import uvicorn
    # Important: run the imported app instance
    uvicorn.run(app, host="127.0.0.1", port=8000, log_level="info")

if __name__ == "__main__":
    import webview
    
    # Start FastAPI in a background thread
    server_thread = threading.Thread(target=run_server, daemon=True)
    server_thread.start()
    
    # Start PyWebView Window
    webview.create_window('The Morning After - GUI', 'http://127.0.0.1:8000')
    webview.start()