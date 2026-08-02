const sharp = require('sharp');

async function generateOG() {
  try {
    const original = 'public/img.png';
    const target = 'public/og-image.png';

    // Base image
    const image = sharp(original);
    const metadata = await image.metadata();

    // 1. Background: Exact same as the first version they liked
    // Blurred, darkened version of the original image
    const bg = await image
      .clone()
      .resize(1200, 630, { fit: 'cover' })
      .blur(40)
      .modulate({ brightness: 0.4 })
      .toBuffer();

    // 2. Portrait: High-quality, zoomed "cover" composition
    // The user wants 135-150% zoom.
    // Original is 3072x4096. 
    // To fit a 600x630 canvas (right half), normal cover would just take width 3072 -> 600.
    // If we want 140% zoom, we extract a smaller region from the center-top and scale it to 600x630.
    // Let's define the extract region.
    // Width = 3072 / 1.4 = 2194
    // Height = 2194 * (630/600) = 2304
    // Left = (3072 - 2194) / 2 = 439
    // Top = 200 (to keep headroom/hair, depending on where the face is)
    
    // Actually, sharp allows resizing with a specific zoom/crop via extract, or just use resize
    // with a much larger dimension and then extract.
    // Let's resize original to width 1000 (which is > 600).
    // 1000x1333. Then extract a 600x630 region from the top-center.
    const portrait = await image
      .clone()
      .resize(900, 1200, { fit: 'cover' }) // Zoomed in
      .extract({ left: 150, top: 100, width: 600, height: 630 }) // Center-top crop
      .toBuffer();

    // 3. SVG Overlay: Exact same as the first version
    const svgOverlay = `
      <svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
        <style>
          .title { font-family: 'Helvetica', 'Arial', sans-serif; font-size: 80px; font-weight: bold; fill: #ffffff; }
          .subtitle { font-family: 'Helvetica', 'Arial', sans-serif; font-size: 40px; font-weight: bold; fill: #a1a1aa; }
          .desc { font-family: 'Helvetica', 'Arial', sans-serif; font-size: 32px; fill: #e4e4e7; }
          .badge-text { font-family: 'Helvetica', 'Arial', sans-serif; font-size: 24px; font-weight: bold; fill: #ffffff; }
          .url { font-family: 'Helvetica', 'Arial', sans-serif; font-size: 28px; font-weight: bold; fill: #ffffff; opacity: 0.8; }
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

    // 4. Composite: bg + portrait on right + SVG on left
    await sharp(bg)
      .composite([
        { input: portrait, gravity: 'east' },
        { input: Buffer.from(svgOverlay), gravity: 'northwest' }
      ])
      // Export as pure, lossless PNG (no palette compression, high quality)
      .png({ compressionLevel: 9, effort: 10 })
      .toFile(target);
      
    console.log('Successfully created high-res og-image.png');
  } catch (error) {
    console.error(error);
  }
}

generateOG();
