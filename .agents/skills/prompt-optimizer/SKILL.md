---
name: prompt-optimizer
description: Optimizar y comprimir prompts técnicos antes de enviarlos a modelos en la nube para reducir costos y mejorar la precisión.
Trigger: optimizar prompt, comprimir texto, pre-procesar para cloud, token saver, ahorro de tokens.
---

# ⚡ Skill: prompt-optimizer

## Propósito
Optimizar y comprimir prompts técnicos antes de enviarlos a modelos en la nube para reducir costos y mejorar la precisión mediante el uso de IA Local (Ollama/Llama 3.1).

## Triggers
- "optimizar prompt", "comprimir texto", "pre-procesar para cloud", "token saver", "ahorro de tokens".

## 🛡️ Mandatos de Ejecución (Local-First)

### 1. Elasticidad Total (Failsafe)
- El agente DEBE intentar usar el script local `scripts/prompt-compressor.js`.
- Si el script falla (Ollama apagado o timeout), el agente **no debe detenerse**, sino usar el prompt original.

### 2. Estándar de Compresión
- **Idioma**: Inglés Técnico Denso (Technical English).
- **Formato**: Estructura YAML o Markdown compacto (Task/Context/Constraints/Output/Keywords).
- **Integridad**: Nunca eliminar rutas de archivos, nombres de variables o requisitos técnicos críticos.

### 3. Reporte de Eficiencia
- Cada optimización DEBE mostrar el reporte generado por el script:
  - **Model**: Modelo local utilizado.
  - **Saving**: % de ahorro de tokens estimado.
  - **Tokens Saved**: Cantidad aproximada de tokens ahorrados.

## 🛠️ Uso Técnico
```bash
node scripts/prompt-compressor.js "Tu prompt aquí" [nivel]
```
- Nivel 1: Compresión ligera (mantiene idioma).
- Nivel 2: Compresión técnica estándar (YAML + Inglés técnico).
- Nivel 3: Compresión agresiva (Notación semántica densa).

## 🚫 Restricciones
- No optimizar prompts extremadamente cortos (ya están optimizados).
- No optimizar contenido narrativo o creativo (la compresión pierde el tono).
- No exceder los 5 segundos de espera en la fase local.
