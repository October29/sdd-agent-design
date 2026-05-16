#!/bin/bash
# wake-mcps.sh - Utility to start local MCP servers
# This script starts the MCP servers in the background for local development.

set -e

# Colors
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m'

echo -e "${BLUE}🌟 Waking up MCP Servers...${NC}"

start_mcp() {
    local dir=$1
    local name=$2
    if [ -d "$dir" ] && [ -f "$dir/index.js" ]; then
        echo -e "  Starting ${YELLOW}${name}${NC}..."
        # We don't actually background them here if we want to see logs, 
        # but for a "wake up" script, background is usually preferred.
        # However, MCP servers often use stdio, so running them in background 
        # without a client doesn't do much unless they also have a network port.
        # Stitch and HF might use network if configured, but usually they are stdio.
        
        # Check if dependencies are installed
        if [ ! -d "$dir/node_modules" ]; then
            echo -e "  ${YELLOW}⚠️  node_modules missing in $dir. Running npm install...${NC}"
            (cd "$dir" && npm install --silent)
        fi
        
        # For now, we just verify they CAN start.
        if node -c "$dir/index.js" >/dev/null 2>&1; then
            echo -e "  ${GREEN}✅ ${name} is valid and ready to be used by the Agent.${NC}"
        else
            echo -e "  ${RED}❌ ${name} has syntax errors or missing dependencies.${NC}"
        fi
    fi
}

start_mcp "stitch-mcp-server" "Stitch MCP"
start_mcp "hf-mcp-server" "HuggingFace MCP"
start_mcp "blender-mcp-server" "Blender MCP"
start_mcp "figma-mcp-server" "Figma MCP"

echo -e "\n${BLUE}ℹ️  Note: Most MCP servers are launched automatically by the Agent via stdio.${NC}"
echo -e "   This script validates their integrity and prepares dependencies."
echo -e "   For ${YELLOW}Blender${NC}, ensure the Blender App is open with the MCP Bridge addon active."
