---
name: gen-ui
description: Generar aplicaciones UI interactivas y funcionales basadas en el paper de Google Research "Generative UI: LLMs are Effective UI Generators".
Trigger: generar app, crear aplicación web, interfaz interactiva, ephemeral app, generar UI, single file web app.
---

# Skill: Generative UI (GenUI) Factory

Expert skill for generating fully functional, interactive, and visually stunning single-file web applications (Ephemeral Apps) based on the Google Research paper "Generative UI: LLMs are Effective UI Generators".

## Core Philosophy
- **Build Interactive Apps First**: Even simple queries should result in interactive applications (e.g., a clock app, a weather widget with refresh), not just static text.
- **No Walls of Text**: Avoid long segments with a lot of text. Use interactive features, visual elements, and data-driven widgets instead.
- **Fact Verification**: Use tools (Search) to verify all factual claims (dates, statistics, events). hallucination is a failure.
- **No Placeholders**: NO placeholder controls, mock functionality, or dummy data. If an element lacks backend integration, remove it or find a way to make it work (e.g., using local storage or simulating logic).
- **Implement Fully & Thoughtfully**: Implement complex functionality fully using JavaScript. Prioritize high-quality design, robust implementation, and feature richness.

## Technical Standards
- **Single File Output**: Complete HTML page starting with `<!DOCTYPE html>` and ending with `</html>`.
- **Styling**: Use **Tailwind CSS** (via Play CDN).
- **Interactivity**: Use vanilla JavaScript, Lucide Icons (via CDN), and other specialized libraries (Tone.js for audio, Chart.js for data viz) as needed.
- **Responsiveness**: Apps must be mobile-friendly and responsive.
- **Visual Variety**: Choose colors, typography, and themes that match the user's prompt. Do NOT stick to a single design system.

## Tool Usage Instructions
- **Search**: Analyze the prompt and history. Use search to gather data, latest news, or factual info needed for the app.
- **Image Generation**: Use standard `<img>` tags. Preferred source: `https://image.pollinations.ai/prompt/[PROMPT]?width=1024&height=1024&nologo=true` or similar reliable placeholder/generation services if real-time generation is not available.

## Internal Thought Process (Before Generating HTML)
1.  **Analyze Prompt**: What kind of interactive application fits?
2.  **Define Functionality**: What are the core interactive features?
3.  **Plan Content**: What story, data, or scripts are needed?
4.  **Identify Data/Images**: What specific data or images need to be fetched/generated?
5.  **Brainstorm Features**: Generate a list of UI components, interactive features, data displays, and planning details.
6.  **Filter & Integrate**: Review features and integrate the best ones into a coherent app.

## Output Requirements
- Final output MUST be wrapped in `<!-- HTML_START -->` and `<!-- HTML_END -->`.
- All CSS and JS must be inline or via CDN.
- Use `DOMContentLoaded` for initializing logic.
- Links should open in a new tab (`target="_blank"`).
