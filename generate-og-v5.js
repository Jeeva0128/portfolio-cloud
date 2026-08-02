const sharp = require('sharp');
const fs = require('fs');

async function generateOG() {
  try {
    const original = 'public/img.png';
    const target = 'public/og-image.png';

    // 1. Solid yellow background matching the brand
    const bg = await sharp({
      create: {
        width: 1200,
        height: 630,
        channels: 4,
        background: { r: 232, g: 208, b: 0, alpha: 1 }
      }
    }).png().toBuffer();

    // 2. Portrait: Grayscale (B&W), sharp, zoomed and placed on the right side
    // Position 'center' ensures the face/body is actually captured, not just the very top hair!
    const portrait = await sharp(original)
      .resize(600, 630, { fit: 'cover', position: 'center' }) 
      .grayscale() // User requested B&W
      .toBuffer();

    // 3. SVG Overlay: Text on the left, dark colored to contrast with the yellow background.
    // Badges: Black background, white text (High contrast to yellow).
    const svgOverlay = `
      <svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
        <style>
          .title { font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; font-size: 84px; font-weight: 900; fill: #111111; letter-spacing: -2px; }
          .subtitle { font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; font-size: 38px; font-weight: 700; fill: #333333; }
          .desc { font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; font-size: 30px; font-weight: 500; fill: #444444; }
          .badge-text { font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; font-size: 22px; font-weight: 700; fill: #ffffff; }
          .url { font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; font-size: 26px; font-weight: 700; fill: #111111; opacity: 0.8; }
        </style>
        
        <!-- Text Group (Left Side) -->
        <g transform="translate(70, 160)">
          <text x="0" y="0" class="title">Jeevanandan K</text>
          <text x="0" y="60" class="subtitle">Cloud Engineer</text>
          
          <!-- Badges (High Contrast: Dark background on yellow) -->
          <g transform="translate(0, 120)">
            <rect x="0" y="0" width="85" height="36" rx="18" fill="#111111" />
            <text x="42.5" y="25" class="badge-text" text-anchor="middle">AWS</text>
            
            <rect x="95" y="0" width="95" height="36" rx="18" fill="#111111" />
            <text x="142.5" y="25" class="badge-text" text-anchor="middle">Linux</text>
            
            <rect x="200" y="0" width="115" height="36" rx="18" fill="#111111" />
            <text x="257.5" y="25" class="badge-text" text-anchor="middle">Docker</text>
            
            <rect x="325" y="0" width="155" height="36" rx="18" fill="#111111" />
            <text x="402.5" y="25" class="badge-text" text-anchor="middle">Kubernetes</text>
          </g>

          <!-- Value Prop -->
          <text x="0" y="240" class="desc">Building scalable cloud infrastructure</text>
          <text x="0" y="285" class="desc">and automation.</text>
        </g>

        <!-- URL (Bottom Left) -->
        <text x="70" y="560" class="url">jeevanandan.me</text>
      </svg>
    `;

    // 4. Composite the layers losslessly
    await sharp(bg)
      .composite([
        { input: portrait, gravity: 'east' },
        { input: Buffer.from(svgOverlay), gravity: 'northwest' }
      ])
      .png({ compressionLevel: 6 }) 
      .toFile(target);
      
    const stat = fs.statSync(target);
    console.log(`Created ${target} - ${(stat.size / 1024).toFixed(2)} KB`);
  } catch (error) {
    console.error(error);
  }
}

generateOG();
