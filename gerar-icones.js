const sharp = require('sharp');
const fs    = require('fs');

if (!fs.existsSync('icons')) fs.mkdirSync('icons');

const svg = Buffer.from(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
  <rect width="512" height="512" rx="100" fill="#07080d"/>
  <rect x="106" y="190" width="300" height="210" rx="18" fill="#4f8ef7"/>
  <rect x="86" y="148" width="340" height="62" rx="14" fill="#2ec99a"/>
  <rect x="196" y="148" width="120" height="18" rx="9" fill="#07080d" opacity="0.5"/>
  <rect x="146" y="240" width="80" height="22" rx="6" fill="#ffffff" opacity="0.15"/>
  <rect x="246" y="240" width="80" height="22" rx="6" fill="#ffffff" opacity="0.15"/>
  <rect x="146" y="278" width="80" height="22" rx="6" fill="#ffffff" opacity="0.15"/>
  <rect x="246" y="278" width="80" height="22" rx="6" fill="#ffffff" opacity="0.15"/>
  <rect x="146" y="316" width="80" height="22" rx="6" fill="#ffffff" opacity="0.15"/>
  <rect x="246" y="316" width="80" height="22" rx="6" fill="#ffffff" opacity="0.15"/>
  <circle cx="370" cy="356" r="72" fill="#2ec99a"/>
  <polyline points="338,356 358,376 404,326" stroke="white" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
</svg>`);

sharp(svg).resize(192, 192).png().toFile('icons/icon-192.png', (err) => {
  if (err) console.error('Erro 192:', err.message);
  else     console.log('✅ icons/icon-192.png criado');
});

sharp(svg).resize(512, 512).png().toFile('icons/icon-512.png', (err) => {
  if (err) console.error('Erro 512:', err.message);
  else     console.log('✅ icons/icon-512.png criado');
});