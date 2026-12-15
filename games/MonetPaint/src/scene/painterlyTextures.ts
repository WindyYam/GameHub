import * as THREE from 'three';

function seededRandom(seed: number): () => number {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/**
 * Paints an authentic multi-bristle oil brushstroke dab onto a 2D canvas context.
 */
function paintOilStroke(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  len: number,
  width: number,
  angle: number,
  color: string,
  alpha: number,
  rand: () => number,
  curve = 0
): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.globalAlpha = alpha;

  // Main loaded-brush body
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(-len * 0.5, -width * 0.25);
  ctx.quadraticCurveTo(0, -width * 0.58 + curve, len * 0.5, -width * 0.16);
  ctx.quadraticCurveTo(len * 0.56, 0, len * 0.48, width * 0.22);
  ctx.quadraticCurveTo(0, width * 0.55 + curve, -len * 0.5, width * 0.24);
  ctx.quadraticCurveTo(-len * 0.56, 0, -len * 0.5, -width * 0.25);
  ctx.fill();

  // Individual bristle streaks for oil-paint texture
  const bristles = 3 + Math.floor(rand() * 3);
  ctx.strokeStyle = color;
  ctx.lineCap = 'round';
  for (let b = 0; b < bristles; b++) {
    const offset = ((b / Math.max(1, bristles - 1)) - 0.5) * width * 0.72;
    ctx.globalAlpha = alpha * (0.32 + rand() * 0.45);
    ctx.lineWidth = Math.max(1, width * (0.12 + rand() * 0.12));
    ctx.beginPath();
    ctx.moveTo(-len * (0.42 + rand() * 0.12), offset);
    ctx.quadraticCurveTo(0, offset + curve * 0.9, len * (0.42 + rand() * 0.14), offset * 0.85);
    ctx.stroke();
  }

  ctx.restore();
}

export interface PainterlyTextureSet {
  skyOilPainting: THREE.CanvasTexture;
  impastoBump: THREE.CanvasTexture;
  dressAlbedo: THREE.CanvasTexture;
  dressFoldBump: THREE.CanvasTexture;
  parasolUnderAlbedo: THREE.CanvasTexture;
  parasolOuterAlbedo: THREE.CanvasTexture;
  camillePortraitAlbedo: THREE.CanvasTexture;
  jeanPortraitAlbedo: THREE.CanvasTexture;
  meadowAlbedo: THREE.CanvasTexture;
  poplarAlbedo: THREE.CanvasTexture;
  grassBrushAtlas: THREE.CanvasTexture;
  flowerSprayAtlas: THREE.CanvasTexture;
  smockAlbedo: THREE.CanvasTexture;
  strawHatAlbedo: THREE.CanvasTexture;
  veilBrushAlpha: THREE.CanvasTexture;
  dispose: () => void;
}

/**
 * Generates high-resolution, 100% procedural Impressionist oil-painting textures
 * tailored specifically to Monet's Woman with a Parasol (1875).
 */
export function createPainterlyTextures(maxAnisotropy: number): PainterlyTextureSet {
  const aniso = Math.min(8, maxAnisotropy);

  const cfgColor = (
    canvas: HTMLCanvasElement,
    repeatX = 1,
    repeatY = 1,
    clamp = false
  ): THREE.CanvasTexture => {
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = clamp ? THREE.ClampToEdgeWrapping : THREE.RepeatWrapping;
    tex.wrapT = clamp ? THREE.ClampToEdgeWrapping : THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
    tex.anisotropy = aniso;
    tex.needsUpdate = true;
    return tex;
  };

  const cfgLinear = (
    canvas: HTMLCanvasElement,
    repeatX = 1,
    repeatY = 1,
    clamp = false
  ): THREE.CanvasTexture => {
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.NoColorSpace;
    tex.wrapS = clamp ? THREE.ClampToEdgeWrapping : THREE.RepeatWrapping;
    tex.wrapT = clamp ? THREE.ClampToEdgeWrapping : THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
    tex.anisotropy = aniso;
    tex.needsUpdate = true;
    return tex;
  };

  // ============================================================================
  // 1. Cylindrical panorama, painted at the same angular scale on both axes.
  // ============================================================================
  const skyCanvas = document.createElement('canvas');
  skyCanvas.width = 4096;
  skyCanvas.height = 1024;
  const skyCtx = skyCanvas.getContext('2d')!;
  const skyGrad = skyCtx.createLinearGradient(0, 0, 0, skyCanvas.height);
  skyGrad.addColorStop(0, '#376da5');
  skyGrad.addColorStop(0.35, '#558fc1');
  skyGrad.addColorStop(0.68, '#81b3d3');
  skyGrad.addColorStop(0.9, '#b8d2dc');
  skyGrad.addColorStop(1, '#f1dfbf');
  skyCtx.fillStyle = skyGrad;
  skyCtx.fillRect(0, 0, skyCanvas.width, skyCanvas.height);

  const rSky = seededRandom(18751);
  const skyBlues = ['#427ab3', '#518ec4', '#82c0de', '#96cadb', '#b6d1dc', '#6b9ec7'];
  const cloudWarm = ['#fff6e4', '#ffedce', '#fffaf2', '#ffe4c5', '#f9f3e9'];
  const cloudCool = ['#ceddeb', '#a9bfd5', '#ede5e4', '#9eb5cc', '#c2c5d5'];
  const skyDab = (x: number, y: number, size: number, angle: number, palette: string[], opacity: number) => {
    const color = palette[Math.floor(rSky() * palette.length)];
    const width = size * (0.14 + rSky() * 0.35);
    const curve = (rSky() - 0.5) * size * 0.38;
    const sx = THREE.MathUtils.euclideanModulo(x, skyCanvas.width);
    paintOilStroke(skyCtx, sx, y, size, width, angle, color, opacity, rSky, curve);
    if (sx < size || sx > skyCanvas.width - size) {
      paintOilStroke(skyCtx, sx + (sx < size ? 4096 : -4096), y, size, width, angle, color, opacity, rSky, curve);
    }
  };

  for (let i = 0; i < 6200; i++) {
    const x = rSky() * 4096;
    const y = rSky() * 1024;
    const angle = -0.35 + Math.sin(x * 0.009 + y * 0.008) * 0.56 + (rSky() - 0.5) * 0.56;
    skyDab(x, y, 16 + rSky() * 90, angle, skyBlues, 0.08 + rSky() * 0.24);
  }

  // Overlap lobes of broken paint, loading the upper edge with warm, almost white pigment.
  const cloudBank = (x: number, y: number, span: number, height: number) => {
    for (let lobe = 0; lobe < 9; lobe++) {
      const t = lobe / 8;
      const cx = x + span * (t - 0.5);
      const cy = y - height * (t * 0.42 + rSky() * 0.32);
      const h = height * (0.22 + rSky() * 0.65) * (0.54 + Math.sin(t * Math.PI) * 0.46);
      for (let i = 0; i < 62; i++) {
        const angle = rSky() * Math.PI * 2;
        const radius = Math.sqrt(rSky());
        const dx = Math.cos(angle) * radius;
        const dy = Math.sin(angle) * radius;
        const sunlit = dy < -0.38 + dx * 0.26 + rSky() * 0.68;
        const size = (12 + span * 0.12) * (0.32 + rSky()) * (i < 12 ? 1.62 : 0.8);
        skyDab(cx + dx * span * 0.18, cy + dy * h, size,
          -0.2 + dx * 0.42 + (rSky() - 0.5) * 0.52, sunlit ? cloudWarm : cloudCool,
          (0.35 + rSky() * 0.52) * (1.16 - radius * 0.45));
      }
    }
  };
  for (let i = 0; i < 23; i++) {
    cloudBank(i * 185, 890 + rSky() * 110, 190 + rSky() * 305, 40 + rSky() * 110);
  }
  for (let i = 0; i < 18; i++) {
    cloudBank(i * 230, 180 + rSky() * 590, 145 + rSky() * 290, 40 + rSky() * 120);
  }
  cloudBank(1790, 715, 530, 220);
  cloudBank(1920, 568, 350, 130);
  cloudBank(2630, 580, 390, 125);
  for (let i = 0; i < 1400; i++) {
    skyDab(rSky() * 4096, 280 + rSky() * 710, 12 + rSky() * 54,
      -0.19 + (rSky() - 0.5) * 0.5, i % 3 ? cloudCool : cloudWarm, 0.12 + rSky() * 0.36);
  }
  const skyOilPainting = cfgColor(skyCanvas, 1, 1);
  skyOilPainting.wrapT = THREE.ClampToEdgeWrapping;

  // ============================================================================
  // 2. FINE IMPASTO CANVAS & BRISTLE BUMP MAP (512 x 512)
  // ============================================================================
  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = 512;
  bumpCanvas.height = 512;
  const bCtx = bumpCanvas.getContext('2d')!;
  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, 512, 512);
  const rBump = seededRandom(2026);
  // Subtle linen weave
  for (let i = 0; i < 512; i += 3) {
    bCtx.fillStyle = i % 6 === 0 ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)';
    bCtx.fillRect(i, 0, 1, 512);
    bCtx.fillRect(0, i, 512, 1);
  }
  for (let i = 0; i < 820; i++) {
    const v = Math.floor(90 + rBump() * 115);
    paintOilStroke(
      bCtx,
      rBump() * 512,
      rBump() * 512,
      18 + rBump() * 40,
      6 + rBump() * 12,
      -0.4 + (rBump() - 0.5) * 0.8,
      `rgb(${v},${v},${v})`,
      0.38,
      rBump
    );
  }
  const impastoBump = cfgLinear(bumpCanvas, 2, 2);

  // ============================================================================
  // 3. CAMILLE'S 1875 DRESS ALBEDO + MATCHING DRAPERY FOLD BUMP (1024 x 1024)
  // ============================================================================
  const dressCanvas = document.createElement('canvas');
  dressCanvas.width = 1024;
  dressCanvas.height = 1024;
  const dCtx = dressCanvas.getContext('2d')!;

  const dFoldCanvas = document.createElement('canvas');
  dFoldCanvas.width = 1024;
  dFoldCanvas.height = 1024;
  const dfCtx = dFoldCanvas.getContext('2d')!;
  dfCtx.fillStyle = '#808080';
  dfCtx.fillRect(0, 0, 1024, 1024);

  // Luminous vertical base gradient: warm sunlit cream upper bodice/hips -> cerulean-lavender shadows -> sunlit yellow-green bounce at lower hem
  const dGrad = dCtx.createLinearGradient(0, 0, 0, 1024);
  dGrad.addColorStop(0.0, '#f3ecda');
  dGrad.addColorStop(0.28, '#e3e6e6');
  dGrad.addColorStop(0.62, '#b9cce1');
  dGrad.addColorStop(0.86, '#99aeca');
  dGrad.addColorStop(1.0, '#d3dac8');
  dCtx.fillStyle = dGrad;
  dCtx.fillRect(0, 0, 1024, 1024);

  const rDress = seededRandom(8841);

  // Paint sweeping diagonal Victorian drapery fold valleys & sunlit crest strokes
  for (let f = 0; f < 16; f++) {
    const startX = (f / 16) * 1024;
    const isShadowValley = f % 2 === 0;
    const strokeCol = isShadowValley
      ? f % 4 === 0
        ? '#8faac2'
        : '#a6adc4'
      : '#f7f1e0';
    const bumpCol = isShadowValley ? '#525252' : '#c8c8c8';

    for (let s = 0; s < 24; s++) {
      const t = s / 23;
      const px = (startX + t * 240 + Math.sin(t * 5.0 + f) * 32) % 1024;
      const py = 40 + t * 940;
      const ang = Math.PI * 0.42 + Math.cos(t * 4.0 + f) * 0.16;
      paintOilStroke(dCtx, px, py, 68 + rDress() * 54, 18 + rDress() * 20, ang, strokeCol, 0.24, rDress, 8);
      paintOilStroke(dfCtx, px, py, 68 + rDress() * 54, 18 + rDress() * 20, ang, bumpCol, 0.28, rDress, 8);
    }
  }

  // Expressive Impressionist broken-color oil dabs over the gown
  const dressHighlights = ['#faf5e6', '#f2e8cf', '#e9dfbe', '#e2ebd2'];
  const dressShadows = ['#8ea9c4', '#a1b8ce', '#b5b2c9', '#7d98b4', '#98b4c2'];
  const hemBounce = ['#f0d698', '#cfd5a5', '#99b9b6', '#f5e6bd'];

  for (let i = 0; i < 2400; i++) {
    const x = rDress() * 1024;
    const y = rDress() * 1024;
    const nearHem = y > 760;
    const ang = 1.13 + 0.36 * Math.sin(x * 0.025 - y * 0.009) + (rDress() - 0.5) * 0.6;

    let col: string;
    let bShade: number;
    if (nearHem && rDress() > 0.42) {
      col = hemBounce[Math.floor(rDress() * hemBounce.length)];
      bShade = 155;
    } else if (rDress() > 0.48) {
      col = dressHighlights[Math.floor(rDress() * dressHighlights.length)];
      bShade = 165;
    } else {
      col = dressShadows[Math.floor(rDress() * dressShadows.length)];
      bShade = 95;
    }

    paintOilStroke(dCtx, x, y, 24 + rDress() * 58, 7 + rDress() * 16, ang, col, 0.18 + rDress() * 0.33, rDress, (rDress() - 0.5) * 10);
    if (i % 2 === 0) {
      paintOilStroke(dfCtx, x, y, 22 + rDress() * 44, 6 + rDress() * 12, ang, `rgb(${bShade},${bShade},${bShade})`, 0.25, rDress);
    }
  }

  // Long, broken strokes of reflected sky and meadow light below the fitted bodice.
  const silk = ['#506999', '#728cb3', '#aba1c6', '#e1b87f', '#fff9de', '#96bcbd'];
  for (let i = 0; i < 420; i++) {
    const x = rDress() * 1024;
    const y = 478 + rDress() * 438;
    const length = 24 + rDress() * 132;
    const angle = 1.22 + Math.sin(x * 0.021 - y * 0.008) * 0.32;
    const pigment = silk[Math.floor(rDress() * silk.length)];
    const width = 1.5 + rDress() * 6;
    paintOilStroke(dCtx, x, y, length, width, angle, pigment, 0.34 + rDress() * 0.38, rDress, 10);
    paintOilStroke(dfCtx, x, y, length, width, angle, '#e1e1e1', 0.43, rDress, 10);
  }

  // Raised pin tucks and openwork embroidery along the three free edges.
  for (const y of [897, 917, 953, 1005]) {
    dCtx.fillStyle = '#566e92';
    dCtx.fillRect(0, y, 1024, 7);
    dCtx.fillStyle = '#fff5d6';
    dCtx.fillRect(0, y + 7, 1024, 5);
    dfCtx.fillStyle = '#ededed';
    dfCtx.fillRect(0, y + 3, 1024, 9);
  }
  dCtx.strokeStyle = '#fff2d8';
  dCtx.lineWidth = 3;
  for (let x = 0; x < 1024; x += 16) {
    dCtx.beginPath();
    dCtx.moveTo(x, 967);
    dCtx.quadraticCurveTo(x + 8, 1025, x + 16, 967);
    dCtx.moveTo(x, 985);
    dCtx.quadraticCurveTo(x + 8, 949, x + 16, 985);
    dCtx.stroke();
    paintOilStroke(dCtx, x, 940, 11, 7, 1.4, '#fff8e8', 0.9, rDress);
    paintOilStroke(dfCtx, x, 940, 11, 7, 1.4, '#eeeeee', 0.9, rDress);
  }

  const dressAlbedo = cfgColor(dressCanvas, 1, 1);
  const dressFoldBump = cfgLinear(dFoldCanvas, 1, 1);

  // ============================================================================
  // 4. PARASOL UNDERSIDE (EMERALD-CHARTREUSE BACKLIT) & OUTER LINEN (512 x 512)
  // ============================================================================
  const pUnderCanvas = document.createElement('canvas');
  pUnderCanvas.width = 512;
  pUnderCanvas.height = 512;
  const puCtx = pUnderCanvas.getContext('2d')!;
  const puGrad = puCtx.createRadialGradient(256, 256, 12, 256, 256, 256);
  puGrad.addColorStop(0.0, '#163f22');
  puGrad.addColorStop(0.32, '#286631');
  puGrad.addColorStop(0.72, '#4e8f3c');
  puGrad.addColorStop(0.92, '#73a649');
  puGrad.addColorStop(1.0, '#224f28');
  puCtx.fillStyle = puGrad;
  puCtx.fillRect(0, 0, 512, 512);

  const rPara = seededRandom(5519);
  const paraGreens = ['#194624', '#2b6734', '#3f813c', '#5fa042', '#82b24e', '#215730', '#96bd5b'];
  for (let i = 0; i < 1200; i++) {
    const rad = 14 + rPara() * 238;
    const ang = rPara() * Math.PI * 2;
    const x = 256 + Math.cos(ang) * rad;
    const y = 256 + Math.sin(ang) * rad;
    const col = paraGreens[Math.floor(rPara() * paraGreens.length)];
    paintOilStroke(puCtx, x, y, 18 + rPara() * 38, 6 + rPara() * 12, ang + (rPara() - 0.5) * 0.35, col, 0.48 + rPara() * 0.38, rPara);
  }
  // Softly painted structural rib shadow lines
  puCtx.strokeStyle = 'rgba(16, 42, 20, 0.58)';
  puCtx.lineWidth = 4;
  for (let k = 0; k < 10; k++) {
    const a = (k / 10) * Math.PI * 2;
    puCtx.beginPath();
    puCtx.moveTo(256, 256);
    puCtx.lineTo(256 + Math.cos(a) * 256, 256 + Math.sin(a) * 256);
    puCtx.stroke();
  }
  const parasolUnderAlbedo = cfgColor(pUnderCanvas, 1, 1, true);

  // Outer sun-bleached pale cream-sage parasol top (as seen from above/orbit)
  const pOuterCanvas = document.createElement('canvas');
  pOuterCanvas.width = 512;
  pOuterCanvas.height = 512;
  const poCtx = pOuterCanvas.getContext('2d')!;
  const poGrad = poCtx.createRadialGradient(256, 256, 12, 256, 256, 256);
  poGrad.addColorStop(0.0, '#d8dec2');
  poGrad.addColorStop(0.55, '#ece8d3');
  poGrad.addColorStop(1.0, '#ced8bc');
  poCtx.fillStyle = poGrad;
  poCtx.fillRect(0, 0, 512, 512);
  const outerCols = ['#f4efe0', '#e3e4cf', '#c9d7bd', '#dce4d4', '#eef0dc'];
  for (let i = 0; i < 900; i++) {
    const rad = 10 + rPara() * 240;
    const ang = rPara() * Math.PI * 2;
    paintOilStroke(
      poCtx,
      256 + Math.cos(ang) * rad,
      256 + Math.sin(ang) * rad,
      20 + rPara() * 38,
      7 + rPara() * 13,
      ang,
      outerCols[Math.floor(rPara() * outerCols.length)],
      0.48,
      rPara
    );
  }
  const parasolOuterAlbedo = cfgColor(pOuterCanvas, 1, 1, true);

  // ============================================================================
  // 5. IMPRESSIONIST OIL PORTRAIT MAPS (CAMILLE & JEAN) — ZERO TOY BEAD EYES!
  // ============================================================================
  const buildPortraitCanvas = (
    seed: number,
    warmSkin: string,
    shadowSkin: string,
    cheekRose: string,
    hairTone: string,
    isChild: boolean
  ): HTMLCanvasElement => {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 512;
    const ctx = c.getContext('2d')!;
    const rand = seededRandom(seed);

    // Model the lit cheek and the temple in broad planes before the finer strokes.
    const planes = ctx.createLinearGradient(168, 0, 344, 0);
    planes.addColorStop(0, '#96634e');
    planes.addColorStop(0.25, shadowSkin);
    planes.addColorStop(0.57, warmSkin);
    planes.addColorStop(0.83, '#f2c39c');
    planes.addColorStop(1, '#995f4a');
    ctx.fillStyle = planes;
    ctx.fillRect(0, 0, 512, 512);

    const skinTones = [warmSkin, shadowSkin, '#e4ba9b', '#c68f71', '#d8a68a'];
    for (let i = 0; i < 620; i++) {
      paintOilStroke(
        ctx,
        rand() * 512,
        rand() * 512,
        8 + rand() * 19,
        6 + rand() * 11,
        (rand() - 0.5) * 1.4,
        skinTones[Math.floor(rand() * skinTones.length)],
        0.14,
        rand
      );
    }

    // Face center maps to UV u ≈ 0.5 (front +Z of sphere), v ≈ 0.5 (canvas y = 256)
    const cx = 256;
    const cy = 256;

    ctx.fillStyle = hairTone;
    ctx.fillRect(0, 0, 512, 144);
    ctx.fillRect(0, 0, 148, 356);
    ctx.fillRect(364, 0, 148, 356);
    for (let i = 0; i < 520; i++) {
      const side = rand();
      let hx: number;
      let hy: number;
      if (side < 0.45) {
        hx = rand() * 512;
        hy = rand() * (isChild ? 168 : 185);
      } else if (side < 0.72) {
        hx = rand() * 142;
        hy = 120 + rand() * 290;
      } else {
        hx = 370 + rand() * 142;
        hy = 120 + rand() * 290;
      }
      const hCol = rand() > 0.35 ? hairTone : '#544238';
      paintOilStroke(ctx, hx, hy, 26 + rand() * 44, 9 + rand() * 16, 0.25 + (rand() - 0.5) * 0.7, hCol, 0.78, rand);
    }

    // Soft ambient green/cool bounce shadow from the parasol over Camille's forehead & brow
    if (!isChild) {
      const parasShade = ctx.createLinearGradient(cx, 175, cx, 320);
      parasShade.addColorStop(0.0, 'rgba(62, 84, 72, 0.34)');
      parasShade.addColorStop(0.55, 'rgba(84, 98, 86, 0.16)');
      parasShade.addColorStop(1.0, 'rgba(130, 102, 86, 0.0)');
      ctx.fillStyle = parasShade;
      ctx.fillRect(150, 175, 212, 160);
    }

    // Soft rosy Impressionist cheeks
    const drawSoftWash = (x: number, y: number, r: number, col: string) => {
      const g = ctx.createRadialGradient(x, y, 2, x, y, r);
      g.addColorStop(0, col);
      g.addColorStop(1, col.replace(/[\d.]+\)$/, '0)'));
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    };

    const eyeSpan = isChild ? 27 : 26;
    const eyeY = isChild ? cy - 2 : cy - 7;
    for (const side of [-1, 1]) {
      const x = cx + side * eyeSpan;
      drawSoftWash(x + side * 13, eyeY + 40, 43, cheekRose);
      drawSoftWash(x, eyeY - 5, 31, 'rgba(75,42,40,0.43)');
      paintOilStroke(ctx, x + side * 2, eyeY - 19, 33, 7, side * 0.084, '#58372d', 0.84, rand, -8);
      paintOilStroke(ctx, x, eyeY - 7, 26, 6, -side * 0.12, '#8c5645', 0.8, rand, -5);
      paintOilStroke(ctx, x, eyeY + 2, 22, 10, -side * 0.08, '#d7bba6', 0.83, rand, -2);
      paintOilStroke(ctx, x - 1, eyeY + 1, 12, 15, 1.55, '#412e27', 1, rand);
      paintOilStroke(ctx, x, eyeY - 2, 26, 6, -side * 0.1, '#331f1d', 0.97, rand, -5);
      paintOilStroke(ctx, x + 1, eyeY, 2, 3, 0, '#e6c4a1', 0.72, rand);
      drawSoftWash(x + side * 9, eyeY + 20, 19, 'rgba(246,204,172,0.42)');
      paintOilStroke(ctx, cx + side * 7, cy + 34, 8, 5, side * 0.23, '#653731', 0.85, rand);
    }
    paintOilStroke(ctx, cx - 6, cy + 17, 30, 8, 1.63, '#9a6050', 0.63, rand);
    paintOilStroke(ctx, cx + 2, cy + 18, 24, 7, 1.6, '#fbd7b5', 0.44, rand);
    const mouthY = cy + (isChild ? 54 : 62);
    paintOilStroke(ctx, cx, mouthY - 3, 31, 10, 0.02, '#ae574d', 0.96, rand);
    paintOilStroke(ctx, cx, mouthY + 5, 25, 10, 0.02, '#d97c69', 0.87, rand);
    paintOilStroke(ctx, cx, mouthY, 33, 5, 0, '#662f30', 0.95, rand, 6);
    paintOilStroke(ctx, cx + 3, mouthY + 6, 13, 4, -0.05, '#ffbd9f', 0.8, rand);

    // Subtle jawline warm shadow
    drawSoftWash(cx, eyeY + 85, 55, 'rgba(110, 74, 64, 0.25)');

    return c;
  };

  const camillePortraitAlbedo = cfgColor(
    buildPortraitCanvas(3311, '#d7a588', '#b8856b', 'rgba(196, 108, 92, 0.38)', '#3c2e28', false),
    1,
    1,
    true
  );

  const jeanPortraitAlbedo = cfgColor(
    buildPortraitCanvas(4421, '#df9e7a', '#be7e5c', 'rgba(210, 102, 78, 0.45)', '#5c412e', true),
    1,
    1,
    true
  );

  // ============================================================================
  // 6. ALPHA-TESTED PAINTERLY GRASS CLUMP ATLAS (512 x 512)
  // ============================================================================
  const grassCanvas = document.createElement('canvas');
  grassCanvas.width = 512;
  grassCanvas.height = 512;
  const gCtx = grassCanvas.getContext('2d')!;
  gCtx.clearRect(0, 0, 512, 512);
  const rGrass = seededRandom(6190);

  // Broad bases and finer seed heads survive the mip levels at the crest.
  const grassStrokeCols = [
    '#2a5f3e',
    '#3c7844',
    '#558d42',
    '#79a544',
    '#9bb748',
    '#c4c852',
    '#1f4e42',
    '#4a854c',
  ];

  for (let b = 0; b < 22; b++) {
    const t = b / 21;
    const baseX = 72 + t * 368 + (rGrass() - 0.5) * 32;
    const height = 270 + rGrass() * 215;
    const lean = (t - 0.5) * 165 + (rGrass() - 0.5) * 75;
    const baseW = 19 + rGrass() * 17;
    const col = grassStrokeCols[Math.floor(rGrass() * grassStrokeCols.length)];

    gCtx.save();
    gCtx.fillStyle = col;
    gCtx.beginPath();
    gCtx.moveTo(baseX - baseW * 0.5, 512);
    gCtx.quadraticCurveTo(
      baseX + lean * 0.38 - baseW * 0.35,
      512 - height * 0.56,
      baseX + lean,
      512 - height
    );
    gCtx.quadraticCurveTo(
      baseX + lean * 0.45 + baseW * 0.38,
      512 - height * 0.52,
      baseX + baseW * 0.5,
      512
    );
    gCtx.closePath();
    gCtx.fill();

    // Sunlit impasto edge stroke along upper blade tip
    gCtx.strokeStyle = rGrass() > 0.45 ? '#d5d25c' : '#89b34d';
    gCtx.lineWidth = 3 + rGrass() * 3.5;
    gCtx.lineCap = 'round';
    gCtx.beginPath();
    gCtx.moveTo(baseX + lean * 0.32, 512 - height * 0.42);
    gCtx.quadraticCurveTo(baseX + lean * 0.68, 512 - height * 0.74, baseX + lean * 0.96, 512 - height * 0.95);
    gCtx.stroke();
    if (b % 5 === 1) {
      for (let i = 0; i < 7; i++) {
        const side = i % 2 ? 1 : -1;
        const u = 0.87 + i * 0.023;
        paintOilStroke(gCtx, baseX + lean * u + side * 4, 512 - height * u,
          18, 7, -1.57 + side * 0.46, i % 3 ? '#e3c270' : '#a78551', 0.96, rGrass);
      }
    }
    gCtx.restore();
  }

  // Add subtle dappled Impressionist leaf specks mid-clump
  for (let d = 0; d < 28; d++) {
    const dx = 90 + rGrass() * 332;
    const dy = 160 + rGrass() * 300;
    paintOilStroke(
      gCtx,
      dx,
      dy,
      26 + rGrass() * 28,
      9 + rGrass() * 8,
      -Math.PI * 0.5 + (rGrass() - 0.5) * 0.9,
      grassStrokeCols[Math.floor(rGrass() * grassStrokeCols.length)],
      0.92,
      rGrass
    );
  }
  const grassBrushAtlas = cfgColor(grassCanvas, 1, 1, true);

  // ============================================================================
  // 7. ALPHA-TESTED PAINTERLY WILDFLOWER SPRAY ATLAS (512 x 512)
  // ============================================================================
  const flowerCanvas = document.createElement('canvas');
  flowerCanvas.width = 512;
  flowerCanvas.height = 512;
  const fCtx = flowerCanvas.getContext('2d')!;
  fCtx.clearRect(0, 0, 512, 512);
  const rFlw = seededRandom(7321);

  // Delicate curved stems rising from base (y=512)
  const stems: Array<{ tipX: number; tipY: number; size: number }> = [];
  for (let s = 0; s < 6; s++) {
    const bx = 150 + (s / 5) * 212 + (rFlw() - 0.5) * 30;
    const tipX = bx + (s - 2.5) * 32 + (rFlw() - 0.5) * 38;
    const tipY = 63 + (s % 2) * 72 + rFlw() * 95;

    fCtx.strokeStyle = s % 2 === 0 ? '#4d8242' : '#35693c';
    fCtx.lineWidth = 6 + rFlw() * 4;
    fCtx.lineCap = 'round';
    fCtx.beginPath();
    fCtx.moveTo(bx, 512);
    fCtx.quadraticCurveTo((bx + tipX) * 0.5 + (rFlw() - 0.5) * 28, (512 + tipY) * 0.52, tipX, tipY);
    fCtx.stroke();

    // Small stem leaves
    paintOilStroke(fCtx, (bx + tipX) * 0.5, 360 + rFlw() * 90, 42, 14, -0.7 + (rFlw() - 0.5) * 1.4, '#5e9444', 0.96, rFlw);
    stems.push({ tipX, tipY, size: 19 + rFlw() * 19 });
  }

  // Lush neutral-white/cream painted Impressionist blossom dabs at stem tips
  // (White/cream base allows crisp per-instance Monet tinting via InstancedMesh.setColorAt!)
  for (const st of stems) {
    const petals = 5 + Math.floor(rFlw() * 4);
    for (let p = 0; p < petals; p++) {
      const ang = (p / petals) * Math.PI * 2 + rFlw() * 0.4;
      const dist = st.size * (0.45 + rFlw() * 0.45);
      const px = st.tipX + Math.cos(ang) * dist;
      const py = st.tipY + Math.sin(ang) * dist * 0.82;
      paintOilStroke(
        fCtx,
        px,
        py,
        st.size * 0.95,
        st.size * 0.62,
        ang,
        p % 2 === 0 ? '#fffdf5' : '#f2eed8',
        0.96,
        rFlw
      );
    }
    // Warm impasto blossom heart
    paintOilStroke(fCtx, st.tipX, st.tipY, st.size, st.size, rFlw(), '#c18332', 1, rFlw);
    paintOilStroke(fCtx, st.tipX + 2, st.tipY - 4, st.size * 0.62, st.size * 0.52, rFlw(), '#ffdc71', 1, rFlw);
  }
  const flowerSprayAtlas = cfgColor(flowerCanvas, 1, 1, true);

  // ============================================================================
  // 8. MEADOW TERRAIN OIL PAINTING (1024 x 1024)
  // ============================================================================
  const meadowCanvas = document.createElement('canvas');
  meadowCanvas.width = 1024;
  meadowCanvas.height = 1024;
  const mCtx = meadowCanvas.getContext('2d')!;
  mCtx.fillStyle = '#cbd2af';
  mCtx.fillRect(0, 0, 1024, 1024);
  const rMdw = seededRandom(9904);
  const meadowCols = [
    '#2a5d40',
    '#3f7944',
    '#5e9241',
    '#89ad44',
    '#b8bf4a',
    '#d9cf56',
    '#204d46',
    '#74a056',
    '#ece06c',
  ];
  for (let i = 0; i < 2800; i++) {
    paintOilStroke(
      mCtx,
      rMdw() * 1024,
      rMdw() * 1024,
      20 + rMdw() * 48,
      7 + rMdw() * 15,
      -Math.PI * 0.44 + (rMdw() - 0.5) * 0.75,
      meadowCols[Math.floor(rMdw() * meadowCols.length)],
      0.22 + rMdw() * 0.44,
      rMdw
    );
  }
  const meadowAlbedo = cfgColor(meadowCanvas, 4, 4);

  const poplar = document.createElement('canvas');
  poplar.width = 256;
  poplar.height = 512;
  const tree = poplar.getContext('2d')!;
  const rTree = seededRandom(3913);
  tree.fillStyle = '#5e5648';
  tree.fillRect(121, 195, 12, 317);
  const foliage = ['#284f50', '#38635a', '#547857', '#789052', '#97a85a', '#c0bd68'];
  for (let i = 0; i < 820; i++) {
    const h = rTree();
    const radius = 92 * Math.sin(Math.PI * h) ** 0.57 * (0.73 + 0.34 * h);
    const x = rTree() * 2 - 1;
    const y = 32 + h * 402;
    const light = 2.5 + 1.7 * x - h * 1.2 + (rTree() - 0.5) * 2.7;
    const shade = foliage[THREE.MathUtils.clamp(Math.round(light), 0, foliage.length - 1)];
    paintOilStroke(tree, 128 + x * radius + 6 * Math.sin(h * 19), y,
      12 + rTree() * 53, 9 + rTree() * 24, -1.5 + x * 0.66, shade, 0.95, rTree, x * 9);
  }
  const poplarAlbedo = cfgColor(poplar, 1, 1, true);

  // ============================================================================
  // 9. JEAN'S BLUE LINEN SMOCK & WOVEN STRAW HAT (512 x 512)
  // ============================================================================
  const smockCanvas = document.createElement('canvas');
  smockCanvas.width = 512;
  smockCanvas.height = 512;
  const smCtx = smockCanvas.getContext('2d')!;
  smCtx.fillStyle = '#6c93b0';
  smCtx.fillRect(0, 0, 512, 512);
  const rSm = seededRandom(3105);
  const smCols = ['#4e7899', '#779fb9', '#9ab9cd', '#436583', '#d0dce2', '#95ae9a', '#6389a6'];
  for (let i = 0; i < 950; i++) {
    paintOilStroke(
      smCtx,
      rSm() * 512,
      rSm() * 512,
      18 + rSm() * 34,
      7 + rSm() * 11,
      Math.PI * 0.5 + (rSm() - 0.5) * 0.7,
      smCols[Math.floor(rSm() * smCols.length)],
      0.52,
      rSm
    );
  }
  const smockAlbedo = cfgColor(smockCanvas, 1, 1);

  const hatCanvas = document.createElement('canvas');
  hatCanvas.width = 512;
  hatCanvas.height = 512;
  const hCtx = hatCanvas.getContext('2d')!;
  hCtx.fillStyle = '#d3a56d';
  hCtx.fillRect(0, 0, 512, 512);
  const rHat = seededRandom(7701);
  const hatCols = ['#e4c189', '#c99155', '#b0723f', '#edd5a4', '#9c633a', '#d8ae74'];
  for (let i = 0; i < 850; i++) {
    paintOilStroke(
      hCtx,
      rHat() * 512,
      rHat() * 512,
      20 + rHat() * 36,
      5 + rHat() * 8,
      (rHat() - 0.5) * 0.25,
      hatCols[Math.floor(rHat() * hatCols.length)],
      0.58,
      rHat
    );
  }
  const strawHatAlbedo = cfgColor(hatCanvas, 2, 2);

  // ============================================================================
  // 10. PAINTERLY BRUSHSTROKE ALPHA MAP FOR VEILS & WIND-BLOWN HAIR WISPS
  // ============================================================================
  const veilCanvas = document.createElement('canvas');
  veilCanvas.width = 256;
  veilCanvas.height = 128;
  const vCtx = veilCanvas.getContext('2d')!;
  vCtx.fillStyle = '#000000';
  vCtx.fillRect(0, 0, 256, 128);
  const rVeil = seededRandom(4111);
  // Dense anchored left side (x=0), dissolving into expressive painterly silk wisps toward right (x=256)
  const vGrad = vCtx.createLinearGradient(0, 0, 256, 0);
  vGrad.addColorStop(0.0, 'rgba(255,255,255,0.95)');
  vGrad.addColorStop(0.65, 'rgba(220,220,220,0.75)');
  vGrad.addColorStop(1.0, 'rgba(0,0,0,0.0)');
  vCtx.fillStyle = vGrad;
  vCtx.beginPath();
  vCtx.moveTo(0, 22);
  vCtx.quadraticCurveTo(128, 6, 252, 42);
  vCtx.lineTo(252, 86);
  vCtx.quadraticCurveTo(128, 120, 0, 106);
  vCtx.closePath();
  vCtx.fill();

  for (let i = 0; i < 48; i++) {
    const x = 40 + rVeil() * 195;
    const y = 20 + rVeil() * 88;
    paintOilStroke(vCtx, x, y, 42 + rVeil() * 56, 7 + rVeil() * 10, (rVeil() - 0.5) * 0.2, '#ffffff', 0.42, rVeil);
  }
  const veilBrushAlpha = cfgLinear(veilCanvas, 1, 1, true);

  return {
    skyOilPainting,
    impastoBump,
    dressAlbedo,
    dressFoldBump,
    parasolUnderAlbedo,
    parasolOuterAlbedo,
    camillePortraitAlbedo,
    jeanPortraitAlbedo,
    meadowAlbedo,
    poplarAlbedo,
    grassBrushAtlas,
    flowerSprayAtlas,
    smockAlbedo,
    strawHatAlbedo,
    veilBrushAlpha,
    dispose: () => {
      skyOilPainting.dispose();
      impastoBump.dispose();
      dressAlbedo.dispose();
      dressFoldBump.dispose();
      parasolUnderAlbedo.dispose();
      parasolOuterAlbedo.dispose();
      camillePortraitAlbedo.dispose();
      jeanPortraitAlbedo.dispose();
      meadowAlbedo.dispose();
      poplarAlbedo.dispose();
      grassBrushAtlas.dispose();
      flowerSprayAtlas.dispose();
      smockAlbedo.dispose();
      strawHatAlbedo.dispose();
      veilBrushAlpha.dispose();
    },
  };
}
