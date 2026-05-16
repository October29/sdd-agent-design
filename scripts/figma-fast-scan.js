const axios = require('axios');
require('dotenv').config();

const FIGMA_API_KEY = process.env.FIGMA_ACCESS_TOKEN || process.env.FIGMA_API_KEY;

async function scanFile(fileKey) {
  if (!FIGMA_API_KEY) {
    console.error('❌ Error: FIGMA_ACCESS_TOKEN o FIGMA_API_KEY no encontrada en .env');
    return;
  }

  console.log(`🔍 Escaneando archivo Figma: ${fileKey}...`);
  const url = `https://api.figma.com/v1/files/${fileKey}?depth=2`; // Solo 2 niveles de profundidad para ser rápido
  
  try {
    const response = await axios.get(url, {
      headers: { 'X-Figma-Token': FIGMA_API_KEY }
    });
    
    const { name, lastModified, document } = response.data;
    console.log(`\n📄 Archivo: ${name} (Última mod: ${lastModified})`);
    
    document.children.forEach(page => {
      console.log(`\n  📑 Página: ${page.name} [ID: ${page.id}]`);
      if (page.children) {
        page.children.forEach(frame => {
          console.log(`    🖼️  Frame: ${frame.name} [ID: ${frame.id}]`);
        });
      }
    });
    
    console.log('\n✅ Escaneo rápido completado. Usa el ID del Frame con el MCP para detalles específicos.');
  } catch (err) {
    console.error('❌ Error al escanear Figma:', err.response?.status === 404 ? 'Archivo no encontrado' : err.message);
  }
}

const fileKey = process.argv[2];
if (!fileKey) {
  console.log('Uso: node scripts/figma-fast-scan.js <FILE_KEY>');
} else {
  scanFile(fileKey);
}
