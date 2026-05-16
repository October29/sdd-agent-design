#!/bin/bash

# check-a11y.sh: Auditor de accesibilidad WCAG 2.2 para sdd-agent-desing
# Uso: ./scripts/check-a11y.sh [ruta_al_archivo_html_o_directorio]
#
# Ejemplos:
#   ./scripts/check-a11y.sh                            # Detecta target automáticamente
#   ./scripts/check-a11y.sh mi-app/dist/               # Audita directorio de build
#   ./scripts/check-a11y.sh experiments/mi-ui.html     # Audita archivo específico

set -euo pipefail

# ─────────────────────────────────────────────
# RESOLUCIÓN DEL TARGET
# ─────────────────────────────────────────────
resolve_target() {
  # 1. Argumento explícito
  if [ -n "${1:-}" ]; then
    echo "$1"
    return
  fi

  # 2. Detectar build dirs comunes de proyectos en el workspace
  for candidate in \
    "experiments" \
    "output" \
    "nekos-vault/dist" \
    "stellar-map-web/dist" \
    "dist" \
    "public"; do
    if [ -e "$candidate" ]; then
      echo "$candidate"
      return
    fi
  done

  # 3. Buscar archivos HTML sueltos en experiments/
  local html_files
  html_files=$(find experiments/ -name "*.html" 2>/dev/null | head -1)
  if [ -n "$html_files" ]; then
    echo "$html_files"
    return
  fi

  # 4. Sin target resolvible
  echo ""
}

TARGET=$(resolve_target "${1:-}")

if [ -z "$TARGET" ]; then
  echo "❌ No se encontró un target válido para auditar."
  echo ""
  echo "Uso: ./scripts/check-a11y.sh [ruta]"
  echo ""
  echo "Targets detectables automáticamente (en orden de prioridad):"
  echo "  experiments/        output/        nekos-vault/dist/"
  echo "  stellar-map-web/dist/   dist/       public/"
  echo "  experiments/**/*.html  (cualquier HTML en experiments/)"
  echo ""
  echo "Pasa una ruta explícita si tu proyecto no está en la lista."
  exit 1
fi

if [ ! -e "$TARGET" ]; then
  echo "❌ Error: El objetivo '$TARGET' no existe."
  echo "   Verifica la ruta o ejecuta primero el build del proyecto."
  exit 1
fi

# ─────────────────────────────────────────────
# AUDITORÍA
# ─────────────────────────────────────────────
echo "🔍 Iniciando auditoría de accesibilidad WCAG 2.2"
echo "   Target: $TARGET"
echo "   Tags:   wcag2a, wcag2aa, wcag22aa"
echo "────────────────────────────────────────────────────"

npx axe "$TARGET" --tags wcag2a,wcag2aa,wcag22aa --show-errors

RESULT=$?

echo "────────────────────────────────────────────────────"
if [ $RESULT -eq 0 ]; then
  echo "✅ Auditoría superada — sin violaciones críticas."
else
  echo "⚠️  Auditoría fallida — violaciones detectadas."
  echo "   Revisa el reporte y ejecuta: ./scripts/check-a11y.sh $TARGET"
fi

exit $RESULT
