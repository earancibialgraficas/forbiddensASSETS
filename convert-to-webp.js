const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const baseDir = path.join(__dirname, 'TemaDemoniaco');
const folders = ['backgrounds', 'textures', 'launcher-topbar', 'panels', 'inventory-slots', 'buttons', 'badges', 'decorations', 'icons'];

async function convertSvgToWebp() {
  console.log('🔄 Iniciando conversión de SVG a WebP...\n');

  for (const folder of folders) {
    const folderPath = path.join(baseDir, folder);
    
    if (!fs.existsSync(folderPath)) {
      console.log(`⚠️  Carpeta no encontrada: ${folder}`);
      continue;
    }

    const files = fs.readdirSync(folderPath);
    const svgFiles = files.filter(f => f.endsWith('.svg'));

    if (svgFiles.length === 0) {
      console.log(`✅ ${folder}: sin SVG`);
      continue;
    }

    console.log(`📁 ${folder}: convertiendo ${svgFiles.length} archivos...`);

    for (const svgFile of svgFiles) {
      const svgPath = path.join(folderPath, svgFile);
      const webpFile = svgFile.replace('.svg', '.webp');
      const webpPath = path.join(folderPath, webpFile);

      try {
        await sharp(svgPath, { density: 150 })
          .webp({ quality: 85 })
          .toFile(webpPath);

        console.log(`   ✓ ${svgFile} → ${webpFile}`);
      } catch (err) {
        console.error(`   ✗ Error en ${svgFile}:`, err.message);
      }
    }
    console.log('');
  }

  console.log('✨ ¡Conversión completada!');
}

convertSvgToWebp().catch(err => {
  console.error('Error:', err);
  process.exit(1);
});
