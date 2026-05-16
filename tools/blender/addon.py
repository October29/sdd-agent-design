bl_info = {
    "name": "Gemini Blender MCP Bridge",
    "blender": (3, 0, 0),
    "category": "Interface",
    "description": "TCP Socket Server for remote AI control (Gemini CLI MCP)",
    "author": "Gemini CLI",
    "version": (1, 0, 0),
}

import bpy
import socket
import threading
import json
import traceback

class MCP_OT_StartServer(bpy.types.Operator):
    bl_idname = "mcp.start_server"
    bl_label = "Start MCP Server"
    
    def execute(self, context):
        MCP_ServerManager.start()
        return {'FINISHED'}

class MCP_OT_StopServer(bpy.types.Operator):
    bl_idname = "mcp.stop_server"
    bl_label = "Stop MCP Server"
    
    def execute(self, context):
        MCP_ServerManager.stop()
        return {'FINISHED'}

class MCP_PT_Panel(bpy.types.Panel):
    bl_label = "Blender MCP"
    bl_idname = "MCP_PT_Panel"
    bl_space_type = 'VIEW_3D'
    bl_region_type = 'UI'
    bl_category = 'MCP'

    def draw(self, context):
        layout = self.layout
        if MCP_ServerManager.is_running:
            layout.label(text="Status: RUNNING", icon='CHECKMARK')
            layout.label(text=f"Host: {MCP_ServerManager.host}")
            layout.label(text=f"Port: {MCP_ServerManager.port}")
            layout.operator("mcp.stop_server", icon='CANCEL')
        else:
            layout.label(text="Status: STOPPED", icon='X')
            layout.operator("mcp.start_server", icon='PLAY')

class MCP_ServerManager:
    server_thread = None
    is_running = False
    host = 'localhost'
    port = 2992
    _stop_event = threading.Event()

    @classmethod
    def start(cls):
        if cls.is_running: return
        cls._stop_event.clear()
        cls.server_thread = threading.Thread(target=cls.run_server, daemon=True)
        cls.server_thread.start()
        cls.is_running = True
        print(f"Blender MCP Server started on {cls.host}:{cls.port}")

    @classmethod
    def stop(cls):
        cls._stop_event.set()
        # Dummy connection to unblock accept()
        try:
            with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
                s.settimeout(0.1)
                s.connect((cls.host, cls.port))
        except: pass
        cls.is_running = False
        print("Blender MCP Server stopped")

    @classmethod
    def run_server(cls):
        with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
            s.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
            s.bind((cls.host, cls.port))
            s.listen(1)
            s.settimeout(1.0)
            
            while not cls._stop_event.is_set():
                try:
                    conn, addr = s.accept()
                    data = conn.recv(65536).decode('utf-8')
                    if not data:
                        conn.close()
                        continue
                    
                    # Execute in main thread and pass connection
                    bpy.app.timers.register(lambda d=data, c=conn: cls.execute_code(d, c))
                except socket.timeout:
                    continue
                except Exception as e:
                    if not cls._stop_event.is_set():
                        print(f"MCP Server Error: {e}")

    @classmethod
    def execute_code(cls, data, conn):
        try:
            # We wrap the code to capture output
            local_vars = {}
            exec(data, globals(), local_vars)
            response = {"status": "success", "message": "Executed successfully"}
            if "result" in local_vars:
                response["result"] = str(local_vars["result"])
        except Exception as e:
            response = {"status": "error", "message": str(e), "traceback": traceback.format_exc()}
        
        try:
            conn.sendall(json.dumps(response).encode('utf-8'))
        except: pass
        finally:
            try:
                conn.close()
            except: pass
        return None # Timer only runs once
        
        elif tool_name == "render_and_capture":
    import tempfile, base64, os
    tmp = tempfile.mktemp(suffix=".png")
    bpy.context.scene.render.filepath = tmp
    bpy.ops.render.render(write_still=True)
    with open(tmp, "rb") as f:
        img_b64 = base64.b64encode(f.read()).decode()
    os.remove(tmp)
    result = {"status": "success", "image_base64": img_b64}

classes = (MCP_OT_StartServer, MCP_OT_StopServer, MCP_PT_Panel)

def register():
    for cls in classes:
        bpy.utils.register_class(cls)

def unregister():
    MCP_ServerManager.stop()
    for cls in reversed(classes):
        bpy.utils.utils.unregister_class(cls)

if __name__ == "__main__":
    register()
