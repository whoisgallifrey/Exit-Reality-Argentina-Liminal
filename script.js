(() => {
  "use strict";

  const MIRO_REDIRECT_URL =
    "https://miro.com/app/board/uXjVHuky8Lo=/?share_link_id=405003748480";

  // All 37 images found in C:\Users\Zarathustra\Desktop\ExitReality
  const GALLERY_IMAGES = [
    { file: "image(2).png", w: 770, h: 435 },
    { file: "image(3).png", w: 1280, h: 720 },
    { file: "image(4).png", w: 480, h: 640 },
    { file: "image(5).png", w: 480, h: 640 },
    { file: "image(6).png", w: 310, h: 500 },
    { file: "image(7).png", w: 463, h: 662 },
    { file: "Screenshot 2026-11-11 at 19-03-21 pumper nic_ - Google Search(1).png", w: 507, h: 355 },
    { file: "Screenshot 2026-11-11 at 19-04-00 plaza argentina juegos 90s - Google Search(1).png", w: 591, h: 376 },
    { file: "Screenshot 2026-11-11 at 19-04-09 plaza argentina juegos 90s - Google Search(1).png", w: 469, h: 393 },
    { file: "Screenshot 2026-11-11 at 19-04-19 plaza argentina juegos 90s - Google Search(1).png", w: 479, h: 393 },
    { file: "Screenshot 2026-11-11 at 20-00-17 pumper nic - Google Search(1).png", w: 445, h: 355 },
    { file: "Screenshot 2026-11-11 at 20-00-26 pumper nic - Google Search(1).png", w: 473, h: 355 },
    { file: "Screenshot 2026-11-11 at 20-16-34 mundo marino - Google Search(1).png", w: 506, h: 506 },
    { file: "Screenshot 2026-11-11 at 20-17-25 estacion de servicio argentina 90s - Google Search(1).png", w: 538, h: 295 },
    { file: "Screenshot 2026-11-11 at 20-18-15 luces 90s naranja ruta - Google Search(1).png", w: 298, h: 374 },
    { file: "Screenshot 2026-11-11 at 20-21-12 estacion de tren argentina abandonada - Google Search(1).png", w: 489, h: 355 },
    { file: "Screenshot 2026-11-11 at 20-24-13 lasershots - Google Search(1).png", w: 473, h: 355 },
    { file: "Screenshot 2026-11-11 at 20-25-04 italpark - Google Search(1).png", w: 509, h: 497 },
    { file: "Screenshot 2026-11-11 at 20-25-27 italpark - Google Search(1).png", w: 591, h: 356 },
    { file: "Screenshot 2026-11-11 at 20-28-05 colegio argentina 90s bancos - Google Search(1).png", w: 531, h: 332 },
    { file: "Screenshot 2026-11-11 at 20-28-38 colegio argentina 90s bancos - Google Search(1).png", w: 532, h: 363 },
    { file: "Screenshot 2026-11-11 at 20-32-57 calle 90s argentina - Google Search(1).png", w: 283, h: 290 },
    { file: "Screenshot 2026-11-11 at 20-33-25 colectivo 90s argentina interior boleto - Google Search(1).png", w: 454, h: 355 },
    { file: "Screenshot 2026-11-11 at 20-33-57 colectivo 90s argentina interior boleto - Google Search(1).png", w: 235, h: 355 },
    { file: "Screenshot 2026-11-11 at 20-36-15 la isla de los wittys - Google Search(1).png", w: 368, h: 364 },
    { file: "Screenshot 2026-11-11 at 20-37-56 topo gigio - Google Search(1).png", w: 303, h: 355 },
    { file: "Screenshot 2026-11-11 at 20-39-00 jugutes de los 80s 90s argentina - Google Search(1).png", w: 283, h: 213 },
    { file: "Screenshot 2026-11-11 at 20-39-19 jugutes de los 80s 90s argentina - Google Search(1).png", w: 338, h: 506 },
    { file: "Screenshot 2026-11-11 at 20-39-33 jugutes de los 80s 90s argentina - Google Search(1).png", w: 507, h: 382 },
    { file: "Screenshot 2026-12-09 at 21-10-23 trapito argentina - Google Search.png", w: 443, h: 402 },
    { file: "Screenshot 2026-12-09 at 21-11-49 argentina 80's abuela casa - Google Search.png", w: 522, h: 381 },
    { file: "Screenshot 2026-12-09 at 21-13-49 argentina 90s family game - Google Search.png", w: 478, h: 382 },
    { file: "Screenshot 2026-12-09 at 21-14-44 infancia 90s argentina - Google Search.png", w: 534, h: 478 },
    { file: "Screenshot 2026-12-09 at 21-14-58 infancia 90s argentina - Google Search.png", w: 257, h: 386 },
    { file: "Screenshot 2026-12-09 at 21-15-21 infancia 90s argentina - Google Search.png", w: 257, h: 321 },
    { file: "walking conurban 2.jpeg", w: 1440, h: 1440 },
    { file: "walking conurban.jpeg", w: 1440, h: 988 },
  ];

  // 37 wall slots distributed across Main Atrium, Corridor Partition Faces, and Outer Walls
  const WALL_SLOTS = [
    // Main Atrium inner partition faces (12)
    { x: -10.5, y: 2.0, z: -8.76, ry: 0 },
    { x: -6.5, y: 2.0, z: -8.76, ry: 0 },
    { x: 6.5, y: 2.0, z: -8.76, ry: 0 },
    { x: 10.5, y: 2.0, z: -8.76, ry: 0 },
    { x: -10.5, y: 2.0, z: 8.76, ry: Math.PI },
    { x: -6.5, y: 2.0, z: 8.76, ry: Math.PI },
    { x: 6.5, y: 2.0, z: 8.76, ry: Math.PI },
    { x: 10.5, y: 2.0, z: 8.76, ry: Math.PI },
    { x: -12.76, y: 2.0, z: -2.25, ry: Math.PI / 2 },
    { x: -12.76, y: 2.0, z: 2.25, ry: Math.PI / 2 },
    { x: 12.76, y: 2.0, z: -2.25, ry: -Math.PI / 2 },
    { x: 12.76, y: 2.0, z: 2.25, ry: -Math.PI / 2 },

    // Outer faces of inner partition walls (12)
    { x: -10.5, y: 2.0, z: -9.24, ry: Math.PI },
    { x: -6.5, y: 2.0, z: -9.24, ry: Math.PI },
    { x: 6.5, y: 2.0, z: -9.24, ry: Math.PI },
    { x: 10.5, y: 2.0, z: -9.24, ry: Math.PI },
    { x: -10.5, y: 2.0, z: 9.24, ry: 0 },
    { x: -6.5, y: 2.0, z: 9.24, ry: 0 },
    { x: 6.5, y: 2.0, z: 9.24, ry: 0 },
    { x: 10.5, y: 2.0, z: 9.24, ry: 0 },
    { x: -13.24, y: 2.0, z: -2.25, ry: -Math.PI / 2 },
    { x: -13.24, y: 2.0, z: 2.25, ry: -Math.PI / 2 },
    { x: 13.24, y: 2.0, z: -2.25, ry: Math.PI / 2 },
    { x: 13.24, y: 2.0, z: 2.25, ry: Math.PI / 2 },

    // North Outer Wall (5)
    { x: -14, y: 2.05, z: -19.72, ry: 0 },
    { x: -7, y: 2.05, z: -19.72, ry: 0 },
    { x: 0, y: 2.05, z: -19.72, ry: 0 },
    { x: 7, y: 2.05, z: -19.72, ry: 0 },
    { x: 14, y: 2.05, z: -19.72, ry: 0 },

    // West Outer Wall (3)
    { x: -19.72, y: 2.05, z: -10, ry: Math.PI / 2 },
    { x: -19.72, y: 2.05, z: 0, ry: Math.PI / 2 },
    { x: -19.72, y: 2.05, z: 10, ry: Math.PI / 2 },

    // East Outer Wall (3)
    { x: 19.72, y: 2.05, z: -10, ry: -Math.PI / 2 },
    { x: 19.72, y: 2.05, z: 0, ry: -Math.PI / 2 },
    { x: 19.72, y: 2.05, z: 10, ry: -Math.PI / 2 },

    // South Outer Wall flanking Entrance Door (2)
    { x: -11.5, y: 2.05, z: 19.72, ry: Math.PI },
    { x: 11.5, y: 2.05, z: 19.72, ry: Math.PI },
  ];

  // DOM References
  const landingScreen = document.getElementById("landing-screen");
  const pixelDoorBtn = document.getElementById("pixel-door-btn");
  const galleryScreen = document.getElementById("gallery-screen");
  const webglContainer = document.getElementById("webgl-container");
  const css3dContainer = document.getElementById("css3d-container");
  const crosshair = document.getElementById("crosshair");
  const pointerLockBtn = document.getElementById("pointer-lock-btn");
  const gotoCenterBtn = document.getElementById("goto-center-btn");
  const musicToggleBtn = document.getElementById("music-toggle-btn");
  const musicStateText = document.getElementById("music-state-text");
  const musicVolumeSlider = document.getElementById("music-volume");
  const ambientAudio = document.getElementById("ambient-audio");
  const interactionPrompt = document.getElementById("interaction-prompt");
  const interactionText = document.getElementById("interaction-text");
  const interactionActionBtn = document.getElementById("interaction-action-btn");
  const fileModeNotice = document.getElementById("file-mode-notice");

  const artworkModal = document.getElementById("artwork-modal");
  const modalBackdrop = document.getElementById("modal-backdrop");
  const modalCloseBtn = document.getElementById("modal-close-btn");
  const modalImg = document.getElementById("modal-img");
  const modalIndex = document.getElementById("modal-index");
  const modalTitle = document.getElementById("modal-title");

  // Audio state
  let isMusicOn = true;
  ambientAudio.volume = parseFloat(musicVolumeSlider.value || "0.6");

  function syncMusicUI() {
    musicStateText.textContent = isMusicOn ? "ON" : "OFF";
    musicToggleBtn.setAttribute("aria-pressed", String(isMusicOn));
    musicToggleBtn.classList.toggle("is-on", isMusicOn);
    musicToggleBtn.classList.toggle("is-off", !isMusicOn);
  }

  function startAmbientMusic() {
    if (!isMusicOn) return;
    const playPromise = ambientAudio.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {
        // If browser still holds autoplay, music starts on next interaction
        isMusicOn = false;
        syncMusicUI();
      });
    }
  }

  musicToggleBtn.addEventListener("click", () => {
    isMusicOn = !isMusicOn;
    if (isMusicOn) {
      ambientAudio.play().catch(() => {});
    } else {
      ambientAudio.pause();
    }
    syncMusicUI();
  });

  musicVolumeSlider.addEventListener("input", () => {
    ambientAudio.volume = parseFloat(musicVolumeSlider.value);
  });

  // =========================================================
  // PART 1 -> PART 2 TRANSITION (2D PIXEL DOOR CLICK)
  // =========================================================
  let hasEntered = false;
  let galleryInitialized = false;

  pixelDoorBtn.addEventListener("click", () => {
    if (hasEntered) return;
    hasEntered = true;

    // Trigger ambient music on the user's click gesture
    isMusicOn = true;
    syncMusicUI();
    startAmbientMusic();

    landingScreen.classList.add("is-opening");

    // Initialize 3D world right behind the opening door
    if (!galleryInitialized) {
      galleryInitialized = true;
      init3DGallery();
    }

    setTimeout(() => {
      galleryScreen.classList.remove("hidden");
      requestAnimationFrame(() => {
        galleryScreen.classList.add("is-visible");
        landingScreen.classList.add("fade-out");
      });
    }, 850);

    setTimeout(() => {
      landingScreen.classList.add("hidden");
    }, 1550);
  });

  // =========================================================
  // HELPERS
  // =========================================================
  function formatArtworkTitle(filename) {
    return filename
      .replace(/\.(png|jpe?g|webp)$/i, "")
      .replace(/^Screenshot \d{4}-\d{2}-\d{2} at \d{2}-\d{2}-\d{2}\s*/i, "")
      .replace(/\s*-\s*Google Search(\(\d+\))?/i, "")
      .trim() || filename;
  }

  function computeFrameSize(w, h) {
    const maxW = 2.45;
    const maxH = 1.9;
    const aspect = w / h;
    let artW = maxW;
    let artH = artW / aspect;
    if (artH > maxH) {
      artH = maxH;
      artW = artH * aspect;
    }
    if (artW < 1.05 && artH < 1.05) {
      const boost = 1.25 / Math.max(artW, artH);
      artW *= boost;
      artH *= boost;
    }
    return { artW, artH };
  }

  function redirectToMiro() {
    window.location.href = MIRO_REDIRECT_URL;
  }

  // Procedural Backrooms Textures (Canvas-based, never CORS-tainted)
  function createWallpaperTexture() {
    const canvas = document.createElement("canvas");
    canvas.width = 256;
    canvas.height = 512;
    const ctx = canvas.getContext("2d");

    // Base damp mono-yellow
    ctx.fillStyle = "#c9bc6b";
    ctx.fillRect(0, 0, 256, 512);

    // Vertical subtle stripes
    for (let x = 0; x < 256; x += 32) {
      ctx.fillStyle = x % 64 === 0 ? "rgba(155, 140, 62, 0.24)" : "rgba(235, 224, 148, 0.14)";
      ctx.fillRect(x, 0, 14, 512);
    }

    // Subtle geometric Backrooms diamond motif
    ctx.strokeStyle = "rgba(130, 117, 52, 0.26)";
    ctx.lineWidth = 2;
    for (let y = 24; y < 470; y += 64) {
      for (let x = 16; x < 256; x += 64) {
        ctx.beginPath();
        ctx.moveTo(x + 16, y);
        ctx.lineTo(x + 28, y + 18);
        ctx.lineTo(x + 16, y + 36);
        ctx.lineTo(x + 4, y + 18);
        ctx.closePath();
        ctx.stroke();

        ctx.fillStyle = "rgba(130, 117, 52, 0.22)";
        ctx.fillRect(x + 15, y + 15, 3, 6);
      }
    }

    // Subtle damp grime near floor and ceiling
    const topGrad = ctx.createLinearGradient(0, 0, 0, 54);
    topGrad.addColorStop(0, "rgba(45, 40, 20, 0.35)");
    topGrad.addColorStop(1, "rgba(45, 40, 20, 0)");
    ctx.fillStyle = topGrad;
    ctx.fillRect(0, 0, 256, 54);

    const botGrad = ctx.createLinearGradient(0, 440, 0, 512);
    botGrad.addColorStop(0, "rgba(45, 40, 18, 0)");
    botGrad.addColorStop(1, "rgba(35, 30, 14, 0.45)");
    ctx.fillStyle = botGrad;
    ctx.fillRect(0, 440, 256, 72);

    // Dark baseboard
    ctx.fillStyle = "#3a341f";
    ctx.fillRect(0, 486, 256, 26);

    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    return tex;
  }

  function createCarpetTexture() {
    const canvas = document.createElement("canvas");
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext("2d");

    ctx.fillStyle = "#8a7c45";
    ctx.fillRect(0, 0, 256, 256);

    for (let i = 0; i < 6500; i++) {
      const x = Math.random() * 256;
      const y = Math.random() * 256;
      const shade = Math.random();
      ctx.fillStyle =
        shade > 0.65
          ? "rgba(170, 156, 95, 0.28)"
          : shade > 0.3
            ? "rgba(88, 78, 38, 0.32)"
            : "rgba(52, 46, 22, 0.25)";
      ctx.fillRect(x, y, 2, 2);
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(22, 22);
    return tex;
  }

  function createCeilingTexture() {
    const canvas = document.createElement("canvas");
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext("2d");

    ctx.fillStyle = "#dcd7b8";
    ctx.fillRect(0, 0, 256, 256);

    // Acoustic tile speckle
    for (let i = 0; i < 2400; i++) {
      ctx.fillStyle = Math.random() > 0.5 ? "rgba(120,115,92,0.22)" : "rgba(255,252,235,0.2)";
      ctx.fillRect(Math.random() * 256, Math.random() * 256, 1.5, 1.5);
    }

    // Drop ceiling grid lines
    ctx.strokeStyle = "#8d876a";
    ctx.lineWidth = 5;
    ctx.strokeRect(0, 0, 256, 256);
    ctx.beginPath();
    ctx.moveTo(128, 0);
    ctx.lineTo(128, 256);
    ctx.moveTo(0, 128);
    ctx.lineTo(256, 128);
    ctx.stroke();

    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(14, 14);
    return tex;
  }

  function createMainPortalCanvasTexture() {
    const canvas = document.createElement("canvas");
    canvas.width = 768;
    canvas.height = 576;
    const ctx = canvas.getContext("2d");

    function drawFrame(t) {
      ctx.fillStyle = "#08080e";
      ctx.fillRect(0, 0, 768, 576);

      // Subtle grid
      ctx.strokeStyle = "rgba(57, 255, 20, 0.14)";
      ctx.lineWidth = 1;
      for (let x = 0; x < 768; x += 32) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, 576);
        ctx.stroke();
      }
      for (let y = 0; y < 576; y += 32) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(768, y);
        ctx.stroke();
      }

      // Concentric glowing portal rings
      const cx = 384;
      const cy = 248;
      for (let i = 0; i < 6; i++) {
        const phase = ((t * 0.45 + i / 6) % 1);
        const r = 40 + phase * 220;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.strokeStyle =
          i % 3 === 0
            ? `rgba(57, 255, 20, ${(1 - phase) * 0.75})`
            : i % 3 === 1
              ? `rgba(176, 38, 255, ${(1 - phase) * 0.75})`
              : `rgba(0, 212, 255, ${(1 - phase) * 0.7})`;
        ctx.lineWidth = 3;
        ctx.stroke();
      }

      // Title
      ctx.textAlign = "center";
      ctx.font = "bold 40px monospace";
      ctx.fillStyle = "#ff1e42";
      ctx.fillText("EXIT REALITY", cx - 3, 150);
      ctx.fillStyle = "#b026ff";
      ctx.fillText("EXIT REALITY", cx + 3, 150);
      ctx.fillStyle = "#39ff14";
      ctx.fillText("EXIT REALITY", cx, 150);

      ctx.font = "bold 20px monospace";
      ctx.fillStyle = "#e8e3c7";
      ctx.fillText("CENTRAL PORTAL // LIMINAL BOARD", cx, 215);
      ctx.font = "16px monospace";
      ctx.fillStyle = "#9bdca0";
      ctx.fillText("PRESS THE BUTTON BELOW TO PROCEED", cx, 265);
    }

    drawFrame(0);
    const tex = new THREE.CanvasTexture(canvas);
    return { tex, update: drawFrame };
  }

  function createPortalButtonTexture(hovered) {
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 144;
    const ctx = canvas.getContext("2d");

    ctx.fillStyle = hovered ? "#39ff14" : "#112214";
    ctx.fillRect(0, 0, 512, 144);

    ctx.strokeStyle = hovered ? "#ffffff" : "#39ff14";
    ctx.lineWidth = 8;
    ctx.strokeRect(6, 6, 500, 132);

    ctx.strokeStyle = "#b026ff";
    ctx.lineWidth = 3;
    ctx.strokeRect(14, 14, 484, 116);

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = "bold 30px monospace";
    ctx.fillStyle = hovered ? "#060807" : "#39ff14";
    ctx.fillText("ENTER MIRO BOARD ->", 256, 72);

    const tex = new THREE.CanvasTexture(canvas);
    return tex;
  }

  function createPlaqueTexture(index, title) {
    const canvas = document.createElement("canvas");
    canvas.width = 360;
    canvas.height = 64;
    const ctx = canvas.getContext("2d");

    ctx.fillStyle = "#14130e";
    ctx.fillRect(0, 0, 360, 64);
    ctx.strokeStyle = "#6e653f";
    ctx.lineWidth = 3;
    ctx.strokeRect(2, 2, 356, 60);

    ctx.fillStyle = "#39ff14";
    ctx.font = "bold 14px monospace";
    ctx.fillText(`#${String(index + 1).padStart(2, "0")}`, 14, 26);

    ctx.fillStyle = "#ebe4c4";
    ctx.font = "14px monospace";
    const shortTitle = title.length > 28 ? `${title.slice(0, 27)}…` : title;
    ctx.fillText(shortTitle, 14, 48);

    return new THREE.CanvasTexture(canvas);
  }

  // =========================================================
  // PART 2: THREE.JS 3D BACKROOM ART GALLERY
  // =========================================================
  function init3DGallery() {
    if (typeof THREE === "undefined") {
      webglContainer.innerHTML =
        "<p style='color:#fff;padding:40px;font-family:monospace'>Three.js failed to load. Please check your internet connection.</p>";
      return;
    }

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x16140c);
    scene.fog = new THREE.FogExp2(0x1b190f, 0.032);

    const camera = new THREE.PerspectiveCamera(
      68,
      window.innerWidth / window.innerHeight,
      0.1,
      85
    );
    camera.rotation.order = "YXZ";
    camera.position.set(0, 1.7, 13.5);
    camera.rotation.y = 0;
    camera.rotation.x = 0;

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputEncoding = THREE.sRGBEncoding;
    webglContainer.appendChild(renderer.domElement);

    // Optional CSS3D Hybrid Renderer (activated automatically if file:// blocks WebGL texImage2D)
    let cssRenderer = null;
    let cssScene = null;
    let useCss3DFallback = false;
    const cssFrameObjects = [];
    let cssMainPortalObj = null;

    function ensureCss3DRenderer() {
      if (cssRenderer || typeof THREE.CSS3DRenderer === "undefined") return;
      cssScene = new THREE.Scene();
      cssRenderer = new THREE.CSS3DRenderer();
      cssRenderer.setSize(window.innerWidth, window.innerHeight);
      css3dContainer.appendChild(cssRenderer.domElement);
      fileModeNotice.classList.remove("hidden");
    }

    // Lighting
    const hemiLight = new THREE.HemisphereLight(0xf6f0c6, 0x3b3520, 0.85);
    scene.add(hemiLight);

    const ambientLight = new THREE.AmbientLight(0xeee5b5, 0.45);
    scene.add(ambientLight);

    // Fluorescent point lights across the gallery
    const lightPositions = [
      [0, 4.1, 0, 1.25, 22],
      [0, 4.1, 13.5, 0.9, 18],
      [0, 4.1, -14.5, 0.95, 18],
      [-16, 4.1, 0, 0.9, 18],
      [16, 4.1, 0, 0.9, 18],
      [-15, 4.1, -14, 0.85, 17],
      [15, 4.1, -14, 0.85, 17],
      [-15, 4.1, 14, 0.85, 17],
      [15, 4.1, 14, 0.85, 17],
    ];

    const pointLights = [];
    lightPositions.forEach(([lx, ly, lz, intensity, dist], idx) => {
      const pl = new THREE.PointLight(0xf9f3cf, intensity, dist, 1.5);
      pl.position.set(lx, ly, lz);
      scene.add(pl);
      pointLights.push({ light: pl, base: intensity, flicker: idx === 5 });
    });

    // Materials
    const wallpaperTex = createWallpaperTexture();
    const carpetTex = createCarpetTexture();
    const ceilingTex = createCeilingTexture();

    const floorGeo = new THREE.PlaneGeometry(40, 40);
    const floorMat = new THREE.MeshStandardMaterial({
      map: carpetTex,
      roughness: 0.95,
      metalness: 0.02,
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    scene.add(floor);

    const ceilMat = new THREE.MeshStandardMaterial({
      map: ceilingTex,
      roughness: 0.85,
      metalness: 0.05,
    });
    const ceiling = new THREE.Mesh(floorGeo, ceilMat);
    ceiling.rotation.x = Math.PI / 2;
    ceiling.position.y = 4.6;
    scene.add(ceiling);

    // Ceiling fluorescent tube panels
    const panelGeo = new THREE.PlaneGeometry(2.1, 0.85);
    const panelMat = new THREE.MeshBasicMaterial({ color: 0xfbfae4 });
    const panelFlickerMat = new THREE.MeshBasicMaterial({ color: 0xfbfae4 });
    for (let x = -15; x <= 15; x += 7.5) {
      for (let z = -15; z <= 15; z += 7.5) {
        const isFlicker = x === -15 && z === -15;
        const p = new THREE.Mesh(panelGeo, isFlicker ? panelFlickerMat : panelMat);
        p.rotation.x = Math.PI / 2;
        p.position.set(x, 4.58, z);
        scene.add(p);
      }
    }

    // Wall builder + AABB colliders
    const colliders = [];
    const wallMeshes = [];
    const WALL_HEIGHT = 4.6;

    function createWall(x, z, width, depth) {
      const tex = wallpaperTex.clone();
      tex.needsUpdate = true;
      tex.repeat.set(Math.max(1, width / 2.2), 1);

      const texSide = wallpaperTex.clone();
      texSide.needsUpdate = true;
      texSide.repeat.set(Math.max(1, depth / 2.2), 1);

      const matFront = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.88 });
      const matSide = new THREE.MeshStandardMaterial({ map: texSide, roughness: 0.88 });
      const matCap = new THREE.MeshStandardMaterial({ color: 0x3b3520, roughness: 0.9 });

      const mesh = new THREE.Mesh(
        new THREE.BoxGeometry(width, WALL_HEIGHT, depth),
        [matSide, matSide, matCap, matCap, matFront, matFront]
      );
      mesh.position.set(x, WALL_HEIGHT / 2, z);
      scene.add(mesh);
      wallMeshes.push(mesh);

      colliders.push({
        minX: x - width / 2,
        maxX: x + width / 2,
        minZ: z - depth / 2,
        maxZ: z + depth / 2,
      });
    }

    // Outer 40x40 perimeter walls
    createWall(0, -20, 40.4, 0.4); // North
    createWall(0, 20, 40.4, 0.4);  // South
    createWall(-20, 0, 0.4, 40);   // West
    createWall(20, 0, 0.4, 40);    // East

    // Inner backroom gallery partitions
    createWall(-8.5, -9, 9, 0.4); // NW
    createWall(8.5, -9, 9, 0.4);  // NE
    createWall(-8.5, 9, 9, 0.4);  // SW
    createWall(8.5, 9, 9, 0.4);   // SE
    createWall(-13, 0, 0.4, 9);   // West inner
    createWall(13, 0, 0.4, 9);    // East inner

    // Entrance Pixel Door on South Wall (behind spawn)
    const entryDoorGroup = new THREE.Group();
    entryDoorGroup.position.set(0, 1.45, 19.76);
    entryDoorGroup.rotation.y = Math.PI;
    const entryFrame = new THREE.Mesh(
      new THREE.BoxGeometry(1.9, 2.9, 0.12),
      new THREE.MeshStandardMaterial({ color: 0x0e0e14, roughness: 0.6 })
    );
    const entryPortal = new THREE.Mesh(
      new THREE.PlaneGeometry(1.6, 2.65),
      new THREE.MeshBasicMaterial({ color: 0xffffff })
    );
    entryPortal.position.z = 0.07;
    entryDoorGroup.add(entryFrame, entryPortal);
    scene.add(entryDoorGroup);

    // =========================================================
    // CENTRAL MAIN FRAME IN THE MIDDLE OF THE ROOM (WITH MIRO BUTTON)
    // =========================================================
    const mainGroup = new THREE.Group();
    mainGroup.position.set(0, 0, 0);
    scene.add(mainGroup);

    // Monolith Pedestal / Wall in middle of room
    const monolithGeo = new THREE.BoxGeometry(3.9, 3.35, 0.48);
    const monolithMat = new THREE.MeshStandardMaterial({
      color: 0x131218,
      roughness: 0.5,
      metalness: 0.25,
    });
    const monolith = new THREE.Mesh(monolithGeo, monolithMat);
    monolith.position.set(0, 1.675, 0);
    mainGroup.add(monolith);
    wallMeshes.push(monolith);

    colliders.push({
      minX: -1.95,
      maxX: 1.95,
      minZ: -0.28,
      maxZ: 0.28,
    });

    // Neon Rim Borders around Main Frame
    const neonTrimMatGreen = new THREE.MeshBasicMaterial({ color: 0x39ff14 });
    const neonTrimMatPurple = new THREE.MeshBasicMaterial({ color: 0xb026ff });
    const outerRim = new THREE.Mesh(new THREE.BoxGeometry(3.55, 2.65, 0.06), neonTrimMatGreen);
    outerRim.position.set(0, 1.85, 0.25);
    mainGroup.add(outerRim);

    const innerRim = new THREE.Mesh(new THREE.BoxGeometry(3.42, 2.52, 0.07), neonTrimMatPurple);
    innerRim.position.set(0, 1.85, 0.255);
    mainGroup.add(innerRim);

    // Main Frame Portal Display
    const portalCanvasObj = createMainPortalCanvasTexture();
    const portalScreenMat = new THREE.MeshBasicMaterial({ map: portalCanvasObj.tex });
    const portalScreenMesh = new THREE.Mesh(new THREE.PlaneGeometry(3.26, 2.36), portalScreenMat);
    portalScreenMesh.position.set(0, 1.85, 0.30);
    mainGroup.add(portalScreenMesh);

    // Spotlight on Main Frame
    const centerSpot = new THREE.PointLight(0x9dffb8, 1.35, 9, 1.4);
    centerSpot.position.set(0, 3.6, 2.2);
    scene.add(centerSpot);

    // Interactive 3D Button INSIDE the Main Frame
    const btnNormalTex = createPortalButtonTexture(false);
    const btnHoverTex = createPortalButtonTexture(true);
    const btnMat = new THREE.MeshBasicMaterial({ map: btnNormalTex });
    const miroButtonMesh = new THREE.Mesh(
      new THREE.BoxGeometry(1.78, 0.48, 0.1),
      btnMat
    );
    miroButtonMesh.position.set(0, 1.08, 0.36);
    miroButtonMesh.userData = { isMiroButton: true };
    mainGroup.add(miroButtonMesh);

    // Back-side decorative glitch plaque on monolith
    const backPlaque = new THREE.Mesh(
      new THREE.PlaneGeometry(2.8, 1.8),
      new THREE.MeshBasicMaterial({ map: portalCanvasObj.tex })
    );
    backPlaque.rotation.y = Math.PI;
    backPlaque.position.set(0, 1.85, -0.26);
    mainGroup.add(backPlaque);

    // =========================================================
    // 37 WALL FRAMES WITH UPLOADED PICTURES
    // =========================================================
    const interactiveMeshes = [miroButtonMesh];
    const frameEntries = [];
    let textureTaintDetected = false;

    const frameOuterMat = new THREE.MeshStandardMaterial({
      color: 0x221d14,
      roughness: 0.65,
      metalness: 0.2,
    });
    const frameMatteMat = new THREE.MeshStandardMaterial({
      color: 0xe6e0c8,
      roughness: 0.92,
    });
    const placeholderArtMat = new THREE.MeshStandardMaterial({
      color: 0x1b1a14,
      roughness: 0.85,
    });

    function activateCss3DFallback() {
      if (useCss3DFallback) return;
      useCss3DFallback = true;
      ensureCss3DRenderer();
      if (!cssScene) return;

      // Add CSS3D image cards for every frame
      frameEntries.forEach((entry) => {
        const div = document.createElement("div");
        div.className = "css3d-frame-card";
        div.style.width = `${Math.round(entry.artW * 160)}px`;
        div.style.height = `${Math.round(entry.artH * 160)}px`;

        const imgEl = document.createElement("img");
        imgEl.src = entry.src;
        imgEl.alt = entry.title;
        div.appendChild(imgEl);

        div.addEventListener("click", (e) => {
          e.stopPropagation();
          openArtworkModal(entry);
        });

        const cssObj = new THREE.CSS3DObject(div);
        cssObj.position.copy(entry.worldPos);
        cssObj.rotation.y = entry.ry;
        cssObj.scale.set(1 / 160, 1 / 160, 1 / 160);
        cssScene.add(cssObj);
        cssFrameObjects.push({ cssObj, entry, div });
      });

      // Add CSS3D Miro Button overlay inside the Main Frame as well
      const portalDiv = document.createElement("div");
      portalDiv.className = "css3d-main-portal";
      portalDiv.style.width = "520px";
      portalDiv.style.height = "376px";
      portalDiv.innerHTML = `
        <h3>EXIT REALITY</h3>
        <button type="button" class="css3d-portal-btn">ENTER MIRO BOARD &rarr;</button>
      `;
      portalDiv.querySelector("button").addEventListener("click", (e) => {
        e.stopPropagation();
        redirectToMiro();
      });
      cssMainPortalObj = new THREE.CSS3DObject(portalDiv);
      cssMainPortalObj.position.set(0, 1.85, 0.34);
      cssMainPortalObj.scale.set(3.26 / 520, 2.36 / 376, 1);
      cssScene.add(cssMainPortalObj);
    }

    function testImageReadable(img) {
      try {
        const testCanvas = document.createElement("canvas");
        testCanvas.width = 1;
        testCanvas.height = 1;
        const ctx = testCanvas.getContext("2d");
        ctx.drawImage(img, 0, 0, 1, 1);
        ctx.getImageData(0, 0, 1, 1);
        return true;
      } catch (err) {
        return false;
      }
    }

    GALLERY_IMAGES.forEach((item, index) => {
      const slot = WALL_SLOTS[index];
      if (!slot) return;

      const { artW, artH } = computeFrameSize(item.w, item.h);
      const title = formatArtworkTitle(item.file);
      const src = encodeURI(item.file);

      const frameGroup = new THREE.Group();
      frameGroup.position.set(slot.x, slot.y, slot.z);
      frameGroup.rotation.y = slot.ry;
      scene.add(frameGroup);

      // Outer Frame Box
      const frameBox = new THREE.Mesh(
        new THREE.BoxGeometry(artW + 0.26, artH + 0.26, 0.08),
        frameOuterMat
      );
      frameGroup.add(frameBox);

      // Inner Cream Mat
      const matPlane = new THREE.Mesh(
        new THREE.PlaneGeometry(artW + 0.12, artH + 0.12),
        frameMatteMat
      );
      matPlane.position.z = 0.042;
      frameGroup.add(matPlane);

      // Artwork Plane
      const artMat = placeholderArtMat.clone();
      const artMesh = new THREE.Mesh(new THREE.PlaneGeometry(artW, artH), artMat);
      artMesh.position.z = 0.047;
      frameGroup.add(artMesh);

      // Museum Plaque Below Frame
      const plaqueTex = createPlaqueTexture(index, title);
      const plaqueMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(0.9, 0.16),
        new THREE.MeshBasicMaterial({ map: plaqueTex })
      );
      plaqueMesh.position.set(0, -(artH / 2 + 0.26), 0.02);
      frameGroup.add(plaqueMesh);

      // Compute world position of artwork center (offset slightly in local +Z)
      const worldPos = new THREE.Vector3(0, 0, 0.055);
      frameGroup.updateMatrixWorld();
      worldPos.applyMatrix4(frameGroup.matrixWorld);

      const entry = {
        index,
        title,
        src,
        artW,
        artH,
        ry: slot.ry,
        worldPos,
        artMesh,
      };
      frameEntries.push(entry);

      artMesh.userData = { artworkEntry: entry };
      interactiveMeshes.push(artMesh);

      // Load image safely
      const img = new Image();
      img.onload = () => {
        if (!textureTaintDetected) {
          const readable = testImageReadable(img);
          if (!readable) {
            textureTaintDetected = true;
            activateCss3DFallback();
            return;
          }
        }
        if (useCss3DFallback) return;

        const tex = new THREE.Texture(img);
        tex.encoding = THREE.sRGBEncoding;
        tex.minFilter = THREE.LinearMipmapLinearFilter;
        tex.generateMipmaps = true;
        tex.needsUpdate = true;

        artMesh.material = new THREE.MeshStandardMaterial({
          map: tex,
          roughness: 0.72,
          metalness: 0.04,
        });
      };
      img.src = src;
    });

    // =========================================================
    // CAMERA LOOK & MOVEMENT CONTROLS
    // =========================================================
    const keys = {
      forward: false,
      backward: false,
      left: false,
      right: false,
    };

    let yaw = 0;
    let pitch = 0;
    let isDragging = false;
    let dragDistance = 0;
    let lastMouseX = 0;
    let lastMouseY = 0;
    let isPointerLocked = false;
    let modalOpen = false;

    const mouseNDC = new THREE.Vector2(0, 0);
    const raycaster = new THREE.Raycaster();
    let hoveredTarget = null;

    function updateKeyState(code, state) {
      if (code === "KeyW" || code === "ArrowUp") keys.forward = state;
      if (code === "KeyS" || code === "ArrowDown") keys.backward = state;
      if (code === "KeyA" || code === "ArrowLeft") keys.left = state;
      if (code === "KeyD" || code === "ArrowRight") keys.right = state;
    }

    window.addEventListener("keydown", (e) => {
      if (modalOpen) {
        if (e.code === "Escape") closeArtworkModal();
        return;
      }
      updateKeyState(e.code, true);

      if (e.code === "KeyE" && hoveredTarget && hoveredTarget.isMiroButton) {
        redirectToMiro();
      }
      if (e.code === "KeyE" && camera.position.distanceTo(new THREE.Vector3(0, 1.7, 0)) < 5.5) {
        redirectToMiro();
      }
    });

    window.addEventListener("keyup", (e) => {
      updateKeyState(e.code, false);
    });

    // Touch / on-screen D-pad
    document.querySelectorAll(".pad-btn").forEach((btn) => {
      const dir = btn.dataset.move;
      const setDir = (val) => {
        keys[dir] = val;
      };
      btn.addEventListener("mousedown", () => setDir(true));
      btn.addEventListener("mouseup", () => setDir(false));
      btn.addEventListener("mouseleave", () => setDir(false));
      btn.addEventListener("touchstart", (e) => {
        e.preventDefault();
        setDir(true);
      });
      btn.addEventListener("touchend", () => setDir(false));
    });

    // Pointer Lock & Drag Look
    pointerLockBtn.addEventListener("click", () => {
      if (renderer.domElement.requestPointerLock) {
        renderer.domElement.requestPointerLock();
      }
    });

    gotoCenterBtn.addEventListener("click", () => {
      camera.position.set(0, 1.7, 5.2);
      yaw = 0;
      pitch = 0;
    });

    document.addEventListener("pointerlockchange", () => {
      isPointerLocked = document.pointerLockElement === renderer.domElement;
      crosshair.classList.toggle("hidden", !isPointerLocked);
      pointerLockBtn.textContent = isPointerLocked
        ? "UNLOCK MOUSE (ESC)"
        : "FPS LOOK (LOCK MOUSE)";
    });

    renderer.domElement.addEventListener("mousedown", (e) => {
      if (modalOpen || isPointerLocked) return;
      isDragging = true;
      dragDistance = 0;
      lastMouseX = e.clientX;
      lastMouseY = e.clientY;
    });

    window.addEventListener("mousemove", (e) => {
      if (modalOpen) return;

      if (isPointerLocked) {
        yaw -= e.movementX * 0.0022;
        pitch -= e.movementY * 0.0022;
        pitch = Math.max(-Math.PI / 2.4, Math.min(Math.PI / 2.4, pitch));
        mouseNDC.set(0, 0);
        return;
      }

      mouseNDC.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseNDC.y = -(e.clientY / window.innerHeight) * 2 + 1;

      if (isDragging) {
        const dx = e.clientX - lastMouseX;
        const dy = e.clientY - lastMouseY;
        dragDistance += Math.abs(dx) + Math.abs(dy);
        lastMouseX = e.clientX;
        lastMouseY = e.clientY;

        yaw -= dx * 0.0038;
        pitch -= dy * 0.0038;
        pitch = Math.max(-Math.PI / 2.4, Math.min(Math.PI / 2.4, pitch));
      }
    });

    window.addEventListener("mouseup", () => {
      isDragging = false;
    });

    // Touch look on canvas
    let touchLastX = 0;
    let touchLastY = 0;
    renderer.domElement.addEventListener(
      "touchstart",
      (e) => {
        if (e.touches.length === 1) {
          touchLastX = e.touches[0].clientX;
          touchLastY = e.touches[0].clientY;
        }
      },
      { passive: true }
    );
    renderer.domElement.addEventListener(
      "touchmove",
      (e) => {
        if (e.touches.length === 1) {
          const dx = e.touches[0].clientX - touchLastX;
          const dy = e.touches[0].clientY - touchLastY;
          touchLastX = e.touches[0].clientX;
          touchLastY = e.touches[0].clientY;
          yaw -= dx * 0.0045;
          pitch -= dy * 0.0045;
          pitch = Math.max(-Math.PI / 2.4, Math.min(Math.PI / 2.4, pitch));
        }
      },
      { passive: true }
    );

    // Click to press Main Frame Miro Button OR inspect Artwork
    renderer.domElement.addEventListener("click", () => {
      if (modalOpen) return;
      if (!isPointerLocked && dragDistance > 7) return;

      raycaster.setFromCamera(isPointerLocked ? new THREE.Vector2(0, 0) : mouseNDC, camera);
      const hits = raycaster.intersectObjects(interactiveMeshes, false);
      if (hits.length > 0 && hits[0].distance < 15) {
        const data = hits[0].object.userData;
        if (data.isMiroButton) {
          redirectToMiro();
        } else if (data.artworkEntry) {
          openArtworkModal(data.artworkEntry);
        }
      }
    });

    interactionActionBtn.addEventListener("click", redirectToMiro);

    // Artwork Modal Controls
    function openArtworkModal(entry) {
      modalOpen = true;
      if (isPointerLocked && document.exitPointerLock) {
        document.exitPointerLock();
      }
      modalImg.src = entry.src;
      modalImg.alt = entry.title;
      modalIndex.textContent = `#${String(entry.index + 1).padStart(2, "0")} / ${GALLERY_IMAGES.length}`;
      modalTitle.textContent = entry.title;
      artworkModal.classList.remove("hidden");
    }

    function closeArtworkModal() {
      modalOpen = false;
      artworkModal.classList.add("hidden");
      modalImg.src = "";
    }

    modalCloseBtn.addEventListener("click", closeArtworkModal);
    modalBackdrop.addEventListener("click", closeArtworkModal);

    // Circle vs AABB collision resolution
    function resolveCollisions(pos, radius) {
      for (let i = 0; i < colliders.length; i++) {
        const b = colliders[i];
        const closestX = Math.max(b.minX, Math.min(pos.x, b.maxX));
        const closestZ = Math.max(b.minZ, Math.min(pos.z, b.maxZ));
        const dx = pos.x - closestX;
        const dz = pos.z - closestZ;
        const distSq = dx * dx + dz * dz;

        if (distSq < radius * radius) {
          const dist = Math.sqrt(distSq) || 0.0001;
          const overlap = radius - dist;
          pos.x += (dx / dist) * overlap;
          pos.z += (dz / dist) * overlap;
        }
      }
    }

    // Resize Handler
    window.addEventListener("resize", () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      if (cssRenderer) {
        cssRenderer.setSize(window.innerWidth, window.innerHeight);
      }
    });

    // =========================================================
    // ANIMATION LOOP
    // =========================================================
    const clock = new THREE.Clock();
    const occlusionRaycaster = new THREE.Raycaster();
    let miroBtnHoverState = false;
    let lastPortalDraw = 0;

    function animate() {
      requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.elapsedTime;

      // Update camera orientation
      camera.rotation.y = yaw;
      camera.rotation.x = pitch;

      // Movement
      if (!modalOpen) {
        const speed = 5.4 * dt;
        const forwardVec = new THREE.Vector3(-Math.sin(yaw), 0, -Math.cos(yaw));
        const rightVec = new THREE.Vector3(Math.cos(yaw), 0, -Math.sin(yaw));
        const move = new THREE.Vector3();

        if (keys.forward) move.add(forwardVec);
        if (keys.backward) move.sub(forwardVec);
        if (keys.right) move.add(rightVec);
        if (keys.left) move.sub(rightVec);

        if (move.lengthSq() > 0) {
          move.normalize().multiplyScalar(speed);
          camera.position.add(move);
          resolveCollisions(camera.position, 0.55);
        }
      }

      // Subtle fluorescent flicker in one corner corridor
      pointLights.forEach((p) => {
        if (p.flicker) {
          const f = Math.sin(elapsed * 29) * Math.sin(elapsed * 7.3) > 0.72 ? 0.35 : 1.0;
          p.light.intensity = p.base * f;
          panelFlickerMat.color.setHex(f < 0.5 ? 0x6b6a55 : 0xfbfae4);
        }
      });

      // Animate central portal canvas (~20fps for crisp low overhead)
      if (elapsed - lastPortalDraw > 0.05) {
        lastPortalDraw = elapsed;
        portalCanvasObj.update(elapsed);
        portalCanvasObj.tex.needsUpdate = true;
      }

      // Interactive Raycasting (Main Miro Button + Artwork hover)
      raycaster.setFromCamera(isPointerLocked ? new THREE.Vector2(0, 0) : mouseNDC, camera);
      const hits = raycaster.intersectObjects(interactiveMeshes, false);

      let nextHover = null;
      if (hits.length > 0 && hits[0].distance < 15) {
        nextHover = hits[0].object.userData;
      }
      hoveredTarget = nextHover;

      const isHoveringMiro = Boolean(nextHover && nextHover.isMiroButton);
      if (isHoveringMiro !== miroBtnHoverState) {
        miroBtnHoverState = isHoveringMiro;
        miroButtonMesh.material.map = isHoveringMiro ? btnHoverTex : btnNormalTex;
        miroButtonMesh.material.needsUpdate = true;
      }

      // Near-center or hover HUD prompt
      const distToCenter = camera.position.distanceTo(new THREE.Vector3(0, 1.7, 0));
      if (isHoveringMiro) {
        renderer.domElement.style.cursor = "pointer";
        interactionPrompt.classList.remove("hidden");
        interactionText.textContent = "MAIN FRAME PORTAL // Click button or press [E] to open Miro Board";
        interactionActionBtn.classList.remove("hidden");
      } else if (nextHover && nextHover.artworkEntry) {
        renderer.domElement.style.cursor = "pointer";
        interactionPrompt.classList.remove("hidden");
        interactionText.textContent = `Artwork #${nextHover.artworkEntry.index + 1}: ${nextHover.artworkEntry.title} (Click to inspect)`;
        interactionActionBtn.classList.add("hidden");
      } else if (distToCenter < 5.2) {
        renderer.domElement.style.cursor = isDragging ? "grabbing" : "grab";
        interactionPrompt.classList.remove("hidden");
        interactionText.textContent = "MAIN FRAME // Press [E] or click the green button inside the frame";
        interactionActionBtn.classList.remove("hidden");
      } else {
        renderer.domElement.style.cursor = isDragging ? "grabbing" : "grab";
        interactionPrompt.classList.add("hidden");
      }

      // If hybrid CSS3D fallback is active (file://), raycast wall occlusion for clean visibility
      if (useCss3DFallback && cssRenderer && cssScene) {
        cssFrameObjects.forEach(({ entry, div }) => {
          const toFrame = entry.worldPos.clone().sub(camera.position);
          const dist = toFrame.length();
          if (dist > 28) {
            div.style.display = "none";
            return;
          }
          const dir = toFrame.clone().normalize();
          occlusionRaycaster.set(camera.position, dir);
          const wallHits = occlusionRaycaster.intersectObjects(wallMeshes, false);
          const blocked = wallHits.length > 0 && wallHits[0].distance < dist - 0.2;
          div.style.display = blocked ? "none" : "flex";
        });

        if (cssMainPortalObj) {
          const toPortal = new THREE.Vector3(0, 1.85, 0.34).sub(camera.position);
          const distP = toPortal.length();
          const dirP = toPortal.clone().normalize();
          occlusionRaycaster.set(camera.position, dirP);
          const wallHitsP = occlusionRaycaster.intersectObjects(wallMeshes, false);
          const blockedP = wallHitsP.length > 0 && wallHitsP[0].distance < distP - 0.35;
          cssMainPortalObj.element.style.display =
            blockedP || camera.position.z < -0.1 ? "none" : "flex";
        }

        cssRenderer.render(cssScene, camera);
      }

      renderer.render(scene, camera);
    }

    animate();
  }
})();
