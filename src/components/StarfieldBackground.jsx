import { useEffect, useRef } from 'react';

const TILE_SIZE = 256;
const LAYER_COUNT = 14;
const BASE_COLOR_DARK = '#05020a';
const BASE_COLOR_LIGHT = '#f6f4ff';

const LAYER_TINTS = [
  [22, 18, 48],
  [34, 16, 62],
  [16, 56, 72],
  [68, 28, 108],
  [18, 72, 86],
  [88, 36, 128],
  [28, 62, 112],
  [118, 48, 156],
  [24, 96, 118],
  [142, 64, 186],
  [52, 84, 168],
  [168, 85, 247],
  [56, 189, 248],
  [217, 70, 239],
];

const LIGHT_LAYER_TINTS = [
  [67, 56, 202],   // deep indigo
  [109, 40, 217],  // violet
  [14, 116, 144],  // dark cyan
  [88, 28, 135],   // royal purple
  [55, 48, 163],   // cosmic indigo
  [126, 34, 206],  // purple
  [3, 105, 161],   // slate cyan
  [147, 51, 234],  // orchid
  [30, 64, 175],   // cobalt
  [162, 28, 175],  // plum
  [2, 132, 199],   // sky blue
  [79, 70, 229],   // indigo accent
  [124, 58, 237],  // soft violet
  [190, 24, 93],   // muted berry
];

function createRng(seed) {
  let t = seed >>> 0;
  return function () {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

function createTile(tint, seed, density, isLight = false) {
  const offscreen = document.createElement('canvas');
  offscreen.width = TILE_SIZE;
  offscreen.height = TILE_SIZE;
  const tctx = offscreen.getContext('2d');
  tctx.imageSmoothingEnabled = false;

  const rng = createRng(seed);
  const [r, g, b] = tint;

  // Coarse pixelated nebula grain
  const blockSize = 4;
  const cols = TILE_SIZE / blockSize;
  for (let y = 0; y < cols; y++) {
    for (let x = 0; x < cols; x++) {
      const n = rng();
      if (n > 0.78) {
        const alpha = (n - 0.78) * (isLight ? 0.16 : 0.28);
        tctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
        tctx.fillRect(x * blockSize, y * blockSize, blockSize, blockSize);
      }
    }
  }

  // Crisp pixelated stars
  const starCount = Math.floor(density);
  for (let i = 0; i < starCount; i++) {
    const size = rng() > 0.84 ? 4 : 2;
    const x = Math.floor(rng() * (TILE_SIZE / size)) * size;
    const y = Math.floor(rng() * (TILE_SIZE / size)) * size;
    const brightness = 0.25 + rng() * 0.75;

    if (isLight) {
      // Keep light-mode particles rich and dark enough to show softly on #f6f4ff
      tctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${(brightness * 0.62).toFixed(3)})`;
    } else {
      const sr = Math.min(255, Math.round(r + (255 - r) * (brightness * 0.55)));
      const sg = Math.min(255, Math.round(g + (255 - g) * (brightness * 0.55)));
      const sb = Math.min(255, Math.round(b + (255 - b) * (brightness * 0.55)));
      tctx.fillStyle = `rgba(${sr}, ${sg}, ${sb}, ${(brightness * 0.85).toFixed(3)})`;
    }
    tctx.fillRect(x, y, size, size);
  }

  return offscreen;
}

export default function StarfieldBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return undefined;

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let rafId = null;
    let lastTime = 0;
    let elapsed = 0;
    let width = 0;
    let height = 0;

    const layers = Array.from({ length: LAYER_COUNT }, (_, i) => {
      const depth = (i + 1) / LAYER_COUNT;
      const seed = 1337 + i * 7919;
      const density = 42 + (LAYER_COUNT - i) * 6;
      const darkTile = createTile(LAYER_TINTS[i % LAYER_TINTS.length], seed, density, false);
      const lightTile = createTile(LIGHT_LAYER_TINTS[i % LIGHT_LAYER_TINTS.length], seed, density * 0.72, true);
      const speed = 6 + Math.pow(depth, 1.8) * 34;
      const driftRatio = -0.35 + (i % 5) * 0.16;

      return {
        darkTile,
        lightTile,
        darkPattern: null,
        lightPattern: null,
        vx: speed * driftRatio,
        vy: -speed,
        scale: 0.85 + depth * 2.15,
        rotation: ((i * 19.3) % 360) * (Math.PI / 180) * 0.12 - 0.18,
        alpha: 0.16 + depth * 0.18,
        offsetX: (i * 73) % TILE_SIZE,
        offsetY: (i * 131) % TILE_SIZE,
      };
    });

    const buildPatterns = () => {
      for (const layer of layers) {
        layer.darkPattern = ctx.createPattern(layer.darkTile, 'repeat');
        layer.lightPattern = ctx.createPattern(layer.lightTile, 'repeat');
      }
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingEnabled = false;
      buildPatterns();
    };

    const render = () => {
      const light = document.documentElement.getAttribute('data-theme') === 'light';

      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 1;
      ctx.fillStyle = light ? BASE_COLOR_LIGHT : BASE_COLOR_DARK;
      ctx.fillRect(0, 0, width, height);

      const halfDiag = Math.hypot(width, height) * 0.6;
      const cx = width * 0.5;
      const cy = height * 0.5;

      ctx.globalCompositeOperation = light ? 'multiply' : 'lighter';
      ctx.imageSmoothingEnabled = false;

      for (const layer of layers) {
        const pattern = light ? layer.lightPattern : layer.darkPattern;
        if (!pattern) continue;
        const ox = (layer.offsetX + elapsed * layer.vx) % TILE_SIZE;
        const oy = (layer.offsetY + elapsed * layer.vy) % TILE_SIZE;

        ctx.save();
        ctx.globalAlpha = light ? layer.alpha * 0.72 : layer.alpha;
        ctx.translate(cx, cy);
        ctx.rotate(layer.rotation);
        ctx.scale(layer.scale, layer.scale);
        ctx.translate(ox, oy);

        const drawSize = (halfDiag * 2) / layer.scale + TILE_SIZE * 2;
        ctx.fillStyle = pattern;
        ctx.fillRect(-drawSize * 0.5 - ox, -drawSize * 0.5 - oy, drawSize, drawSize);
        ctx.restore();
      }

      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 1;
      const vignette = ctx.createRadialGradient(
        cx,
        cy,
        Math.min(width, height) * 0.15,
        cx,
        cy,
        Math.max(width, height) * 0.78
      );
      if (light) {
        vignette.addColorStop(0, 'rgba(246, 244, 255, 0.12)');
        vignette.addColorStop(1, 'rgba(233, 229, 255, 0.45)');
      } else {
        vignette.addColorStop(0, 'rgba(5, 2, 10, 0.08)');
        vignette.addColorStop(1, 'rgba(2, 1, 6, 0.58)');
      }
      ctx.fillStyle = vignette;
      ctx.fillRect(0, 0, width, height);
    };

    const animate = (timestamp) => {
      if (!lastTime) lastTime = timestamp;
      const dt = Math.min((timestamp - lastTime) / 1000, 0.1);
      lastTime = timestamp;
      elapsed += dt;

      render();
      rafId = window.requestAnimationFrame(animate);
    };

    const start = () => {
      if (rafId !== null) return;
      lastTime = 0;
      if (reducedMotionQuery.matches) {
        render();
        return;
      }
      rafId = window.requestAnimationFrame(animate);
    };

    const stop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const handleMotionChange = () => {
      stop();
      start();
    };

    resize();
    start();

    window.addEventListener('resize', resize, { passive: true });
    if (typeof reducedMotionQuery.addEventListener === 'function') {
      reducedMotionQuery.addEventListener('change', handleMotionChange);
    }

    return () => {
      stop();
      window.removeEventListener('resize', resize);
      if (typeof reducedMotionQuery.removeEventListener === 'function') {
        reducedMotionQuery.removeEventListener('change', handleMotionChange);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      id="end-portal-bg"
      aria-hidden="true"
      className="fixed inset-0 -z-10 h-full w-full pointer-events-none block"
      style={{ imageRendering: 'pixelated' }}
    />
  );
}
