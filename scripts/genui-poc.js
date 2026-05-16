// Script para prueba de concepto de Generative UI
// Basado en el paper de Google Research: "Generative UI: LLMs are Effective UI Generators"
// Usa OpenRouter para evitar problemas de quota de Gemini

require('dotenv').config();
const fs = require('fs');

const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY;
if (!OPENROUTER_API_KEY) {
    console.error('❌ No se encontró OPENROUTER_API_KEY en .env');
    process.exit(1);
}

const SYSTEM_INSTRUCTIONS = `You are an expert web developer and UI designer. Your task is to create stunning, fully functional single-page websites that are visually impressive and interactive.

## Your Goal
Create a complete, self-contained HTML file with inline CSS and JavaScript that the user can open directly in their browser. The page should be beautiful, modern, and functional.

## CRITICAL - HTML CODE MARKERS MANDATORY:
Your final output MUST contain the complete HTML code wrapped in these exact markers:
- Start: <!-- HTML_START -->
- End: <!-- HTML_END -->

Everything between these markers will be directly saved as an HTML file. Do NOT include any other text outside these markers except the markers themselves.

## Technical Requirements
- Use inline CSS (<style> tags) or CDN for frameworks
- Include any necessary JavaScript inline
- Make it responsive and mobile-friendly
- Add subtle animations and interactions
- Use modern design principles: glassmorphism, gradients, smooth transitions

## Design Guidelines
- Choose an appropriate color palette based on the topic
- Use professional, modern typography (Google Fonts)
- Create visual hierarchy with proper spacing
- Add depth with shadows and subtle gradients
- Make it feel premium and polished

## Interactivity
- Add hover effects on buttons and cards
- Include smooth scrolling
- Add any interactive elements relevant to the use case
- Consider adding simple animations (fade-in, slide, etc.)

Now, create the complete HTML file for the requested topic. Remember to use the exact HTML_START and HTML_END markers.`;

async function generateUI(prompt) {
    console.log(`🎨 Generando UI para: "${prompt}"`);
    
    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${OPENROUTER_API_KEY}`,
            'Content-Type': 'application/json',
            'HTTP-Referer': 'https://sdd-agent-desing.local',
            'X-Title': 'GenUI PoC'
        },
        body: JSON.stringify({
            model: 'google/gemini-2.0-flash-001',
            messages: [
                { role: 'system', content: SYSTEM_INSTRUCTIONS },
                { role: 'user', content: prompt }
            ],
            temperature: 0.7,
            max_tokens: 8192
        })
    });

    if (!response.ok) {
        const error = await response.text();
        throw new Error(`API Error: ${response.status} - ${error}`);
    }

    const data = await response.json();
    const text = data.choices[0].message.content;
    
    // Extract HTML between markers
    const startMarker = '<!-- HTML_START -->';
    const endMarker = '<!-- HTML_END -->';
    
    const startIdx = text.indexOf(startMarker);
    const endIdx = text.indexOf(endMarker);
    
    if (startIdx === -1 || endIdx === -1) {
        console.log('Respuesta completa (buscando markers):');
        console.log(text.slice(0, 2000));
        throw new Error('No se encontraron los markers HTML en la respuesta');
    }
    
    const htmlCode = text.slice(startIdx + startMarker.length, endIdx).trim();
    
    console.log(`✅ HTML extraído (${htmlCode.length} caracteres)`);
    return htmlCode;
}

async function main() {
    const prompt = process.argv[2] || 'Create a stunning landing page for a luxury real estate agency called "Sovereign Estates" specializing in exclusive properties';
    
    try {
        const html = await generateUI(prompt);
        
        // Save the generated HTML
        const filename = 'screens/genui-' + Date.now() + '.html';
        fs.writeFileSync(filename, html);
        console.log(`💾 Guardado en: ${filename}`);
        
    } catch (error) {
        console.error('❌ Error:', error.message);
        process.exit(1);
    }
}

main();