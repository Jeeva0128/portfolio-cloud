const sharp = require('sharp');
async function check() {
  const img = sharp('public/img.png');
  const { dominant } = await img.stats();
  console.log(`Dominant: rgb(${dominant.r}, ${dominant.g}, ${dominant.b})`);
  
  const buffer = await img.extract({ left: 0, top: 0, width: 1, height: 1 }).raw().toBuffer();
  console.log(`Top-left: rgb(${buffer[0]}, ${buffer[1]}, ${buffer[2]})`);
}
check();
