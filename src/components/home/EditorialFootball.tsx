import { useEffect, useState } from 'react';

interface EditorialFootballProps {
  className?: string;
  showShadow?: boolean;
}

let cachedPhotorealFootballWithShadow: string | null = null;
let cachedPhotorealFootballNoShadow: string | null = null;

function hash2D(ix: number, iy: number): number {
  const n = Math.sin(ix * 127.1 + iy * 311.7) * 43758.5453123;
  return n - Math.floor(n);
}

function valueNoise(x: number, y: number): number {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);
  const a = hash2D(ix, iy);
  const b = hash2D(ix + 1, iy);
  const c = hash2D(ix, iy + 1);
  const d = hash2D(ix + 1, iy + 1);
  return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
}

/**
 * Renders a photorealistic, transparent-background editorial studio photograph
 * of an American football with high-density fine pigskin pebbled grain, matte-satin
 * natural leather shading, grain-textured painted white stripes, recessed 4-panel
 * seams, natural rawhide laces, and a soft studio surface shadow.
 */
function renderPhotorealFootballDataUrl(includeShadow: boolean): string | null {
  if (typeof document === 'undefined') return null;
  if (includeShadow && cachedPhotorealFootballWithShadow) {
    return cachedPhotorealFootballWithShadow;
  }
  if (!includeShadow && cachedPhotorealFootballNoShadow) {
    return cachedPhotorealFootballNoShadow;
  }

  const width = 820;
  const height = 520;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const cx = width * 0.5;
  const cy = height * 0.455;
  const rx = width * 0.445;
  const ry = height * 0.36;

  // Natural soft studio shadow grounded beneath the leather belly
  if (includeShadow) {
    ctx.save();
    const shadowOuter = ctx.createRadialGradient(
      cx + 10,
      cy + ry * 0.96,
      rx * 0.08,
      cx + 10,
      cy + ry * 0.96,
      rx * 0.96
    );
    shadowOuter.addColorStop(0, 'rgba(38, 12, 10, 0.36)');
    shadowOuter.addColorStop(0.38, 'rgba(46, 15, 13, 0.18)');
    shadowOuter.addColorStop(0.72, 'rgba(54, 18, 16, 0.06)');
    shadowOuter.addColorStop(1, 'rgba(54, 18, 16, 0)');
    ctx.fillStyle = shadowOuter;
    ctx.translate(cx + 10, cy + ry * 0.95);
    ctx.scale(1, 0.22);
    ctx.beginPath();
    ctx.arc(0, 0, rx * 0.96, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  const imgData = ctx.createImageData(width, height);
  const data = imgData.data;

  // Soft diffused editorial overhead-left studio key light
  const lx = -0.30;
  const ly = -0.62;
  const lz = 0.72;
  const hVecLen = Math.hypot(lx, ly, lz + 1.0);
  const hnx = lx / hVecLen;
  const hny = ly / hVecLen;
  const hnz = (lz + 1.0) / hVecLen;

  // Authentic fine pigskin pebble density (~54 cells across arc)
  const pebbleFreq = 54.0;

  for (let py = 0; py < height; py++) {
    const dy = (py - cy) / ry;
    if (Math.abs(dy) >= 1.04) continue;

    for (let px = 0; px < width; px++) {
      const dx = (px - cx) / rx;
      const adx = Math.abs(dx);
      if (adx >= 1.0) continue;

      const halfSpanY = Math.pow(Math.max(0, 1 - adx * adx), 0.79);
      const normY = dy / (halfSpanY || 0.0001);
      const rSq = dx * dx + normY * normY * (1 - dx * dx);

      const profileDist = Math.abs(dy) - halfSpanY;
      if (profileDist > 0.012) continue;

      const edgeAlpha =
        profileDist <= -0.009
          ? 1
          : Math.max(0, Math.min(1, (-profileDist + 0.012) / 0.021));

      // 3D normal on tapered prolate spheroid
      const nzRaw = Math.sqrt(Math.max(0.001, 1 - Math.min(0.996, rSq)));
      let nx = dx * 0.92;
      let ny = normY * 0.89;
      let nz = nzRaw;
      const nLen = Math.hypot(nx, ny, nz);
      nx /= nLen;
      ny /= nLen;
      nz /= nLen;

      // Spherical-projected UVs with subtle natural hide warp
      const uRaw = Math.asin(Math.max(-0.999, Math.min(0.999, dx))) * pebbleFreq;
      const vRaw =
        Math.asin(Math.max(-0.999, Math.min(0.999, normY))) * pebbleFreq * 0.74;
      const warp = (valueNoise(uRaw * 0.18, vRaw * 0.18) - 0.5) * 0.55;
      const u = uRaw + warp;
      const v = vRaw - warp * 0.6;

      // F1 & F2 Voronoi distances create authentic leather pebble islands separated by narrow grain creases
      const cellX = Math.floor(u);
      const cellY = Math.floor(v);
      let d1 = 9.0;
      let d2 = 9.0;
      let bestDx = 0;
      let bestDy = 0;
      let bestGx = 0;
      let bestGy = 0;

      for (let oy = -1; oy <= 1; oy++) {
        for (let ox = -1; ox <= 1; ox++) {
          const gx = cellX + ox;
          const gy = cellY + oy;
          const jx = 0.18 + 0.64 * hash2D(gx, gy);
          const jy = 0.18 + 0.64 * hash2D(gx + 23.7, gy + 11.3);
          const diffX = gx + jx - u;
          const diffY = gy + jy - v;
          const dSq = diffX * diffX + diffY * diffY;
          if (dSq < d1) {
            d2 = d1;
            d1 = dSq;
            bestDx = diffX;
            bestDy = diffY;
            bestGx = gx;
            bestGy = gy;
          } else if (dSq < d2) {
            d2 = dSq;
          }
        }
      }

      const dist1 = Math.sqrt(d1);
      const dist2 = Math.sqrt(d2);
      const creaseDist = dist2 - dist1; // Small near grain crevices, larger on flat-domed pebble tops

      // Micro pore noise so leather looks tactile and matte rather than smooth plastic
      const microGrain = (valueNoise(u * 2.8, v * 2.8) - 0.5) * 0.35;
      const crownMask = Math.max(0, Math.min(1, creaseDist * 4.2));
      const bumpStrength = 0.42 * crownMask;
      const pnx = nx - bestDx * bumpStrength + microGrain * 0.12;
      const pny = ny - bestDy * bumpStrength + microGrain * 0.12;
      const pnz = nz;
      const pLen = Math.hypot(pnx, pny, pnz);
      const fnx = pnx / pLen;
      const fny = pny / pLen;
      const fnz = pnz / pLen;

      // Natural matte-satin leather illumination (broad soft highlight, deep rich creases)
      const ndotl = fnx * lx + fny * ly + fnz * lz;
      const wrapDiff = Math.max(0, (ndotl + 0.42) / 1.42);
      const ndoth = Math.max(0, fnx * hnx + fny * hny + fnz * hnz);
      const satinHighlight =
        Math.pow(ndoth, 11) * 0.15 * (0.35 + 0.65 * crownMask);
      const softBounce = Math.max(0, ny) * 0.16; // Warm cream/blush ambient bounce underneath
      const edgeFalloff = Math.pow(Math.max(0, nz), 0.38);

      // Rich saddle-chestnut cowhide tones with subtle organic hide mottling
      const hideMottle = (valueNoise(dx * 5.2 + 4, normY * 5.2 + 9) - 0.5) * 16;
      const cellShade = (hash2D(bestGx, bestGy) - 0.5) * 10;
      let baseR = 132 + hideMottle + cellShade;
      let baseG = 53 + (hideMottle + cellShade) * 0.48;
      let baseB = 27 + (hideMottle + cellShade) * 0.25;

      // Painted chalk-white end stripes curving organically over tapered tips
      const stripeArcX = adx - 0.036 * Math.sqrt(Math.max(0, 1 - normY * normY));
      const stripeEdgeJitter = (microGrain * 0.008);
      const rawStripe =
        stripeArcX + stripeEdgeJitter > 0.468 &&
        stripeArcX + stripeEdgeJitter < 0.552
          ? Math.min(
              1,
              Math.min(
                (stripeArcX + stripeEdgeJitter - 0.468) / 0.012,
                (0.552 - (stripeArcX + stripeEdgeJitter)) / 0.012
              )
            )
          : 0;
      // Paint is thicker on pebble crowns and slightly translucent in deep creases
      const stripeWeight = rawStripe * (0.76 + 0.24 * crownMask);

      if (stripeWeight > 0) {
        const paintR = 236;
        const paintG = 227;
        const paintB = 212;
        baseR = baseR * (1 - stripeWeight) + paintR * stripeWeight;
        baseG = baseG * (1 - stripeWeight) + paintG * stripeWeight;
        baseB = baseB * (1 - stripeWeight) + paintB * stripeWeight;
      }

      // Recessed longitudinal panel seams + faint stitched groove contrast
      const seamCenterDist = Math.abs(normY);
      const seamUpperDist = Math.abs(normY + 0.45);
      const seamLowerDist = Math.abs(normY - 0.50);
      const inSeam =
        seamCenterDist < 0.018 || seamUpperDist < 0.018 || seamLowerDist < 0.018;
      const seamShade = inSeam ? 0.54 : 1.0;

      const creaseAO = (0.70 + 0.30 * Math.pow(crownMask, 0.7)) * seamShade;
      const lighting =
        (0.24 + 0.84 * Math.pow(wrapDiff, 1.08) + softBounce) *
        (0.45 + 0.55 * edgeFalloff) *
        creaseAO;

      const r = Math.min(255, Math.max(0, baseR * lighting + satinHighlight * 235));
      const g = Math.min(255, Math.max(0, baseG * lighting + satinHighlight * 205));
      const b = Math.min(255, Math.max(0, baseB * lighting + satinHighlight * 185));

      const idx = (py * width + px) * 4;
      data[idx] = r;
      data[idx + 1] = g;
      data[idx + 2] = b;
      data[idx + 3] = Math.round(edgeAlpha * 255);
    }
  }

  const leatherCanvas = document.createElement('canvas');
  leatherCanvas.width = width;
  leatherCanvas.height = height;
  const leatherCtx = leatherCanvas.getContext('2d');
  if (leatherCtx) {
    leatherCtx.putImageData(imgData, 0, 0);
    ctx.drawImage(leatherCanvas, 0, 0);
  }

  // Natural stitched rawhide laces & recessed leather welt channel
  const spineStartX = cx - rx * 0.335;
  const spineEndX = cx + rx * 0.335;
  const spineY = (t: number) => cy - ry * 0.455 - Math.sin(t * Math.PI) * 14;

  ctx.save();
  // Dark recessed lace seam trench
  ctx.beginPath();
  for (let i = 0; i <= 28; i++) {
    const t = i / 28;
    const x = spineStartX + (spineEndX - spineStartX) * t;
    const y = spineY(t) + 2;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.strokeStyle = 'rgba(26, 7, 4, 0.58)';
  ctx.lineWidth = 15;
  ctx.lineCap = 'round';
  ctx.stroke();

  // Center rawhide spine strip
  ctx.beginPath();
  for (let i = 0; i <= 28; i++) {
    const t = i / 28;
    const x = spineStartX + (spineEndX - spineStartX) * t;
    const y = spineY(t);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.shadowColor = 'rgba(22, 5, 3, 0.50)';
  ctx.shadowBlur = 5;
  ctx.shadowOffsetY = 2.5;
  ctx.strokeStyle = '#EAE0D0';
  ctx.lineWidth = 10;
  ctx.stroke();

  // Subtle top fiber edge along center rawhide
  ctx.shadowColor = 'transparent';
  ctx.strokeStyle = 'rgba(255, 252, 246, 0.52)';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  // 8 wide flat-chamfered white rawhide cross-laces with punched dark eyelets
  const laceCount = 8;
  for (let i = 0; i < laceCount; i++) {
    const t = (i + 0.5) / laceCount;
    const lxPos = spineStartX + 18 + (spineEndX - spineStartX - 36) * t;
    const lyPos = spineY(t);
    const tilt = (t - 0.5) * 9.5;
    const halfH = 19.5 + Math.sin(t * Math.PI) * 3.5;

    const topX = lxPos - tilt;
    const topY = lyPos - halfH;
    const botX = lxPos + tilt;
    const botY = lyPos + halfH;

    // Punched dark eyelet holes in cowhide
    ctx.fillStyle = '#1B0502';
    ctx.beginPath();
    ctx.ellipse(topX, topY, 4.4, 3.6, 0, 0, Math.PI * 2);
    ctx.ellipse(botX, botY, 4.4, 3.6, 0, 0, Math.PI * 2);
    ctx.fill();

    // Soft cast shadow under rawhide lace
    ctx.save();
    ctx.shadowColor = 'rgba(20, 5, 2, 0.55)';
    ctx.shadowBlur = 6;
    ctx.shadowOffsetX = 1.5;
    ctx.shadowOffsetY = 3.5;

    const laceGrad = ctx.createLinearGradient(topX - 4, topY, botX + 4, botY);
    laceGrad.addColorStop(0, '#D4C5B2');
    laceGrad.addColorStop(0.24, '#F4EDE2');
    laceGrad.addColorStop(0.68, '#EAE0D1');
    laceGrad.addColorStop(1, '#BEAC96');

    ctx.strokeStyle = laceGrad;
    ctx.lineWidth = 10.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(topX, topY);
    ctx.lineTo(botX, botY);
    ctx.stroke();
    ctx.restore();

    // Subtle beveled rawhide edge highlight
    ctx.strokeStyle = 'rgba(255, 253, 248, 0.45)';
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(topX - 1.2, topY + 2.5);
    ctx.lineTo(botX - 1.2, botY - 2.5);
    ctx.stroke();
  }
  ctx.restore();

  const dataUrl = canvas.toDataURL('image/png');
  if (includeShadow) cachedPhotorealFootballWithShadow = dataUrl;
  else cachedPhotorealFootballNoShadow = dataUrl;
  return dataUrl;
}

export function EditorialFootball({
  className = 'w-full h-auto',
  showShadow = true,
}: EditorialFootballProps) {
  const [src, setSrc] = useState<string | null>(() =>
    showShadow ? cachedPhotorealFootballWithShadow : cachedPhotorealFootballNoShadow
  );

  useEffect(() => {
    const rendered = renderPhotorealFootballDataUrl(showShadow);
    if (rendered) {
      setSrc(rendered);
    }
  }, [showShadow]);

  if (!src) {
    return <div aria-hidden="true" className={className} />;
  }

  return (
    <img
      src={src}
      alt=""
      aria-hidden="true"
      draggable={false}
      className={`${className} select-none pointer-events-none`}
    />
  );
}
