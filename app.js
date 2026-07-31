(function() {
  const TOTAL_FRAMES = 150;
  const canvas = document.getElementById('hero-canvas');
  const ctx = canvas.getContext('2d', { alpha: false, desynchronized: true });

  const images = new Array(TOTAL_FRAMES);
  const loadedMap = new Uint8Array(TOTAL_FRAMES);
  let targetFrame = 0;
  let currentFrame = 0;
  let lastDrawnFrame = -1;

  function getFrameUrl(index) {
    const frameNum = String(index + 1).padStart(3, '0');
    return `./frames/ezgif-frame-${frameNum}.png`;
  }

  function loadImage(i) {
    if (images[i]) return images[i];

    const img = new Image();
    img.src = getFrameUrl(i);
    img.onload = () => {
      loadedMap[i] = 1;
      const targetIdx = Math.round(currentFrame);
      if (targetIdx === i || lastDrawnFrame === -1) {
        drawFrame(targetIdx);
      }
    };
    images[i] = img;
    return img;
  }

  function startSmartPreload() {
    // 1. Immediate first frame
    loadImage(0);

    // 2. Sample keyframes every 5 frames for instant timeline responsiveness
    for (let i = 0; i < TOTAL_FRAMES; i += 5) {
      loadImage(i);
    }

    // 3. Queue remaining intermediate frames
    for (let i = 0; i < TOTAL_FRAMES; i++) {
      loadImage(i);
    }
  }

  function getBestAvailableFrameIndex(targetIdx) {
    if (loadedMap[targetIdx]) return targetIdx;

    for (let distance = 1; distance < TOTAL_FRAMES; distance++) {
      const prev = targetIdx - distance;
      if (prev >= 0 && loadedMap[prev]) return prev;

      const next = targetIdx + distance;
      if (next < TOTAL_FRAMES && loadedMap[next]) return next;
    }

    return -1;
  }

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const newWidth = Math.floor(window.innerWidth * dpr);
    const newHeight = Math.floor(window.innerHeight * dpr);

    if (canvas.width !== newWidth || canvas.height !== newHeight) {
      canvas.width = newWidth;
      canvas.height = newHeight;
    }
    drawFrame(Math.round(currentFrame));
  }

  function drawFrame(index) {
    const clampedIndex = Math.max(0, Math.min(TOTAL_FRAMES - 1, index));
    const bestIndex = getBestAvailableFrameIndex(clampedIndex);

    if (bestIndex === -1) return;

    const img = images[bestIndex];
    if (!img || !img.complete || img.naturalWidth === 0) return;

    const canvasWidth = canvas.width;
    const canvasHeight = canvas.height;
    if (canvasWidth === 0 || canvasHeight === 0) return;

    const imgWidth = img.naturalWidth;
    const imgHeight = img.naturalHeight;

    const canvasAspect = canvasWidth / canvasHeight;
    const imgAspect = imgWidth / imgHeight;

    let drawWidth, drawHeight, offsetX, offsetY;

    if (canvasAspect > imgAspect) {
      drawWidth = canvasWidth;
      drawHeight = canvasWidth / imgAspect;
      offsetX = 0;
      offsetY = (canvasHeight - drawHeight) / 2;
    } else {
      drawWidth = canvasHeight * imgAspect;
      drawHeight = canvasHeight;
      offsetX = (canvasWidth - drawWidth) / 2;
      offsetY = 0;
    }

    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, canvasWidth, canvasHeight);
    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    lastDrawnFrame = bestIndex;
  }

  function updateScrollTarget() {
    const scrollContainer = document.getElementById('scroll-container');
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0;
    const maxAnimationScroll = scrollContainer 
      ? Math.max(1, scrollContainer.offsetHeight - window.innerHeight)
      : Math.max(1, (document.documentElement.scrollHeight || document.body.scrollHeight || 0) - window.innerHeight);

    const scrollFraction = Math.max(0, Math.min(1, scrollTop / maxAnimationScroll));
    targetFrame = scrollFraction * (TOTAL_FRAMES - 1);

    // Dynamic load prioritization for frames near user scroll position
    const currentIdx = Math.round(targetFrame);
    for (let offset = -5; offset <= 5; offset++) {
      const idx = currentIdx + offset;
      if (idx >= 0 && idx < TOTAL_FRAMES) {
        loadImage(idx);
      }
    }
  }

  function animate() {
    updateScrollTarget();

    const diff = targetFrame - currentFrame;
    if (Math.abs(diff) > 0.001) {
      currentFrame += diff * 0.15;
    } else {
      currentFrame = targetFrame;
    }

    const frameToDraw = Math.round(currentFrame);
    if (frameToDraw !== lastDrawnFrame) {
      drawFrame(frameToDraw);
    }

    requestAnimationFrame(animate);
  }

  window.addEventListener('resize', resizeCanvas);
  window.addEventListener('scroll', updateScrollTarget, { passive: true });

  startSmartPreload();
  resizeCanvas();
  updateScrollTarget();
  requestAnimationFrame(animate);
})();
