const sharp = require('sharp');
const fs = require('fs');

async function processImage() {
  try {
    const original = 'public/img.png';
    const target = 'public/og-image.png';

    const image = sharp(original);

    // Create a blurred background
    const blurredBg = await image
      .resize(1200, 630, { fit: 'cover' })
      .blur(40)
      .toBuffer();
      
    // Resize the foreground image to fit inside 1200x630
    const resizedForeground = await image
      .resize(1200, 630, { fit: 'inside' })
      .toBuffer();

    // Composite them together and compress
    await sharp(blurredBg)
      .composite([{ input: resizedForeground, gravity: 'center' }])
      .png({ palette: true, quality: 80, compressionLevel: 9 })
      .toFile(target);
      
    const stat = fs.statSync(target);
    console.log(`Created ${target} - ${(stat.size / 1024).toFixed(2)} KB`);
  } catch (error) {
    console.error(error);
  }
}
processImage();
