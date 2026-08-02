const sharp = require('sharp');
const fs = require('fs');

async function generateOG() {
  try {
    const original = 'public/img.png';
    const target = 'public/og-image.png';

    // Get original image
    const image = sharp(original);

    // 1. Create blurred background to maintain visual identity
    const bg = await image
      .resize(1200, 630, { fit: 'cover' })
      .blur(40)
      .modulate({ brightness: 0.4 }) // darken so text is readable
      .toBuffer();

    // 2. Resize portrait for the right side
    const portrait = await image
      .resize(500, 630, { fit: 'inside' })
      .toBuffer();

    // 3. Create SVG overlay for text and badges
    const svgOverlay = `
      <svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
        <style>
          .title { font-family: 'Arial', sans-serif; font-size: 80px; font-weight: bold; fill: #ffffff; }
          .subtitle { font-family: 'Arial', sans-serif; font-size: 40px; font-weight: bold; fill: #a1a1aa; }
          .desc { font-family: 'Arial', sans-serif; font-size: 32px; fill: #e4e4e7; }
          .badge-text { font-family: 'Arial', sans-serif; font-size: 24px; font-weight: bold; fill: #ffffff; }
          .url { font-family: 'Arial', sans-serif; font-size: 28px; font-weight: bold; fill: #ffffff; opacity: 0.8; }
        </style>
        
        <!-- Text Group (Left Side) -->
        <g transform="translate(80, 180)">
          <text x="0" y="0" class="title">Jeevanandan K</text>
          <text x="0" y="60" class="subtitle">Cloud Engineer</text>
          
          <!-- Badges -->
          <g transform="translate(0, 120)">
            <rect x="0" y="0" width="100" height="40" rx="20" fill="#27272a" stroke="#3f3f46" stroke-width="2"/>
            <text x="50" y="28" class="badge-text" text-anchor="middle">AWS</text>
            
            <rect x="120" y="0" width="110" height="40" rx="20" fill="#27272a" stroke="#3f3f46" stroke-width="2"/>
            <text x="175" y="28" class="badge-text" text-anchor="middle">Linux</text>
            
            <rect x="250" y="0" width="130" height="40" rx="20" fill="#27272a" stroke="#3f3f46" stroke-width="2"/>
            <text x="315" y="28" class="badge-text" text-anchor="middle">Docker</text>
            
            <rect x="400" y="0" width="170" height="40" rx="20" fill="#27272a" stroke="#3f3f46" stroke-width="2"/>
            <text x="485" y="28" class="badge-text" text-anchor="middle">Kubernetes</text>
          </g>

          <!-- Value Prop -->
          <text x="0" y="230" class="desc">Building scalable cloud infrastructure</text>
          <text x="0" y="280" class="desc">and automation.</text>
        </g>

        <!-- URL (Bottom Left) -->
        <text x="80" y="560" class="url">jeevanandan.me</text>
      </svg>
    `;

    // Composite everything together
    await sharp(bg)
      .composite([
        { input: portrait, gravity: 'east' },
        { input: Buffer.from(svgOverlay), gravity: 'northwest' }
      ])
      .png({ palette: true, quality: 80, compressionLevel: 9 })
      .toFile(target);
      
    const stat = fs.statSync(target);
    console.log(`Created ${target} - ${(stat.size / 1024).toFixed(2)} KB`);
  } catch (error) {
    console.error(error);
  }
}

generateOG();
