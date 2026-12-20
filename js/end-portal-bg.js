/**
 * Minecraft End Portal / End Credits Parallax Background
 * Lightweight HTML5 Canvas animation using 14 stacked, translucent parallax
 * layers of procedurally generated 256x256 repeatable pixelated star/noise tiles.
 */
(function () {
  'use strict';

  const canvas = document.getElementById('end-portal-bg');
  if (!canvas) return;

  // Enforce fixed background stacking even if CSS is cached or overridden
  canvas.style.position = 'fixed';
  canvas.style.inset = '0';
  canvas.style.width = '100%';
  canvas.style.height = '100%';
  canvas.style.zIndex = '-1';
  canvas.style.pointerEvents = 'none';
  canvas.style.display = 'block';

  const ctx = canvas.getContext('2d', { alpha: false });
  if (!ctx) return;

  const TILE_SIZE = 256;
  const LAYER_COUNT = 14;
  const BASE_COLOR_DARK = '#05020a';
  const BASE_COLOR_LIGHT = '#f5f3ff';

  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let rafId = null;
  let lastTime = 0;
  let elapsed = 0;
  let width = 0;
  let height = 0;

  // Deterministic PRNG (Mulberry32) so the star/noise tiles look consistent
  function createRng(seed) {
    let t = seed >>> 0;
    return function () {
      t += 0x6d2b79f5;
      let r = Math.imul(t ^ (t >>> 15), 1 | t);
      r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
      return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
    };
  }

  /**
   * Generates a 256x256 repeatable pixelated star/noise tile.
   * Uses a coarser logical grid scaled up with nearest-neighbor rendering
   * to achieve the crisp Minecraft End Portal pixelated feel.
   */
  function createTile(tint, seed, density) {
    const offscreen = document.createElement('canvas');
    offscreen.width = TILE_SIZE;
    offscreen.height = TILE_SIZE;
    const tctx = offscreen.getContext('2d');
    tctx.imageSmoothingEnabled = false;

    const rng = createRng(seed);
    const [r, g, b] = tint;

    // 1. Subtle coarse cloud/noise blocks (pixelated nebula grain)
    const blockSize = 4;
    const cols = TILE_SIZE / blockSize;
    for (let y = 0; y < cols; y++) {
      for (let x = 0; x < cols; x++) {
        const n = rng();
        if (n > 0.78) {
          const alpha = (n - 0.78) * 0.28;
          tctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
          tctx.fillRect(x * blockSize, y * blockSize, blockSize, blockSize);
        }
      }
    }

    // 2. Scattered crisp pixelated stars (2x2 and 4x4)
    const starCount = Math.floor(density);
    for (let i = 0; i < starCount; i++) {
      const size = rng() > 0.84 ? 4 : 2;
      const x = Math.floor(rng() * (TILE_SIZE / size)) * size;
      const y = Math.floor(rng() * (TILE_SIZE / size)) * size;
      const brightness = 0.25 + rng() * 0.75;

      // Blend star tint slightly toward white for sparkling cores
      const sr = Math.min(255, Math.round(r + (255 - r) * (brightness * 0.55)));
      const sg = Math.min(255, Math.round(g + (255 - g) * (brightness * 0.55)));
      const sb = Math.min(255, Math.round(b + (255 - b) * (brightness * 0.55)));

      tctx.fillStyle = `rgba(${sr}, ${sg}, ${sb}, ${(brightness * 0.85).toFixed(3)})`;
      tctx.fillRect(x, y, size, size);
    }

    return offscreen;
  }

  // Palette blending deep obsidian-purple, soft indigo, cyan/teal, and portfolio accents
  const LAYER_TINTS = [
    [22, 18, 48],    // deep indigo
    [34, 16, 62],    // obsidian purple
    [16, 56, 72],    // dark cyan
    [68, 28, 108],   // royal purple
    [18, 72, 86],    // deep teal
    [88, 36, 128],   // soft violet
    [28, 62, 112],   // cosmic blue
    [118, 48, 156],  // orchid purple
    [24, 96, 118],   // cyan-teal
    [142, 64, 186],  // bright purple accent
    [52, 84, 168],   // indigo-blue
    [168, 85, 247],  // portfolio primary purple
    [56, 189, 248],  // subtle cyan shimmer
    [217, 70, 239],  // faint magenta/pink sparkle
  ];

  const layers = [];
  for (let i = 0; i < LAYER_COUNT; i++) {
    const depth = (i + 1) / LAYER_COUNT; // 0.07 (deepest) -> 1.0 (closest)
    const tint = LAYER_TINTS[i % LAYER_TINTS.length];
    const seed = 1337 + i * 7919;
    const density = 42 + (LAYER_COUNT - i) * 6;
    const tile = createTile(tint, seed, density);

    // Slight rotation, distinct scale, and upward/diagonal scroll speed per layer
    const speed = 6 + Math.pow(depth, 1.8) * 34;
    const driftRatio = -0.35 + (i % 5) * 0.16; // diagonal variance
    const scale = 0.85 + depth * 2.15;
    const rotation = ((i * 19.3) % 360) * (Math.PI / 180) * 0.12 - 0.18;
    const alpha = 0.16 + depth * 0.18;

    layers.push({
      tile,
      pattern: null,
      vx: speed * driftRatio,
      vy: -speed,
      scale,
      rotation,
      alpha,
      offsetX: (i * 73) % TILE_SIZE,
      offsetY: (i * 131) % TILE_SIZE,
    });
  }

  function buildPatterns() {
    for (let i = 0; i < layers.length; i++) {
      layers[i].pattern = ctx.createPattern(layers[i].tile, 'repeat');
    }
  }

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.max(1, Math.floor(width * dpr));
    canvas.height = Math.max(1, Math.floor(height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.imageSmoothingEnabled = false;
    buildPatterns();
  }

  function isLightTheme() {
    return document.documentElement.getAttribute('data-theme') === 'light';
  }

  function render() {
    const light = isLightTheme();

    // Fill base background
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 1;
    ctx.fillStyle = light ? BASE_COLOR_LIGHT : BASE_COLOR_DARK;
    ctx.fillRect(0, 0, width, height);

    // Compute a diagonal bounding size large enough to cover the rotated viewport
    const diag = Math.hypot(width, height);
    const halfDiag = diag * 0.6;

    // Additive blending for the cosmic End Portal depth glow
    ctx.globalCompositeOperation = light ? 'multiply' : 'lighter';
    ctx.imageSmoothingEnabled = false;

    const cx = width * 0.5;
    const cy = height * 0.5;

    for (let i = 0; i < layers.length; i++) {
      const layer = layers[i];
      if (!layer.pattern) continue;

      const ox = (layer.offsetX + elapsed * layer.vx) % TILE_SIZE;
      const oy = (layer.offsetY + elapsed * layer.vy) % TILE_SIZE;

      ctx.save();
      ctx.globalAlpha = light ? layer.alpha * 0.14 : layer.alpha;
      ctx.translate(cx, cy);
      ctx.rotate(layer.rotation);
      ctx.scale(layer.scale, layer.scale);
      ctx.translate(ox, oy);

      const drawSize = (halfDiag * 2) / layer.scale + TILE_SIZE * 2;
      const startX = -drawSize * 0.5 - ox;
      const startY = -drawSize * 0.5 - oy;

      ctx.fillStyle = layer.pattern;
      ctx.fillRect(startX, startY, drawSize, drawSize);
      ctx.restore();
    }

    // Subtle dark vignette in dark mode so glassmorphism cards & text stay crisp
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 1;
    if (!light) {
      const vignette = ctx.createRadialGradient(
        cx,
        cy,
        Math.min(width, height) * 0.15,
        cx,
        cy,
        Math.max(width, height) * 0.78
      );
      vignette.addColorStop(0, 'rgba(5, 2, 10, 0.08)');
      vignette.addColorStop(1, 'rgba(2, 1, 6, 0.58)');
      ctx.fillStyle = vignette;
      ctx.fillRect(0, 0, width, height);
    }
  }

  function animate(timestamp) {
    if (!lastTime) lastTime = timestamp;
    const dt = Math.min((timestamp - lastTime) / 1000, 0.1);
    lastTime = timestamp;
    elapsed += dt;

    render();
    rafId = window.requestAnimationFrame(animate);
  }

  function start() {
    if (rafId !== null) return;
    lastTime = 0;
    if (reducedMotionQuery.matches) {
      render();
      return;
    }
    rafId = window.requestAnimationFrame(animate);
  }

  function stop() {
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  function handleMotionChange() {
    stop();
    start();
  }

  // Initialization
  resize();
  start();

  window.addEventListener('resize', resize, { passive: true });
  window.addEventListener('pagehide', stop);
  window.addEventListener('beforeunload', stop);
  if (typeof reducedMotionQuery.addEventListener === 'function') {
    reducedMotionQuery.addEventListener('change', handleMotionChange);
  }

  // Optional cleanup hook
  window.__endPortalBgCleanup = function () {
    stop();
    window.removeEventListener('resize', resize);
    window.removeEventListener('pagehide', stop);
    window.removeEventListener('beforeunload', stop);
    if (typeof reducedMotionQuery.removeEventListener === 'function') {
      reducedMotionQuery.removeEventListener('change', handleMotionChange);
    }
  };
})();
