import os
import subprocess
import sys

def main():
    base_dir = os.path.dirname(os.path.abspath(__file__))
    frontend_dir = os.path.join(base_dir, "..", "frontend")
    
    # print("Building frontend...")
    # result = subprocess.run(["npm", "run", "build"], cwd=frontend_dir, shell=True)
    # if result.returncode != 0:
    #     print("Frontend build failed!")
    #     sys.exit(1)
        
    # print("Frontend build successful.")
    
    print("Bundling with PyInstaller...")
    # PyInstaller command
    # We include the 'out' directory from frontend as 'out' inside the executable.
    out_dir_path = os.path.join(frontend_dir, "out")
    
    pyinstaller_args = [
        sys.executable, "-m", "PyInstaller",
        "--noconfirm",
        "--onedir", 
        "--windowed", # No console window (GUI only)
        "--add-data", f"{out_dir_path};out",
        "--name", "app",
        os.path.join(base_dir, "main.py")
    ]
    
    result = subprocess.run(pyinstaller_args, cwd=base_dir, shell=True)
    if result.returncode != 0:
        print("PyInstaller build failed!")
        sys.exit(1)
        
    print("Build complete! Check the 'dist/app' directory for your executable.")

if __name__ == "__main__":
    main()
