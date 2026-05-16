#!/bin/bash

# DOM Bridge CLI Installer
# Sets up directories, moves files and configures systemd service

echo "🚀 Installing DOM Bridge CLI..."

# 1. Setup directories
mkdir -p "$HOME/.bridge/history"
mkdir -p "$HOME/dom-bridge-cli"

# 2. Copy project files to home (as a persistent location)
# If we are inside the project dir, copy everything to home
cp -r ./* "$HOME/dom-bridge-cli/"

# 3. Install CLI wrappers to /usr/local/bin
echo "🔧 Installing CLI wrappers to /usr/local/bin (sudo required)..."
# We use the files from the current directory to be sure
sudo cp "./cli/bridge-gemini" /usr/local/bin/bridge-gemini
sudo cp "./cli/bridge-code" /usr/local/bin/bridge-code
sudo cp "./cli/bridge-popup" /usr/local/bin/bridge-popup
sudo cp "./cli/bridge-clip" /usr/local/bin/bridge-clip
sudo cp "./cli/bridge-ask" /usr/local/bin/bridge-ask
sudo chmod +x /usr/local/bin/bridge-gemini
sudo chmod +x /usr/local/bin/bridge-code
sudo chmod +x /usr/local/bin/bridge-popup
sudo chmod +x /usr/local/bin/bridge-clip
sudo chmod +x /usr/local/bin/bridge-ask

# 4. Configure systemd user service
echo "⚙️ Configuring systemd service..."
mkdir -p "$HOME/.config/systemd/user/"
cp "$HOME/dom-bridge-cli/server/dom-bridge.service" "$HOME/.config/systemd/user/"

# Critical: Import environment variables to systemd user session
systemctl --user import-environment WAYLAND_DISPLAY DISPLAY XDG_RUNTIME_DIR

systemctl --user daemon-reload
systemctl --user enable --now dom-bridge.service

# 5. Configure WM rules (Hyprland Lua)
if [ -f "$HOME/.config/hypr/hyprland.lua" ]; then
    echo "🪟 Configuring Hyprland window rules..."
    if ! grep -q "dom-bridge-pop" "$HOME/.config/hypr/hyprland.lua"; then
        echo 'o.window("dom-bridge-pop", { float = true, center = true, size = { 800, 500 } })' >> "$HOME/.config/hypr/hyprland.lua"
        hyprctl reload
    fi
fi

echo "✅ Installation complete!"
echo ""
echo "V3 Floating Experience activated:"
echo "1. Refresh Firefox extension in about:debugging."
echo "2. Press Alt+Shift+C in Firefox."
echo "3. A floating terminal will appear with the IA response!"
