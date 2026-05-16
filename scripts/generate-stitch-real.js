
const axios = require('axios');
const fs = require('fs');
require('dotenv').config();

const STITCH_API_URL = 'https://stitch.withgoogle.com/api/v1/screens:generate'; // Endpoint real de generación
const API_KEY = process.env.STITCH_API_KEY;
const PROJECT_ID = '15141220896017712310';

async function generateScreen() {
    console.log('🚀 Iniciando generación con Stitch AI...');
    
    const prompt = `
    Landing page for a high-end criminal defense lawyer named Dra. Elena Vance. 
    Atmosphere: "The Marble Sentinel" (Classical Luxury, Transparency, Authority).
    Palette: Pure Marble (#FFFFFF), Oxford Gray (#1B1B1B), Old Gold (#D4AF37) accent.
    Typography: Playfair Display (Headlines), Inter (Body).
    Structure: 
    1. Elegant Header (ELENA VANCE).
    2. Hero: "Excelencia en Defensa Criminal".
    3. Philosophy Quote with gold divider.
    4. 2x2 Grid for Practice Areas (Corporate, Criminal, Economic, Extradition).
    5. Minimalist Contact Form on Gray-50 background with Gold accent button.
    `;

    try {
        const response = await axios.post(`${STITCH_API_URL}?key=${API_KEY}`, {
            projectId: PROJECT_ID,
            prompt: prompt,
            deviceType: 'DESKTOP'
        }, {
            headers: { 'Content-Type': 'application/json' }
        });

        const { htmlCode, screenshot } = response.data;
        
        // Guardamos el resultado real de Stitch
        fs.writeFileSync('screens/lawyer-landing-real-stitch.html', htmlCode);
        console.log('✅ Pantalla generada con éxito por Stitch AI.');
        console.log('📄 Guardada en: screens/lawyer-landing-real-stitch.html');
        
    } catch (error) {
        console.error('❌ Error llamando a Stitch:', error.response ? error.response.data : error.message);
    }
}

generateScreen();
