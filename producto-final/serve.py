#!/usr/bin/env python3
"""
Servidor local para el Sistema de Dominios
"""

import http.server
import socketserver
import os
import webbrowser

PORT = 8080

class MyHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Cache-Control', 'no-store, no-cache, must-revalidate')
        super().end_headers()

os.chdir(os.path.dirname(os.path.abspath(__file__)))

with socketserver.TCPServer(("", PORT), MyHTTPRequestHandler) as httpd:
    print(f"\n🚀 Servidor iniciado en http://localhost:{PORT}")
    print("📂 Sirviendo el Producto Final del Sistema de Dominios\n")
    print("Abriendo navegador...")
    
    webbrowser.open(f'http://localhost:{PORT}')
    
    print("\nPresiona Ctrl+C para detener el servidor\n")
    
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\n\n👋 Servidor detenido")
