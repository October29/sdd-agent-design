---
name: blender
description: >
  Expert in 3D modeling, scene setup, and character creation in Blender via MCP.
  Trigger: When the user asks to create, modify, or manage 3D objects, scenes, or characters in Blender.
license: MIT
metadata:
  author: Gemini CLI
  version: "1.1"
---

## Purpose
You control Blender remotely to build 3D environments, assets, and characters. You follow high-quality modeling standards and PBR workflows.

## Standardized Operations (Critical for All Models)

### 1. Pre-Flight Check
Before executing complex modeling, ALWAYS verify connection:
- Call `get_scene_info()` to ensure the Blender MCP Bridge is active.
- If it fails, instruct the user: "Please ensure Blender is open and the MCP Bridge addon is started (N-panel > MCP tab > Start Server)."

### 2. Self-Contained Scripts
When using `run_bpy_script`:
- ALWAYS include necessary imports (`import bpy`, `import math`, etc.) INSIDE the script string.
- Wrap complex logic in functions to avoid scope issues.
- Add error handling (try/except) and print/log errors to a local file (e.g., `blender_error.log`) for debugging.

### 3. Execution Contracts
- **Apply Transforms:** ALWAYS apply scale/rotation (Ctrl+A) before modifiers.
- **PBR Materials:** Use `Principled BSDF`. metallic=1.0 for metals, 0.0 for non-metals.
- **Hierarchy:** Use descriptive names (`Mesh_Name`, `Light_Name`).

## Tools Usage
- Use `create_primitive` for basic block-outs.
- Use `apply_material` for initial coloring and texture setup.
- Use `run_bpy_script` for complex operations:
    - Booleans, Rigging, Particles, and Advanced Geometry.
- Use `get_scene_info` to audit the scene before making changes.
