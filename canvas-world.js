// 60FPS Multi-Theme Animated Background World Canvas
// Scenes: Cyber Rain (Default), Christmas Winter, Sakura Moonlight, Deep Space, Sunset Beach
(function () {
  const THEMES = {
    cyber: {
      scene: 'cyber',
      skyTop: '#020813',
      skyMid: '#071b2c',
      skyHorizon: '#0b4452',
      sunColor: 'rgba(0, 245, 212, 0.28)',
      fogColor: 'rgba(0, 245, 212, 0.2)',
      gridColor: 'rgba(0, 245, 212, 0.16)',
      farBldg: '#061722',
      midBldg: '#041018',
      nearBldg: '#02080d',
      winColors: ['#00f5d4', '#f15bb5', '#38bdf8', '#fee440'],
      stars: 55,
      accent: '#00f5d4'
    },
    christmas: {
      scene: 'christmas',
      skyTop: '#030b18',
      skyMid: '#0b223d',
      skyHorizon: '#1b456b',
      fogColor: 'rgba(186, 230, 253, 0.22)',
      stars: 95,
      accent: '#38f2af'
    },
    sakura: {
      scene: 'sakura',
      skyTop: '#100720',
      skyMid: '#2d1544',
      skyHorizon: '#b54975',
      fogColor: 'rgba(255, 143, 179, 0.24)',
      stars: 75,
      accent: '#ff85b3'
    },
    cosmos: {
      scene: 'cosmos',
      skyTop: '#01030a',
      skyMid: '#080e26',
      skyHorizon: '#1e1647',
      fogColor: 'rgba(139, 92, 246, 0.22)',
      gridColor: 'rgba(96, 165, 250, 0.16)',
      stars: 190,
      accent: '#60a5fa'
    },
    sunset: {
      scene: 'sunset',
      skyTop: '#160829',
      skyMid: '#6e1d4f',
      skyHorizon: '#ff9e2c',
      fogColor: 'rgba(251, 191, 36, 0.26)',
      stars: 50,
      accent: '#fbbf24'
    }
  };

  class CityWorld {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d');
      this.themeKey = 'cyber';
      this.width = window.innerWidth;
      this.height = window.innerHeight;
      this.mouseX = 0;
      this.mouseY = 0;
      this.targetMouseX = 0;
      this.targetMouseY = 0;
      this.impulseX = 0;
      this.impulseY = 0;
      this.orbitYaw = 0;
      this.time = 0;

      this.stars = [];
      this.farBuildings = [];
      this.midBuildings = [];
      this.cars = [];
      this.particles = [];
      this.shootingStar = null;

      // Scene-specific props
      this.xmasHills = [];
      this.xmasPines = [];
      this.xmasCabins = [];
      this.xmasHeroTrees = [];
      this.xmasLamps = [];
      this.sleigh = null;

      this.sakuraTrees = [];
      this.sakuraLanterns = [];

      this.cosmosRidges = [];
      this.cosmosAsteroids = [];
      this.cosmosNebulae = [];

      this.sunsetPalms = [];
      this.sunsetSparkles = [];

      this.resize();
      this.bindEvents();
      this.animate = this.animate.bind(this);
      requestAnimationFrame(this.animate);
    }

    setTheme(key) {
      if (THEMES[key]) {
        this.themeKey = key;
        this.shootingStar = null;
        this.sleigh = null;
        this.generateScene();
      }
    }

    // Reactive camera kick when rotating the 3D Hologram Ring with Arrow Keys
    nudgeCamera(dx, dy) {
      this.impulseX = Math.max(-0.55, Math.min(0.55, this.impulseX + dx));
      this.impulseY = Math.max(-0.4, Math.min(0.4, this.impulseY + dy));
      this.orbitYaw += dx * 24;
    }

    bindEvents() {
      window.addEventListener('resize', () => this.resize());
      window.addEventListener('mousemove', (e) => {
        this.targetMouseX = (e.clientX / this.width - 0.5) * 2;
        this.targetMouseY = (e.clientY / this.height - 0.5) * 2;
      });
    }

    resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.width = window.innerWidth;
      this.height = window.innerHeight;
      this.canvas.width = this.width * dpr;
      this.canvas.height = this.height * dpr;
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      this.generateScene();
    }

    generateScene() {
      const theme = THEMES[this.themeKey] || THEMES.cyber;
      const w = this.width;
      const h = this.height;

      const starColors =
        theme.scene === 'cosmos'
          ? ['#ffffff', '#bae6fd', '#e9d5ff', '#fef08a']
          : ['#ffffff'];

      this.stars = Array.from({ length: theme.stars }, () => ({
        x: Math.random() * w,
        y: Math.random() * (h * 0.58),
        r: Math.random() * 1.6 + 0.4,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 2 + 0.8,
        color: starColors[Math.floor(Math.random() * starColors.length)]
      }));

      if (theme.scene === 'cyber') {
        this.generateCyberScene(theme);
      } else if (theme.scene === 'christmas') {
        this.generateChristmasScene();
      } else if (theme.scene === 'sakura') {
        this.generateSakuraScene();
      } else if (theme.scene === 'cosmos') {
        this.generateCosmosScene();
      } else if (theme.scene === 'sunset') {
        this.generateSunsetScene();
      }
    }

    generateCyberScene(theme) {
      const w = this.width;
      const h = this.height;

      this.farBuildings = [];
      let x = -140;
      while (x < w + 180) {
        const bw = 40 + Math.random() * 68;
        const bh = h * (0.16 + Math.random() * 0.28);
        this.farBuildings.push({
          x,
          w: bw,
          h: bh,
          spire: Math.random() > 0.6 ? 20 + Math.random() * 38 : 0,
          beaconOffset: Math.random() * Math.PI * 2
        });
        x += bw - (4 + Math.random() * 10);
      }

      this.midBuildings = [];
      x = -160;
      while (x < w + 200) {
        const bw = 56 + Math.random() * 88;
        const bh = h * (0.14 + Math.random() * 0.28);
        const cols = Math.floor(bw / 13);
        const rows = Math.floor(bh / 16);
        const windows = [];
        for (let r = 1; r < rows - 1; r++) {
          for (let c = 1; c < cols; c++) {
            if (Math.random() > 0.44) {
              windows.push({
                rx: c * 12,
                ry: r * 15,
                color: theme.winColors[Math.floor(Math.random() * theme.winColors.length)],
                flicker: Math.random() > 0.87,
                phase: Math.random() * Math.PI * 2
              });
            }
          }
        }
        this.midBuildings.push({
          x,
          w: bw,
          h: bh,
          windows,
          neonSign: Math.random() > 0.68,
          neonColor: theme.winColors[Math.floor(Math.random() * theme.winColors.length)]
        });
        x += bw + (4 + Math.random() * 16);
      }

      this.cars = Array.from({ length: 30 }, (_, i) => ({
        x: Math.random() * w,
        lane: i % 2,
        speed: (1.6 + Math.random() * 3.1) * (i % 2 === 0 ? 1 : -1),
        length: 20 + Math.random() * 36
      }));

      this.particles = Array.from({ length: 115 }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: -2.1,
        vy: 12 + Math.random() * 7,
        size: 13 + Math.random() * 13,
        alpha: 0.2 + Math.random() * 0.55
      }));
    }

    generateChristmasScene() {
      const w = this.width;
      const h = this.height;

      // Distant pine forest silhouettes
      this.xmasPines = [];
      let x = -100;
      while (x < w + 140) {
        const size = 24 + Math.random() * 34;
        this.xmasPines.push({
          x,
          h: size * 1.8,
          w: size,
          layer: Math.random() > 0.5 ? 1 : 0
        });
        x += 22 + Math.random() * 28;
      }

      // Cozy wooden cabins with glowing windows & chimney smoke
      this.xmasCabins = [];
      const cabinCount = Math.max(3, Math.min(7, Math.floor(w / 240)));
      const slotW = (w + 80) / cabinCount;
      for (let i = 0; i < cabinCount; i++) {
        const cw = 54 + Math.random() * 24;
        const ch = 36 + Math.random() * 14;
        this.xmasCabins.push({
          x: -20 + i * slotW + slotW * (0.2 + Math.random() * 0.45),
          w: cw,
          h: ch,
          phase: Math.random() * Math.PI * 2
        });
      }

      // Decorated Christmas trees with colorful fairy lights & star topper
      const lightPalette = ['#ff4d6d', '#ffd166', '#38f2af', '#38bdf8', '#ffffff'];
      this.xmasHeroTrees = [];
      const treeCount = Math.max(4, Math.min(9, Math.floor(w / 175)));
      const treeSlot = (w + 60) / treeCount;
      for (let i = 0; i < treeCount; i++) {
        const tw = 44 + Math.random() * 26;
        const th = tw * (1.55 + Math.random() * 0.25);
        const bulbs = [];
        for (let b = 0; b < 11; b++) {
          const t = 0.16 + (b / 11) * 0.76;
          const maxOffset = tw * 0.42 * t;
          bulbs.push({
            ox: ((b % 3) - 1) * maxOffset * (0.65 + (b % 2) * 0.3),
            oy: -th + th * t,
            color: lightPalette[b % lightPalette.length],
            phase: Math.random() * Math.PI * 2
          });
        }
        this.xmasHeroTrees.push({
          x: -10 + i * treeSlot + treeSlot * (0.15 + Math.random() * 0.6),
          w: tw,
          h: th,
          bulbs,
          starPhase: Math.random() * Math.PI * 2
        });
      }

      // Warm festive lantern posts along the snowy foreground path
      this.xmasLamps = [];
      const lampSpacing = Math.max(150, w / 7);
      for (let lx = 50; lx < w + 80; lx += lampSpacing) {
        this.xmasLamps.push({
          x: lx + (Math.random() - 0.5) * 28,
          phase: Math.random() * Math.PI * 2
        });
      }

      // Gentle falling snowflakes
      this.particles = Array.from({ length: 135 }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.5,
        vy: 0.9 + Math.random() * 1.9,
        size: 1.4 + Math.random() * 2.8,
        alpha: 0.45 + Math.random() * 0.5,
        phase: Math.random() * Math.PI * 2,
        sway: 0.4 + Math.random() * 0.9
      }));
    }

    generateSakuraScene() {
      const w = this.width;
      const h = this.height;

      // Blooming sakura trees along the lakeshore
      this.sakuraTrees = [];
      const count = Math.max(4, Math.min(8, Math.floor(w / 190)));
      const slot = (w + 120) / count;
      for (let i = 0; i < count; i++) {
        // Leave center clear so Mt. Fuji & Torii shine
        const norm = (i + 0.5) / count;
        if (norm > 0.38 && norm < 0.62) continue;
        const size = 46 + Math.random() * 32;
        const puffs = Array.from({ length: 6 }, (_, p) => ({
          ox: (p - 2.5) * (size * 0.28),
          oy: -Math.sin((p / 5) * Math.PI) * (size * 0.35) - (Math.random() * 10),
          r: size * (0.34 + Math.random() * 0.16),
          shade: p % 2 === 0 ? '#ff85b3' : '#ffb3d1'
        }));
        this.sakuraTrees.push({
          x: -50 + i * slot + slot * 0.4,
          trunkH: 38 + Math.random() * 22,
          lean: (norm < 0.5 ? 1 : -1) * (8 + Math.random() * 12),
          puffs
        });
      }

      // Floating water & shore lanterns
      this.sakuraLanterns = Array.from({ length: 14 }, (_, i) => ({
        x: (w / 14) * i + Math.random() * 45,
        yOffset: 14 + (i % 3) * 24 + Math.random() * 14,
        size: 3.5 + (i % 3) * 1.1,
        speed: 0.22 + Math.random() * 0.25,
        phase: Math.random() * Math.PI * 2
      }));

      // Drifting sakura petals
      this.particles = Array.from({ length: 90 }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: -0.9 - Math.random() * 1.2,
        vy: 0.8 + Math.random() * 1.4,
        size: 3.2 + Math.random() * 3.4,
        alpha: 0.55 + Math.random() * 0.4,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 2.4,
        phase: Math.random() * Math.PI * 2,
        color: Math.random() > 0.35 ? '#ffb3c6' : '#ffe5ec'
      }));
    }

    generateCosmosScene() {
      const w = this.width;
      const h = this.height;

      this.cosmosNebulae = [
        { rx: 0.24, ry: 0.26, r: Math.min(w, h) * 0.34, color: 'rgba(139, 92, 246, 0.16)' },
        { rx: 0.74, ry: 0.22, r: Math.min(w, h) * 0.3, color: 'rgba(56, 189, 248, 0.15)' },
        { rx: 0.52, ry: 0.44, r: Math.min(w, h) * 0.38, color: 'rgba(236, 72, 153, 0.11)' }
      ];

      // Jagged alien mountain ridge points
      this.cosmosRidges = [0, 1].map((layer) => {
        const pts = [];
        const step = 65;
        for (let x = -120; x <= w + 160; x += step) {
          const peak =
            layer === 0
              ? h * (0.07 + Math.random() * 0.15)
              : h * (0.04 + Math.random() * 0.09);
          pts.push({ x, h: peak });
        }
        return pts;
      });

      // Floating zero-G asteroid silhouettes
      this.cosmosAsteroids = Array.from({ length: 11 }, () => ({
        x: Math.random() * w,
        y: h * (0.18 + Math.random() * 0.44),
        rx: 7 + Math.random() * 16,
        ry: 5 + Math.random() * 10,
        rot: Math.random() * Math.PI,
        speed: (Math.random() - 0.5) * 0.25,
        bobPhase: Math.random() * Math.PI * 2
      }));

      // Rising zero-gravity stardust
      this.particles = Array.from({ length: 80 }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.35,
        vy: -0.3 - Math.random() * 0.65,
        size: 1.1 + Math.random() * 2.3,
        alpha: 0.3 + Math.random() * 0.6,
        color: Math.random() > 0.5 ? '#93c5fd' : '#e9d5ff'
      }));
    }

    generateSunsetScene() {
      const w = this.width;
      const h = this.height;

      // Coastal swaying palm trees on left & right headlands
      this.sunsetPalms = [];
      const positions = [0.06, 0.13, 0.2, 0.81, 0.89, 0.95];
      positions.forEach((px, idx) => {
        if (w < 640 && (idx === 2 || idx === 3)) return;
        this.sunsetPalms.push({
          x: w * px,
          height: (w < 640 ? 78 : 105) + (idx % 3) * 24,
          curve: (px < 0.5 ? 1 : -1) * (18 + (idx % 2) * 12),
          phase: idx * 1.1
        });
      });

      // Shimmering ocean wave highlight bars
      this.sunsetSparkles = Array.from({ length: 46 }, (_, i) => ({
        t: (i + 0.5) / 46,
        offset: (Math.random() - 0.5) * 160,
        width: 18 + Math.random() * 55,
        phase: Math.random() * Math.PI * 2
      }));

      // Warm evening fireflies
      this.particles = Array.from({ length: 55 }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.45,
        vy: -0.15 - Math.random() * 0.4,
        size: 1.4 + Math.random() * 2.2,
        alpha: 0.35 + Math.random() * 0.55,
        phase: Math.random() * Math.PI * 2
      }));
    }

    animate(ts) {
      this.time = ts * 0.001;
      const floatX = Math.sin(this.time * 0.65) * 0.04;
      const floatY = Math.cos(this.time * 0.95) * 0.035;

      this.impulseX *= 0.9;
      this.impulseY *= 0.9;

      this.mouseX += (this.targetMouseX + floatX + this.impulseX - this.mouseX) * 0.07;
      this.mouseY += (this.targetMouseY + floatY + this.impulseY - this.mouseY) * 0.07;

      this.draw();
      requestAnimationFrame(this.animate);
    }

    drawSkyAndStars(theme, horizonY) {
      const ctx = this.ctx;
      const w = this.width;
      const h = this.height;

      const skyGrad = ctx.createLinearGradient(0, 0, 0, horizonY);
      skyGrad.addColorStop(0, theme.skyTop);
      skyGrad.addColorStop(0.58, theme.skyMid);
      skyGrad.addColorStop(1, theme.skyHorizon);
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, w, h);

      const starOffsetX = -this.mouseX * 12;
      const starOffsetY = -this.mouseY * 7;
      for (const s of this.stars) {
        const twinkle = 0.35 + 0.65 * Math.abs(Math.sin(this.time * s.speed + s.phase));
        ctx.globalAlpha = twinkle;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x + starOffsetX, s.y + starOffsetY, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    }

    drawShootingStar(chance = 0.005) {
      const ctx = this.ctx;
      const w = this.width;
      const h = this.height;

      if (!this.shootingStar && Math.random() < chance) {
        this.shootingStar = {
          x: Math.random() * w * 0.85,
          y: Math.random() * h * 0.28,
          vx: 10,
          vy: 3.6,
          life: 1
        };
      }
      if (this.shootingStar) {
        const ss = this.shootingStar;
        ctx.strokeStyle = `rgba(255,255,255,${ss.life})`;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(ss.x, ss.y);
        ctx.lineTo(ss.x - ss.vx * 5, ss.y - ss.vy * 5);
        ctx.stroke();
        ss.x += ss.vx;
        ss.y += ss.vy;
        ss.life -= 0.03;
        if (ss.life <= 0) this.shootingStar = null;
      }
    }

    draw() {
      const theme = THEMES[this.themeKey] || THEMES.cyber;
      const horizonY = this.height * 0.73;

      this.drawSkyAndStars(theme, horizonY);

      if (theme.scene === 'christmas') {
        this.drawChristmasScene(theme, horizonY);
      } else if (theme.scene === 'sakura') {
        this.drawSakuraScene(theme, horizonY);
      } else if (theme.scene === 'cosmos') {
        this.drawCosmosScene(theme, horizonY);
      } else if (theme.scene === 'sunset') {
        this.drawSunsetScene(theme, horizonY);
      } else {
        this.drawCyberScene(theme, horizonY);
      }
    }

    // =========================================================================
    // 1. DEFAULT CYBER NEON CITY & RAIN
    // =========================================================================
    drawCyberScene(theme, horizonY) {
      const ctx = this.ctx;
      const w = this.width;
      const h = this.height;

      this.drawShootingStar(0.005);

      const sunX = w * 0.5 - this.mouseX * 18;
      const sunY = horizonY - h * 0.14 - this.mouseY * 10;
      const sunRadius = Math.min(w, h) * 0.19;
      const sunGrad = ctx.createRadialGradient(sunX, sunY, 6, sunX, sunY, sunRadius * 2.3);
      sunGrad.addColorStop(0, theme.sunColor);
      sunGrad.addColorStop(0.46, theme.fogColor);
      sunGrad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = sunGrad;
      ctx.beginPath();
      ctx.arc(sunX, sunY, sunRadius * 2.3, 0, Math.PI * 2);
      ctx.fill();

      const farPx = -this.mouseX * 24;
      const farPy = -this.mouseY * 10;
      ctx.fillStyle = theme.farBldg;
      for (const b of this.farBuildings) {
        const bx = b.x + farPx;
        const by = horizonY - b.h + farPy;
        ctx.fillRect(bx, by, b.w, b.h + 80);
        if (b.spire > 0) {
          ctx.fillRect(bx + b.w * 0.5 - 1.5, by - b.spire, 3, b.spire);
          const blink = Math.sin(this.time * 3.2 + b.beaconOffset) > 0.15;
          if (blink) {
            ctx.fillStyle = theme.accent;
            ctx.beginPath();
            ctx.arc(bx + b.w * 0.5, by - b.spire, 2.2, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = theme.farBldg;
          }
        }
      }

      const fogGrad = ctx.createLinearGradient(0, horizonY - 130, 0, horizonY + 40);
      fogGrad.addColorStop(0, 'rgba(0,0,0,0)');
      fogGrad.addColorStop(1, theme.fogColor);
      ctx.fillStyle = fogGrad;
      ctx.fillRect(0, horizonY - 130, w, 170);

      const midPx = -this.mouseX * 42;
      const midPy = -this.mouseY * 16;
      for (const b of this.midBuildings) {
        const bx = b.x + midPx;
        const by = horizonY + 22 - b.h + midPy;
        ctx.fillStyle = theme.midBldg;
        ctx.fillRect(bx, by, b.w, b.h + 120);

        if (b.neonSign) {
          ctx.fillStyle = b.neonColor;
          ctx.globalAlpha = 0.72 + 0.28 * Math.sin(this.time * 5);
          ctx.fillRect(bx + 8, by + 5, b.w - 16, 3);
          ctx.globalAlpha = 1;
        }

        for (const win of b.windows) {
          if (win.flicker && Math.sin(this.time * 4 + win.phase) < -0.6) continue;
          ctx.fillStyle = win.color;
          ctx.globalAlpha = 0.7;
          ctx.fillRect(bx + win.rx, by + 12 + win.ry, 5, 7);
        }
        ctx.globalAlpha = 1;
      }

      const roadY = horizonY + 28 - this.mouseY * 20;
      ctx.fillStyle = theme.nearBldg;
      ctx.fillRect(0, roadY, w, h - roadY);

      ctx.save();
      ctx.beginPath();
      ctx.rect(0, roadY, w, h - roadY);
      ctx.clip();

      ctx.strokeStyle = theme.gridColor;
      ctx.lineWidth = 1;
      const vanishX = w * 0.5 - this.mouseX * 45;
      const gridShift = (((this.orbitYaw * 2) % 80) + 80) % 80;

      for (let i = -14; i <= 14; i++) {
        const bottomX = vanishX + i * 95 + gridShift;
        ctx.beginPath();
        ctx.moveTo(vanishX + i * 18, roadY);
        ctx.lineTo(bottomX, h);
        ctx.stroke();
      }

      const flow = (this.time * 28) % 26;
      for (let gy = roadY + 8 + flow * 0.5; gy < h; gy += Math.max(12, (gy - roadY) * 0.28)) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(w, gy);
        ctx.stroke();
      }
      ctx.restore();

      ctx.fillStyle = theme.accent;
      ctx.globalAlpha = 0.45;
      ctx.fillRect(0, roadY, w, 1.8);
      ctx.globalAlpha = 1;

      for (const car of this.cars) {
        car.x += car.speed;
        if (car.speed > 0 && car.x > w + 70) car.x = -70;
        if (car.speed < 0 && car.x < -70) car.x = w + 70;

        const cy = roadY + (car.lane === 0 ? 10 : 21);
        const grad = ctx.createLinearGradient(car.x, cy, car.x + car.length, cy);
        if (car.lane === 0) {
          grad.addColorStop(0, 'rgba(0, 245, 212, 0)');
          grad.addColorStop(1, 'rgba(224, 255, 252, 0.85)');
        } else {
          grad.addColorStop(0, 'rgba(255, 77, 136, 0.88)');
          grad.addColorStop(1, 'rgba(255, 77, 136, 0)');
        }
        ctx.fillStyle = grad;
        ctx.fillRect(car.x, cy, car.length, 2.5);
      }

      for (const p of this.particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y > h) {
          p.y = -20;
          p.x = Math.random() * w;
        }
        if (p.x < -20) p.x = w + 20;

        ctx.strokeStyle = `rgba(120, 245, 255, ${p.alpha * 0.48})`;
        ctx.lineWidth = 1.05;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x + p.vx * 1.3, p.y + p.size);
        ctx.stroke();
      }
    }

    // =========================================================================
    // 2. CHRISTMAS WINTER VILLAGE, AURORA, SANTA SLEIGH & FALLING SNOW
    // =========================================================================
    drawChristmasScene(theme, horizonY) {
      const ctx = this.ctx;
      const w = this.width;
      const h = this.height;

      // 1. Shimmering Northern Lights (Aurora Borealis)
      ctx.save();
      for (let band = 0; band < 2; band++) {
        const auroraGrad = ctx.createLinearGradient(0, h * 0.08, 0, h * 0.44);
        auroraGrad.addColorStop(0, 'rgba(0,0,0,0)');
        auroraGrad.addColorStop(
          0.5,
          band === 0 ? 'rgba(56, 242, 175, 0.14)' : 'rgba(255, 77, 109, 0.09)'
        );
        auroraGrad.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = auroraGrad;
        ctx.beginPath();
        ctx.moveTo(0, h * 0.44);
        for (let ax = 0; ax <= w; ax += 40) {
          const wave =
            Math.sin(ax * 0.005 + this.time * (0.55 + band * 0.25) + band * 2) * 26 +
            Math.cos(ax * 0.011 - this.time * 0.4) * 14;
          ctx.lineTo(ax, h * (0.19 + band * 0.06) + wave);
        }
        ctx.lineTo(w, h * 0.46);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();

      // 2. Warm Winter Full Moon
      const moonX = w * 0.78 - this.mouseX * 16;
      const moonY = h * 0.2 - this.mouseY * 8;
      const moonR = Math.min(w, h) * 0.065;
      const halo = ctx.createRadialGradient(moonX, moonY, moonR * 0.4, moonX, moonY, moonR * 3.4);
      halo.addColorStop(0, 'rgba(255, 251, 230, 0.45)');
      halo.addColorStop(0.5, 'rgba(186, 230, 253, 0.14)');
      halo.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(moonX, moonY, moonR * 3.4, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#fffbeb';
      ctx.beginPath();
      ctx.arc(moonX, moonY, moonR, 0, Math.PI * 2);
      ctx.fill();

      // 3. Occasional Santa Sleigh & Reindeer gliding across the sky
      if (!this.sleigh && Math.random() < 0.003) {
        const dir = Math.random() < 0.5 ? 1 : -1;
        this.sleigh = {
          x: dir > 0 ? -120 : w + 120,
          y: h * (0.15 + Math.random() * 0.16),
          dir,
          speed: 1.9
        };
      }
      if (this.sleigh) {
        const sl = this.sleigh;
        sl.x += sl.dir * sl.speed;
        const bob = Math.sin(this.time * 3.2) * 5;
        const sy = sl.y + bob;

        ctx.save();
        ctx.translate(sl.x, sy);
        ctx.scale(sl.dir, 1);

        // Golden magic dust trail
        const trail = ctx.createLinearGradient(-55, 0, 0, 0);
        trail.addColorStop(0, 'rgba(255, 209, 102, 0)');
        trail.addColorStop(1, 'rgba(255, 209, 102, 0.55)');
        ctx.strokeStyle = trail;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-55, 4);
        ctx.lineTo(-8, 2);
        ctx.stroke();

        // Sleigh silhouette + 2 tiny reindeer + glowing Rudolf nose
        ctx.fillStyle = 'rgba(7, 18, 34, 0.88)';
        ctx.fillRect(-10, -4, 16, 7);
        ctx.fillRect(-13, -8, 6, 5);
        ctx.fillRect(-12, 4, 20, 1.8);
        // Reindeer 1 & 2
        ctx.fillRect(14, -3, 9, 4);
        ctx.fillRect(21, -7, 3, 5);
        ctx.fillRect(29, -4, 9, 4);
        ctx.fillRect(36, -8, 3, 5);
        // Reins
        ctx.strokeStyle = 'rgba(255, 209, 102, 0.4)';
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.moveTo(5, -2);
        ctx.lineTo(37, -4);
        ctx.stroke();
        // Glowing red nose!
        ctx.fillStyle = '#ff4d6d';
        ctx.beginPath();
        ctx.arc(40, -6, 1.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        if ((sl.dir > 0 && sl.x > w + 150) || (sl.dir < 0 && sl.x < -150)) {
          this.sleigh = null;
        }
      }

      // 4. Rolling Snowy Hills & Pine Forest Silhouettes
      const farPx = -this.mouseX * 22;
      const farPy = -this.mouseY * 9;
      ctx.fillStyle = '#102a45';
      ctx.beginPath();
      ctx.moveTo(-80, horizonY + 60);
      for (let hx = -80; hx <= w + 120; hx += 60) {
        const hy =
          horizonY -
          42 -
          Math.sin(hx * 0.0045 + 0.8) * 34 -
          Math.cos(hx * 0.011) * 16 +
          farPy;
        ctx.lineTo(hx + farPx * 0.5, hy);
      }
      ctx.lineTo(w + 120, horizonY + 60);
      ctx.closePath();
      ctx.fill();

      for (const p of this.xmasPines) {
        const px = p.x + farPx;
        const py = horizonY - 8 + farPy;
        ctx.fillStyle = p.layer === 0 ? '#0c2338' : '#123347';
        ctx.beginPath();
        ctx.moveTo(px, py - p.h);
        ctx.lineTo(px - p.w * 0.5, py + 12);
        ctx.lineTo(px + p.w * 0.5, py + 12);
        ctx.closePath();
        ctx.fill();
      }

      // 5. Mid Snowy Village Ridge + Cozy Cabins + Decorated Christmas Trees
      const midPx = -this.mouseX * 38;
      const midPy = -this.mouseY * 15;
      const groundY = horizonY + 18 + midPy;

      // Soft snowy ground
      const snowGrad = ctx.createLinearGradient(0, groundY - 22, 0, h);
      snowGrad.addColorStop(0, '#cfe8fa');
      snowGrad.addColorStop(0.18, '#8ab8db');
      snowGrad.addColorStop(0.55, '#264d70');
      snowGrad.addColorStop(1, '#0d2036');
      ctx.fillStyle = snowGrad;
      ctx.beginPath();
      ctx.moveTo(-60, h);
      for (let sx = -60; sx <= w + 80; sx += 70) {
        const sy = groundY + Math.sin(sx * 0.007) * 9;
        ctx.lineTo(sx, sy);
      }
      ctx.lineTo(w + 80, h);
      ctx.closePath();
      ctx.fill();

      // Cozy Wooden Cabins with Snow Roofs, Warm Windows & Chimney Smoke
      for (const c of this.xmasCabins) {
        const cx = c.x + midPx;
        const cy = groundY + Math.sin(cx * 0.007) * 8 + 4;

        // Chimney + gentle smoke puffs
        const chimX = cx + c.w * 0.74;
        const chimY = cy - c.h - 14;
        ctx.fillStyle = '#3b1f1b';
        ctx.fillRect(chimX, chimY, 8, 16);
        for (let sm = 0; sm < 3; sm++) {
          const prog = ((this.time * 0.45 + sm * 0.33 + c.phase) % 1);
          ctx.fillStyle = `rgba(226, 240, 255, ${(1 - prog) * 0.32})`;
          ctx.beginPath();
          ctx.arc(
            chimX + 4 + Math.sin(this.time * 1.5 + sm) * 5 + prog * 10,
            chimY - 4 - prog * 28,
            3 + prog * 6,
            0,
            Math.PI * 2
          );
          ctx.fill();
        }

        // Cabin body
        ctx.fillStyle = '#261714';
        ctx.fillRect(cx, cy - c.h, c.w, c.h);

        // Warm glowing window aura
        const glow = 0.78 + 0.22 * Math.sin(this.time * 2.4 + c.phase);
        ctx.fillStyle = `rgba(255, 209, 102, ${glow})`;
        ctx.fillRect(cx + 10, cy - c.h + 12, 11, 11);
        ctx.fillRect(cx + c.w - 22, cy - c.h + 12, 11, 11);

        // Pitched snow-covered roof
        ctx.strokeStyle = '#f1f8ff';
        ctx.fillStyle = '#e2f1ff';
        ctx.lineWidth = 4.5;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(cx - 6, cy - c.h + 2);
        ctx.lineTo(cx + c.w * 0.5, cy - c.h - 19);
        ctx.lineTo(cx + c.w + 6, cy - c.h + 2);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }

      // Decorated Lit Christmas Trees
      for (const tr of this.xmasHeroTrees) {
        const tx = tr.x + midPx;
        const ty = groundY + Math.sin(tx * 0.007) * 8 + 10;

        // Trunk
        ctx.fillStyle = '#3b2316';
        ctx.fillRect(tx - 4, ty - 10, 8, 12);

        // 3 Stacked evergreen tiers with snow trim
        for (let tier = 0; tier < 3; tier++) {
          const tTop = ty - tr.h + tier * (tr.h * 0.24);
          const tBot = ty - 8 - (2 - tier) * (tr.h * 0.22);
          const halfW = tr.w * (0.34 + tier * 0.14);

          ctx.fillStyle = tier % 2 === 0 ? '#0d4a38' : '#125e46';
          ctx.beginPath();
          ctx.moveTo(tx, tTop);
          ctx.lineTo(tx - halfW, tBot);
          ctx.lineTo(tx + halfW, tBot);
          ctx.closePath();
          ctx.fill();

          // Snow frost along lower branch tips
          ctx.strokeStyle = 'rgba(232, 245, 255, 0.72)';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(tx - halfW + 2, tBot);
          ctx.lineTo(tx + halfW - 2, tBot);
          ctx.stroke();
        }

        // Twinkling colorful Christmas bulbs
        for (const b of tr.bulbs) {
          const blink = 0.45 + 0.55 * Math.abs(Math.sin(this.time * 3.4 + b.phase));
          ctx.globalAlpha = blink;
          ctx.fillStyle = b.color;
          ctx.beginPath();
          ctx.arc(tx + b.ox, ty + b.oy, 2.3, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;

        // Glowing Golden Star Topper
        const starY = ty - tr.h - 3;
        const starPulse = 0.8 + 0.2 * Math.sin(this.time * 4 + tr.starPhase);
        const sGlow = ctx.createRadialGradient(tx, starY, 1, tx, starY, 13 * starPulse);
        sGlow.addColorStop(0, 'rgba(255, 243, 176, 0.95)');
        sGlow.addColorStop(1, 'rgba(255, 209, 102, 0)');
        ctx.fillStyle = sGlow;
        ctx.beginPath();
        ctx.arc(tx, starY, 13 * starPulse, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#fff3b0';
        ctx.beginPath();
        ctx.arc(tx, starY, 3.2, 0, Math.PI * 2);
        ctx.fill();
      }

      // Warm Festive Lantern Posts in Foreground Snow
      const nearPx = -this.mouseX * 52;
      for (const lp of this.xmasLamps) {
        const lx = lp.x + nearPx;
        const ly = groundY + 34;

        const pool = ctx.createRadialGradient(lx, ly + 2, 2, lx, ly + 2, 32);
        pool.addColorStop(0, 'rgba(255, 209, 102, 0.34)');
        pool.addColorStop(1, 'rgba(255, 209, 102, 0)');
        ctx.fillStyle = pool;
        ctx.beginPath();
        ctx.ellipse(lx, ly + 2, 30, 9, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#0c1a2a';
        ctx.fillRect(lx - 1.5, ly - 26, 3, 28);
        ctx.fillStyle = '#ffd166';
        ctx.beginPath();
        ctx.arc(lx, ly - 27, 4, 0, Math.PI * 2);
        ctx.fill();
      }

      // 6. Gentle Falling Snowflakes
      for (const p of this.particles) {
        p.x += p.vx + Math.sin(this.time * 1.4 + p.phase) * p.sway * 0.45;
        p.y += p.vy;
        if (p.y > h + 10) {
          p.y = -10;
          p.x = Math.random() * w;
        }
        if (p.x < -10) p.x = w + 10;
        if (p.x > w + 10) p.x = -10;

        ctx.fillStyle = `rgba(245, 250, 255, ${p.alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // =========================================================================
    // 3. SAKURA MOONLIGHT, MT. FUJI, TORII GATE & BLOSSOM PETALS
    // =========================================================================
    drawSakuraScene(theme, horizonY) {
      const ctx = this.ctx;
      const w = this.width;
      const h = this.height;

      // 1. Large Luminous Blush Full Moon
      const moonX = w * 0.5 - this.mouseX * 16;
      const moonY = horizonY - h * 0.24 - this.mouseY * 10;
      const moonR = Math.min(w, h) * 0.125;

      const moonHalo = ctx.createRadialGradient(moonX, moonY, moonR * 0.6, moonX, moonY, moonR * 2.5);
      moonHalo.addColorStop(0, 'rgba(255, 214, 232, 0.42)');
      moonHalo.addColorStop(0.55, theme.fogColor);
      moonHalo.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = moonHalo;
      ctx.beginPath();
      ctx.arc(moonX, moonY, moonR * 2.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#fff0f6';
      ctx.beginPath();
      ctx.arc(moonX, moonY, moonR, 0, Math.PI * 2);
      ctx.fill();

      // 2. Mount Fuji Silhouette & Snow Cap
      const farPx = -this.mouseX * 22;
      const farPy = -this.mouseY * 9;
      const fujiX = w * 0.5 + farPx;
      const fujiBaseY = horizonY + 8 + farPy;
      const fujiH = Math.min(h * 0.26, w * 0.22);
      const fujiHalfW = Math.max(210, w * 0.3);

      ctx.fillStyle = '#231136';
      ctx.beginPath();
      ctx.moveTo(fujiX - fujiHalfW, fujiBaseY);
      ctx.quadraticCurveTo(fujiX - fujiHalfW * 0.28, fujiBaseY - fujiH * 0.42, fujiX - 24, fujiBaseY - fujiH);
      ctx.lineTo(fujiX + 24, fujiBaseY - fujiH);
      ctx.quadraticCurveTo(fujiX + fujiHalfW * 0.28, fujiBaseY - fujiH * 0.42, fujiX + fujiHalfW, fujiBaseY);
      ctx.closePath();
      ctx.fill();

      // Fuji snow summit
      ctx.fillStyle = 'rgba(255, 235, 245, 0.88)';
      ctx.beginPath();
      ctx.moveTo(fujiX - 24, fujiBaseY - fujiH);
      ctx.lineTo(fujiX + 24, fujiBaseY - fujiH);
      ctx.lineTo(fujiX + 64, fujiBaseY - fujiH * 0.68);
      ctx.lineTo(fujiX + 24, fujiBaseY - fujiH * 0.75);
      ctx.lineTo(fujiX, fujiBaseY - fujiH * 0.66);
      ctx.lineTo(fujiX - 26, fujiBaseY - fujiH * 0.75);
      ctx.lineTo(fujiX - 64, fujiBaseY - fujiH * 0.68);
      ctx.closePath();
      ctx.fill();

      // 3. Calm Reflective Lake
      const lakeY = horizonY + 6 - this.mouseY * 14;
      const lakeGrad = ctx.createLinearGradient(0, lakeY, 0, h);
      lakeGrad.addColorStop(0, '#3a1847');
      lakeGrad.addColorStop(0.45, '#1d0d2e');
      lakeGrad.addColorStop(1, '#0c0517');
      ctx.fillStyle = lakeGrad;
      ctx.fillRect(0, lakeY, w, h - lakeY);

      // Shimmering Moon Reflection Ripples on Water
      for (let ry = lakeY + 8; ry < h - 8; ry += 7) {
        const t = (ry - lakeY) / (h - lakeY);
        const shimmer = Math.sin(this.time * 2.8 + ry * 0.25) * 14 * t;
        const rw = (24 + t * 88) * (0.85 + 0.15 * Math.sin(this.time * 3 + ry));
        ctx.fillStyle = `rgba(255, 194, 219, ${(1 - t) * 0.34})`;
        ctx.fillRect(moonX - rw * 0.5 + shimmer, ry, rw, 2.2);
      }

      // 4. Floating Torii Gate Silhouette on Lake
      const midPx = -this.mouseX * 36;
      const toriiX = w * 0.5 + midPx;
      const toriiBaseY = lakeY + 18;
      ctx.fillStyle = '#180721';
      // Pillars
      ctx.fillRect(toriiX - 26, toriiBaseY - 52, 6, 54);
      ctx.fillRect(toriiX + 20, toriiBaseY - 52, 6, 54);
      // Lower crossbeam (Nuki)
      ctx.fillRect(toriiX - 34, toriiBaseY - 38, 68, 5);
      // Curved top lintel (Kasagi)
      ctx.beginPath();
      ctx.moveTo(toriiX - 44, toriiBaseY - 54);
      ctx.quadraticCurveTo(toriiX, toriiBaseY - 48, toriiX + 44, toriiBaseY - 54);
      ctx.lineTo(toriiX + 40, toriiBaseY - 47);
      ctx.quadraticCurveTo(toriiX, toriiBaseY - 42, toriiX - 40, toriiBaseY - 47);
      ctx.closePath();
      ctx.fill();

      // 5. Blooming Sakura Trees along Shorebanks
      for (const tr of this.sakuraTrees) {
        const tx = tr.x + midPx * 1.15;
        const ty = lakeY + 16;

        ctx.strokeStyle = '#1c0b24';
        ctx.lineWidth = 7;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(tx, ty + 8);
        ctx.quadraticCurveTo(tx + tr.lean * 0.5, ty - tr.trunkH * 0.5, tx + tr.lean, ty - tr.trunkH);
        ctx.stroke();

        for (const pf of tr.puffs) {
          ctx.fillStyle = pf.shade;
          ctx.globalAlpha = 0.78;
          ctx.beginPath();
          ctx.arc(tx + tr.lean + pf.ox, ty - tr.trunkH + pf.oy, pf.r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      }

      // 6. Floating Warm Paper Lanterns on Water
      for (const ln of this.sakuraLanterns) {
        ln.x += ln.speed;
        if (ln.x > w + 40) ln.x = -40;
        const ly = lakeY + ln.yOffset + Math.sin(this.time * 2 + ln.phase) * 2.5;

        const lg = ctx.createRadialGradient(ln.x, ly, 1, ln.x, ly, ln.size * 4);
        lg.addColorStop(0, 'rgba(255, 200, 110, 0.85)');
        lg.addColorStop(1, 'rgba(255, 117, 143, 0)');
        ctx.fillStyle = lg;
        ctx.beginPath();
        ctx.arc(ln.x, ly, ln.size * 4, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#ffe599';
        ctx.fillRect(ln.x - ln.size * 0.7, ly - ln.size, ln.size * 1.4, ln.size * 1.8);
      }

      // 7. Fluttering Sakura Cherry Blossom Petals
      for (const p of this.particles) {
        p.x += p.vx + Math.sin(this.time * 1.8 + p.phase) * 0.55;
        p.y += p.vy + Math.cos(this.time * 1.3 + p.phase) * 0.25;
        p.rot += p.rotSpeed * 0.02;

        if (p.y > h + 12) {
          p.y = -12;
          p.x = Math.random() * (w + 120);
        }
        if (p.x < -20) p.x = w + 20;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size, p.size * 0.55, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    // =========================================================================
    // 4. DEEP SPACE NEBULA, RINGED PLANET, ASTEROIDS & METEORS
    // =========================================================================
    drawCosmosScene(theme, horizonY) {
      const ctx = this.ctx;
      const w = this.width;
      const h = this.height;

      // 1. Cosmic Nebula Clouds
      for (const nb of this.cosmosNebulae) {
        const nx = w * nb.rx - this.mouseX * 15;
        const ny = h * nb.ry - this.mouseY * 10;
        const ng = ctx.createRadialGradient(nx, ny, 10, nx, ny, nb.r);
        ng.addColorStop(0, nb.color);
        ng.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = ng;
        ctx.beginPath();
        ctx.arc(nx, ny, nb.r, 0, Math.PI * 2);
        ctx.fill();
      }

      this.drawShootingStar(0.014);

      // 2. Giant Ringed Planet on Horizon
      const px = w * 0.68 - this.mouseX * 20;
      const py = h * 0.32 - this.mouseY * 11;
      const pr = Math.min(w, h) * 0.115;

      // Back half of planetary rings
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(-0.28);
      ctx.strokeStyle = 'rgba(147, 197, 253, 0.38)';
      ctx.lineWidth = pr * 0.22;
      ctx.beginPath();
      ctx.ellipse(0, 0, pr * 2.15, pr * 0.52, 0, Math.PI, Math.PI * 2);
      ctx.stroke();

      // Planet sphere
      const pGrad = ctx.createLinearGradient(-pr, -pr, pr, pr);
      pGrad.addColorStop(0, '#60a5fa');
      pGrad.addColorStop(0.48, '#4f46e5');
      pGrad.addColorStop(0.85, '#1e1b4b');
      pGrad.addColorStop(1, '#060714');
      ctx.fillStyle = pGrad;
      ctx.beginPath();
      ctx.arc(0, 0, pr, 0, Math.PI * 2);
      ctx.fill();

      // Front half of planetary rings
      ctx.strokeStyle = 'rgba(196, 181, 253, 0.55)';
      ctx.lineWidth = pr * 0.2;
      ctx.beginPath();
      ctx.ellipse(0, 0, pr * 2.15, pr * 0.52, 0, 0, Math.PI);
      ctx.stroke();
      ctx.restore();

      // Small companion moon
      ctx.fillStyle = '#cbd5e1';
      ctx.beginPath();
      ctx.arc(px - pr * 2.3, py - pr * 0.9, pr * 0.18, 0, Math.PI * 2);
      ctx.fill();

      // 3. Floating Zero-G Asteroids
      for (const ast of this.cosmosAsteroids) {
        ast.x += ast.speed;
        if (ast.x > w + 40) ast.x = -40;
        if (ast.x < -40) ast.x = w + 40;
        const ay = ast.y + Math.sin(this.time * 1.1 + ast.bobPhase) * 6 - this.mouseY * 14;

        ctx.save();
        ctx.translate(ast.x - this.mouseX * 30, ay);
        ctx.rotate(ast.rot + this.time * 0.15);
        ctx.fillStyle = '#1e293b';
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.35)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.ellipse(0, 0, ast.rx, ast.ry, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }

      // 4. Jagged Lunar / Alien Mountain Ridges
      this.cosmosRidges.forEach((pts, idx) => {
        const pFactor = idx === 0 ? 24 : 42;
        ctx.fillStyle = idx === 0 ? '#0f1330' : '#080b1d';
        ctx.beginPath();
        ctx.moveTo(-140, h);
        for (const pt of pts) {
          ctx.lineTo(pt.x - this.mouseX * pFactor, horizonY + 18 - pt.h - this.mouseY * 12);
        }
        ctx.lineTo(w + 160, h);
        ctx.closePath();
        ctx.fill();
      });

      // 5. Orbital Lunar Surface Grid
      const groundY = horizonY + 26 - this.mouseY * 18;
      ctx.fillStyle = '#050714';
      ctx.fillRect(0, groundY, w, h - groundY);

      ctx.save();
      ctx.beginPath();
      ctx.rect(0, groundY, w, h - groundY);
      ctx.clip();
      ctx.strokeStyle = theme.gridColor;
      ctx.lineWidth = 1;
      const vanishX = w * 0.5 - this.mouseX * 45;
      const gridShift = (((this.orbitYaw * 2) % 80) + 80) % 80;
      for (let i = -14; i <= 14; i++) {
        ctx.beginPath();
        ctx.moveTo(vanishX + i * 18, groundY);
        ctx.lineTo(vanishX + i * 95 + gridShift, h);
        ctx.stroke();
      }
      const flow = (this.time * 18) % 26;
      for (let gy = groundY + 8 + flow * 0.5; gy < h; gy += Math.max(12, (gy - groundY) * 0.28)) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(w, gy);
        ctx.stroke();
      }
      ctx.restore();

      ctx.fillStyle = '#818cf8';
      ctx.globalAlpha = 0.45;
      ctx.fillRect(0, groundY, w, 1.8);
      ctx.globalAlpha = 1;

      // 6. Zero-Gravity Rising Stardust
      for (const p of this.particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -10) {
          p.y = h + 10;
          p.x = Math.random() * w;
        }
        if (p.x < -10) p.x = w + 10;
        if (p.x > w + 10) p.x = -10;

        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    }

    // =========================================================================
    // 5. TROPICAL SUNSET BEACH, RETRO SEGMENTED SUN, OCEAN WAVES & PALMS
    // =========================================================================
    drawSunsetScene(theme, horizonY) {
      const ctx = this.ctx;
      const w = this.width;
      const h = this.height;

      // 1. Giant Segmented Synthwave Sunset Sun
      const sunX = w * 0.5 - this.mouseX * 18;
      const sunY = horizonY - h * 0.03 - this.mouseY * 10;
      const sunR = Math.min(w, h) * 0.19;

      const glow = ctx.createRadialGradient(sunX, sunY, sunR * 0.4, sunX, sunY, sunR * 2.2);
      glow.addColorStop(0, 'rgba(255, 209, 102, 0.52)');
      glow.addColorStop(0.55, 'rgba(251, 113, 133, 0.22)');
      glow.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(sunX, sunY, sunR * 2.2, 0, Math.PI * 2);
      ctx.fill();

      ctx.save();
      ctx.beginPath();
      // Cut classic horizontal retro stripes through lower half of the sun
      ctx.arc(sunX, sunY, sunR, 0, Math.PI * 2);
      ctx.clip();

      const sGrad = ctx.createLinearGradient(0, sunY - sunR, 0, sunY + sunR);
      sGrad.addColorStop(0, '#fef08a');
      sGrad.addColorStop(0.45, '#fb923c');
      sGrad.addColorStop(1, '#f43f5e');
      ctx.fillStyle = sGrad;
      ctx.fillRect(sunX - sunR, sunY - sunR, sunR * 2, sunR * 2);

      ctx.fillStyle = '#8b264e';
      for (let st = 0; st < 6; st++) {
        const sy = sunY + sunR * (0.08 + st * 0.15);
        const sh = 2.5 + st * 1.6;
        ctx.fillRect(sunX - sunR, sy, sunR * 2, sh);
      }
      ctx.restore();

      // 2. Distant Tropical Islands on Left & Right Horizon
      const farPx = -this.mouseX * 20;
      const seaY = horizonY + 8 - this.mouseY * 14;
      ctx.fillStyle = '#2a0f33';
      // Left island
      ctx.beginPath();
      ctx.moveTo(-40, seaY + 2);
      ctx.quadraticCurveTo(w * 0.12 + farPx, seaY - 46, w * 0.28 + farPx, seaY + 2);
      ctx.closePath();
      ctx.fill();
      // Right island
      ctx.beginPath();
      ctx.moveTo(w * 0.72 + farPx, seaY + 2);
      ctx.quadraticCurveTo(w * 0.89 + farPx, seaY - 54, w + 40, seaY + 2);
      ctx.closePath();
      ctx.fill();

      // 3. Shimmering Ocean Surface & Golden Sun-Path Wave Reflections
      const seaGrad = ctx.createLinearGradient(0, seaY, 0, h);
      seaGrad.addColorStop(0, '#4c1945');
      seaGrad.addColorStop(0.35, '#251038');
      seaGrad.addColorStop(1, '#0b071a');
      ctx.fillStyle = seaGrad;
      ctx.fillRect(0, seaY, w, h - seaY);

      ctx.fillStyle = '#ffb703';
      ctx.globalAlpha = 0.5;
      ctx.fillRect(0, seaY, w, 1.8);
      ctx.globalAlpha = 1;

      for (const sp of this.sunsetSparkles) {
        const y = seaY + 6 + sp.t * (h - seaY - 12);
        const sway = Math.sin(this.time * 2.4 + sp.phase) * (16 + sp.t * 28);
        const spread = sp.offset * (0.25 + sp.t * 1.15);
        const bw = sp.width * (0.45 + sp.t * 0.9);
        ctx.fillStyle = sp.t < 0.45 ? 'rgba(254, 240, 138, 0.55)' : 'rgba(251, 146, 60, 0.36)';
        ctx.fillRect(sunX + spread + sway - bw * 0.5, y, bw, 2.2);
      }

      // 4. Foreground Beach Headlands & Swaying Palm Tree Silhouettes
      const nearPx = -this.mouseX * 42;
      ctx.fillStyle = '#0d0517';
      ctx.beginPath();
      ctx.moveTo(-40, h);
      ctx.quadraticCurveTo(w * 0.14 + nearPx, h - 42, w * 0.32 + nearPx, h);
      ctx.closePath();
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(w * 0.68 + nearPx, h);
      ctx.quadraticCurveTo(w * 0.86 + nearPx, h - 46, w + 40, h);
      ctx.closePath();
      ctx.fill();

      for (const pm of this.sunsetPalms) {
        const baseX = pm.x + nearPx;
        const baseY = h - 14;
        const breeze = Math.sin(this.time * 1.7 + pm.phase) * 7;
        const topX = baseX + pm.curve + breeze;
        const topY = baseY - pm.height;

        // Curved palm trunk
        ctx.strokeStyle = '#0d0517';
        ctx.lineWidth = 7;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(baseX, baseY + 10);
        ctx.quadraticCurveTo(baseX + pm.curve * 0.35, baseY - pm.height * 0.55, topX, topY);
        ctx.stroke();

        // 6 graceful arched palm fronds
        ctx.lineWidth = 3.2;
        const frondAngles = [-2.5, -1.8, -1.0, -0.2, 0.35, 1.05];
        for (const fa of frondAngles) {
          const len = 36 + (Math.abs(fa) < 1.2 ? 10 : 0);
          const endX = topX + Math.cos(fa) * len + breeze * 0.5;
          const endY = topY + Math.sin(fa) * len * 0.55 + 16;
          ctx.beginPath();
          ctx.moveTo(topX, topY);
          ctx.quadraticCurveTo(
            topX + Math.cos(fa) * len * 0.55,
            topY + Math.sin(fa) * len * 0.35 - 8,
            endX,
            endY
          );
          ctx.stroke();
        }
      }

      // 5. Warm Floating Evening Fireflies
      for (const p of this.particles) {
        p.x += p.vx + Math.sin(this.time + p.phase) * 0.25;
        p.y += p.vy;
        if (p.y < -10) {
          p.y = h + 10;
          p.x = Math.random() * w;
        }
        const glowAlpha = p.alpha * (0.45 + 0.55 * Math.abs(Math.sin(this.time * 2.6 + p.phase)));
        ctx.fillStyle = `rgba(254, 240, 138, ${glowAlpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  window.CityWorld = CityWorld;
})();
