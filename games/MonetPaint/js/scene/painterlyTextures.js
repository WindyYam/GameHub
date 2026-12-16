import * as THREE from "three";
function seededRandom(seed) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = s * 16807 % 2147483647;
    return (s - 1) / 2147483646;
  };
}
function paintOilStroke(ctx, x, y, len, width, angle, color, alpha, rand, curve = 0) {
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  ctx.transform(cos, sin, -sin, cos, x, y);
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(-len * 0.5, -width * 0.25);
  ctx.quadraticCurveTo(0, -width * 0.58 + curve, len * 0.5, -width * 0.16);
  ctx.quadraticCurveTo(len * 0.56, 0, len * 0.48, width * 0.22);
  ctx.quadraticCurveTo(0, width * 0.55 + curve, -len * 0.5, width * 0.24);
  ctx.quadraticCurveTo(-len * 0.56, 0, -len * 0.5, -width * 0.25);
  ctx.fill();
  const bristles = width < 4 || len < 14 ? 2 : 3 + Math.floor(rand() * 2);
  ctx.strokeStyle = color;
  ctx.lineCap = "round";
  for (let b = 0; b < bristles; b++) {
    const offset = (b / Math.max(1, bristles - 1) - 0.5) * width * 0.72;
    ctx.globalAlpha = alpha * (0.32 + rand() * 0.45);
    ctx.lineWidth = Math.max(1, width * (0.12 + rand() * 0.12));
    ctx.beginPath();
    ctx.moveTo(-len * (0.42 + rand() * 0.12), offset);
    ctx.quadraticCurveTo(0, offset + curve * 0.9, len * (0.42 + rand() * 0.14), offset * 0.85);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  ctx.transform(cos, -sin, sin, cos, -(x * cos + y * sin), x * sin - y * cos);
}
function paintCamilleFeatures(ctx, cx, cy, cheekRose, rand, wash) {
  const eyeY = cy - 5;
  for (const side of [-1, 1]) {
    const x = cx + side * 28;
    wash(x + side * 13, eyeY + 39, 43, cheekRose);
    wash(x + side * 13, eyeY + 23, 22, "rgba(255,219,186,0.46)");
    wash(x, eyeY - 6, 27, "rgba(99,48,45,0.36)");
    ctx.save();
    ctx.translate(x, eyeY);
    ctx.scale(side, 1);
    ctx.fillStyle = "#52332b";
    ctx.beginPath();
    ctx.moveTo(-16, -17);
    ctx.bezierCurveTo(-9, -23, 7, -31, 21, -18);
    ctx.bezierCurveTo(7, -26, -1, -20, -13, -14);
    ctx.quadraticCurveTo(-17, -13, -16, -17);
    ctx.fill();
    ctx.scale(1.06, 1.33);
    paintOilStroke(ctx, 0, -6, 27, 3, -0.09, "#985e54", 0.67, rand, -7);
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(-14, 2);
    ctx.quadraticCurveTo(-1, -11, 15, -2);
    ctx.quadraticCurveTo(1, 9, -14, 2);
    ctx.fillStyle = "#f1d9c4";
    ctx.fill();
    ctx.clip();
    for (const [radius, color] of [[6.6, "#342223"], [5.3, "#805337"], [3.8, "#211b20"]]) {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(0, 0, radius, 0, 2 * Math.PI);
      ctx.fill();
    }
    ctx.fillStyle = "#fff4df";
    ctx.beginPath();
    ctx.arc(side * 2, -1, 1.55, 0, 2 * Math.PI);
    ctx.fill();
    ctx.restore();
    ctx.fillStyle = "#362022";
    ctx.beginPath();
    ctx.moveTo(-14, 2);
    ctx.quadraticCurveTo(-3, -11, 11, -5);
    ctx.quadraticCurveTo(15, -3, 19, -7);
    ctx.quadraticCurveTo(17, -2, 13, -1);
    ctx.quadraticCurveTo(-1, -8, -14, 2);
    ctx.fill();
    paintOilStroke(ctx, 7, 2, 14, 2, -0.31, "#733f37", 0.67, rand, 2);
    ctx.restore();
    paintOilStroke(ctx, cx + side * 6, cy + 33, 6, 3, side * 0.15, "#87473d", 0.83, rand, -1);
  }
  wash(cx + 1, cy + 24, 10, "rgba(255,221,188,0.42)");
  wash(cx, cy + 36, 8, "rgba(166,82,67,0.32)");
  wash(cx, cy + 78, 17, "rgba(130,63,54,0.28)");
  ctx.save();
  ctx.translate(cx, cy + 64);
  ctx.scale(1.08, 1.15);
  ctx.fillStyle = "#ac4c50";
  ctx.beginPath();
  ctx.moveTo(-19, -5);
  ctx.bezierCurveTo(-10, -2, -7, -9, 0, -5);
  ctx.bezierCurveTo(7, -9, 10, -2, 19, -5);
  ctx.quadraticCurveTo(0, 6, -19, -5);
  ctx.fill();
  ctx.fillStyle = "#db796f";
  ctx.beginPath();
  ctx.moveTo(-18, -3);
  ctx.quadraticCurveTo(0, 4, 18, -3);
  ctx.bezierCurveTo(8, 12, -8, 12, -18, -3);
  ctx.fill();
  paintOilStroke(ctx, 0, -5, 38, 2.7, 0, "#732e36", 0.96, rand, 10);
  paintOilStroke(ctx, 2, 5, 13, 3, 0, "#ffb9a4", 0.86, rand);
  ctx.restore();
}
function createPainterlyTextures(maxAnisotropy) {
  const aniso = Math.min(8, maxAnisotropy);
  const cfgColor = (canvas, repeatX = 1, repeatY = 1, clamp = false) => {
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = clamp ? THREE.ClampToEdgeWrapping : THREE.RepeatWrapping;
    tex.wrapT = clamp ? THREE.ClampToEdgeWrapping : THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
    tex.anisotropy = aniso;
    tex.needsUpdate = true;
    return tex;
  };
  const cfgLinear = (canvas, repeatX = 1, repeatY = 1, clamp = false) => {
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.NoColorSpace;
    tex.wrapS = clamp ? THREE.ClampToEdgeWrapping : THREE.RepeatWrapping;
    tex.wrapT = clamp ? THREE.ClampToEdgeWrapping : THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
    tex.anisotropy = aniso;
    tex.needsUpdate = true;
    return tex;
  };
  const skyW = 2048;
  const skyH = 512;
  const skyCanvas = document.createElement("canvas");
  skyCanvas.width = skyW;
  skyCanvas.height = skyH;
  const skyCtx = skyCanvas.getContext("2d");
  const skyGrad = skyCtx.createLinearGradient(0, 0, 0, skyH);
  skyGrad.addColorStop(0, "#376da5");
  skyGrad.addColorStop(0.35, "#558fc1");
  skyGrad.addColorStop(0.68, "#81b3d3");
  skyGrad.addColorStop(0.9, "#b8d2dc");
  skyGrad.addColorStop(1, "#f1dfbf");
  skyCtx.fillStyle = skyGrad;
  skyCtx.fillRect(0, 0, skyW, skyH);
  const rSky = seededRandom(18751);
  const skyBlues = ["#427ab3", "#518ec4", "#82c0de", "#96cadb", "#b6d1dc", "#6b9ec7"];
  const cloudWarm = ["#fff6e4", "#ffedce", "#fffaf2", "#ffe4c5", "#f9f3e9"];
  const cloudCool = ["#ceddeb", "#a9bfd5", "#ede5e4", "#9eb5cc", "#c2c5d5"];
  const skyDab = (x, y, size, angle, palette, opacity) => {
    const color = palette[Math.floor(rSky() * palette.length)];
    const hx = x * 0.5;
    const hy = y * 0.5;
    const hSize = size * 0.5;
    const width = hSize * (0.16 + rSky() * 0.36);
    const curve = (rSky() - 0.5) * hSize * 0.38;
    const sx = THREE.MathUtils.euclideanModulo(hx, skyW);
    paintOilStroke(skyCtx, sx, hy, hSize, width, angle, color, opacity, rSky, curve);
    if (sx < hSize || sx > skyW - hSize) {
      paintOilStroke(skyCtx, sx + (sx < hSize ? skyW : -skyW), hy, hSize, width, angle, color, opacity, rSky, curve);
    }
  };
  for (let i = 0; i < 2600; i++) {
    const x = rSky() * 4096;
    const y = rSky() * 1024;
    const angle = -0.35 + Math.sin(x * 9e-3 + y * 8e-3) * 0.56 + (rSky() - 0.5) * 0.56;
    skyDab(x, y, 22 + rSky() * 96, angle, skyBlues, 0.11 + rSky() * 0.25);
  }
  const cloudBank = (x, y, span, height) => {
    for (let lobe = 0; lobe < 7; lobe++) {
      const t = lobe / 6;
      const cx = x + span * (t - 0.5);
      const cy = y - height * (t * 0.42 + rSky() * 0.32);
      const h = height * (0.22 + rSky() * 0.65) * (0.54 + Math.sin(t * Math.PI) * 0.46);
      for (let i = 0; i < 32; i++) {
        const angle = rSky() * Math.PI * 2;
        const radius = Math.sqrt(rSky());
        const dx = Math.cos(angle) * radius;
        const dy = Math.sin(angle) * radius;
        const sunlit = dy < -0.38 + dx * 0.26 + rSky() * 0.68;
        const size = (15 + span * 0.13) * (0.36 + rSky()) * (i < 7 ? 1.62 : 0.85);
        skyDab(
          cx + dx * span * 0.18,
          cy + dy * h,
          size,
          -0.2 + dx * 0.42 + (rSky() - 0.5) * 0.52,
          sunlit ? cloudWarm : cloudCool,
          (0.38 + rSky() * 0.52) * (1.16 - radius * 0.45)
        );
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
  for (let i = 0; i < 650; i++) {
    skyDab(
      rSky() * 4096,
      280 + rSky() * 710,
      16 + rSky() * 58,
      -0.19 + (rSky() - 0.5) * 0.5,
      i % 3 ? cloudCool : cloudWarm,
      0.16 + rSky() * 0.36
    );
  }
  const skyOilPainting = cfgColor(skyCanvas, 1, 1);
  skyOilPainting.wrapT = THREE.ClampToEdgeWrapping;

  // 100% Mathematically Seamless 512x512 RGB Impressionist Cloud Brushwork Atlas (CanvasTexture)
  // R: Bold chunky Monet cumulus oil-paint dabs
  // G: Fine directional bristle ridges & impasto relief
  // B: Cross-angled palette-knife cloud puffs & feathered wisp dabs
  const cbSize = 512;
  const makeSeamlessChannel = (seed, baseVal, drawFn) => {
    const c = document.createElement("canvas");
    c.width = cbSize;
    c.height = cbSize;
    const ctx = c.getContext("2d");
    const v = Math.round(baseVal * 255);
    ctx.fillStyle = `rgb(${v},${v},${v})`;
    ctx.fillRect(0, 0, cbSize, cbSize);
    const r = seededRandom(seed);
    const wrapStroke = (x, y, len, w, ang, lum, alpha, curve = 0) => {
      const g = Math.round(THREE.MathUtils.clamp(lum, 0, 1) * 255);
      const col = `rgb(${g},${g},${g})`;
      const wx = THREE.MathUtils.euclideanModulo(x, cbSize);
      const wy = THREE.MathUtils.euclideanModulo(y, cbSize);
      // Fixed per-stroke sub-seed ensures wrapped copies are 100% pixel-identical across all 4 borders!
      const subSeed = Math.floor(r() * 1e7) + 17;
      const reach = len * 0.65 + w + Math.abs(curve) + 18;
      for (let ox = -1; ox <= 1; ox++) {
        const px = wx + ox * cbSize;
        if (px + reach < 0 || px - reach > cbSize) continue;
        for (let oy = -1; oy <= 1; oy++) {
          const py = wy + oy * cbSize;
          if (py + reach < 0 || py - reach > cbSize) continue;
          paintOilStroke(ctx, px, py, len, w, ang, col, alpha, seededRandom(subSeed), curve);
        }
      }
    };
    drawFn(ctx, r, wrapStroke);
    return ctx.getImageData(0, 0, cbSize, cbSize).data;
  };

  const TWO_PI = Math.PI * 2;
  const cbR = makeSeamlessChannel(41801, 0.44, (_ctx, r, wrapStroke) => {
    for (let i = 0; i < 960; i++) {
      const x = r() * cbSize;
      const y = r() * cbSize;
      const len = 26 + r() * 58;
      const w = len * (0.34 + r() * 0.34);
      const ang = -0.14 + Math.sin((x / cbSize) * TWO_PI + (y / cbSize) * TWO_PI) * 0.26 + (r() - 0.5) * 0.48;
      const lum = r() < 0.56 ? 0.66 + r() * 0.34 : 0.06 + r() * 0.32;
      wrapStroke(x, y, len, w, ang, lum, 0.34 + r() * 0.38, (r() - 0.5) * len * 0.32);
    }
  });
  const cbG = makeSeamlessChannel(41809, 0.50, (_ctx, r, wrapStroke) => {
    for (let i = 0; i < 1650; i++) {
      const x = r() * cbSize;
      const y = r() * cbSize;
      const len = 18 + r() * 44;
      const w = 3.0 + r() * 7.5;
      const ang = -0.12 + Math.cos((y / cbSize) * TWO_PI * 2) * 0.16 + (r() - 0.5) * 0.44;
      const lum = r() < 0.52 ? 0.74 + r() * 0.26 : 0.04 + r() * 0.26;
      wrapStroke(x, y, len, w, ang, lum, 0.36 + r() * 0.40, (r() - 0.5) * len * 0.24);
    }
  });
  const cbB = makeSeamlessChannel(41817, 0.46, (_ctx, r, wrapStroke) => {
    for (let i = 0; i < 780; i++) {
      const x = r() * cbSize;
      const y = r() * cbSize;
      const len = 30 + r() * 64;
      const w = len * (0.28 + r() * 0.30);
      const ang = 0.32 + Math.sin((x / cbSize) * TWO_PI) * 0.22 + (r() - 0.5) * 0.52;
      const lum = r() < 0.55 ? 0.68 + r() * 0.32 : 0.08 + r() * 0.30;
      wrapStroke(x, y, len, w, ang, lum, 0.30 + r() * 0.36, (r() - 0.5) * len * 0.28);
    }
  });

  const cloudBrushCanvas = document.createElement("canvas");
  cloudBrushCanvas.width = cbSize;
  cloudBrushCanvas.height = cbSize;
  const cbCtx = cloudBrushCanvas.getContext("2d");
  const cbImg = cbCtx.createImageData(cbSize, cbSize);
  const dst = cbImg.data;
  for (let i = 0; i < cbSize * cbSize; i++) {
    const p = i * 4;
    dst[p] = cbR[p];
    dst[p + 1] = cbG[p];
    dst[p + 2] = cbB[p];
    dst[p + 3] = 255;
  }
  cbCtx.putImageData(cbImg, 0, 0);
  const cloudBrushMap = cfgLinear(cloudBrushCanvas, 1, 1, false);
  const bumpCanvas = document.createElement("canvas");
  bumpCanvas.width = 512;
  bumpCanvas.height = 512;
  const bCtx = bumpCanvas.getContext("2d");
  bCtx.fillStyle = "#808080";
  bCtx.fillRect(0, 0, 512, 512);
  const rBump = seededRandom(2026);
  for (let i = 0; i < 512; i += 3) {
    bCtx.fillStyle = i % 6 === 0 ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.06)";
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
  const dressCanvas = document.createElement("canvas");
  dressCanvas.width = 1024;
  dressCanvas.height = 1024;
  const dCtx = dressCanvas.getContext("2d");
  const dFoldCanvas = document.createElement("canvas");
  dFoldCanvas.width = 1024;
  dFoldCanvas.height = 1024;
  const dfCtx = dFoldCanvas.getContext("2d");
  dfCtx.fillStyle = "#808080";
  dfCtx.fillRect(0, 0, 1024, 1024);
  const dGrad = dCtx.createLinearGradient(0, 0, 0, 1024);
  dGrad.addColorStop(0, "#f3ecda");
  dGrad.addColorStop(0.28, "#e3e6e6");
  dGrad.addColorStop(0.62, "#b9cce1");
  dGrad.addColorStop(0.86, "#99aeca");
  dGrad.addColorStop(1, "#d3dac8");
  dCtx.fillStyle = dGrad;
  dCtx.fillRect(0, 0, 1024, 1024);
  const rDress = seededRandom(8841);
  for (let f = 0; f < 16; f++) {
    const startX = f / 16 * 1024;
    const isShadowValley = f % 2 === 0;
    const strokeCol = isShadowValley ? f % 4 === 0 ? "#8faac2" : "#a6adc4" : "#f7f1e0";
    const bumpCol = isShadowValley ? "#525252" : "#c8c8c8";
    for (let s = 0; s < 24; s++) {
      const t = s / 23;
      const px = (startX + t * 240 + Math.sin(t * 5 + f) * 32) % 1024;
      const py = 40 + t * 940;
      const ang = Math.PI * 0.42 + Math.cos(t * 4 + f) * 0.16;
      paintOilStroke(dCtx, px, py, 68 + rDress() * 54, 18 + rDress() * 20, ang, strokeCol, 0.24, rDress, 8);
      paintOilStroke(dfCtx, px, py, 68 + rDress() * 54, 18 + rDress() * 20, ang, bumpCol, 0.28, rDress, 8);
    }
  }
  const dressHighlights = ["#faf5e6", "#f2e8cf", "#e9dfbe", "#e2ebd2"];
  const dressShadows = ["#8ea9c4", "#a1b8ce", "#b5b2c9", "#7d98b4", "#98b4c2"];
  const hemBounce = ["#f0d698", "#cfd5a5", "#99b9b6", "#f5e6bd"];
  for (let i = 0; i < 2400; i++) {
    const x = rDress() * 1024;
    const y = rDress() * 1024;
    const nearHem = y > 760;
    const ang = 1.13 + 0.36 * Math.sin(x * 0.025 - y * 9e-3) + (rDress() - 0.5) * 0.6;
    let col;
    let bShade;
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
  const silk = ["#506999", "#728cb3", "#aba1c6", "#e1b87f", "#fff9de", "#96bcbd"];
  for (let i = 0; i < 420; i++) {
    const x = rDress() * 1024;
    const y = 478 + rDress() * 438;
    const length = 24 + rDress() * 132;
    const angle = 1.22 + Math.sin(x * 0.021 - y * 8e-3) * 0.32;
    const pigment = silk[Math.floor(rDress() * silk.length)];
    const width = 1.5 + rDress() * 6;
    paintOilStroke(dCtx, x, y, length, width, angle, pigment, 0.34 + rDress() * 0.38, rDress, 10);
    paintOilStroke(dfCtx, x, y, length, width, angle, "#e1e1e1", 0.43, rDress, 10);
  }
  for (const y of [897, 917, 953, 1005]) {
    dCtx.fillStyle = "#566e92";
    dCtx.fillRect(0, y, 1024, 7);
    dCtx.fillStyle = "#fff5d6";
    dCtx.fillRect(0, y + 7, 1024, 5);
    dfCtx.fillStyle = "#ededed";
    dfCtx.fillRect(0, y + 3, 1024, 9);
  }
  dCtx.strokeStyle = "#fff2d8";
  dCtx.lineWidth = 3;
  for (let x = 0; x < 1024; x += 16) {
    dCtx.beginPath();
    dCtx.moveTo(x, 967);
    dCtx.quadraticCurveTo(x + 8, 1025, x + 16, 967);
    dCtx.moveTo(x, 985);
    dCtx.quadraticCurveTo(x + 8, 949, x + 16, 985);
    dCtx.stroke();
    paintOilStroke(dCtx, x, 940, 11, 7, 1.4, "#fff8e8", 0.9, rDress);
    paintOilStroke(dfCtx, x, 940, 11, 7, 1.4, "#eeeeee", 0.9, rDress);
  }
  const dressAlbedo = cfgColor(dressCanvas, 1, 1);
  const dressFoldBump = cfgLinear(dFoldCanvas, 1, 1);
  const pUnderCanvas = document.createElement("canvas");
  pUnderCanvas.width = 512;
  pUnderCanvas.height = 512;
  const puCtx = pUnderCanvas.getContext("2d");
  const puGrad = puCtx.createRadialGradient(256, 256, 12, 256, 256, 256);
  puGrad.addColorStop(0, "#163f22");
  puGrad.addColorStop(0.32, "#286631");
  puGrad.addColorStop(0.72, "#4e8f3c");
  puGrad.addColorStop(0.92, "#73a649");
  puGrad.addColorStop(1, "#224f28");
  puCtx.fillStyle = puGrad;
  puCtx.fillRect(0, 0, 512, 512);
  const rPara = seededRandom(5519);
  const paraGreens = ["#194624", "#2b6734", "#3f813c", "#5fa042", "#82b24e", "#215730", "#96bd5b"];
  for (let i = 0; i < 1200; i++) {
    const rad = 14 + rPara() * 238;
    const ang = rPara() * Math.PI * 2;
    const x = 256 + Math.cos(ang) * rad;
    const y = 256 + Math.sin(ang) * rad;
    const col = paraGreens[Math.floor(rPara() * paraGreens.length)];
    paintOilStroke(puCtx, x, y, 18 + rPara() * 38, 6 + rPara() * 12, ang + (rPara() - 0.5) * 0.35, col, 0.48 + rPara() * 0.38, rPara);
  }
  puCtx.strokeStyle = "rgba(16, 42, 20, 0.58)";
  puCtx.lineWidth = 4;
  for (let k = 0; k < 10; k++) {
    const a = k / 10 * Math.PI * 2;
    puCtx.beginPath();
    puCtx.moveTo(256, 256);
    puCtx.lineTo(256 + Math.cos(a) * 256, 256 + Math.sin(a) * 256);
    puCtx.stroke();
  }
  const parasolUnderAlbedo = cfgColor(pUnderCanvas, 1, 1, true);
  const pOuterCanvas = document.createElement("canvas");
  pOuterCanvas.width = 512;
  pOuterCanvas.height = 512;
  const poCtx = pOuterCanvas.getContext("2d");
  const poGrad = poCtx.createRadialGradient(256, 256, 12, 256, 256, 256);
  poGrad.addColorStop(0, "#d8dec2");
  poGrad.addColorStop(0.55, "#ece8d3");
  poGrad.addColorStop(1, "#ced8bc");
  poCtx.fillStyle = poGrad;
  poCtx.fillRect(0, 0, 512, 512);
  const outerCols = ["#f4efe0", "#e3e4cf", "#c9d7bd", "#dce4d4", "#eef0dc"];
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
  const buildPortraitCanvas = (seed, warmSkin, shadowSkin, cheekRose, hairTone, isChild) => {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 512;
    const ctx = c.getContext("2d");
    const rand = seededRandom(seed);
    const planes = ctx.createLinearGradient(168, 0, 344, 0);
    planes.addColorStop(0, isChild ? "#96634e" : "#b77e67");
    planes.addColorStop(0.25, shadowSkin);
    planes.addColorStop(0.57, warmSkin);
    planes.addColorStop(0.83, "#f2c39c");
    planes.addColorStop(1, isChild ? "#995f4a" : "#b87e6a");
    ctx.fillStyle = planes;
    ctx.fillRect(0, 0, 512, 512);
    const skinTones = [warmSkin, shadowSkin, "#e4ba9b", "#c68f71", "#d8a68a"];
    for (let i = 0; i < 620; i++) {
      paintOilStroke(
        ctx,
        rand() * 512,
        rand() * 512,
        8 + rand() * 19,
        6 + rand() * 11,
        (rand() - 0.5) * 1.4,
        skinTones[Math.floor(rand() * skinTones.length)],
        isChild ? 0.14 : 0.08,
        rand
      );
    }
    const cx = 256;
    const cy = 256;
    ctx.fillStyle = hairTone;
    if (!isChild) {
      // Keep the loose hair strokes behind the temples and away from the cheeks.
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(512, 0);
      ctx.lineTo(512, 413);
      ctx.bezierCurveTo(419, 413, 396, 368, 381, 294);
      ctx.bezierCurveTo(372, 253, 350, 234, 328, 206);
      ctx.quadraticCurveTo(303, 177, 244, 159);
      ctx.quadraticCurveTo(186, 187, 173, 224);
      ctx.quadraticCurveTo(141, 250, 131, 294);
      ctx.bezierCurveTo(116, 368, 93, 413, 0, 413);
      ctx.closePath();
      ctx.clip();
      ctx.fill();
    }
    ctx.fillRect(0, 0, 512, 144);
    ctx.fillRect(0, 0, 148, 356);
    ctx.fillRect(364, 0, 148, 356);
    for (let i = 0; i < 520; i++) {
      const side = rand();
      let hx;
      let hy;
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
      const hCol = rand() > 0.35 ? hairTone : "#544238";
      paintOilStroke(ctx, hx, hy, 26 + rand() * 44, 9 + rand() * 16, 0.25 + (rand() - 0.5) * 0.7, hCol, 0.78, rand);
    }
    if (!isChild) {
      ctx.restore();
      const parasShade = ctx.createLinearGradient(cx, 145, cx, 320);
      parasShade.addColorStop(0, "rgba(62, 84, 72, 0.22)");
      parasShade.addColorStop(0.55, "rgba(84, 98, 86, 0.08)");
      parasShade.addColorStop(1, "rgba(130, 102, 86, 0.0)");
      ctx.fillStyle = parasShade;
      ctx.fillRect(0, 0, c.width, 320);
    }
    const drawSoftWash = (x, y, r, col) => {
      const g = ctx.createRadialGradient(x, y, 2, x, y, r);
      g.addColorStop(0, col);
      g.addColorStop(1, col.replace(/[\d.]+\)$/, "0)"));
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    };
    if (!isChild) {
      paintCamilleFeatures(ctx, cx, cy, cheekRose, rand, drawSoftWash);
      return c;
    }
    const eyeSpan = 27;
    const eyeY = cy - 2;
    for (const side of [-1, 1]) {
      const x = cx + side * eyeSpan;
      drawSoftWash(x + side * 13, eyeY + 40, 43, cheekRose);
      drawSoftWash(x, eyeY - 5, 31, "rgba(75,42,40,0.43)");
      paintOilStroke(ctx, x + side * 2, eyeY - 19, 33, 7, side * 0.084, "#58372d", 0.84, rand, -8);
      paintOilStroke(ctx, x, eyeY - 7, 26, 6, -side * 0.12, "#8c5645", 0.8, rand, -5);
      paintOilStroke(ctx, x, eyeY + 2, 22, 10, -side * 0.08, "#d7bba6", 0.83, rand, -2);
      paintOilStroke(ctx, x - 1, eyeY + 1, 12, 15, 1.55, "#412e27", 1, rand);
      paintOilStroke(ctx, x, eyeY - 2, 26, 6, -side * 0.1, "#331f1d", 0.97, rand, -5);
      paintOilStroke(ctx, x + 1, eyeY, 2, 3, 0, "#e6c4a1", 0.72, rand);
      drawSoftWash(x + side * 9, eyeY + 20, 19, "rgba(246,204,172,0.42)");
      paintOilStroke(ctx, cx + side * 7, cy + 34, 8, 5, side * 0.23, "#653731", 0.85, rand);
    }
    paintOilStroke(ctx, cx - 6, cy + 17, 30, 8, 1.63, "#9a6050", 0.63, rand);
    paintOilStroke(ctx, cx + 2, cy + 18, 24, 7, 1.6, "#fbd7b5", 0.44, rand);
    const mouthY = cy + 54;
    paintOilStroke(ctx, cx, mouthY - 3, 31, 10, 0.02, "#ae574d", 0.96, rand);
    paintOilStroke(ctx, cx, mouthY + 5, 25, 10, 0.02, "#d97c69", 0.87, rand);
    paintOilStroke(ctx, cx, mouthY, 33, 5, 0, "#662f30", 0.95, rand, 6);
    paintOilStroke(ctx, cx + 3, mouthY + 6, 13, 4, -0.05, "#ffbd9f", 0.8, rand);
    drawSoftWash(cx, eyeY + 85, 55, "rgba(110, 74, 64, 0.25)");
    return c;
  };
  const camillePortraitAlbedo = cfgColor(
    buildPortraitCanvas(3311, "#e3af94", "#c28a76", "rgba(212, 94, 96, 0.34)", "#3c2e28", false),
    1,
    1,
    true
  );
  const jeanPortraitAlbedo = cfgColor(
    buildPortraitCanvas(4421, "#df9e7a", "#be7e5c", "rgba(210, 102, 78, 0.45)", "#5c412e", true),
    1,
    1,
    true
  );
  const grassCanvas = document.createElement("canvas");
  grassCanvas.width = 512;
  grassCanvas.height = 512;
  const gCtx = grassCanvas.getContext("2d");
  gCtx.clearRect(0, 0, 512, 512);
  const rGrass = seededRandom(6190);
  const grassStrokeCols = [
    "#2a5f3e",
    "#3c7844",
    "#558d42",
    "#79a544",
    "#9bb748",
    "#c4c852",
    "#1f4e42",
    "#4a854c"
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
    gCtx.strokeStyle = rGrass() > 0.45 ? "#d5d25c" : "#89b34d";
    gCtx.lineWidth = 3 + rGrass() * 3.5;
    gCtx.lineCap = "round";
    gCtx.beginPath();
    gCtx.moveTo(baseX + lean * 0.32, 512 - height * 0.42);
    gCtx.quadraticCurveTo(baseX + lean * 0.68, 512 - height * 0.74, baseX + lean * 0.96, 512 - height * 0.95);
    gCtx.stroke();
    if (b % 5 === 1) {
      for (let i = 0; i < 7; i++) {
        const side = i % 2 ? 1 : -1;
        const u = 0.87 + i * 0.023;
        paintOilStroke(
          gCtx,
          baseX + lean * u + side * 4,
          512 - height * u,
          18,
          7,
          -1.57 + side * 0.46,
          i % 3 ? "#e3c270" : "#a78551",
          0.96,
          rGrass
        );
      }
    }
    gCtx.restore();
  }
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
  const flowerCanvas = document.createElement("canvas");
  flowerCanvas.width = 512;
  flowerCanvas.height = 512;
  const fCtx = flowerCanvas.getContext("2d");
  fCtx.clearRect(0, 0, 512, 512);
  const rFlw = seededRandom(7321);
  const stems = [];
  for (let s = 0; s < 6; s++) {
    const bx = 150 + s / 5 * 212 + (rFlw() - 0.5) * 30;
    const tipX = bx + (s - 2.5) * 32 + (rFlw() - 0.5) * 38;
    const tipY = 63 + s % 2 * 72 + rFlw() * 95;
    fCtx.strokeStyle = s % 2 === 0 ? "#4d8242" : "#35693c";
    fCtx.lineWidth = 6 + rFlw() * 4;
    fCtx.lineCap = "round";
    fCtx.beginPath();
    fCtx.moveTo(bx, 512);
    fCtx.quadraticCurveTo((bx + tipX) * 0.5 + (rFlw() - 0.5) * 28, (512 + tipY) * 0.52, tipX, tipY);
    fCtx.stroke();
    paintOilStroke(fCtx, (bx + tipX) * 0.5, 360 + rFlw() * 90, 42, 14, -0.7 + (rFlw() - 0.5) * 1.4, "#5e9444", 0.96, rFlw);
    stems.push({ tipX, tipY, size: 19 + rFlw() * 19 });
  }
  for (const st of stems) {
    const petals = 5 + Math.floor(rFlw() * 4);
    for (let p = 0; p < petals; p++) {
      const ang = p / petals * Math.PI * 2 + rFlw() * 0.4;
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
        p % 2 === 0 ? "#fffdf5" : "#f2eed8",
        0.96,
        rFlw
      );
    }
    paintOilStroke(fCtx, st.tipX, st.tipY, st.size, st.size, rFlw(), "#c18332", 1, rFlw);
    paintOilStroke(fCtx, st.tipX + 2, st.tipY - 4, st.size * 0.62, st.size * 0.52, rFlw(), "#ffdc71", 1, rFlw);
  }
  const flowerSprayAtlas = cfgColor(flowerCanvas, 1, 1, true);
  const meadowCanvas = document.createElement("canvas");
  meadowCanvas.width = 1024;
  meadowCanvas.height = 1024;
  const mCtx = meadowCanvas.getContext("2d");
  mCtx.fillStyle = "#cbd2af";
  mCtx.fillRect(0, 0, 1024, 1024);
  const rMdw = seededRandom(9904);
  const meadowCols = [
    "#2a5d40",
    "#3f7944",
    "#5e9241",
    "#89ad44",
    "#b8bf4a",
    "#d9cf56",
    "#204d46",
    "#74a056",
    "#ece06c"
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
  const poplar = document.createElement("canvas");
  poplar.width = 256;
  poplar.height = 512;
  const tree = poplar.getContext("2d");
  const rTree = seededRandom(3913);
  tree.fillStyle = "#5e5648";
  tree.fillRect(121, 195, 12, 317);
  const foliage = ["#284f50", "#38635a", "#547857", "#789052", "#97a85a", "#c0bd68"];
  for (let i = 0; i < 820; i++) {
    const h = rTree();
    const radius = 92 * Math.sin(Math.PI * h) ** 0.57 * (0.73 + 0.34 * h);
    const x = rTree() * 2 - 1;
    const y = 32 + h * 402;
    const light = 2.5 + 1.7 * x - h * 1.2 + (rTree() - 0.5) * 2.7;
    const shade = foliage[THREE.MathUtils.clamp(Math.round(light), 0, foliage.length - 1)];
    paintOilStroke(
      tree,
      128 + x * radius + 6 * Math.sin(h * 19),
      y,
      12 + rTree() * 53,
      9 + rTree() * 24,
      -1.5 + x * 0.66,
      shade,
      0.95,
      rTree,
      x * 9
    );
  }
  const poplarAlbedo = cfgColor(poplar, 1, 1, true);
  const smockCanvas = document.createElement("canvas");
  smockCanvas.width = 512;
  smockCanvas.height = 512;
  const smCtx = smockCanvas.getContext("2d");
  smCtx.fillStyle = "#6c93b0";
  smCtx.fillRect(0, 0, 512, 512);
  const rSm = seededRandom(3105);
  const smCols = ["#4e7899", "#779fb9", "#9ab9cd", "#436583", "#d0dce2", "#95ae9a", "#6389a6"];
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
  const hatCanvas = document.createElement("canvas");
  hatCanvas.width = 512;
  hatCanvas.height = 512;
  const hCtx = hatCanvas.getContext("2d");
  hCtx.fillStyle = "#d3a56d";
  hCtx.fillRect(0, 0, 512, 512);
  const rHat = seededRandom(7701);
  const hatCols = ["#e4c189", "#c99155", "#b0723f", "#edd5a4", "#9c633a", "#d8ae74"];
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
  const veilCanvas = document.createElement("canvas");
  veilCanvas.width = 256;
  veilCanvas.height = 128;
  const vCtx = veilCanvas.getContext("2d");
  vCtx.fillStyle = "#000000";
  vCtx.fillRect(0, 0, 256, 128);
  const rVeil = seededRandom(4111);
  const vGrad = vCtx.createLinearGradient(0, 0, 256, 0);
  vGrad.addColorStop(0, "rgba(255,255,255,0.95)");
  vGrad.addColorStop(0.65, "rgba(220,220,220,0.75)");
  vGrad.addColorStop(1, "rgba(0,0,0,0.0)");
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
    paintOilStroke(vCtx, x, y, 42 + rVeil() * 56, 7 + rVeil() * 10, (rVeil() - 0.5) * 0.2, "#ffffff", 0.42, rVeil);
  }
  const veilBrushAlpha = cfgLinear(veilCanvas, 1, 1, true);

  // Sculpted Impressionist tree bark (512x1024 deep furrows, warm sunlit umber ridges, violet crevices, moss flecks)
  const barkCanvas = document.createElement("canvas");
  barkCanvas.width = 512;
  barkCanvas.height = 1024;
  const bkCtx = barkCanvas.getContext("2d");
  bkCtx.fillStyle = "#48392f";
  bkCtx.fillRect(0, 0, 512, 1024);

  const barkBumpCanvas = document.createElement("canvas");
  barkBumpCanvas.width = 512;
  barkBumpCanvas.height = 1024;
  const bkbCtx = barkBumpCanvas.getContext("2d");
  bkbCtx.fillStyle = "#808080";
  bkbCtx.fillRect(0, 0, 512, 1024);

  const rBark = seededRandom(5107);
  // Deep vertical furrowed plates (seamless X wrap)
  for (let f = 0; f < 46; f++) {
    const fx = (f / 46) * 512 + (rBark() - 0.5) * 9;
    const isCrevice = f % 2 === 0;
    const pts = [];
    for (let s = 0; s <= 12; s++) {
      pts.push({
        x: fx + Math.sin(s * 0.8 + f * 1.7) * 7 + (rBark() - 0.5) * 5,
        y: (s / 12) * 1024,
      });
    }
    const drawFurrow = (ctx, strokeCol, lw, ox = 0) => {
      ctx.strokeStyle = strokeCol;
      ctx.lineWidth = lw;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(pts[0].x + ox, pts[0].y);
      for (let s = 1; s < pts.length; s++) {
        ctx.lineTo(pts[s].x + ox, pts[s].y);
      }
      ctx.stroke();
    };
    const wCrev = isCrevice ? 4 + rBark() * 6 : 7 + rBark() * 10;
    const colA = isCrevice ? "rgba(28, 22, 22, 0.72)" : "rgba(116, 97, 74, 0.45)";
    const colB = isCrevice ? "rgba(24, 24, 24, 0.85)" : "rgba(218, 218, 218, 0.65)";
    for (const ox of [-512, 0, 512]) {
      drawFurrow(bkCtx, colA, wCrev, ox);
      drawFurrow(bkbCtx, colB, wCrev * 1.05, ox);
    }
  }
  const barkCols = [
    "#28201d", "#372c27", "#4c3e35", "#655241",
    "#7c674f", "#927c5c", "#47513c", "#594c56", "#6f774d"
  ];
  for (let i = 0; i < 1650; i++) {
    const bx = rBark() * 512;
    const by = rBark() * 1024;
    const bLen = 28 + rBark() * 72;
    const bW = 5 + rBark() * 13;
    const ang = Math.PI * 0.5 + (rBark() - 0.5) * 0.2;
    const ci = Math.floor(rBark() * barkCols.length);
    const col = barkCols[ci];
    const alpha = 0.42 + rBark() * 0.42;
    const bumpCol = ci < 2 ? "#2e2e2e" : ci < 4 ? "#6e6e6e" : "#c8c8c8";
    paintOilStroke(bkCtx, bx, by, bLen, bW, ang, col, alpha, rBark, (rBark() - 0.5) * 6);
    paintOilStroke(bkbCtx, bx, by, bLen, bW * 0.9, ang, bumpCol, 0.28, rBark, (rBark() - 0.5) * 6);
    if (bx < 36 || bx > 476) {
      const ox = bx < 36 ? 512 : -512;
      paintOilStroke(bkCtx, bx + ox, by, bLen, bW, ang, col, alpha, rBark, (rBark() - 0.5) * 6);
      paintOilStroke(bkbCtx, bx + ox, by, bLen, bW * 0.9, ang, bumpCol, 0.28, rBark, (rBark() - 0.5) * 6);
    }
  }
  // Subtle horizontal bark lenticels & sunlit lichen flecks
  for (let i = 0; i < 140; i++) {
    const lx = rBark() * 512;
    const ly = rBark() * 1024;
    const isMoss = rBark() < 0.42;
    paintOilStroke(
      bkCtx,
      lx,
      ly,
      isMoss ? 14 + rBark() * 20 : 12 + rBark() * 24,
      isMoss ? 7 + rBark() * 10 : 2.5 + rBark() * 3.5,
      isMoss ? (rBark() - 0.5) * 1.4 : (rBark() - 0.5) * 0.25,
      isMoss ? (rBark() < 0.5 ? "#576841" : "#788557") : "#241c19",
      isMoss ? 0.52 : 0.48,
      rBark
    );
  }
  const barkAlbedo = cfgColor(barkCanvas, 1, 2);
  const barkBump = cfgLinear(barkBumpCanvas, 1, 2);

  // Lush Impressionist 3D tree foliage canopy oil dabs
  const canopyCanvas = document.createElement("canvas");
  canopyCanvas.width = 512;
  canopyCanvas.height = 512;
  const cnCtx = canopyCanvas.getContext("2d");
  cnCtx.fillStyle = "#487447";
  cnCtx.fillRect(0, 0, 512, 512);
  const rCan = seededRandom(8219);
  const canCols = [
    "#1e473f",
    "#2c5e46",
    "#3f7748",
    "#5b8f48",
    "#82a84b",
    "#adc056",
    "#d4cf64",
    "#356159",
    "#6d9a54"
  ];
  for (let i = 0; i < 1800; i++) {
    paintOilStroke(
      cnCtx,
      rCan() * 512,
      rCan() * 512,
      16 + rCan() * 34,
      8 + rCan() * 16,
      (rCan() - 0.5) * Math.PI,
      canCols[Math.floor(rCan() * canCols.length)],
      0.52 + rCan() * 0.42,
      rCan
    );
  }
  const canopyAlbedo = cfgColor(canopyCanvas, 2, 2);

  // Warm Normandy & Giverny village plaster impasto (thick Monet oil brushwork + relief bump)
  const plasterCanvas = document.createElement("canvas");
  plasterCanvas.width = 512;
  plasterCanvas.height = 512;
  const plCtx = plasterCanvas.getContext("2d");
  const plBumpCanvas = document.createElement("canvas");
  plBumpCanvas.width = 512;
  plBumpCanvas.height = 512;
  const plBCtx = plBumpCanvas.getContext("2d");
  plCtx.fillStyle = "#ece2cc";
  plCtx.fillRect(0, 0, 512, 512);
  plBCtx.fillStyle = "#808080";
  plBCtx.fillRect(0, 0, 512, 512);
  const rPlast = seededRandom(6421);
  // Subtle stucco mottling washes (warm sunlit ochre & cool lavender-blue shadows)
  for (let i = 0; i < 45; i++) {
    const gx = rPlast() * 512;
    const gy = rPlast() * 512;
    const gr = 45 + rPlast() * 95;
    const grad = plCtx.createRadialGradient(gx, gy, 4, gx, gy, gr);
    grad.addColorStop(0, i % 3 === 0 ? "rgba(182, 186, 204, 0.22)" : "rgba(244, 218, 178, 0.24)");
    grad.addColorStop(1, "rgba(240, 226, 200, 0)");
    plCtx.fillStyle = grad;
    plCtx.fillRect(0, 0, 512, 512);
  }
  const plastCols = [
    "#f8f0dc", "#efe0c2", "#e4cba4", "#d6c5ae", "#f3e5cb",
    "#c9c2ba", "#e7d2b4", "#dfd4cb", "#f6ebd4", "#d1c1ad"
  ];
  for (let i = 0; i < 2100; i++) {
    const px = rPlast() * 512;
    const py = rPlast() * 512;
    const len = 18 + rPlast() * 48;
    const wid = 8 + rPlast() * 18;
    const ang = (rPlast() - 0.5) * 0.95 + (i % 4 === 0 ? Math.PI * 0.5 : 0);
    const col = plastCols[Math.floor(rPlast() * plastCols.length)];
    paintOilStroke(plCtx, px, py, len, wid, ang, col, 0.36 + rPlast() * 0.36, rPlast, (rPlast() - 0.5) * 8);
    if (i % 2 === 0) {
      const bv = Math.floor(86 + rPlast() * 98);
      paintOilStroke(plBCtx, px, py, len, wid, ang, `rgb(${bv},${bv},${bv})`, 0.42, rPlast);
    }
  }
  const plasterAlbedo = cfgColor(plasterCanvas, 2, 2);
  const plasterBump = cfgLinear(plBumpCanvas, 2, 2);

  // Expressive Monet Impressionist French terracotta & slate roof tiles (with scalloped impasto courses)
  const roofCanvas = document.createElement("canvas");
  roofCanvas.width = 512;
  roofCanvas.height = 512;
  const rfCtx = roofCanvas.getContext("2d");
  const rfBumpCanvas = document.createElement("canvas");
  rfBumpCanvas.width = 512;
  rfBumpCanvas.height = 512;
  const rfBCtx = rfBumpCanvas.getContext("2d");
  rfCtx.fillStyle = "#b8b0a6";
  rfCtx.fillRect(0, 0, 512, 512);
  rfBCtx.fillStyle = "#6c6c6c";
  rfBCtx.fillRect(0, 0, 512, 512);
  const rRoof = seededRandom(7193);
  // Neutral luminous oil tile base (tinted cleanly by each roof material color!)
  const tileLightCols = ["#f2ebe0", "#e4d8ca", "#d6c8ba", "#c8bcc2", "#ede4d4", "#b8b0b8", "#dcd4c4"];
  const tileShadowCols = ["#7d757e", "#8d8280", "#6e6c7a", "#9c8f86"];
  const rows = 16;
  const cols = 12;
  const tileH = 512 / rows;
  const tileW = 512 / cols;
  for (let r = 0; r < rows; r++) {
    const ry = r * tileH;
    const offset = (r % 2) * tileW * 0.5;
    // Course shadow lip
    rfCtx.fillStyle = "rgba(44, 38, 56, 0.34)";
    rfCtx.fillRect(0, ry + tileH - 5, 512, 6);
    rfBCtx.fillStyle = "#363636";
    rfBCtx.fillRect(0, ry + tileH - 5, 512, 5);
    for (let c = -1; c <= cols; c++) {
      const tx = c * tileW + offset;
      const col = rRoof() > 0.22
        ? tileLightCols[Math.floor(rRoof() * tileLightCols.length)]
        : tileShadowCols[Math.floor(rRoof() * tileShadowCols.length)];
      paintOilStroke(
        rfCtx,
        tx + tileW * 0.5,
        ry + tileH * 0.45,
        tileH * 1.12,
        tileW * 0.78,
        Math.PI * 0.5 + (rRoof() - 0.5) * 0.16,
        col,
        0.78 + rRoof() * 0.2,
        rRoof,
        (rRoof() - 0.5) * 4
      );
      const bv = Math.floor(135 + rRoof() * 90);
      paintOilStroke(
        rfBCtx,
        tx + tileW * 0.5,
        ry + tileH * 0.42,
        tileH * 0.95,
        tileW * 0.72,
        Math.PI * 0.5,
        `rgb(${bv},${bv},${bv})`,
        0.65,
        rRoof
      );
      // Subtle vertical seam between overlapping tiles
      rfCtx.fillStyle = "rgba(48, 42, 62, 0.26)";
      rfCtx.fillRect(tx, ry, 2.5, tileH);
    }
  }
  // Painterly moss flecks & broken-color impasto over roof courses
  for (let i = 0; i < 650; i++) {
    const px = rRoof() * 512;
    const py = rRoof() * 512;
    const col = rRoof() < 0.14
      ? "#8ea26c"
      : tileLightCols[Math.floor(rRoof() * tileLightCols.length)];
    paintOilStroke(rfCtx, px, py, 16 + rRoof() * 26, 5 + rRoof() * 9, (rRoof() - 0.5) * 0.35, col, 0.34, rRoof);
  }
  const roofTileAlbedo = cfgColor(roofCanvas, 3, 2);
  const roofTileBump = cfgLinear(rfBumpCanvas, 3, 2);

  // Normandy cut-limestone ashlar masonry (foundations, quoins, churches, chimneys & stone bridges)
  const stoneCanvas = document.createElement("canvas");
  stoneCanvas.width = 512;
  stoneCanvas.height = 512;
  const stCtx = stoneCanvas.getContext("2d");
  const stBumpCanvas = document.createElement("canvas");
  stBumpCanvas.width = 512;
  stBumpCanvas.height = 512;
  const stBCtx = stBumpCanvas.getContext("2d");
  stCtx.fillStyle = "#8a867c";
  stCtx.fillRect(0, 0, 512, 512);
  stBCtx.fillStyle = "#3a3a3a";
  stBCtx.fillRect(0, 0, 512, 512);
  const rStone = seededRandom(8317);
  const stoneCols = [
    "#e5dcc6", "#d7ccb4", "#cbc4b2", "#ded4be", "#c2bcc0",
    "#ebe2ce", "#b9b6a8", "#d2c7ad", "#c9c4be"
  ];
  const sRows = 10;
  const sRowH = 512 / sRows;
  for (let r = 0; r < sRows; r++) {
    const y0 = r * sRowH;
    let x = -(r % 2) * 38;
    while (x < 512) {
      const bw = 62 + rStone() * 56;
      const col = stoneCols[Math.floor(rStone() * stoneCols.length)];
      stCtx.fillStyle = col;
      stCtx.fillRect(x + 3, y0 + 3, bw - 6, sRowH - 6);
      // Warm top highlight & cool lavender-blue bottom shadow per block
      stCtx.fillStyle = "rgba(255, 248, 232, 0.38)";
      stCtx.fillRect(x + 3, y0 + 3, bw - 6, 5);
      stCtx.fillStyle = "rgba(76, 86, 114, 0.28)";
      stCtx.fillRect(x + 3, y0 + sRowH - 8, bw - 6, 5);
      const bv = Math.floor(145 + rStone() * 75);
      stBCtx.fillStyle = `rgb(${bv},${bv},${bv})`;
      stBCtx.fillRect(x + 4, y0 + 4, bw - 8, sRowH - 8);
      // Thick Monet oil strokes inside each stone block
      for (let d = 0; d < 7; d++) {
        const dx = x + 8 + rStone() * Math.max(8, bw - 16);
        const dy = y0 + 8 + rStone() * (sRowH - 16);
        const dCol = stoneCols[Math.floor(rStone() * stoneCols.length)];
        paintOilStroke(stCtx, dx, dy, 18 + rStone() * 28, 7 + rStone() * 11, (rStone() - 0.5) * 0.45, dCol, 0.52, rStone);
        const b2 = Math.floor(110 + rStone() * 110);
        paintOilStroke(stBCtx, dx, dy, 16 + rStone() * 24, 6 + rStone() * 9, (rStone() - 0.5) * 0.4, `rgb(${b2},${b2},${b2})`, 0.45, rStone);
      }
      x += bw;
    }
  }
  // Soft painterly moss & ochre lichen touches on weathered Normandy stone
  for (let i = 0; i < 180; i++) {
    const mx = rStone() * 512;
    const my = rStone() * 512;
    const mCol = rStone() < 0.55 ? "#7a9268" : "#c7b17e";
    paintOilStroke(stCtx, mx, my, 14 + rStone() * 26, 6 + rStone() * 10, (rStone() - 0.5) * 1.1, mCol, 0.24 + rStone() * 0.2, rStone);
  }
  const stoneMasonryAlbedo = cfgColor(stoneCanvas, 2, 2);
  const stoneMasonryBump = cfgLinear(stBumpCanvas, 2, 2);

  // Giverny Japanese Bridge painted verdigris/jade timber (thick Monet broken-color oil strokes!)
  const givCanvas = document.createElement("canvas");
  givCanvas.width = 512;
  givCanvas.height = 512;
  const gvCtx = givCanvas.getContext("2d");
  const gvBumpCanvas = document.createElement("canvas");
  gvBumpCanvas.width = 512;
  gvBumpCanvas.height = 512;
  const gvBCtx = gvBumpCanvas.getContext("2d");
  const gvGrad = gvCtx.createLinearGradient(0, 0, 0, 512);
  gvGrad.addColorStop(0, "#75a886");
  gvGrad.addColorStop(0.5, "#4c876c");
  gvGrad.addColorStop(1, "#35666e");
  gvCtx.fillStyle = gvGrad;
  gvCtx.fillRect(0, 0, 512, 512);
  gvBCtx.fillStyle = "#808080";
  gvBCtx.fillRect(0, 0, 512, 512);
  const rGiv = seededRandom(18991);
  // Authentic Monet Giverny bridge palette: sunlit sage-pistachio, verdigris jade, cerulean blue reflection shadows
  const givCols = [
    "#32666d", "#3f7a6d", "#518e6f", "#6da47c", "#8dbb8c",
    "#b7d2a4", "#45768a", "#5f9389", "#2e5a5c", "#a3c694"
  ];
  for (let i = 0; i < 1650; i++) {
    const px = rGiv() * 512;
    const py = rGiv() * 512;
    const len = 28 + rGiv() * 68;
    const wid = 6 + rGiv() * 14;
    const ang = (rGiv() - 0.5) * 0.22;
    const col = givCols[Math.floor(rGiv() * givCols.length)];
    paintOilStroke(gvCtx, px, py, len, wid, ang, col, 0.44 + rGiv() * 0.4, rGiv, (rGiv() - 0.5) * 5);
    if (i % 2 === 0) {
      const bv = Math.floor(88 + rGiv() * 108);
      paintOilStroke(gvBCtx, px, py, len, wid, ang, `rgb(${bv},${bv},${bv})`, 0.48, rGiv);
    }
  }
  const givernyWoodAlbedo = cfgColor(givCanvas, 2, 1);
  const givernyWoodBump = cfgLinear(gvBumpCanvas, 2, 1);

  // Weathered Monet painted timber deck planks for bridges
  const plankCanvas = document.createElement("canvas");
  plankCanvas.width = 512;
  plankCanvas.height = 512;
  const pkCtx = plankCanvas.getContext("2d");
  pkCtx.fillStyle = "#8a7d6d";
  pkCtx.fillRect(0, 0, 512, 512);
  const rPlk = seededRandom(18995);
  const plankCols = ["#9b8d7a", "#837869", "#a99982", "#706a64", "#6e7d6c", "#b8aa90", "#7c7582"];
  for (let p = 0; p < 8; p++) {
    const py = p * 64;
    pkCtx.fillStyle = plankCols[p % plankCols.length];
    pkCtx.fillRect(0, py + 2, 512, 60);
    pkCtx.fillStyle = "rgba(32, 34, 42, 0.52)";
    pkCtx.fillRect(0, py, 512, 3);
    for (let s = 0; s < 55; s++) {
      paintOilStroke(
        pkCtx,
        rPlk() * 512,
        py + 8 + rPlk() * 48,
        36 + rPlk() * 78,
        5 + rPlk() * 10,
        (rPlk() - 0.5) * 0.12,
        plankCols[Math.floor(rPlk() * plankCols.length)],
        0.52,
        rPlk
      );
    }
  }
  const bridgePlankAlbedo = cfgColor(plankCanvas, 2, 1);

  // French louvered wooden shutters (volets persiennes) painted in thick oil strokes
  const shutCanvas = document.createElement("canvas");
  shutCanvas.width = 256;
  shutCanvas.height = 512;
  const shCtx = shutCanvas.getContext("2d");
  shCtx.fillStyle = "#c8d0cc";
  shCtx.fillRect(0, 0, 256, 512);
  const rShut = seededRandom(6113);
  // Outer wooden stile/rail frame
  shCtx.strokeStyle = "rgba(40, 48, 56, 0.35)";
  shCtx.lineWidth = 18;
  shCtx.strokeRect(10, 10, 236, 492);
  shCtx.fillStyle = "rgba(56, 64, 70, 0.25)";
  shCtx.fillRect(18, 242, 220, 24);
  // Louvered horizontal slats
  for (let y = 32; y < 482; y += 16) {
    if (y > 236 && y < 270) continue;
    shCtx.fillStyle = "rgba(255, 252, 244, 0.36)";
    shCtx.fillRect(26, y, 204, 6);
    shCtx.fillStyle = "rgba(30, 42, 54, 0.38)";
    shCtx.fillRect(26, y + 6, 204, 6);
  }
  const shutDabs = ["#e2eae4", "#bac8c2", "#9fb2ac", "#d5dfd8", "#889ca0"];
  for (let i = 0; i < 480; i++) {
    paintOilStroke(
      shCtx,
      rShut() * 256,
      rShut() * 512,
      14 + rShut() * 28,
      5 + rShut() * 9,
      (rShut() - 0.5) * 0.3,
      shutDabs[Math.floor(rShut() * shutDabs.length)],
      0.34,
      rShut
    );
  }
  const shutterAlbedo = cfgColor(shutCanvas, 1, 1, true);

  // Tall French casement window (petits-bois cream mullions + painterly sky-reflected indigo glass + pane emissive)
  const winCanvas = document.createElement("canvas");
  winCanvas.width = 256;
  winCanvas.height = 512;
  const wnCtx = winCanvas.getContext("2d");
  const winEmCanvas = document.createElement("canvas");
  winEmCanvas.width = 256;
  winEmCanvas.height = 512;
  const wneCtx = winEmCanvas.getContext("2d");
  const wnGrad = wnCtx.createLinearGradient(0, 0, 256, 512);
  wnGrad.addColorStop(0, "#46607d");
  wnGrad.addColorStop(0.45, "#2b3d54");
  wnGrad.addColorStop(1, "#1f2a3c");
  wnCtx.fillStyle = wnGrad;
  wnCtx.fillRect(0, 0, 256, 512);
  wneCtx.fillStyle = "#e8a84a";
  wneCtx.fillRect(0, 0, 256, 512);
  const rWin = seededRandom(7411);
  const glassDabs = ["#5c7da1", "#7ea2be", "#2c3d58", "#3a4f6c", "#98b8cc", "#4b5a78", "#233044"];
  for (let i = 0; i < 360; i++) {
    paintOilStroke(
      wnCtx,
      rWin() * 256,
      rWin() * 512,
      18 + rWin() * 44,
      6 + rWin() * 12,
      -0.65 + (rWin() - 0.5) * 0.45,
      glassDabs[Math.floor(rWin() * glassDabs.length)],
      0.42,
      rWin
    );
    const emTone = rWin() > 0.4 ? "#ffd37a" : "#e3953c";
    paintOilStroke(wneCtx, rWin() * 256, rWin() * 512, 22 + rWin() * 38, 10 + rWin() * 14, (rWin() - 0.5) * 0.6, emTone, 0.35, rWin);
  }
  // Cream painted wooden casement frame & muntin bars (dark on emissive so mullions silhouette against candlelight!)
  const drawMullions = (ctx, col) => {
    ctx.fillStyle = col;
    ctx.fillRect(0, 0, 256, 18);
    ctx.fillRect(0, 494, 256, 18);
    ctx.fillRect(0, 0, 18, 512);
    ctx.fillRect(238, 0, 18, 512);
    ctx.fillRect(120, 0, 16, 512); // central casement astragal
    for (const my of [128, 256, 384]) {
      ctx.fillRect(0, my - 5, 256, 10);
    }
  };
  drawMullions(wnCtx, "#efe5cf");
  drawMullions(wneCtx, "#000000");
  const frenchWindowAlbedo = cfgColor(winCanvas, 1, 1, true);
  const frenchWindowEmissive = cfgColor(winEmCanvas, 1, 1, true);

  // Normandy half-timbering (colombage) weathered painted oak beam texture
  const beamCanvas = document.createElement("canvas");
  beamCanvas.width = 256;
  beamCanvas.height = 512;
  const bmCtx = beamCanvas.getContext("2d");
  bmCtx.fillStyle = "#5c483a";
  bmCtx.fillRect(0, 0, 256, 512);
  const rBm = seededRandom(5527);
  const bmCols = ["#46362c", "#6c5543", "#7d644d", "#514239", "#8d745a", "#4a434a"];
  for (let i = 0; i < 620; i++) {
    paintOilStroke(
      bmCtx,
      rBm() * 256,
      rBm() * 512,
      28 + rBm() * 58,
      5 + rBm() * 11,
      Math.PI * 0.5 + (rBm() - 0.5) * 0.16,
      bmCols[Math.floor(rBm() * bmCols.length)],
      0.56,
      rBm
    );
  }
  const timberBeamAlbedo = cfgColor(beamCanvas, 1, 2);

  // Monet Nymphéas floating Lily Pad (thick impasto swirls of emerald, viridian, chartreuse rim & rose/lavender sky reflection)
  const padCanvas = document.createElement("canvas");
  padCanvas.width = 256;
  padCanvas.height = 256;
  const pdCtx = padCanvas.getContext("2d");
  pdCtx.clearRect(0, 0, 256, 256);
  const rPad = seededRandom(19061);
  pdCtx.save();
  pdCtx.beginPath();
  pdCtx.moveTo(128, 128);
  pdCtx.arc(128, 128, 114, 0.24, Math.PI * 2 - 0.24);
  pdCtx.closePath();
  pdCtx.clip();
  const pdGrad = pdCtx.createRadialGradient(118, 116, 12, 128, 128, 118);
  pdGrad.addColorStop(0, "#2d6a42");
  pdGrad.addColorStop(0.52, "#45884c");
  pdGrad.addColorStop(0.84, "#7eb154");
  pdGrad.addColorStop(1, "#a7c962");
  pdCtx.fillStyle = pdGrad;
  pdCtx.fillRect(0, 0, 256, 256);
  // Radial organic veins
  pdCtx.strokeStyle = "rgba(182, 212, 118, 0.45)";
  pdCtx.lineWidth = 2.5;
  for (let v = 0; v < 14; v++) {
    const a = 0.35 + (v / 13) * (Math.PI * 2 - 0.7);
    pdCtx.beginPath();
    pdCtx.moveTo(128, 128);
    pdCtx.quadraticCurveTo(
      128 + Math.cos(a + 0.12) * 58,
      128 + Math.sin(a + 0.12) * 58,
      128 + Math.cos(a) * 110,
      128 + Math.sin(a) * 110
    );
    pdCtx.stroke();
  }
  const padCols = [
    "#1f5438", "#327545", "#4f944e", "#76b054", "#a9ca62",
    "#3c7c68", "#88b698", "#c8d474", "#b5a6be"
  ];
  for (let i = 0; i < 240; i++) {
    const a = rPad() * Math.PI * 2;
    const rad = Math.sqrt(rPad()) * 112;
    const px = 128 + Math.cos(a) * rad;
    const py = 128 + Math.sin(a) * rad;
    const col = padCols[Math.floor(rPad() * padCols.length)];
    paintOilStroke(pdCtx, px, py, 16 + rPad() * 32, 7 + rPad() * 14, a + Math.PI * 0.5 + (rPad() - 0.5) * 0.6, col, 0.52 + rPad() * 0.36, rPad);
  }
  pdCtx.restore();
  const lilyPadAlbedo = cfgColor(padCanvas, 1, 1, true);

  // Palette-knife Monet Water Lily Petal texture (cream-white tips melting into rose-blush base)
  const petCanvas = document.createElement("canvas");
  petCanvas.width = 256;
  petCanvas.height = 256;
  const ptCtx = petCanvas.getContext("2d");
  const ptGrad = ptCtx.createLinearGradient(0, 256, 0, 0);
  ptGrad.addColorStop(0, "#d46c88");
  ptGrad.addColorStop(0.45, "#f2b8c6");
  ptGrad.addColorStop(0.85, "#fff2ee");
  ptGrad.addColorStop(1, "#ffffff");
  ptCtx.fillStyle = ptGrad;
  ptCtx.fillRect(0, 0, 256, 256);
  const rPet = seededRandom(19069);
  const petCols = ["#ffffff", "#fff3ec", "#fad3dc", "#ee9cb2", "#fff8dc", "#f7c4d0"];
  for (let i = 0; i < 280; i++) {
    paintOilStroke(
      ptCtx,
      rPet() * 256,
      rPet() * 256,
      26 + rPet() * 48,
      8 + rPet() * 14,
      Math.PI * 0.5 + (rPet() - 0.5) * 0.28,
      petCols[Math.floor(rPet() * petCols.length)],
      0.56,
      rPet
    );
  }
  const lilyBlossomAlbedo = cfgColor(petCanvas, 1, 1, true);

  // Giverny Pond-Bank Irises & Water Sedges atlas (Monet violet-blue & golden irises among sword leaves)
  const irisCanvas = document.createElement("canvas");
  irisCanvas.width = 512;
  irisCanvas.height = 512;
  const irCtx = irisCanvas.getContext("2d");
  irCtx.clearRect(0, 0, 512, 512);
  const rIris = seededRandom(19077);
  const irisLeafCols = ["#1f5243", "#2e6d4d", "#45844e", "#6a9d52", "#8cb258", "#275b56"];
  for (let b = 0; b < 24; b++) {
    const t = b / 23;
    const baseX = 64 + t * 384 + (rIris() - 0.5) * 26;
    const h = 280 + rIris() * 195;
    const lean = (t - 0.5) * 160 + (rIris() - 0.5) * 65;
    const w = 15 + rIris() * 12;
    irCtx.fillStyle = irisLeafCols[Math.floor(rIris() * irisLeafCols.length)];
    irCtx.beginPath();
    irCtx.moveTo(baseX - w * 0.5, 512);
    irCtx.quadraticCurveTo(baseX + lean * 0.4 - w * 0.3, 512 - h * 0.58, baseX + lean, 512 - h);
    irCtx.quadraticCurveTo(baseX + lean * 0.45 + w * 0.3, 512 - h * 0.54, baseX + w * 0.5, 512);
    irCtx.closePath();
    irCtx.fill();
  }
  // Monet purple-violet, lavender-blue & occasional golden pond iris blossoms
  const irisBlooms = [
    ["#52469a", "#7f6ec4", "#b8a8e8", "#f6d658"],
    ["#6e438f", "#9e68bf", "#d8b4ec", "#f8da64"],
    ["#3e5b9e", "#6989cc", "#a8c2eb", "#f7dc72"],
    ["#c98c2c", "#e8b43c", "#fae078", "#fff6c0"],
  ];
  for (let f = 0; f < 8; f++) {
    const fx = 95 + (f / 7) * 322 + (rIris() - 0.5) * 30;
    const fy = 68 + (f % 3) * 44 + rIris() * 48;
    const pal = irisBlooms[f % irisBlooms.length];
    for (let p = 0; p < 5; p++) {
      const ang = -Math.PI * 0.5 + (p - 2) * 0.52;
      paintOilStroke(irCtx, fx + Math.cos(ang) * 16, fy + Math.sin(ang) * 18, 34, 15, ang, pal[p % 3], 0.95, rIris, (p - 2) * 3);
    }
    paintOilStroke(irCtx, fx, fy + 2, 16, 11, 0, pal[3], 0.98, rIris);
  }
  const irisAtlas = cfgColor(irisCanvas, 1, 1, true);

  // Riverside tall reeds & cattails atlas
  const reedCanvas = document.createElement("canvas");
  reedCanvas.width = 512;
  reedCanvas.height = 512;
  const rdCtx = reedCanvas.getContext("2d");
  rdCtx.clearRect(0, 0, 512, 512);
  const rReed = seededRandom(9317);
  const reedCols = ["#24513f", "#336844", "#4d7e45", "#719449", "#98a94e", "#1e453b"];
  for (let b = 0; b < 18; b++) {
    const t = b / 17;
    const baseX = 76 + t * 360 + (rReed() - 0.5) * 24;
    const h = 340 + rReed() * 155;
    const lean = (t - 0.5) * 140 + (rReed() - 0.5) * 65;
    const w = 13 + rReed() * 10;
    rdCtx.fillStyle = reedCols[Math.floor(rReed() * reedCols.length)];
    rdCtx.beginPath();
    rdCtx.moveTo(baseX - w * 0.5, 512);
    rdCtx.quadraticCurveTo(baseX + lean * 0.45 - w * 0.25, 512 - h * 0.55, baseX + lean, 512 - h);
    rdCtx.quadraticCurveTo(baseX + lean * 0.45 + w * 0.25, 512 - h * 0.55, baseX + w * 0.5, 512);
    rdCtx.closePath();
    rdCtx.fill();
    // Occasional velvet-brown cattail head
    if (b % 4 === 1) {
      const cx = baseX + lean * 0.82;
      const cy = 512 - h * 0.82;
      paintOilStroke(rdCtx, cx, cy, 46, 15, -Math.PI * 0.5 + lean * 0.002, "#5c3b28", 0.96, rReed);
      paintOilStroke(rdCtx, cx + 2, cy - 4, 38, 8, -Math.PI * 0.5 + lean * 0.002, "#7f5539", 0.82, rReed);
    }
  }
  const reedAtlas = cfgColor(reedCanvas, 1, 1, true);

  // Impressionist Normandy Oak / Woodland Crown (transparent feathery Monet oil brushstrokes)
  const oakCanvas = document.createElement("canvas");
  oakCanvas.width = 512;
  oakCanvas.height = 512;
  const okCtx = oakCanvas.getContext("2d");
  okCtx.clearRect(0, 0, 512, 512);
  const rOak = seededRandom(4729);
  // Subtle branching trunk & limbs
  okCtx.strokeStyle = "#5a4d42";
  okCtx.lineCap = "round";
  okCtx.lineWidth = 22;
  okCtx.beginPath();
  okCtx.moveTo(256, 512);
  okCtx.quadraticCurveTo(252, 395, 256, 290);
  okCtx.stroke();
  for (const [bx, by, w] of [[180, 225, 11], [335, 215, 11], [215, 185, 8], [295, 180, 8]]) {
    okCtx.lineWidth = w;
    okCtx.beginPath();
    okCtx.moveTo(256, 315);
    okCtx.quadraticCurveTo((256 + bx) * 0.5, 275, bx, by);
    okCtx.stroke();
  }
  const oakFoliage = ["#264f4e", "#356657", "#4d7d54", "#6e9550", "#95ad57", "#c6c667", "#dfda7a"];
  const oakLobes = [
    [256, 175, 138, 108],
    [155, 225, 102, 82],
    [358, 222, 104, 84],
    [200, 125, 92, 76],
    [315, 128, 90, 74],
    [256, 255, 125, 72]
  ];
  for (let i = 0; i < 1150; i++) {
    const lobe = oakLobes[Math.floor(rOak() * oakLobes.length)];
    const ang = rOak() * Math.PI * 2;
    const rad = Math.sqrt(rOak());
    const px = lobe[0] + Math.cos(ang) * lobe[2] * rad;
    const py = lobe[1] + Math.sin(ang) * lobe[3] * rad;
    const nx = (px - 256) / 180;
    const ny = (220 - py) / 180;
    const light = 2.6 + nx * 1.45 + ny * 1.65 + (rOak() - 0.5) * 2.1;
    const shade = oakFoliage[THREE.MathUtils.clamp(Math.round(light), 0, oakFoliage.length - 1)];
    paintOilStroke(
      okCtx,
      px,
      py,
      18 + rOak() * 44,
      11 + rOak() * 20,
      -0.45 + nx * 0.65 + (rOak() - 0.5) * 0.9,
      shade,
      0.86 + rOak() * 0.14,
      rOak,
      (rOak() - 0.5) * 10
    );
  }
  const oakBrushAlbedo = cfgColor(oakCanvas, 1, 1, true);

  // Giverny Weeping Willow (cascading airy painterly Monet brushstrokes hanging over riverbanks)
  const wilCanvas = document.createElement("canvas");
  wilCanvas.width = 512;
  wilCanvas.height = 512;
  const wlCtx = wilCanvas.getContext("2d");
  wlCtx.clearRect(0, 0, 512, 512);
  const rWil = seededRandom(6841);
  wlCtx.strokeStyle = "#5c5043";
  wlCtx.lineCap = "round";
  wlCtx.lineWidth = 16;
  wlCtx.beginPath();
  wlCtx.moveTo(256, 512);
  wlCtx.quadraticCurveTo(266, 385, 258, 255);
  wlCtx.stroke();
  const wilCols = ["#244d42", "#35684b", "#4e814e", "#769c52", "#9eb358", "#c2c768"];
  for (let i = 0; i < 560; i++) {
    const u = rWil() * 2 - 1;
    const archTop = 82 + u * u * 118;
    const drapeLen = 190 + (1 - Math.abs(u) * 0.45) * 165;
    const v = rWil();
    const px = 256 + u * (186 + v * 20) + Math.sin(v * 7 + u * 5) * 9;
    const py = archTop + v * drapeLen;
    const light = 2.6 + u * 1.15 + (1 - v) * 1.5 + (rWil() - 0.5) * 1.8;
    const shade = wilCols[THREE.MathUtils.clamp(Math.round(light), 0, wilCols.length - 1)];
    paintOilStroke(
      wlCtx,
      px,
      py,
      24 + rWil() * 44,
      4 + rWil() * 6,
      Math.PI * 0.5 + u * 0.18 + (rWil() - 0.5) * 0.25,
      shade,
      0.78 + rWil() * 0.20,
      rWil,
      u * 7
    );
  }
  const willowBrushAlbedo = cfgColor(wilCanvas, 1, 1, true);

  // High-detail 1024x1024 2x2 Botanical Impressionist Leaf-Cluster Atlas (for 3D volumetric tree crowns)
  // Remember Three.js CanvasTexture flipY = true:
  //   Tile (0, 1) UV u:0..0.5, v:0.5..1.0 -> Canvas (0, 0)     : Dense Sculpted Oak Outer Cluster
  //   Tile (1, 1) UV u:0.5..1, v:0.5..1.0 -> Canvas (512, 0)   : Airy Sunlit Twig-and-Leaf Silhouette Spray
  //   Tile (0, 0) UV u:0..0.5, v:0..0.5   -> Canvas (0, 512)   : Deep Shaded Interior Bough Cluster
  //   Tile (1, 0) UV u:0.5..1, v:0..0.5   -> Canvas (512, 512) : Ascending Argenteuil Poplar Plume
  const leafCanvas = document.createElement("canvas");
  leafCanvas.width = 1024;
  leafCanvas.height = 1024;
  const lfCtx = leafCanvas.getContext("2d");
  lfCtx.clearRect(0, 0, 1024, 1024);
  const rLeaf = seededRandom(5923);

  const paintWoodyTwigFan = (ox, oy, count, reach, thickness, upwardBias = 0) => {
    lfCtx.save();
    lfCtx.beginPath();
    lfCtx.rect(ox + 10, oy + 10, 492, 492);
    lfCtx.clip();
    lfCtx.lineCap = "round";
    const cx = ox + 256;
    const cy = oy + 292 + upwardBias * 65;
    for (let tw = 0; tw < count; tw++) {
      const ang = upwardBias > 0
        ? -Math.PI * 0.5 + ((tw / Math.max(1, count - 1)) - 0.5) * 1.45 + (rLeaf() - 0.5) * 0.2
        : (tw / count) * Math.PI * 2 + (rLeaf() - 0.5) * 0.42;
      const len = reach * (0.72 + rLeaf() * 0.42);
      const mx = cx + Math.cos(ang) * len * 0.52 + (rLeaf() - 0.5) * 26;
      const my = cy + Math.sin(ang) * len * 0.52 + (rLeaf() - 0.5) * 22;
      const ex = cx + Math.cos(ang) * len;
      const ey = cy + Math.sin(ang) * len;
      lfCtx.strokeStyle = tw % 2 === 0 ? "#382c23" : "#4b3b2e";
      lfCtx.lineWidth = thickness * (0.75 + rLeaf() * 0.5);
      lfCtx.beginPath();
      lfCtx.moveTo(cx, cy);
      lfCtx.quadraticCurveTo(mx, my, ex, ey);
      lfCtx.stroke();

      // Secondary fine forked twiglet
      const subAng = ang + (tw % 2 ? 0.48 : -0.48);
      const subLen = len * (0.42 + rLeaf() * 0.22);
      lfCtx.strokeStyle = "#3c3026";
      lfCtx.lineWidth = Math.max(1.8, thickness * 0.48);
      lfCtx.beginPath();
      lfCtx.moveTo(mx, my);
      lfCtx.lineTo(mx + Math.cos(subAng) * subLen, my + Math.sin(subAng) * subLen);
      lfCtx.stroke();
    }
    lfCtx.restore();
  };

  const paintLeafClusterTile = (ox, oy, cfg) => {
    lfCtx.save();
    lfCtx.beginPath();
    lfCtx.rect(ox + 12, oy + 12, 488, 488);
    lfCtx.clip();

    // Organic lobed sub-clumps so silhouettes read as botanical leaf sprays rather than circles
    const lobes = [];
    for (let l = 0; l < cfg.lobeCount; l++) {
      const a = (l / cfg.lobeCount) * Math.PI * 2 + (rLeaf() - 0.5) * 0.55;
      const d = (l === 0 ? 0.08 : 0.36 + rLeaf() * 0.48) * cfg.spread;
      lobes.push({
        x: ox + 256 + Math.cos(a) * d * cfg.scaleX,
        y: oy + 256 + Math.sin(a) * d * cfg.scaleY - cfg.yLift,
        r: (56 + rLeaf() * 54) * cfg.lobeRadius,
      });
    }

    // 1. Deep shadow back-foliage layer (gives crisp dark interior cavities!)
    for (let i = 0; i < cfg.shadowCount; i++) {
      const lobe = lobes[Math.floor(rLeaf() * lobes.length)];
      const a = rLeaf() * Math.PI * 2;
      const rad = Math.pow(rLeaf(), 0.7) * lobe.r * 0.92;
      const lx = lobe.x + Math.cos(a) * rad;
      const ly = lobe.y + Math.sin(a) * rad + 12;
      const col = cfg.shadowPalette[Math.floor(rLeaf() * cfg.shadowPalette.length)];
      paintOilStroke(
        lfCtx,
        lx,
        ly,
        cfg.leafLen * (0.85 + rLeaf() * 0.55),
        cfg.leafW * (0.85 + rLeaf() * 0.45),
        cfg.angleMode === "up" ? -Math.PI * 0.5 + (rLeaf() - 0.5) * 1.15 : a + (rLeaf() - 0.5) * 1.1,
        col,
        0.92 + rLeaf() * 0.08,
        rLeaf,
        (rLeaf() - 0.5) * 7
      );
    }

    // 2. Visible branching woody twigs weaving through the cluster
    paintWoodyTwigFan(ox, oy, cfg.twigCount, cfg.twigReach, cfg.twigThick, cfg.angleMode === "up" ? 1 : 0);

    // 3. Mid-tone articulated leaf brushwork
    for (let i = 0; i < cfg.midCount; i++) {
      const lobe = lobes[Math.floor(rLeaf() * lobes.length)];
      const a = rLeaf() * Math.PI * 2;
      const rad = Math.pow(rLeaf(), 0.65) * lobe.r * 1.06;
      const lx = lobe.x + Math.cos(a) * rad;
      const ly = lobe.y + Math.sin(a) * rad;
      const upLit = ((oy + 260) - ly) / 210 + (lx - (ox + 256)) / 360;
      const idx = THREE.MathUtils.clamp(
        Math.round(cfg.midBias + upLit * 1.9 + (rLeaf() - 0.5) * 2.2),
        0,
        cfg.midPalette.length - 1
      );
      paintOilStroke(
        lfCtx,
        lx,
        ly,
        cfg.leafLen * (0.72 + rLeaf() * 0.58),
        cfg.leafW * (0.68 + rLeaf() * 0.48),
        cfg.angleMode === "up" ? -Math.PI * 0.5 + (rLeaf() - 0.5) * 0.95 : a + (rLeaf() - 0.5) * 0.95,
        cfg.midPalette[idx],
        0.94 + rLeaf() * 0.06,
        rLeaf,
        (rLeaf() - 0.5) * 8
      );
    }

    // 4. Crisp sunlit impasto tip dabs on upper/outer scalloped leaf edges!
    for (let i = 0; i < cfg.hiCount; i++) {
      const lobe = lobes[Math.floor(rLeaf() * lobes.length)];
      const a = -Math.PI * 0.5 + (rLeaf() - 0.5) * 2.4;
      const rad = (0.28 + rLeaf() * 0.82) * lobe.r;
      const lx = lobe.x + Math.cos(a) * rad;
      const ly = lobe.y + Math.sin(a) * rad - 8;
      const col = cfg.hiPalette[Math.floor(rLeaf() * cfg.hiPalette.length)];
      paintOilStroke(
        lfCtx,
        lx,
        ly,
        cfg.leafLen * (0.58 + rLeaf() * 0.44),
        cfg.leafW * (0.56 + rLeaf() * 0.38),
        cfg.angleMode === "up" ? -Math.PI * 0.5 + (rLeaf() - 0.5) * 0.85 : a + (rLeaf() - 0.5) * 0.9,
        col,
        0.94,
        rLeaf,
        (rLeaf() - 0.5) * 6
      );
    }
    lfCtx.restore();
  };

  // Tile (0,0) top-left -> Sculpted Oak Outer Bough Cluster
  paintLeafClusterTile(0, 0, {
    lobeCount: 9,
    spread: 155,
    scaleX: 1.05,
    scaleY: 0.95,
    yLift: 4,
    lobeRadius: 1.05,
    shadowCount: 145,
    midCount: 230,
    hiCount: 105,
    midBias: 2.1,
    leafLen: 26,
    leafW: 13,
    twigCount: 7,
    twigReach: 170,
    twigThick: 5.5,
    angleMode: "radial",
    shadowPalette: ["#132f2a", "#1b4034", "#244e39", "#173732"],
    midPalette: ["#27543b", "#396d40", "#518543", "#6d9d47", "#8fb34c"],
    hiPalette: ["#aec654", "#cfd05c", "#e4dc70", "#d4be52", "#9bb94c"],
  });

  // Tile (512,0) top-right -> Airy Lacy Outer Twig-and-Leaf Silhouette Spray
  paintLeafClusterTile(512, 0, {
    lobeCount: 8,
    spread: 162,
    scaleX: 1.08,
    scaleY: 0.96,
    yLift: 8,
    lobeRadius: 0.82,
    shadowCount: 80,
    midCount: 165,
    hiCount: 95,
    midBias: 2.4,
    leafLen: 22,
    leafW: 11,
    twigCount: 9,
    twigReach: 185,
    twigThick: 4.5,
    angleMode: "radial",
    shadowPalette: ["#173930", "#224a38", "#2d5c3d"],
    midPalette: ["#31633f", "#487c42", "#659646", "#88ae4c", "#a9c255"],
    hiPalette: ["#c4cc5a", "#ded96c", "#e8df7e", "#d6be58", "#b2c654"],
  });

  // Tile (0,512) bottom-left -> Deep Shaded Interior Bough Core Cluster
  paintLeafClusterTile(0, 512, {
    lobeCount: 8,
    spread: 145,
    scaleX: 1.02,
    scaleY: 0.94,
    yLift: 0,
    lobeRadius: 1.12,
    shadowCount: 195,
    midCount: 185,
    hiCount: 45,
    midBias: 1.3,
    leafLen: 29,
    leafW: 15,
    twigCount: 6,
    twigReach: 165,
    twigThick: 6.5,
    angleMode: "radial",
    shadowPalette: ["#0e2524", "#15332d", "#1d4234", "#122b2b"],
    midPalette: ["#1b4134", "#27533b", "#396940", "#4f7f44", "#6b9549"],
    hiPalette: ["#7ea34d", "#99b452", "#b7c45a"],
  });

  // Tile (512,512) bottom-right -> Ascending Argenteuil Poplar Plume
  paintLeafClusterTile(512, 512, {
    lobeCount: 8,
    spread: 148,
    scaleX: 0.74,
    scaleY: 1.22,
    yLift: 6,
    lobeRadius: 0.92,
    shadowCount: 110,
    midCount: 210,
    hiCount: 100,
    midBias: 2.2,
    leafLen: 24,
    leafW: 11,
    twigCount: 7,
    twigReach: 190,
    twigThick: 4.2,
    angleMode: "up",
    shadowPalette: ["#173733", "#224a3c", "#2d5c42"],
    midPalette: ["#2e5f41", "#457947", "#64954c", "#89b054", "#acc362"],
    hiPalette: ["#c4d06b", "#dce07e", "#c9d799", "#e6e28b", "#a9c462"],
  });

  const leafSprayAtlas = cfgColor(leafCanvas, 1, 1, true);

  // High-detail 1024x1024 Giverny garden cascading weeping-willow frond curtain (airy, slender Monet tendrils!)
  const frondCanvas = document.createElement("canvas");
  frondCanvas.width = 1024;
  frondCanvas.height = 1024;
  const frCtx = frondCanvas.getContext("2d");
  frCtx.clearRect(0, 0, 1024, 1024);
  const rFr = seededRandom(8147);
  const frondShadowCols = ["#153833", "#1e4a40", "#2a5e46", "#39724a"];
  const frondLitCols = ["#437c47", "#62974d", "#86ae54", "#adc15c", "#ced26b"];
  for (let pass = 0; pass < 2; pass++) {
    const isShadowPass = pass === 0;
    const strandCount = isShadowPass ? 16 : 22;
    for (let s = 0; s < strandCount; s++) {
      const u = s / (strandCount - 1);
      const sx = 64 + u * 896 + (rFr() - 0.5) * 34;
      const archEdge = Math.abs(u - 0.5) * 2;
      const topY = 14 + archEdge * archEdge * 124 + rFr() * 46;
      // Irregular wispy bottom lengths so willow curtains taper naturally with zero flat horizontal bottom!
      const wispVar = 0.45 + 0.55 * Math.sin(s * 2.15 + pass * 1.3 + 0.7) * Math.sin(s * 2.15 + pass * 1.3 + 0.7);
      const len = (400 + (1 - archEdge * 0.72) * 530) * (0.60 + 0.40 * wispVar) + rFr() * 56;
      const sway = (rFr() - 0.5) * 68;
      frCtx.strokeStyle = isShadowPass ? "#2d4c39" : "#5e7c44";
      frCtx.lineWidth = isShadowPass ? 2.4 : 1.8;
      frCtx.beginPath();
      frCtx.moveTo(sx, topY);
      frCtx.quadraticCurveTo(sx + sway * 0.45, topY + len * 0.52, sx + sway, Math.min(1008, topY + len));
      frCtx.stroke();
      const leaves = 16 + Math.floor((len / 880) * 16);
      for (let k = 0; k < leaves; k++) {
        const t = k / leaves;
        const px = sx + sway * t * t + (rFr() - 0.5) * (12 * (1 - t * 0.45));
        const py = topY + len * t;
        if (py > 1008) break;
        const tipFade = 1 - Math.max(0, (t - 0.72) / 0.28) * 0.58;
        const pal = isShadowPass ? frondShadowCols : frondLitCols;
        const lightVal = isShadowPass
          ? 0.8 + (1 - t * 0.5) * 1.8 + (rFr() - 0.5) * 1.5
          : 1.2 + (1 - t * 0.45) * 2.1 + (t > 0.65 ? 0.9 : 0) + (rFr() - 0.5) * 2.0;
        const col = pal[THREE.MathUtils.clamp(Math.round(lightVal), 0, pal.length - 1)];
        paintOilStroke(
          frCtx,
          px,
          py,
          (26 + rFr() * 34) * tipFade,
          (3.6 + rFr() * 4.2) * tipFade,
          Math.PI * 0.5 + (k % 2 ? 0.20 : -0.20) + (rFr() - 0.5) * 0.14,
          col,
          isShadowPass ? 0.86 : 0.90,
          rFr,
          (k % 2 ? 4 : -4)
        );
      }
    }
  }
  const willowFrondAtlas = cfgColor(frondCanvas, 1, 1, true);

  // Giverny Hanging Wisteria & Vine Curtain Atlas (painterly lavender-violet racemes for Japanese bridges!)
  const wistCanvas = document.createElement("canvas");
  wistCanvas.width = 512;
  wistCanvas.height = 512;
  const wsCtx = wistCanvas.getContext("2d");
  wsCtx.clearRect(0, 0, 512, 512);
  const rWs = seededRandom(19091);
  const wsLeaves = ["#225140", "#326c48", "#4f8b4e", "#76a854", "#98be62"];
  const wsBlooms = ["#6c5bb0", "#8b79cc", "#a896e0", "#c8b6f2", "#e4d4fa", "#b482c8", "#d6a4dc"];
  // Top lush vine foliage crown
  for (let i = 0; i < 110; i++) {
    const lx = 50 + rWs() * 412;
    const ly = 24 + rWs() * 145;
    paintOilStroke(wsCtx, lx, ly, 26 + rWs() * 34, 10 + rWs() * 12, (rWs() - 0.5) * 1.4, wsLeaves[Math.floor(rWs() * wsLeaves.length)], 0.92, rWs);
  }
  // 11 tapering hanging Monet lavender-violet wisteria racemes!
  for (let c = 0; c < 11; c++) {
    const u = c / 10;
    const cx = 62 + u * 388 + (rWs() - 0.5) * 20;
    const startY = 72 + Math.abs(u - 0.5) * 70 + rWs() * 32;
    const drop = 190 + (1 - Math.abs(u - 0.5) * 1.1) * 185 + rWs() * 48;
    const dabs = 16 + Math.floor(rWs() * 8);
    for (let d = 0; d < dabs; d++) {
      const t = d / dabs;
      const spread = (1 - t * 0.78) * 28;
      const bx = cx + (rWs() - 0.5) * spread;
      const by = startY + t * drop;
      if (by > 496) break;
      const sz = (14 + rWs() * 16) * (1 - t * 0.45);
      const col = wsBlooms[THREE.MathUtils.clamp(Math.round(1.5 + t * 3.8 + (rWs() - 0.5) * 2.5), 0, wsBlooms.length - 1)];
      paintOilStroke(wsCtx, bx, by, sz, sz * 0.68, Math.PI * 0.5 + (rWs() - 0.5) * 0.6, col, 0.94, rWs);
    }
  }
  const wisteriaAtlas = cfgColor(wistCanvas, 1, 1, true);

  // Giverny Climbing Rose Vine Atlas (organic French cottage doorway foliage & blush/crimson roses!)
  const roseCanvas = document.createElement("canvas");
  roseCanvas.width = 512;
  roseCanvas.height = 512;
  const rsCtx = roseCanvas.getContext("2d");
  rsCtx.clearRect(0, 0, 512, 512);
  const rRs = seededRandom(19097);
  const rsLeaves = ["#1f4e3c", "#2d6844", "#44824a", "#669c50", "#89b458"];
  const rsBlooms = ["#cf4452", "#e8687c", "#f498ae", "#fbd0dc", "#fff0ea", "#d95468"];
  // Organic arching vine cluster framing an open vertical strip
  for (let i = 0; i < 260; i++) {
    const t = rRs();
    const x = 140 + Math.sin(t * 7.2) * 58 + (rRs() - 0.5) * 185;
    const y = 26 + t * 462;
    paintOilStroke(rsCtx, x, y, 22 + rRs() * 30, 10 + rRs() * 12, (rRs() - 0.5) * 2.2, rsLeaves[Math.floor(rRs() * rsLeaves.length)], 0.92, rRs);
  }
  // Clustered Monet garden roses tucked naturally among the leaves
  for (let r = 0; r < 24; r++) {
    const t = rRs();
    const rx = 155 + Math.sin(t * 7.2) * 52 + (rRs() - 0.5) * 155;
    const ry = 48 + t * 416;
    const rSz = 16 + rRs() * 14;
    for (let p = 0; p < 5; p++) {
      const a = (p / 5) * Math.PI * 2 + rRs() * 0.5;
      const col = rsBlooms[Math.floor(rRs() * rsBlooms.length)];
      paintOilStroke(rsCtx, rx + Math.cos(a) * rSz * 0.35, ry + Math.sin(a) * rSz * 0.35, rSz * 0.85, rSz * 0.6, a, col, 0.95, rRs);
    }
    paintOilStroke(rsCtx, rx, ry, rSz * 0.45, rSz * 0.45, rRs(), "#ffe4ec", 0.95, rRs);
  }
  const climbingRoseAtlas = cfgColor(roseCanvas, 1, 1, true);
  const { structureBillboardAtlas, structureBillboardEmissive } = buildStructureBillboardAtlases(cfgColor);

  return {
    skyOilPainting,
    cloudBrushMap,
    impastoBump,
    dressAlbedo,
    dressFoldBump,
    parasolUnderAlbedo,
    parasolOuterAlbedo,
    camillePortraitAlbedo,
    jeanPortraitAlbedo,
    meadowAlbedo,
    poplarAlbedo,
    oakBrushAlbedo,
    willowBrushAlbedo,
    leafSprayAtlas,
    willowFrondAtlas,
    wisteriaAtlas,
    climbingRoseAtlas,
    structureBillboardAtlas,
    structureBillboardEmissive,
    grassBrushAtlas,
    flowerSprayAtlas,
    smockAlbedo,
    strawHatAlbedo,
    veilBrushAlpha,
    barkAlbedo,
    barkBump,
    canopyAlbedo,
    plasterAlbedo,
    plasterBump,
    roofTileAlbedo,
    roofTileBump,
    stoneMasonryAlbedo,
    stoneMasonryBump,
    givernyWoodAlbedo,
    givernyWoodBump,
    bridgePlankAlbedo,
    shutterAlbedo,
    frenchWindowAlbedo,
    frenchWindowEmissive,
    timberBeamAlbedo,
    lilyPadAlbedo,
    lilyBlossomAlbedo,
    irisAtlas,
    reedAtlas,
    dispose: () => {
      skyOilPainting.dispose();
      cloudBrushMap.dispose();
      impastoBump.dispose();
      dressAlbedo.dispose();
      dressFoldBump.dispose();
      parasolUnderAlbedo.dispose();
      parasolOuterAlbedo.dispose();
      camillePortraitAlbedo.dispose();
      jeanPortraitAlbedo.dispose();
      meadowAlbedo.dispose();
      poplarAlbedo.dispose();
      oakBrushAlbedo.dispose();
      willowBrushAlbedo.dispose();
      leafSprayAtlas.dispose();
      willowFrondAtlas.dispose();
      wisteriaAtlas.dispose();
      climbingRoseAtlas.dispose();
      structureBillboardAtlas.dispose();
      structureBillboardEmissive.dispose();
      grassBrushAtlas.dispose();
      flowerSprayAtlas.dispose();
      smockAlbedo.dispose();
      strawHatAlbedo.dispose();
      veilBrushAlpha.dispose();
      barkAlbedo.dispose();
      barkBump.dispose();
      canopyAlbedo.dispose();
      plasterAlbedo.dispose();
      plasterBump.dispose();
      roofTileAlbedo.dispose();
      roofTileBump.dispose();
      stoneMasonryAlbedo.dispose();
      stoneMasonryBump.dispose();
      givernyWoodAlbedo.dispose();
      givernyWoodBump.dispose();
      bridgePlankAlbedo.dispose();
      shutterAlbedo.dispose();
      frenchWindowAlbedo.dispose();
      frenchWindowEmissive.dispose();
      timberBeamAlbedo.dispose();
      lilyPadAlbedo.dispose();
      lilyBlossomAlbedo.dispose();
      irisAtlas.dispose();
      reedAtlas.dispose();
    }
  };
}

function buildStructureBillboardAtlases(cfgColor) {
  const tile = 128;
  const cols = 8;
  const size = tile * cols; // 1024x1024
  const atlasCanvas = document.createElement("canvas");
  atlasCanvas.width = size;
  atlasCanvas.height = size;
  const ctx = atlasCanvas.getContext("2d");

  const emCanvas = document.createElement("canvas");
  emCanvas.width = size;
  emCanvas.height = size;
  const emCtx = emCanvas.getContext("2d");
  emCtx.fillStyle = "#000000";
  emCtx.fillRect(0, 0, size, size);

  const rand = seededRandom(18799);
  const plasterPalette = ["#f5e4c6", "#ebc6b6", "#ebd0a4", "#efe9dc", "#f2cfb0", "#e2d6c2"];
  const roofPalette = ["#b85437", "#c47148", "#53657b", "#9e4b3c", "#645e78"];
  const slateRoof = "#4a5d75";

  const shadeHex = (hex, mul) => {
    const c = new THREE.Color(hex).multiplyScalar(mul);
    return `rgb(${Math.round(c.r * 255)},${Math.round(c.g * 255)},${Math.round(c.b * 255)})`;
  };

  const paintRectDabs = (x, y, w, h, baseHex, count = 14) => {
    ctx.fillStyle = baseHex;
    ctx.fillRect(x, y, w, h);
    const lightHex = shadeHex(baseHex, 1.09);
    const darkHex = shadeHex(baseHex, 0.86);
    for (let i = 0; i < count; i++) {
      const dx = x + rand() * Math.max(1, w - 4);
      const dy = y + rand() * Math.max(1, h - 4);
      paintOilStroke(
        ctx,
        dx,
        dy,
        4 + rand() * Math.min(14, Math.max(w, h) * 0.45),
        2.5 + rand() * 4,
        (rand() - 0.5) * 0.8,
        rand() < 0.5 ? lightHex : darkHex,
        0.55,
        rand
      );
    }
  };

  const drawWindow = (wx, wy, ww, wh) => {
    ctx.fillStyle = "#3a4552";
    ctx.fillRect(wx, wy, ww, wh);
    ctx.fillStyle = "#f2ebda";
    ctx.fillRect(wx + 1, wy + 1, Math.max(1, ww - 2), 1.5);
    emCtx.fillStyle = "#ffbe5c";
    emCtx.fillRect(wx + 0.5, wy + 0.5, Math.max(1, ww - 1), Math.max(1, wh - 1));
  };

  // Rows 0..4, Cols 0..5: Normandy / Giverny Country Houses (plaster x roof)
  for (let r = 0; r < roofPalette.length; r++) {
    for (let p = 0; p < plasterPalette.length; p++) {
      const ox = p * tile;
      const oy = r * tile;
      ctx.save();
      ctx.beginPath();
      ctx.rect(ox + 2, oy + 2, tile - 4, tile - 4);
      ctx.clip();

      const plaster = plasterPalette[p];
      const plasterShadow = shadeHex(plaster, 0.80);
      const roof = roofPalette[r];
      const roofDark = shadeHex(roof, 0.78);

      // Stone plinth & walls (3/4 view: front wall + shaded gable side)
      paintRectDabs(ox + 16, oy + 110, 96, 14, "#cfc7b6", 10);
      paintRectDabs(ox + 18, oy + 62, 66, 52, plaster, 24);
      paintRectDabs(ox + 84, oy + 62, 26, 52, plasterShadow, 12);

      // Gable triangle on right side
      ctx.fillStyle = plasterShadow;
      ctx.beginPath();
      ctx.moveTo(ox + 84, oy + 62);
      ctx.lineTo(ox + 97, oy + 32);
      ctx.lineTo(ox + 110, oy + 62);
      ctx.closePath();
      ctx.fill();

      // Chimney & terracotta pots
      paintRectDabs(ox + 28, oy + 16, 10, 26, "#c9896b", 6);
      ctx.fillStyle = "#c46847";
      ctx.fillRect(ox + 29, oy + 12, 3, 4);
      ctx.fillRect(ox + 34, oy + 12, 3, 4);

      // Pitched overhanging roof
      ctx.fillStyle = roof;
      ctx.beginPath();
      ctx.moveTo(ox + 13, oy + 64);
      ctx.lineTo(ox + 28, oy + 30);
      ctx.lineTo(ox + 97, oy + 30);
      ctx.lineTo(ox + 84, oy + 64);
      ctx.closePath();
      ctx.fill();
      for (let i = 0; i < 24; i++) {
        paintOilStroke(
          ctx,
          ox + 20 + rand() * 72,
          oy + 34 + rand() * 26,
          6 + rand() * 10,
          3 + rand() * 3,
          0.08 + (rand() - 0.5) * 0.2,
          rand() < 0.5 ? shadeHex(roof, 1.12) : roofDark,
          0.6,
          rand
        );
      }
      ctx.fillStyle = roofDark;
      ctx.beginPath();
      ctx.moveTo(ox + 84, oy + 64);
      ctx.lineTo(ox + 97, oy + 30);
      ctx.lineTo(ox + 114, oy + 64);
      ctx.lineTo(ox + 110, oy + 64);
      ctx.lineTo(ox + 97, oy + 35);
      ctx.lineTo(ox + 86, oy + 64);
      ctx.closePath();
      ctx.fill();

      // French windows + shutters + door
      for (const wx of [26, 46, 66]) {
        drawWindow(ox + wx, oy + 70, 8, 13);
        ctx.fillStyle = "#568a6d";
        ctx.fillRect(ox + wx - 3, oy + 70, 2.5, 13);
        ctx.fillRect(ox + wx + 8.5, oy + 70, 2.5, 13);
        if (wx !== 46) {
          drawWindow(ox + wx, oy + 92, 8, 13);
        } else {
          ctx.fillStyle = "#6e4d3a";
          ctx.fillRect(ox + wx, oy + 91, 9, 19);
        }
      }
      ctx.restore();
    }
  }

  // Row 5, Cols 0..5: Vétheuil Village Church (plaster x tall slate spire)
  for (let p = 0; p < plasterPalette.length; p++) {
    const ox = p * tile;
    const oy = 5 * tile;
    ctx.save();
    ctx.beginPath();
    ctx.rect(ox + 2, oy + 2, tile - 4, tile - 4);
    ctx.clip();

    const plaster = plasterPalette[p];
    const stone = "#e4dccb";
    // Nave body + buttresses
    paintRectDabs(ox + 14, oy + 112, 98, 12, "#cfc7b6", 8);
    paintRectDabs(ox + 16, oy + 76, 64, 40, plaster, 20);
    // Nave slate roof
    ctx.fillStyle = slateRoof;
    ctx.beginPath();
    ctx.moveTo(ox + 13, oy + 78);
    ctx.lineTo(ox + 26, oy + 54);
    ctx.lineTo(ox + 78, oy + 54);
    ctx.lineTo(ox + 82, oy + 78);
    ctx.closePath();
    ctx.fill();
    // Lancet windows
    for (const wx of [26, 42, 58]) {
      drawWindow(ox + wx, oy + 85, 6, 16);
    }
    // Soaring stone belltower + spire
    paintRectDabs(ox + 76, oy + 44, 28, 76, stone, 18);
    ctx.fillStyle = "#485566";
    ctx.fillRect(ox + 86, oy + 50, 8, 14);
    ctx.fillStyle = slateRoof;
    ctx.beginPath();
    ctx.moveTo(ox + 74, oy + 44);
    ctx.lineTo(ox + 90, oy + 10);
    ctx.lineTo(ox + 106, oy + 44);
    ctx.closePath();
    ctx.fill();
    // Spire cross finial
    ctx.fillStyle = "#2b3442";
    ctx.fillRect(ox + 89, oy + 4, 2, 7);
    ctx.fillRect(ox + 86, oy + 6, 8, 2);

    ctx.restore();
  }

  // Row 6, Col 0: Monet Haystack (Meules de Giverny)
  {
    const ox = 0;
    const oy = 6 * tile;
    ctx.save();
    ctx.beginPath();
    ctx.rect(ox + 2, oy + 2, tile - 4, tile - 4);
    ctx.clip();
    ctx.fillStyle = "#c8a454";
    ctx.beginPath();
    ctx.moveTo(ox + 16, oy + 122);
    ctx.lineTo(ox + 22, oy + 78);
    ctx.lineTo(ox + 64, oy + 20);
    ctx.lineTo(ox + 106, oy + 78);
    ctx.lineTo(ox + 112, oy + 122);
    ctx.closePath();
    ctx.fill();
    const hayCols = ["#a57c42", "#c8a150", "#e0be68", "#f0d47c", "#8f6f46"];
    for (let i = 0; i < 160; i++) {
      const t = rand();
      const y = oy + 26 + t * 94;
      const halfW = t < 0.55 ? 4 + (t / 0.55) * 42 : 46;
      const u = (rand() * 2 - 1) * halfW;
      const col = u > 0 ? hayCols[Math.min(3, 2 + Math.floor(rand() * 2))] : hayCols[rand() < 0.5 ? 0 : 4];
      paintOilStroke(ctx, ox + 64 + u, y, 8 + rand() * 14, 3 + rand() * 4, (rand() - 0.5) * 0.5, col, 0.85, rand);
    }
    ctx.restore();
  }

  // Row 6, Col 1: Giverny Japanese Arched Bridge
  {
    const ox = tile;
    const oy = 6 * tile;
    ctx.save();
    ctx.beginPath();
    ctx.rect(ox + 2, oy + 2, tile - 4, tile - 4);
    ctx.clip();
    ctx.fillStyle = "#cfC7b6";
    ctx.fillRect(ox + 6, oy + 104, 14, 20);
    ctx.fillRect(ox + 108, oy + 104, 14, 20);
    const drawArchStroke = (yOff, width, col) => {
      ctx.strokeStyle = col;
      ctx.lineWidth = width;
      ctx.beginPath();
      for (let i = 0; i <= 20; i++) {
        const t = (i / 20) * 2 - 1;
        const px = ox + 64 + t * 54;
        const py = oy + yOff - Math.cos(t * Math.PI * 0.5) ** 2 * 36;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
    };
    drawArchStroke(108, 9, "#7bb89f");
    drawArchStroke(88, 4, "#7bb89f");
    drawArchStroke(74, 5, "#8cc4ab");
    ctx.fillStyle = "#6da890";
    for (let i = 0; i <= 8; i++) {
      const t = (i / 8) * 2 - 1;
      const px = ox + 64 + t * 52;
      const py = oy + 108 - Math.cos(t * Math.PI * 0.5) ** 2 * 36;
      ctx.fillRect(px - 2, py - 35, 4, 36);
    }
    ctx.restore();
  }

  // Row 6, Col 2: Normandy Cut-Stone Arch Bridge
  {
    const ox = 2 * tile;
    const oy = 6 * tile;
    ctx.save();
    ctx.beginPath();
    ctx.rect(ox + 2, oy + 2, tile - 4, tile - 4);
    ctx.clip();
    ctx.fillStyle = "#d8d0be";
    ctx.beginPath();
    ctx.moveTo(ox + 8, oy + 124);
    ctx.lineTo(ox + 8, oy + 96);
    for (let i = 0; i <= 20; i++) {
      const t = (i / 20) * 2 - 1;
      ctx.lineTo(ox + 64 + t * 56, oy + 96 - Math.cos(t * Math.PI * 0.5) ** 2 * 32);
    }
    ctx.lineTo(ox + 120, oy + 124);
    ctx.lineTo(ox + 96, oy + 124);
    for (let i = 20; i >= 0; i--) {
      const t = (i / 20) * 2 - 1;
      ctx.lineTo(ox + 64 + t * 34, oy + 124 - Math.cos(t * Math.PI * 0.5) ** 2 * 38);
    }
    ctx.closePath();
    ctx.fill();
    for (let i = 0; i < 40; i++) {
      paintOilStroke(
        ctx,
        ox + 16 + rand() * 96,
        oy + 76 + rand() * 40,
        8 + rand() * 10,
        3 + rand() * 3,
        0,
        rand() < 0.5 ? "#efe8d8" : "#bdb5a2",
        0.55,
        rand
      );
    }
    ctx.restore();
  }

  const structureBillboardAtlas = cfgColor(atlasCanvas, 1, 1, true);
  const structureBillboardEmissive = cfgColor(emCanvas, 1, 1, true);
  return { structureBillboardAtlas, structureBillboardEmissive };
}
export {
  createPainterlyTextures,
  paintOilStroke,
  seededRandom
};
