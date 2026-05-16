# Blender MCP Integration Setup

Follow these steps to enable AI control of Blender.

## 1. Prerequisites
- **Blender 3.0+** installed and available in your PATH.
- **Python 3.10+** installed.
- **MCP Python Library**:
  ```bash
  pip install mcp
  ```

## 2. Install Blender Add-on
1. Open **Blender**.
2. Go to `Edit > Preferences > Add-ons`.
3. Click **Install...** and select `tools/blender/addon.py`.
4. Enable the add-on: **Interface: Gemini Blender MCP Bridge**.
5. In the 3D Viewport, press **N** to open the sidebar.
6. Click the **MCP** tab and then **Start MCP Server**.
7. The status should change to **RUNNING**.

## 3. Run the MCP Server
In your terminal, navigate to the project root and run:
```bash
python tools/blender/mcp_server.py
```
Or if you use **uv**:
```bash
uv run tools/blender/mcp_server.py
```

## 4. Usage
Once the server is running and Blender is connected, you can ask the AI agent to:
- "Create a low-poly forest in Blender."
- "Apply a metallic gold material to the selected object."
- "Add a 3-point light setup for a character."
- "Run a script to create a fractal pattern."

## 5. Troubleshooting
- **Port Conflict**: If port 9876 is in use, change it in both `addon.py` and `mcp_server.py`.
- **Connection Refused**: Ensure the MCP server is started *after* the Blender Add-on server is running.
