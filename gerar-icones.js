// gerar-icones-mesario.js
// Execute: node gerar-icones-mesario.js
const sharp = require('sharp');
const fs    = require('fs');

// Garante que a pasta icons existe
if (!fs.existsSync('icons')) fs.mkdirSync('icons');

// SVG do ícone — urna eleitoral com fundo azul escuro
const svg = Buffer.from(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
  <rect width="512" height="512" rx="100" fill="#07080d"/>
  <text x="256" y="370" font-size="300" text-anchor="middle" font-family="Arial">🗳️</text>
</svg>`);

sharp(svg).resize(192, 192).png().toFile('icons/icon-192.png', (err) => {
  if (err) console.error('❌ Erro icon-192:', err);
  else     console.log('✅ icons/icon-192.png criado');
});

sharp(svg).resize(512, 512).png().toFile('icons/icon-512.png', (err) => {
  if (err) console.error('❌ Erro icon-512:', err);
  else     console.log('✅ icons/icon-512.png criado');
});
