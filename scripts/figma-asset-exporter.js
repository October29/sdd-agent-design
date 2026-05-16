const axios = require('axios');
const fs = require('fs');
const path = require('path');

const FIGMA_API_KEY = process.env.FIGMA_API_KEY;

async function exportImages(fileKey, nodeIds) {
  const url = `https://api.figma.com/v1/images/${fileKey}?ids=${nodeIds.join(',')}&format=png`;
  
  try {
    const response = await axios.get(url, {
      headers: { 'X-Figma-Token': FIGMA_API_KEY }
    });
    
    const images = response.data.images;
    if (!fs.existsSync('screens/assets')) fs.mkdirSync('screens/assets', { recursive: true });

    for (const [id, imageUrl] of Object.entries(images)) {
      if (imageUrl) {
        const imgResponse = await axios.get(imageUrl, { responseType: 'arraybuffer' });
        const fileName = `${id.replace(':', '-')}.png`;
        fs.writeFileSync(path.join('screens/assets', fileName), imgResponse.data);
        console.log(`✅ Exported: ${fileName}`);
      }
    }
  } catch (err) {
    console.error('❌ Error exporting images:', err.message);
  }
}

const fileKey = process.argv[2];
const nodes = process.argv.slice(3);
if (fileKey && nodes.length > 0) exportImages(fileKey, nodes);
