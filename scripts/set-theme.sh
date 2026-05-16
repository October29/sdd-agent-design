#!/bin/bash

THEMES_DIR="docs/design-systems"
TARGET="DESIGN.md"

if [ -z "$1" ]; then
  echo "Uso: ./scripts/set-theme.sh [nombre-del-tema]"
  echo "Temas disponibles:"
  ls "$THEMES_DIR" | sed 's/\.md$//'
  exit 1
fi

THEME_FILE="$THEMES_DIR/$1.md"

if [ -f "$THEME_FILE" ]; then
  cp "$THEME_FILE" "$TARGET"
  echo "✅ Tema '$1' activado correctamente como DESIGN.md"
else
  echo "❌ Error: El tema '$1' no existe en $THEMES_DIR"
  exit 1
fi
