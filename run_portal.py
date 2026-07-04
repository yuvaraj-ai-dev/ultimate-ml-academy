import http.server
import socketserver
import webbrowser
import os
import threading
import sys

PORT = 8000
DIRECTORY = "portal"

class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIRECTORY, **kwargs)

def start_server():
    # Make sure we are in the parent directory of 'portal'
    if not os.path.exists(DIRECTORY):
        print(f"Error: Directory '{DIRECTORY}' not found. Please run this script from the workspace directory.")
        return
        
    with socketserver.TCPServer(("", PORT), Handler) as httpd:
        print(f"Server started at http://localhost:{PORT}")
        print("Press Ctrl+C to stop the server.")
        httpd.serve_forever()

if __name__ == "__main__":
    # Start the server in a separate thread
    server_thread = threading.Thread(target=start_server, daemon=True)
    server_thread.start()
    
    # Open the browser
    print("Opening browser...")
    webbrowser.open(f"http://localhost:{PORT}/index.html")
    
    # Keep the main thread alive to handle KeyboardInterrupt
    try:
        while True:
            # Sleep or wait
            server_thread.join(timeout=1.0)
    except KeyboardInterrupt:
        print("\nStopping server. Goodbye!")
        sys.exit(0)
