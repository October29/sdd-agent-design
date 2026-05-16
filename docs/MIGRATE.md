# 🚀 Guía de Migración Rápida

Este proyecto está diseñado para ser portátil. Para moverlo a otro equipo, sigue estos pasos:

## 1. Preparación (En el PC de origen)
Comprime la carpeta `sdd-agent-desing`, pero **EXCLUYE** la carpeta `node_modules/` para ahorrar espacio y evitar errores de arquitectura.
```bash
# Ejemplo usando tar
tar -czvf sdd-agent-desing.tar.gz --exclude='node_modules' sdd-agent-desing/
```

## 2. Instalación (En el PC de destino)
Descomprime y restaura las dependencias:
```bash
cd sdd-agent-desing
npm install
```

## 3. Configuración
Crea o copia tu archivo `.env` con las claves necesarias:
- `STITCH_API_KEY`: Tu clave para la generación de UI.
- `FIGMA_ACCESS_TOKEN`: (Opcional) Si usas el exportador de Figma.

## 4. Primer Vuelo
Para verificar que todo funciona, lanza un flujo de prueba:
```bash
./sdd-auto "Crea una tarjeta de perfil minimalista"
```

---
**Nota sobre las Skills:**
Todas las herramientas de IA están en `.agents/skills/`. El agente las detectará automáticamente al iniciar el flujo.
