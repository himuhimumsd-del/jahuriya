/**
 * =========================================================================
 * Jahuriya Walking Crowd Animation Engine (High-Performance 60FPS)
 * - Continuous, active, realistic walking motion across the bottom viewport
 * - Natural walking bob & stride cadence
 * - Precisely scaled to span from bottom of screen up to Admin Dashboard card
 * - Automatic depth sorting & sprite variation (105 characters)
 * =========================================================================
 */

(function (window) {
  let activeCrowdInstance = null;

  function initCrowdCanvas(canvasId, options = {}) {
    if (activeCrowdInstance) {
      activeCrowdInstance.destroy();
      activeCrowdInstance = null;
    }

    const canvas = document.getElementById(canvasId);
    if (!canvas) return null;

    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    const config = {
      src: options.src || 'assets/crowd-peeps.png',
      rows: options.rows || 15,
      cols: options.cols || 7,
    };

    const randomRange = (min, max) => min + Math.random() * (max - min);
    const randomIndex = (array) => (randomRange(0, array.length) | 0);
    const removeFromArray = (array, i) => array.splice(i, 1)[0];
    const removeItemFromArray = (array, item) => removeFromArray(array, array.indexOf(item));
    const removeRandomFromArray = (array) => removeFromArray(array, randomIndex(array));

    const stage = {
      width: 0,
      height: 0,
    };

    const allPeeps = [];
    const availablePeeps = [];
    const crowd = [];

    // Target metrics based on screen and Admin button
    const getTargetMetrics = () => {
      let availableHeight = 230;
      const adminBtn = document.getElementById('welcome-admin-btn');
      if (adminBtn && canvas && canvas.isConnected) {
        const adminRect = adminBtn.getBoundingClientRect();
        const canvasRect = canvas.getBoundingClientRect();
        const dist = canvasRect.bottom - adminRect.bottom;
        if (dist >= 140 && dist <= 480) {
          availableHeight = dist - 8;
        }
      } else {
        if (stage.width < 480) {
          availableHeight = Math.min(235, Math.max(160, stage.height * 0.72));
        } else {
          availableHeight = Math.min(280, stage.height * 0.65);
        }
      }

      // Sprite cell natural height is 324px
      const scale = Math.max(0.48, Math.min(0.95, availableHeight / 324));

      return {
        availableHeight,
        scale,
      };
    };

    const createPeep = ({ image, rect }) => {
      const peep = {
        image,
        rect: [],
        width: 0,
        height: 0,
        x: 0,
        y: 0,
        baseY: 0,
        scaleX: 1,
        scale: 1,
        speedX: 50,
        direction: 1,
        walkPhase: 0,
        walkFreq: 9,
        bobAmp: 6,
        setRect: (rect) => {
          peep.rect = rect;
          peep.width = rect[2];
          peep.height = rect[3];
        },
        render: (ctx) => {
          ctx.save();
          ctx.translate(peep.x, peep.y);
          ctx.scale(peep.scaleX * (peep.scale || 1), peep.scale || 1);
          ctx.drawImage(
            peep.image,
            peep.rect[0],
            peep.rect[1],
            peep.rect[2],
            peep.rect[3],
            0,
            0,
            peep.width,
            peep.height
          );
          ctx.restore();
        },
      };

      peep.setRect(rect);
      return peep;
    };

    const resetPeep = (peep) => {
      const { scale } = getTargetMetrics();
      peep.scale = scale;

      const effectiveWidth = peep.width * peep.scale;
      const effectiveHeight = peep.height * peep.scale;

      peep.direction = Math.random() > 0.5 ? 1 : -1;
      // Active, noticeable walking speed (45 to 70 pixels per second)
      peep.speedX = randomRange(45, 70);
      peep.walkFreq = randomRange(8.5, 11.5);
      peep.bobAmp = randomRange(5, 7.5);
      peep.walkPhase = Math.random() * Math.PI * 2;

      // Small depth offset (0 to 16px) for natural layering
      const depthOffset = Math.random() * 16;
      peep.baseY = stage.height - effectiveHeight + depthOffset;
      peep.y = peep.baseY;

      if (peep.direction === 1) {
        peep.x = -effectiveWidth - randomRange(10, 80);
        peep.scaleX = 1;
      } else {
        peep.x = stage.width + effectiveWidth + randomRange(10, 80);
        peep.scaleX = -1;
      }
    };

    const getMaxActivePeeps = (stageWidth) => {
      if (stageWidth < 480) {
        return 4; // 4 lively walking characters on mobile
      } else if (stageWidth < 768) {
        return 6;
      } else {
        return 8;
      }
    };

    const addPeepToCrowd = (initialScatter = false) => {
      if (!availablePeeps.length) return null;
      const maxPeeps = getMaxActivePeeps(stage.width);
      if (crowd.length >= maxPeeps) return null;

      const peep = removeRandomFromArray(availablePeeps);
      resetPeep(peep);

      if (initialScatter) {
        // Scatter along screen width at startup so screen isn't empty
        const effectiveWidth = peep.width * peep.scale;
        peep.x = randomRange(0, Math.max(10, stage.width - effectiveWidth));
      }

      crowd.push(peep);
      crowd.sort((a, b) => a.baseY - b.baseY);
      return peep;
    };

    const removePeepFromCrowd = (peep) => {
      removeItemFromArray(crowd, peep);
      availablePeeps.push(peep);
    };

    const img = document.createElement('img');

    const createPeeps = () => {
      const { rows, cols } = config;
      const { naturalWidth: width, naturalHeight: height } = img;
      const total = rows * cols;
      const rectWidth = width / rows;
      const rectHeight = height / cols;

      allPeeps.length = 0;
      for (let i = 0; i < total; i++) {
        allPeeps.push(
          createPeep({
            image: img,
            rect: [
              (i % rows) * rectWidth,
              ((i / rows) | 0) * rectHeight,
              rectWidth,
              rectHeight,
            ],
          })
        );
      }
    };

    const initCrowd = () => {
      const maxPeeps = getMaxActivePeeps(stage.width);
      while (crowd.length < maxPeeps && availablePeeps.length) {
        addPeepToCrowd(true);
      }
    };

    const resize = () => {
      if (!canvas || !canvas.isConnected) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      stage.width = canvas.clientWidth || window.innerWidth || 360;
      stage.height = canvas.clientHeight || 260;
      canvas.width = Math.max(1, Math.floor(stage.width * dpr));
      canvas.height = Math.max(1, Math.floor(stage.height * dpr));

      crowd.length = 0;
      availablePeeps.length = 0;
      availablePeeps.push(...allPeeps);

      initCrowd();
    };

    let running = true;
    let frameId = 0;
    let lastTime = performance.now();

    const loop = (now) => {
      if (!running || !canvas.isConnected) return;
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      // Update positions
      for (let i = crowd.length - 1; i >= 0; i--) {
        const peep = crowd[i];
        const effectiveWidth = peep.width * (peep.scale || 1);

        peep.x += peep.direction * peep.speedX * dt;
        peep.walkPhase += peep.walkFreq * dt;
        peep.y = peep.baseY + Math.sin(peep.walkPhase) * peep.bobAmp;

        // Check if walked off screen
        const isOffscreen = (peep.direction === 1 && peep.x > stage.width + 40) ||
                            (peep.direction === -1 && peep.x < -effectiveWidth - 40);

        if (isOffscreen) {
          removePeepFromCrowd(peep);
          addPeepToCrowd(false);
        }
      }

      // Render frame
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.save();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      ctx.scale(dpr, dpr);

      for (let i = 0; i < crowd.length; i++) {
        crowd[i].render(ctx);
      }

      ctx.restore();

      frameId = requestAnimationFrame(loop);
    };

    let isDestroyed = false;
    const destroy = () => {
      if (isDestroyed) return;
      isDestroyed = true;
      running = false;
      if (frameId) cancelAnimationFrame(frameId);
      window.removeEventListener('resize', resize);
      crowd.length = 0;
      availablePeeps.length = 0;
    };

    const init = () => {
      if (isDestroyed) return;
      createPeeps();
      availablePeeps.push(...allPeeps);
      resize();
      lastTime = performance.now();
      frameId = requestAnimationFrame(loop);
    };

    if (img.complete && img.naturalWidth > 0) {
      init();
    } else {
      img.onload = init;
      img.src = config.src;
    }

    window.addEventListener('resize', resize);

    activeCrowdInstance = { destroy };
    return activeCrowdInstance;
  }

  function destroyCrowdCanvas() {
    if (activeCrowdInstance) {
      activeCrowdInstance.destroy();
      activeCrowdInstance = null;
    }
  }

  window.initCrowdCanvas = initCrowdCanvas;
  window.destroyCrowdCanvas = destroyCrowdCanvas;
})(window);
