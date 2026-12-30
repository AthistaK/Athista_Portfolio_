import * as THREE from 'three';

/**
 * White Luxury architectural CanvasTextures:
 * pale limestone paving joints, sunlit architectural glass towers,
 * and pure-white / champagne-gold / graphite signage.
 */

export function createGridFloorTexture(
  accentHex = '#b69a68',
  bgHex = '#efede7',
  gridAlpha = 0.22
): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = bgHex;
  ctx.fillRect(0, 0, size, size);

  const tiles = [
    [0, 0, 'rgba(37,43,45,0.025)'],
    [256, 256, 'rgba(37,43,45,0.02)'],
    [256, 0, 'rgba(255,255,255,0.35)'],
    [0, 256, 'rgba(255,255,255,0.28)'],
  ] as const;
  for (const [x, y, fill] of tiles) {
    ctx.fillStyle = fill;
    ctx.fillRect(x, y, 256, 256);
  }

  ctx.strokeStyle = accentHex;
  ctx.globalAlpha = gridAlpha;
  ctx.lineWidth = 2;
  for (let i = 0; i <= size; i += 128) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, size);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(size, i);
    ctx.stroke();
  }

  ctx.globalAlpha = gridAlpha * 0.4;
  ctx.lineWidth = 1;
  for (let i = 64; i < size; i += 128) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, size);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(size, i);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export function createCityWindowTexture(): THREE.CanvasTexture {
  const w = 256;
  const h = 512;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#e7e9eb';
  ctx.fillRect(0, 0, w, h);

  const cols = 10;
  const rows = 34;
  const cellW = w / cols;
  const cellH = h / rows;

  let seed = 4219;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (let r = 1; r < rows - 1; r++) {
    for (let c = 1; c < cols - 1; c++) {
      const pick = rand();
      if (pick < 0.45) {
        ctx.fillStyle = 'rgba(150, 166, 174, 0.52)';
      } else if (pick < 0.78) {
        ctx.fillStyle = 'rgba(205, 214, 218, 0.65)';
      } else {
        ctx.fillStyle = 'rgba(182, 154, 104, 0.28)';
      }
      ctx.fillRect(c * cellW + 4, r * cellH + 4, cellW - 8, cellH - 8);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export function createSignTexture(
  title: string,
  subtitle: string,
  accent = '#C97857'
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#FDF2DE';
  ctx.fillRect(0, 0, 1024, 256);

  // Double heritage border rule
  ctx.strokeStyle = accent;
  ctx.lineWidth = 4;
  ctx.strokeRect(22, 20, 980, 216);
  ctx.strokeStyle = '#85865C';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(34, 32, 956, 192);

  ctx.fillStyle = '#C97857';
  ctx.font = '600 26px "Inter", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(subtitle.toUpperCase(), 512, 96);

  ctx.fillStyle = '#292523';
  ctx.font = '700 78px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(title.toUpperCase(), 512, 178);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

/** Realistic crushed-granite railway ballast texture */
export function createBallastTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#6c7072';
  ctx.fillRect(0, 0, size, size);

  let seed = 88421;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (let i = 0; i < 6500; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 1.5 + rand() * 3.8;
    const shade = Math.floor(72 + rand() * 92);
    const warm = Math.floor(rand() * 8);
    ctx.fillStyle = `rgb(${shade + warm}, ${shade + Math.floor(warm * 0.5)}, ${shade})`;
    ctx.fillRect(x, y, r, r * (0.7 + rand() * 0.6));
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/** Subtle architectural limestone slab bump texture */
export function createLimestoneBumpTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#888888';
  ctx.fillRect(0, 0, size, size);

  ctx.strokeStyle = '#3a3a3a';
  ctx.lineWidth = 4;
  for (let i = 0; i <= size; i += 128) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, size);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(size, i);
    ctx.stroke();
  }

  let seed = 19381;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  for (let i = 0; i < 2400; i++) {
    const v = Math.floor(118 + rand() * 34);
    ctx.fillStyle = `rgb(${v},${v},${v})`;
    ctx.fillRect(rand() * size, rand() * size, 3, 3);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.needsUpdate = true;
  return tex;
}
