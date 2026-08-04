(function () {
  // === ANIMATION 1 SETUP (150 FRAMES in ./frames/) ===
  const TOTAL_FRAMES_1 = 150;
  const canvas1 = document.getElementById('hero-canvas');
  const ctx1 = canvas1 ? canvas1.getContext('2d', { alpha: false, desynchronized: true }) : null;

  const images1 = new Array(TOTAL_FRAMES_1);
  const loadedMap1 = new Uint8Array(TOTAL_FRAMES_1);
  let targetFrame1 = 0;
  let currentFrame1 = 0;
  let lastDrawnFrame1 = -1;

  function getFrameUrl1(index) {
    const frameNum = String(index + 1).padStart(3, '0');
    return `/frames/ezgif-frame-${frameNum}.png`;
  }

  function loadImage1(i) {
    if (images1[i]) return images1[i];
    const img = new Image();
    img.src = getFrameUrl1(i);
    img.onload = () => {
      loadedMap1[i] = 1;
      const targetIdx = Math.round(currentFrame1);
      if (targetIdx === i || lastDrawnFrame1 === -1) {
        drawFrame1(targetIdx);
      }
    };
    images1[i] = img;
    return img;
  }

  function startSmartPreload1() {
    loadImage1(0);
    for (let i = 0; i < TOTAL_FRAMES_1; i += 5) loadImage1(i);
    for (let i = 0; i < TOTAL_FRAMES_1; i++) loadImage1(i);
  }

  function getBestAvailableFrameIndex1(targetIdx) {
    if (loadedMap1[targetIdx]) return targetIdx;
    for (let distance = 1; distance < TOTAL_FRAMES_1; distance++) {
      const prev = targetIdx - distance;
      if (prev >= 0 && loadedMap1[prev]) return prev;
      const next = targetIdx + distance;
      if (next < TOTAL_FRAMES_1 && loadedMap1[next]) return next;
    }
    return -1;
  }

  function drawFrame1(index) {
    if (!ctx1 || !canvas1) return;
    const clampedIndex = Math.max(0, Math.min(TOTAL_FRAMES_1 - 1, index));
    const bestIndex = getBestAvailableFrameIndex1(clampedIndex);
    if (bestIndex === -1) return;

    const img = images1[bestIndex];
    if (!img || !img.complete || img.naturalWidth === 0) return;

    const canvasWidth = canvas1.width;
    const canvasHeight = canvas1.height;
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

    ctx1.fillStyle = '#000000';
    ctx1.fillRect(0, 0, canvasWidth, canvasHeight);
    ctx1.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    lastDrawnFrame1 = bestIndex;
  }

  // === ANIMATION 2 SETUP (210 FRAMES in ./frames2/) ===
  const TOTAL_FRAMES_2 = 210;
  const canvas2 = document.getElementById('second-canvas');
  const ctx2 = canvas2 ? canvas2.getContext('2d', { alpha: false, desynchronized: true }) : null;

  const images2 = new Array(TOTAL_FRAMES_2);
  const loadedMap2 = new Uint8Array(TOTAL_FRAMES_2);
  let targetFrame2 = 0;
  let currentFrame2 = 0;
  let lastDrawnFrame2 = -1;

  function getFrameUrl2(index) {
    const frameNum = String(index + 1).padStart(3, '0');
    return `/frames2/ezgif-frame-${frameNum}.png`;
  }

  function loadImage2(i) {
    if (images2[i]) return images2[i];
    const img = new Image();
    img.src = getFrameUrl2(i);
    img.onload = () => {
      loadedMap2[i] = 1;
      const targetIdx = Math.round(currentFrame2);
      if (targetIdx === i || lastDrawnFrame2 === -1) {
        drawFrame2(targetIdx);
      }
    };
    images2[i] = img;
    return img;
  }

  function startSmartPreload2() {
    loadImage2(0);
    for (let i = 0; i < TOTAL_FRAMES_2; i += 5) loadImage2(i);
    for (let i = 0; i < TOTAL_FRAMES_2; i++) loadImage2(i);
  }

  function getBestAvailableFrameIndex2(targetIdx) {
    if (loadedMap2[targetIdx]) return targetIdx;
    for (let distance = 1; distance < TOTAL_FRAMES_2; distance++) {
      const prev = targetIdx - distance;
      if (prev >= 0 && loadedMap2[prev]) return prev;
      const next = targetIdx + distance;
      if (next < TOTAL_FRAMES_2 && loadedMap2[next]) return next;
    }
    return -1;
  }

  function drawFrame2(index) {
    if (!ctx2 || !canvas2) return;
    const clampedIndex = Math.max(0, Math.min(TOTAL_FRAMES_2 - 1, index));
    const bestIndex = getBestAvailableFrameIndex2(clampedIndex);
    if (bestIndex === -1) return;

    const img = images2[bestIndex];
    if (!img || !img.complete || img.naturalWidth === 0) return;

    const canvasWidth = canvas2.width;
    const canvasHeight = canvas2.height;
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

    ctx2.clearRect(0, 0, canvasWidth, canvasHeight);
    ctx2.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    lastDrawnFrame2 = bestIndex;
  }

  // === RESIZE HANDLER ===
  function resizeCanvases() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const newWidth = Math.floor(window.innerWidth * dpr);
    const newHeight = Math.floor(window.innerHeight * dpr);

    if (canvas1) {
      if (canvas1.width !== newWidth || canvas1.height !== newHeight) {
        canvas1.width = newWidth;
        canvas1.height = newHeight;
      }
      drawFrame1(Math.round(currentFrame1));
    }

    if (canvas2) {
      if (canvas2.width !== newWidth || canvas2.height !== newHeight) {
        canvas2.width = newWidth;
        canvas2.height = newHeight;
      }
      drawFrame2(Math.round(currentFrame2));
    }
  }

  // === SCROLL TARGET UPDATE ===
  function updateScrollTarget() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0;

    // Animation 1 Calculation (scoped to #scroll-container)
    const scrollContainer1 = document.getElementById('scroll-container');
    const maxAnimationScroll1 = scrollContainer1
      ? Math.max(1, scrollContainer1.offsetHeight - window.innerHeight)
      : window.innerHeight * 4;

    const scrollFraction1 = Math.max(0, Math.min(1, scrollTop / maxAnimationScroll1));
    targetFrame1 = scrollFraction1 * (TOTAL_FRAMES_1 - 1);

    const currentIdx1 = Math.round(targetFrame1);
    for (let offset = -5; offset <= 5; offset++) {
      const idx = currentIdx1 + offset;
      if (idx >= 0 && idx < TOTAL_FRAMES_1) loadImage1(idx);
    }

    // Animation 2 Calculation (triggered after black part)
    const secondWrapper = document.getElementById('second-animation-section');
    const lastpartContent = document.querySelector('.lastpart-scroll-content');

    if (secondWrapper && lastpartContent) {
      const secondStart = secondWrapper.offsetTop;
      const secondDuration = Math.max(1, lastpartContent.offsetHeight - window.innerHeight);

      let scrollFraction2 = 0;
      if (scrollTop >= secondStart) {
        scrollFraction2 = Math.max(0, Math.min(1, (scrollTop - secondStart) / secondDuration));
      }

      targetFrame2 = scrollFraction2 * (TOTAL_FRAMES_2 - 1);

      const currentIdx2 = Math.round(targetFrame2);
      for (let offset = -5; offset <= 5; offset++) {
        const idx = currentIdx2 + offset;
        if (idx >= 0 && idx < TOTAL_FRAMES_2) loadImage2(idx);
      }
    }
  }

  // === MAIN ANIMATION LOOP ===
  function animate() {
    updateScrollTarget();

    // Lerp Animation 1
    const diff1 = targetFrame1 - currentFrame1;
    if (Math.abs(diff1) > 0.001) {
      currentFrame1 += diff1 * 0.15;
    } else {
      currentFrame1 = targetFrame1;
    }
    const frameToDraw1 = Math.round(currentFrame1);
    if (frameToDraw1 !== lastDrawnFrame1) {
      drawFrame1(frameToDraw1);
    }

    // Lerp Animation 2
    const diff2 = targetFrame2 - currentFrame2;
    if (Math.abs(diff2) > 0.001) {
      currentFrame2 += diff2 * 0.15;
    } else {
      currentFrame2 = targetFrame2;
    }
    const frameToDraw2 = Math.round(currentFrame2);
    if (frameToDraw2 !== lastDrawnFrame2) {
      drawFrame2(frameToDraw2);
    }

    requestAnimationFrame(animate);
  }

  window.addEventListener('resize', resizeCanvases);
  window.addEventListener('scroll', updateScrollTarget, { passive: true });

  startSmartPreload1();
  startSmartPreload2();
  resizeCanvases();
  updateScrollTarget();
  requestAnimationFrame(animate);

  // === CONTACT FORM & COPY HANDLERS ===
  const copyBtn = document.getElementById('copy-email-btn');
  const copyStatus = document.getElementById('copy-status');
  const copyLabel = document.getElementById('copy-label');
  const emailVal = document.getElementById('email-value');

  if (copyBtn && emailVal) {
    copyBtn.addEventListener('click', () => {
      const textToCopy = emailVal.textContent.trim();
      navigator.clipboard.writeText(textToCopy).then(() => {
        if (copyStatus && copyLabel) {
          copyStatus.classList.add('copied');
          copyLabel.textContent = 'Copied!';
          setTimeout(() => {
            copyStatus.classList.remove('copied');
            copyLabel.textContent = 'Copy';
          }, 2000);
        }
      }).catch(err => {
        console.error('Failed to copy email: ', err);
      });
    });
  }

  const copyPhoneBtn = document.getElementById('copy-phone-btn');
  const phoneStatus = document.getElementById('phone-status');
  const phoneLabel = document.getElementById('phone-label');
  const phoneVal = document.getElementById('phone-value');

  if (copyPhoneBtn && phoneVal) {
    copyPhoneBtn.addEventListener('click', () => {
      const textToCopy = phoneVal.textContent.trim();
      navigator.clipboard.writeText(textToCopy).then(() => {
        if (phoneStatus && phoneLabel) {
          phoneStatus.classList.add('copied');
          phoneLabel.textContent = 'Copied!';
          setTimeout(() => {
            phoneStatus.classList.remove('copied');
            phoneLabel.textContent = 'Copy';
          }, 2000);
        }
      }).catch(err => {
        console.error('Failed to copy phone number: ', err);
      });
    });
  }

  const contactForm = document.getElementById('contact-form');
  const contactSuccess = document.getElementById('contact-success');
  const submitBtn = document.getElementById('submit-btn');
  const submitText = document.getElementById('submit-text');
  const sendAnotherBtn = document.getElementById('send-another-btn');

  if (contactForm && contactSuccess) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (submitText) submitText.textContent = 'Sending...';
      if (submitBtn) submitBtn.disabled = true;

      const nameVal = document.getElementById('user-name')?.value.trim() || '';
      const emailVal = document.getElementById('user-email')?.value.trim() || '';
      const messageVal = document.getElementById('user-message')?.value.trim() || '';

      try {
        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            access_key: (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_WEB3FORMS_ACCESS_KEY) ? import.meta.env.VITE_WEB3FORMS_ACCESS_KEY : '0870ad2c-38ac-499a-b079-70a7f8a23796',
            name: nameVal,
            email: emailVal,
            message: messageVal,
            subject: `New Portfolio Message from ${nameVal}`
          })
        });

        const result = await response.json();

        if (result.success) {
          contactForm.style.display = 'none';
          contactSuccess.classList.remove('hidden');
        } else {
          alert(result.message || 'Something went wrong while sending your message. Please try again.');
        }
      } catch (error) {
        console.error('Error submitting Web3Forms:', error);
        alert('Unable to send message. Please check your internet connection.');
      } finally {
        if (submitText) submitText.textContent = 'Send Message';
        if (submitBtn) submitBtn.disabled = false;
      }
    });

    if (sendAnotherBtn) {
      sendAnotherBtn.addEventListener('click', () => {
        contactForm.reset();
        contactForm.style.display = 'flex';
        contactSuccess.classList.add('hidden');
      });
    }
  }
})();
