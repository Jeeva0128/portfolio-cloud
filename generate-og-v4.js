const sharp = require('sharp');

async function generateOG() {
  try {
    const original = 'public/img.png';
    const target = 'public/og-image.png';

    // 1. Create a solid yellow background canvas matching the portrait
    const bg = await sharp({
      create: {
        width: 1200,
        height: 630,
        channels: 4,
        background: { r: 232, g: 208, b: 0, alpha: 1 }
      }
    }).png().toBuffer();

    // 2. We need the face to be visible. The portrait was heavily darkened because we had the SVG overlay.
    // The user wants it to look like the original but with a slight opacity of blur.
    
    // Create the portrait layer. Zoom in on the face.
    // We want the portrait to take up the right side.
    const portrait = await sharp(original)
      .resize(600, 630, { fit: 'cover', position: 'top' }) // zoom and focus top
      .toBuffer();
      
    // 3. Create a blurred/darkened overlay strictly for the LEFT side so text is readable,
    // leaving the right side (the portrait) bright and clear!
    // Or we can apply a slight opacity/blur to the whole thing and then composite the crisp text.
    // The user asked to "add a slight opacity of blurness".
    
    // Let's create a blurred background from the original image (this gives the color/vibe)
    const blurredBg = await sharp(original)
      .resize(1200, 630, { fit: 'cover', position: 'center' })
      .blur(15) // Slight blur
      .modulate({ brightness: 0.8 }) // Slight darkening
      .toBuffer();

    // Let's composite the sharp portrait on the right side over the yellow background
    const rightSideSharp = await sharp(bg)
      .composite([{ input: portrait, gravity: 'east' }])
      .toBuffer();
      
    // But the user specifically complained "the face is not visible and there are two images".
    // Ah! In my previous script, I composited a blurred portrait as the background, AND the sharp portrait on the right.
    // That looked like two images (a ghostly one behind the text, and the real one on the right).
    
    // To fix this, we should NOT use a blurred version of the portrait as the background.
    // We should use the solid yellow background on the left, the sharp portrait on the right.
    // To make it look cohesive with a "slight opacity of blurness", we can add a gradient fade
    // from the yellow background into the portrait.
    
    // SVG Overlay (Text + Gradient mask for blending)
    const svgOverlay = `
      <svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <!-- Gradient to smoothly blend the solid yellow into the portrait -->
          <linearGradient id="fade" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="40%" stop-color="#e8d000" stop-opacity="1" />
            <stop offset="60%" stop-color="#e8d000" stop-opacity="0" />
          </linearGradient>
        </defs>
        
        <!-- Blending mask overlay -->
        <rect x="0" y="0" width="1200" height="630" fill="url(#fade)" />
        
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
          
          <!-- Badges -->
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

    // Wait, the user said "add a slight opacity of blurness" because my v1 script 
    // had a darkened blur that they LOVED, but it had the double-image problem.
    // They want the v1 blur effect, but applied correctly to the portrait on the right.
    
    // Let's do this:
    // 1. Base is the portrait, zoomed to cover the WHOLE 1200x630.
    const fullPortrait = await sharp(original)
      .resize(1200, 630, { fit: 'cover', position: 'top' }) // zoom and focus top
      .toBuffer();
      
    // 2. We apply a slight blur and darkness to this full image so text is readable
    // but the face is still completely visible!
    const baseWithBlur = await sharp(fullPortrait)
      .blur(4) // slight blur!
      .modulate({ brightness: 0.7 }) // slight darkness so text pops
      .toBuffer();
      
    // 3. SVG Overlay with WHITE text (because background is darkened image)
    const svgOverlayDark = `
      <svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
        <!-- Add a dark gradient on the left side to guarantee text readability without ruining the right side -->
        <defs>
          <linearGradient id="textFade" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#000000" stop-opacity="0.8" />
            <stop offset="50%" stop-color="#000000" stop-opacity="0.6" />
            <stop offset="100%" stop-color="#000000" stop-opacity="0" />
          </linearGradient>
        </defs>
        <rect x="0" y="0" width="1200" height="630" fill="url(#textFade)" />
        
        <style>
          .title { font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; font-size: 84px; font-weight: 900; fill: #ffffff; letter-spacing: -2px; }
          .subtitle { font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; font-size: 38px; font-weight: 700; fill: #d4d4d8; }
          .desc { font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; font-size: 30px; font-weight: 500; fill: #f4f4f5; }
          .badge-text { font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; font-size: 22px; font-weight: 700; fill: #ffffff; }
          .url { font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; font-size: 26px; font-weight: 700; fill: #ffffff; opacity: 0.9; }
        </style>
        
        <!-- Text Group (Left Side) -->
        <g transform="translate(70, 160)">
          <text x="0" y="0" class="title">Jeevanandan K</text>
          <text x="0" y="60" class="subtitle">Cloud Engineer</text>
          
          <!-- Badges -->
          <g transform="translate(0, 120)">
            <rect x="0" y="0" width="85" height="36" rx="18" fill="#e8d000" />
            <text x="42.5" y="25" class="badge-text" fill="#111111" text-anchor="middle">AWS</text>
            
            <rect x="95" y="0" width="95" height="36" rx="18" fill="#e8d000" />
            <text x="142.5" y="25" class="badge-text" fill="#111111" text-anchor="middle">Linux</text>
            
            <rect x="200" y="0" width="115" height="36" rx="18" fill="#e8d000" />
            <text x="257.5" y="25" class="badge-text" fill="#111111" text-anchor="middle">Docker</text>
            
            <rect x="325" y="0" width="155" height="36" rx="18" fill="#e8d000" />
            <text x="402.5" y="25" class="badge-text" fill="#111111" text-anchor="middle">Kubernetes</text>
          </g>

          <!-- Value Prop -->
          <text x="0" y="240" class="desc">Building scalable cloud infrastructure</text>
          <text x="0" y="285" class="desc">and automation.</text>
        </g>

        <!-- URL (Bottom Left) -->
        <text x="70" y="560" class="url">jeevanandan.me</text>
      </svg>
    `;

    // 4. Composite
    await sharp(baseWithBlur)
      .composite([
        { input: Buffer.from(svgOverlayDark), gravity: 'northwest' }
      ])
      .png({ compressionLevel: 6 }) 
      .toFile(target);
      
    console.log('Successfully created blurred high-res og-image.png');
  } catch (error) {
    console.error(error);
  }
}

generateOG();
