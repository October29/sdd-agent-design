#!/bin/bash
# setup.sh - Professional Installation Script for SDD-Agent-Design
# This script ensures a secure and complete setup of the workspace.

set -e

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

echo -e "${BLUE}Starting SDD-Agent-Design project installation...${NC}"

# 1. Dependency Checks
echo -e "${BLUE}Checking system dependencies...${NC}"
check_dep() {
    if ! command -v $1 >/dev/null 2>&1; then
        echo -e "${RED}$1 is required but not installed. Aborting.${NC}"
        exit 1
    fi
}

check_dep node
check_dep npm
check_dep python3

check_opt() {
    if ! command -v $1 >/dev/null 2>&1; then
        echo -e "${YELLOW}Note: $1 is not installed. Some features may be limited.${NC}"
    fi
}

check_opt blender
check_opt ffmpeg
check_opt git

# 2. Folder Structure
echo -e "${BLUE}Ensuring project structure...${NC}"
mkdir -p artifacts/html
mkdir -p artifacts/3d
mkdir -p docs/assets
mkdir -p screens/archive
mkdir -p openspec/specs
mkdir -p openspec/changes/archive

# 3. Environment Variables
echo -e "${BLUE}Setting up environment variables...${NC}"
if [ ! -f .env ]; then
    if [ -f .env.example ]; then
        cp .env.example .env
        echo -e "${GREEN}Created .env from .env.example.${NC}"
    else
        cat > .env << EOF
# Stitch AI API Key
STITCH_API_KEY=
# Figma Access Token
FIGMA_API_KEY=
# HuggingFace Token
HF_TOKEN=
# OpenRouter API Key (Optional)
OPENROUTER_API_KEY=
EOF
        echo -e "${YELLOW}Created template .env file. Please fill in your API keys.${NC}"
    fi
else
    echo -e "${GREEN}.env file already exists.${NC}"
fi

# Validate .env has actual keys (not empty)
if grep -qE '^(STITCH_API_KEY|FIGMA_API_KEY|HF_TOKEN)=$' .env 2>/dev/null; then
    echo -e "${YELLOW}Warning: Some API keys in .env are empty. Edit .env before using SDD flows.${NC}"
fi

# 4. Node.js Dependencies
echo -e "${BLUE}Installing Node.js dependencies...${NC}"

echo "  Installing root dependencies..."
npm install

for dir in *-mcp-server; do
    if [ -d "$dir" ] && [ -f "$dir/package.json" ]; then
        echo "  Installing dependencies in $dir..."
        (cd "$dir" && npm install)
    fi
done

# 5. Python Virtual Environment
echo -e "${BLUE}Setting up Python virtual environment...${NC}"
if [ -d ".venv" ]; then
    echo "  Existing .venv found. Refreshing environment..."
else
    python3 -m venv .venv
fi

source .venv/bin/activate
pip install --upgrade pip --quiet

if [ -f "requirements.txt" ]; then
    echo "  Installing Python requirements..."
    pip install -r requirements.txt --quiet
else
    echo "  Installing basic Python utilities..."
    pip install huggingface_hub python-dotenv --quiet
fi
deactivate

# 6. Permissions
echo -e "${BLUE}Setting permissions...${NC}"
chmod +x sdd-auto
if [ -d "scripts" ]; then
    find scripts -name "*.sh" -exec chmod +x {} +
fi

# 7. Validate SDD Structure
echo -e "${BLUE}Validating SDD structure...${NC}"
if [ ! -f openspec/config.yaml ]; then
    echo -e "${YELLOW}openspec/config.yaml not found. Run ./sdd-init or create it manually.${NC}"
else
    echo -e "${GREEN}SDD structure validated.${NC}"
fi

# 8. Final Health Check
echo -e "${BLUE}Performing final health check...${NC}"
if [ -f "sdd-auto" ]; then
    echo -e "${GREEN}sdd-auto is ready.${NC}"
else
    echo -e "${RED}sdd-auto is missing!${NC}"
fi

echo -e "\n${GREEN}Installation complete!${NC}"
echo -e "Use ${YELLOW}./sdd-auto${NC} to launch a new SDD flow."
echo -e "Use ${YELLOW}./scripts/wake-mcps.sh${NC} to validate local MCP servers."
echo -e "Edit ${YELLOW}.env${NC} with your API keys before running SDD flows."

# Optional components info
echo ""
echo -e "${BLUE}Optional components:${NC}"
echo -e "  DOM Bridge CLI: Run ${YELLOW}bash dom-bridge-cli/install.sh${NC} (requires sudo)"
echo -e "  Blender 3D: See ${YELLOW}tools/blender/SETUP.md${NC} for addon setup"
echo -e "  Skill Registry: Run ${YELLOW}opencode skill-registry${NC} to update"
