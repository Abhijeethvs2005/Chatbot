/**
 * Chatbot Abhi - Complete Humanoid 3D Robot System
 * Features:
 * - Full Humanoid Anatomy:
 *   - Humanoid Head with Sculpted 3D Nose, Expressive Clear Glowing Eyes, Lips/Mouth, Eyebrows & Ears
 *   - Enhanced Nose: Rhinion highlight, alar groove shadows, nasal sill, inter-alar width shadows
 *   - Enhanced Ears: Darwin's Tubercle, Cymba Conchae, Triangular Fossa, Tragal micro-hair tufts, Superior ear skin crease
 *   - Enhanced Mouth: Hard palate dome + Palatal Rugae, Lingual Frenulum, Fungiform Papillae, Labial Frenulum, Upper & Lower Molar teeth, Uvula
 *   - Enhanced Eyes: Iris concentric texture rings, Scleral blood vessel wisps
 *   - Enhanced Hair: Fine flyaway micro-strands, natural part line, temple volume clumps
 *   - Humanoid Torso with Quantum Core Arc Reactor & Abdominal Ribbing
 *   - Two Articulated Arms with Clear 5-Digit Hands (Palm, Knuckles, 3-Segment Phalanges, Opposable Thumb, Glowing Tips)
 *   - TWO REAL HUMANOID ARTICULATED LEGS (Pelvis, Dual Thighs/Femurs, Patellar Chrome Knee Caps with Glowing Halos, Dual Calves/Shins with Cooling Vents & Hydraulic Shocks, Dual-Axis Ankle Gimbals, Grounded Cyber Combat Boots)
 *   - Ground Holographic Projector Stage with Grid Projections & Concentric Light Rings
 * - Wardrobe & Outfits Engine:
 *   - "cyber": High-Tech Titanium Exoskeleton Armor with Chrome Hydraulics & Neon Conduits
 *   - "student": School Uniform Blazer, Shirt Collar, Red Necktie, Trousers & Dress Shoes
 *   - "scientist": White Research Lab Coat, Stethoscope, Smart Glasses, ID Badge & Tailored Slacks
 *   - "hoodie": Urban Streetwear Hoodie, Kangaroo Pocket, Tech Denim Jeans & High-Top Sneakers
 *   - "astronaut": Pressurized Cosmic EVA Space Suit with Gold Oxygen Valves, Knee Ribs & Moon Boots
 * - Interactive Gestures & Actions:
 *   - "hello": Cheerful hand wave greeting
 *   - "bye": Gentle farewell wave
 *   - "hifi": High-Five interactive stance & clap
 *   - "kiss": Blows a sweet flying kiss with floating glowing 3D heart particles!
 *   - "salute": Crisp military/mecha salute standing at attention
 * - Camera Controls:
 *   - 🎥 FULL View: Perfectly frames entire humanoid robot from head down to two legs & boots
 *   - 🦵 LEGS View: Zooms in directly on the dual articulated mechanical legs & cyber boots
 *   - 👁️ EYES View: Close-up on clear glowing expressive eyes and facial structure
 *   - ✋ HANDS View: Close-up on 5-digit articulated mechanical hands
 *   - 🔄 ORBIT Mode: Continuous 360-degree rotation around the humanoid model
 *   - Mouse Wheel: Smooth cursor-centered zoom in / out
 *   - Mouse Drag: 360-degree manual orbit around the robot
 */

class Robot3D {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    if (!this.container) {
      console.error("Canvas container not found:", containerId);
      return;
    }

    this.scene = null;
    this.camera = null;
    this.renderer = null;

    // Component Groups & Nodes
    this.robotGroup = null;
    this.headGroup = null;
    this.torsoGroup = null;
    this.legsGroup = null;
    this.faceNose = null;
    this.faceLips = null;
    this.upperLip = null;
    this.lowerMouth = null;
    this.lowerLip = null;
    this.upperTeeth = null;
    this.lowerTeeth = null;
    this.tongue = null;
    this.speechLED = null;
    this.hairGroup = null;
    this.hairQuiff = null;
    this.leftEye = null;
    this.rightEye = null;
    this.leftBrow = null;
    this.rightBrow = null;
    this.leftArm = null;
    this.rightArm = null;
    this.leftFingers = [];
    this.rightFingers = [];
    this.leftLeg = null;
    this.rightLeg = null;
    this.coreMesh = null;
    this.coreLight = null;
    this.holoStage = null;

    // Wardrobe Outfits Container & Active Outfit (Defaults to Handsome Bespoke Human Suit)
    this.wardrobeGroup = null;
    this.currentOutfit = "suit"; // 'suit' (Normal Human Tailored Suit), 'cyber', 'student', 'scientist', 'hoodie', 'astronaut', 'physique'
    this.outfitMeshes = {};
    this.cyberElements = []; // Cyber-only conduits & arc reactor hidden on normal human outfits

    // Dynamic Muscle Hypertrophy System
    this.muscleLevel = 1.0; // 0.75: Lean, 1.0: Athletic, 1.38: Muscular, 1.75: Bodybuilder
    this.targetMuscleLevel = 1.0;
    this.currentMuscleLevel = 1.0;
    this.muscleContraction = 0.0; // Dynamic extra peak contraction during flex
    this.targetMuscleContraction = 0.0;

    this.muscleGroups = {
      pecs: [],
      deltoids: [],
      biceps: [],
      triceps: [],
      upperArmCores: [],
      forearmCores: [],
      brachioradialis: [],
      veins: [],
      ribcages: [],
      lats: [],
      traps: [],
      abs: [],
      obliques: [],
      serratus: [],
      quads: [],
      hamstrings: [],
      calves: [],
      glutes: [],
      thighCores: [],
      calfCores: [],
      wardrobeTorso: [],
      wardrobeArms: [],
      wardrobeLegs: []
    };

    // Camera Orbit & Cursor Zoom Parameters (Spacious framing leaving hair & stand 100% clear of HUD bars)
    this.cameraDistance = 5.55;
    this.targetCameraDistance = 5.55;
    this.cameraRotationX = 0.05;
    this.cameraRotationY = 0;
    this.targetRotationX = 0.05;
    this.targetRotationY = 0;
    this.cameraLookTarget = new THREE.Vector3(0, 0.08, 0);

    // Mouse Drag State
    this.isDragging = false;
    this.previousMousePosition = { x: 0, y: 0 };

    // Floating 3D Hearts for Kiss Action
    this.heartParticles = [];

    // Current Action & Animation Timers
    this.currentAction = null;
    this.actionTimer = 0;
    this.isHifiReady = false;
    this.hifiSlapped = false;
    this.hifiSlapTimer = 0;

    // Orbit & Stage Toggles
    this.isOrbiting = false;
    this.holoStageVisible = true;

    // Animated 3D AI Chatbot Wallpaper Background
    this.aiWallpaperGroup = null;
    this.aiWallpaperNodes = [];
    this.aiWallpaperLines = null;
    this.aiWallpaperRings = [];
    this.aiWallpaperDataParticles = [];
    this.matWallpaperNode = null;
    this.matWallpaperLine = null;
    this.matWallpaperRing = null;
    this.matWallpaperParticle = null;

    // Color Palettes (Defaults to Amber Cyber-Orange)
    this.currentTheme = "amber_hazard";
    this.themes = {
      amber_hazard: {
        armor: 0x1a1512,
        chassis: 0x0f0b08,
        visor: 0x050302,
        accent: 0xff7700,
        glow: 0xff9900,
        eyeColor: 0xff7700,
        pupilColor: 0xffeedd,
        light: 0xff8800,
        joint: 0x3d1d08,
        skin: 0xf3d6c6
      },
      cyber_cyan: {
        armor: 0xe2e8f0,
        chassis: 0x0f172a,
        visor: 0x030712,
        accent: 0x0ea5e9,
        glow: 0x38bdf8,
        eyeColor: 0x38bdf8,
        pupilColor: 0xffffff,
        light: 0x38bdf8,
        joint: 0x334155,
        skin: 0xf1f5f9
      },
      quantum_violet: {
        armor: 0x18181b,
        chassis: 0x09090b,
        visor: 0x070311,
        accent: 0xa855f7,
        glow: 0xc084fc,
        eyeColor: 0xa855f7,
        pupilColor: 0xf3e8ff,
        light: 0xc084fc,
        joint: 0x3b0764,
        skin: 0x27272a
      },
      cleanroom_white: {
        armor: 0xffffff,
        chassis: 0x334155,
        visor: 0x0f172a,
        accent: 0x2563eb,
        glow: 0x60a5fa,
        eyeColor: 0x3b82f6,
        pupilColor: 0xdbeafe,
        light: 0x60a5fa,
        joint: 0x475569,
        skin: 0xffffff
      },
      matrix_emerald: {
        armor: 0x052e16,
        chassis: 0x021609,
        visor: 0x011206,
        accent: 0x22c55e,
        glow: 0x4ade80,
        eyeColor: 0x22c55e,
        pupilColor: 0xdcfce7,
        light: 0x22c55e,
        joint: 0x14532d,
        skin: 0x064e3b
      }
    };

    // State & Tracking
    this.clock = new THREE.Clock();
    this.mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    this.expression = "idle";
    this.isBlinking = false;
    this.isPoked = false;
    this.isOverdrive = false;

    this.init();
  }

  init() {
    const rect = (this.container && this.container.getBoundingClientRect) ? this.container.getBoundingClientRect() : null;
    const width = (rect && rect.width > 0) ? rect.width : (this.container.clientWidth || (typeof window !== "undefined" ? window.innerWidth * 0.48 : 600));
    const height = (rect && rect.height > 0) ? rect.height : (this.container.clientHeight || (typeof window !== "undefined" ? window.innerHeight - 56 : 750));

    // 1. Scene
    this.scene = new THREE.Scene();

    // 2. Camera (Framed with vertical FOV to display full humanoid body & two legs)
    this.camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 1000);
    this.updateCameraPosition();

    // 3. WebGL Renderer
    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(Math.min((typeof window !== "undefined" && window.devicePixelRatio) || 1, 2));
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;
    if (THREE.SRGBColorSpace) {
      this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    }
    this.renderer.shadowMap.enabled = true;
    this.container.appendChild(this.renderer.domElement);

    // 4. Lights
    this.setupLights();

    // 5. Materials
    this.initMaterials();

    // 6. Build the Complete Humanoid Robot System with Head, Torso, Arms, and TWO LEGS
    this.buildHumanoidRobot();

    // 7. Build Animated 3D AI Chatbot Wallpaper Background
    this.buildAIWallpaper();

    // 8. Setup Cursor Orbit & Zoom Event Listeners
    this.setupInteractions();

    // Ensure accurate sizing immediately and on next frame (ResizeObserver handles dynamic updates cleanly)
    this.onResize();
    if (typeof requestAnimationFrame !== "undefined") {
      requestAnimationFrame(() => this.onResize());
    }

    if (typeof ResizeObserver !== "undefined" && this.container) {
      try {
        this.resizeObserver = new ResizeObserver(() => this.onResize());
        this.resizeObserver.observe(this.container);
      } catch (e) {
        console.warn("ResizeObserver warning:", e);
      }
    }

    // 9. Start Animation Loop
    this.animate();
  }

  setupLights() {
    // Balanced cinematic portrait studio lighting (warm natural skin, zero blowout)
    this.ambientLight = new THREE.AmbientLight(0xfff0e4, 0.30);
    this.scene.add(this.ambientLight);

    // Key light — warm sculpted 3/4 top-right illumination carving realistic facial planes
    this.keyLight = new THREE.DirectionalLight(0xfff2e4, 0.78);
    this.keyLight.position.set(2.6, 3.8, 4.4);
    this.scene.add(this.keyLight);

    // Fill light — soft warm bounce from left for natural skin tone depth
    this.fillLight = new THREE.DirectionalLight(0xffdfc8, 0.26);
    this.fillLight.position.set(-3.4, 2.0, 3.2);
    this.scene.add(this.fillLight);

    // Portrait front fill — subtle so nose bridge, cheekbones & sockets keep depth
    this.faceLight = new THREE.DirectionalLight(0xfff5ec, 0.08);
    this.faceLight.position.set(0, 0.7, 4.2);
    this.scene.add(this.faceLight);

    // Eye-level micro fill — delicate catchlights in cornea without flattening face
    this.eyePortraitLight = new THREE.DirectionalLight(0xfff2e6, 0.10);
    this.eyePortraitLight.position.set(0, 0.35, 3.8);
    this.scene.add(this.eyePortraitLight);

    // Rim / hair backlight — soft warm studio backlight separating hair & jaw
    this.rimLight = new THREE.DirectionalLight(0xffeedd, 0.48);
    this.rimLight.position.set(-2.8, 2.8, -3.5);
    this.scene.add(this.rimLight);

    // Subtle Jawline & Cheek Cut Rim Light
    this.rimJawLight = new THREE.DirectionalLight(0xffdfc4, 0.24);
    this.rimJawLight.position.set(-3.2, -0.2, 1.4);
    this.scene.add(this.rimJawLight);

    // Soft warm floor bounce light
    this.groundLight = new THREE.PointLight(0xe8d0b8, 0.24, 3.5);
    this.groundLight.position.set(0, -1.1, 0.8);
    this.scene.add(this.groundLight);

    // Under-chin micro fill
    this.chinFillLight = new THREE.PointLight(0xffe4cc, 0.03, 1.8);
    this.chinFillLight.position.set(0, 0.55, 1.2);
    this.scene.add(this.chinFillLight);
  }

  createProceduralTextures() {
    this.texSkin = null;
    this.texFaceSkin = null;
    this.texSkinBump = null;
    this.texIris = null;
    this.texSclera = null;
    this.texLips = null;

    if (typeof document === "undefined" || !document.createElement) return;

    try {
      // 1. CLEAR, REALISTIC WARM NATURAL HUMAN SKIN TEXTURE (1024 x 1024)
      const skinCanvas = document.createElement("canvas");
      skinCanvas.width = 1024;
      skinCanvas.height = 1024;
      const sctx = skinCanvas.getContext ? skinCanvas.getContext("2d") : null;
      if (sctx) {
        // Healthy warm skin tone (lively youthful peach-tan glow)
        sctx.fillStyle = "#dfb296";
        sctx.fillRect(0, 0, 1024, 1024);

        if (sctx.getImageData && sctx.putImageData) {
          try {
            const imgData = sctx.getImageData(0, 0, 1024, 1024);
            const data = imgData.data;
            for (let y = 0; y < 1024; y++) {
              for (let x = 0; x < 1024; x++) {
                const i = (y * 1024 + x) * 4;
                const micro = (Math.sin(x * 0.03) * Math.cos(y * 0.03)) * 1.1;
                data[i] = Math.max(0, Math.min(255, data[i] + micro));
                data[i + 1] = Math.max(0, Math.min(255, data[i + 1] + micro * 0.7));
                data[i + 2] = Math.max(0, Math.min(255, data[i + 2] + micro * 0.4));
              }
            }
            sctx.putImageData(imgData, 0, 0);
          } catch (e) { }
        }

        this.texSkin = new THREE.CanvasTexture(skinCanvas);
        this.texSkin.wrapS = THREE.RepeatWrapping;
        this.texSkin.wrapT = THREE.RepeatWrapping;
      }

      // 1b. UV-MAPPED ANATOMICAL FACE SKIN TEXTURE (1024 x 1024, u=0.5 centered at +Z)
      const faceCanvas = document.createElement("canvas");
      faceCanvas.width = 1024;
      faceCanvas.height = 1024;
      const fctx = faceCanvas.getContext ? faceCanvas.getContext("2d") : null;
      if (fctx) {
        fctx.fillStyle = "#dfb296";
        fctx.fillRect(0, 0, 1024, 1024);

        // Soft warm subcutaneous glow on cheeks, nasal bridge, and chin
        const addWarmZone = (cx, cy, rad, color) => {
          const g = fctx.createRadialGradient(cx, cy, rad * 0.08, cx, cy, rad);
          g.addColorStop(0.0, color);
          g.addColorStop(1.0, "rgba(223, 178, 150, 0.0)");
          fctx.fillStyle = g;
          fctx.fillRect(cx - rad, cy - rad, rad * 2, rad * 2);
        };
        // Healthy warm malar cheek glow
        addWarmZone(436, 514, 72, "rgba(224, 128, 106, 0.24)");
        addWarmZone(588, 514, 72, "rgba(224, 128, 106, 0.24)");
        // Nose dorsum warm vascular highlight & tip warmth
        addWarmZone(512, 502, 36, "rgba(232, 160, 126, 0.22)");
        // Alar wing creases & nostril shadow anchors for crisp front-view nose definition
        addWarmZone(493, 534, 14, "rgba(154, 92, 68, 0.22)");
        addWarmZone(531, 534, 14, "rgba(154, 92, 68, 0.22)");
        // Ultra-subtle upper eyelid crease & philtrum contour (zero dark under-eye rings)
        addWarmZone(466, 444, 30, "rgba(160, 108, 86, 0.09)");
        addWarmZone(558, 444, 30, "rgba(160, 108, 86, 0.09)");
        addWarmZone(512, 558, 16, "rgba(162, 104, 80, 0.12)");
        // Soft sub-chin shadow transition
        addWarmZone(512, 706, 125, "rgba(158, 106, 82, 0.16)");

        this.texFaceSkin = new THREE.CanvasTexture(faceCanvas);
      }

      // 2. FINE HUMAN DERMAL MICRO-BUMP TEXTURE (Subtle skin smoothness)
      const bumpCanvas = document.createElement("canvas");
      bumpCanvas.width = 512;
      bumpCanvas.height = 512;
      const bctx = bumpCanvas.getContext ? bumpCanvas.getContext("2d") : null;
      if (bctx) {
        bctx.fillStyle = "#808080";
        bctx.fillRect(0, 0, 512, 512);
        for (let py = 0; py < 512; py += 6) {
          for (let px = 0; px < 512; px += 6) {
            const val = 126 + Math.round(Math.sin(px * 0.7) * Math.cos(py * 0.7) * 5);
            bctx.fillStyle = `rgb(${val},${val},${val})`;
            bctx.fillRect(px, py, 3, 3);
          }
        }
        this.texSkinBump = new THREE.CanvasTexture(bumpCanvas);
        this.texSkinBump.wrapS = THREE.RepeatWrapping;
        this.texSkinBump.wrapT = THREE.RepeatWrapping;
        this.texSkinBump.repeat.set(3, 3);
      }

      // 3. PHOTOREALISTIC DEEP CHESTNUT HUMAN IRIS TEXTURE (512 x 512)
      const irisCanvas = document.createElement("canvas");
      irisCanvas.width = 512;
      irisCanvas.height = 512;
      const ictx = irisCanvas.getContext ? irisCanvas.getContext("2d") : null;
      if (ictx) {
        const cx = 256, cy = 256, radius = 240;
        const irisGrad = ictx.createRadialGradient(cx, cy, 45, cx, cy, radius);
        irisGrad.addColorStop(0.0, "#120a05");
        irisGrad.addColorStop(0.28, "#4c2b13");
        irisGrad.addColorStop(0.58, "#74441f");
        irisGrad.addColorStop(0.84, "#351d0d");
        irisGrad.addColorStop(0.95, "#110905");
        irisGrad.addColorStop(1.0, "rgba(10, 8, 6, 0.0)");
        ictx.fillStyle = irisGrad;
        ictx.fillRect(0, 0, 512, 512);

        ictx.save();
        ictx.translate(cx, cy);
        const spokeColors = ["#5e3415", "#8a5226", "#3d210d", "#9f6430", "#291407"];
        for (let s = 0; s < 180; s++) {
          const angle = (s / 180) * Math.PI * 2;
          const length = radius * (0.45 + (s % 5) * 0.10);
          ictx.rotate(angle);
          ictx.beginPath();
          ictx.moveTo(55, 0);
          ictx.lineTo(length, (Math.random() - 0.5) * 2.5);
          ictx.strokeStyle = spokeColors[s % spokeColors.length];
          ictx.globalAlpha = 0.42 + (s % 3) * 0.15;
          ictx.lineWidth = 1.4 + (s % 2) * 0.8;
          ictx.stroke();
          ictx.rotate(-angle);
        }
        ictx.restore();

        ictx.beginPath();
        for (let a = 0; a <= Math.PI * 2; a += 0.05) {
          const wave = Math.sin(a * 14) * 4;
          const cr = 110 + wave;
          const px = cx + Math.cos(a) * cr;
          const py = cy + Math.sin(a) * cr;
          if (a === 0) ictx.moveTo(px, py);
          else ictx.lineTo(px, py);
        }
        ictx.closePath();
        ictx.strokeStyle = "rgba(180, 120, 56, 0.65)";
        ictx.lineWidth = 2.5;
        ictx.stroke();

        const limbalGrad = ictx.createRadialGradient(cx, cy, radius - 26, cx, cy, radius);
        limbalGrad.addColorStop(0.0, "rgba(20, 14, 10, 0.0)");
        limbalGrad.addColorStop(0.5, "rgba(12, 8, 5, 0.82)");
        limbalGrad.addColorStop(0.92, "rgba(6, 4, 3, 0.96)");
        limbalGrad.addColorStop(1.0, "rgba(6, 4, 3, 0.0)");
        ictx.fillStyle = limbalGrad;
        ictx.fillRect(0, 0, 512, 512);

        const pupilGrad = ictx.createRadialGradient(cx, cy, 0, cx, cy, 78);
        pupilGrad.addColorStop(0.0, "#000000");
        pupilGrad.addColorStop(0.86, "#000000");
        pupilGrad.addColorStop(1.0, "rgba(10, 6, 3, 0.9)");
        ictx.fillStyle = pupilGrad;
        ictx.beginPath();
        ictx.arc(cx, cy, 78, 0, Math.PI * 2);
        ictx.fill();

        this.texIris = new THREE.CanvasTexture(irisCanvas);
      }

      // 4. EYEBALL SCLERA TEXTURE (512 x 512)
      const scleraCanvas = document.createElement("canvas");
      scleraCanvas.width = 512;
      scleraCanvas.height = 512;
      const slctx = scleraCanvas.getContext ? scleraCanvas.getContext("2d") : null;
      if (slctx) {
        slctx.fillStyle = "#faf7f2";
        slctx.fillRect(0, 0, 512, 512);

        const scleraGrad = slctx.createRadialGradient(256, 256, 120, 256, 256, 256);
        scleraGrad.addColorStop(0.0, "rgba(255, 255, 255, 1.0)");
        scleraGrad.addColorStop(0.65, "rgba(245, 240, 235, 1.0)");
        scleraGrad.addColorStop(0.88, "rgba(235, 220, 215, 0.9)");
        scleraGrad.addColorStop(1.0, "rgba(220, 195, 190, 0.8)");
        slctx.fillStyle = scleraGrad;
        slctx.fillRect(0, 0, 512, 512);

        slctx.strokeStyle = "rgba(205, 110, 105, 0.35)";
        slctx.lineWidth = 0.9;
        const veins = [
          [[40, 200], [120, 220], [170, 235], [210, 240]],
          [[470, 180], [390, 210], [340, 230], [300, 242]],
          [[60, 310], [130, 290], [180, 275]],
          [[450, 320], [380, 295], [330, 275]]
        ];
        veins.forEach(pts => {
          slctx.beginPath();
          slctx.moveTo(pts[0][0], pts[0][1]);
          for (let p = 1; p < pts.length; p++) {
            slctx.lineTo(pts[p][0], pts[p][1]);
          }
          slctx.stroke();
        });

        this.texSclera = new THREE.CanvasTexture(scleraCanvas);
      }

      // 5. NATURAL MASCULINE LIPS TEXTURE (512 x 512)
      const lipCanvas = document.createElement("canvas");
      lipCanvas.width = 512;
      lipCanvas.height = 512;
      const lpctx = lipCanvas.getContext ? lipCanvas.getContext("2d") : null;
      if (lpctx) {
        const lGrad = lpctx.createLinearGradient(0, 0, 0, 512);
        lGrad.addColorStop(0.0, "#c8867a");
        lGrad.addColorStop(0.5, "#b77166");
        lGrad.addColorStop(1.0, "#a46056");
        lpctx.fillStyle = lGrad;
        lpctx.fillRect(0, 0, 512, 512);

        lpctx.strokeStyle = "rgba(130, 58, 52, 0.20)";
        lpctx.lineWidth = 1.1;
        for (let x = 12; x < 500; x += 10 + (x % 7)) {
          lpctx.beginPath();
          lpctx.moveTo(x, 15);
          lpctx.quadraticCurveTo(x + (Math.random() - 0.5) * 6, 256, x + (Math.random() - 0.5) * 4, 495);
          lpctx.stroke();
        }

        this.texLips = new THREE.CanvasTexture(lipCanvas);
      }

      // 6. ANISOTROPIC HUMAN HAIR FIBER & MICRO-BUMP TEXTURES (512 x 512)
      const hairCanvas = document.createElement("canvas");
      hairCanvas.width = 512;
      hairCanvas.height = 512;
      const hctx = hairCanvas.getContext ? hairCanvas.getContext("2d") : null;

      const hairBumpCanvas = document.createElement("canvas");
      hairBumpCanvas.width = 512;
      hairBumpCanvas.height = 512;
      const hbctx = hairBumpCanvas.getContext ? hairBumpCanvas.getContext("2d") : null;

      if (hctx && hbctx) {
        const rootGrad = hctx.createLinearGradient(0, 0, 0, 512);
        rootGrad.addColorStop(0.0, "#0b0908");
        rootGrad.addColorStop(0.35, "#191310");
        rootGrad.addColorStop(0.75, "#251c16");
        rootGrad.addColorStop(1.0, "#1d1511");
        hctx.fillStyle = rootGrad;
        hctx.fillRect(0, 0, 512, 512);

        hbctx.fillStyle = "#767676";
        hbctx.fillRect(0, 0, 512, 512);

        const strandShades = ["#0c0908", "#18120f", "#2b2019", "#3d2d22", "#513c2c", "#140f0c"];
        for (let i = 0; i < 1200; i++) {
          const x = ((i * 197.3) % 512);
          const waveAmp = 2.0 + (i % 5) * 0.9;
          const phase = (i % 13) * 0.45;
          hctx.beginPath();
          hbctx.beginPath();
          hctx.moveTo(x, 0);
          hbctx.moveTo(x, 0);
          for (let y = 32; y <= 512; y += 32) {
            const dx = Math.sin(y * 0.025 + phase) * waveAmp;
            hctx.lineTo(x + dx, y);
            hbctx.lineTo(x + dx, y);
          }
          hctx.strokeStyle = strandShades[i % strandShades.length];
          hctx.globalAlpha = 0.28 + (i % 4) * 0.14;
          hctx.lineWidth = 0.8 + (i % 3) * 0.55;
          hctx.stroke();

          const bumpVal = 95 + (i % 9) * 16;
          hbctx.strokeStyle = `rgb(${bumpVal},${bumpVal},${bumpVal})`;
          hbctx.globalAlpha = 0.55;
          hbctx.lineWidth = 0.9 + (i % 3) * 0.5;
          hbctx.stroke();
        }
        hctx.globalAlpha = 1.0;
        hbctx.globalAlpha = 1.0;

        this.texHair = new THREE.CanvasTexture(hairCanvas);
        this.texHair.wrapS = THREE.RepeatWrapping;
        this.texHair.wrapT = THREE.ClampToEdgeWrapping;
        this.texHair.repeat.set(2, 1);

        this.texHairBump = new THREE.CanvasTexture(hairBumpCanvas);
        this.texHairBump.wrapS = THREE.RepeatWrapping;
        this.texHairBump.wrapT = THREE.ClampToEdgeWrapping;
        this.texHairBump.repeat.set(2, 1);
      }
    } catch (err) {
      console.warn("Procedural textures fallback:", err);
    }
  }

  initMaterials() {
    this.createProceduralTextures();
    const p = this.themes[this.currentTheme];

    this.matArmor = new THREE.MeshStandardMaterial({
      color: p.armor,
      roughness: 0.25,
      metalness: 0.35
    });

    this.matChassis = new THREE.MeshStandardMaterial({
      color: p.chassis,
      roughness: 0.45,
      metalness: 0.75
    });

    this.matVisor = new THREE.MeshStandardMaterial({
      color: p.visor,
      roughness: 0.1,
      metalness: 0.9
    });

    this.matAccent = new THREE.MeshStandardMaterial({
      color: p.accent,
      emissive: p.glow,
      emissiveIntensity: 0.9,
      roughness: 0.15,
      metalness: 0.5
    });

    // --- HIGH-CLARITY ULTRA-DEFINITION EYE MATERIALS ---
    this.matEyeSocket = new THREE.MeshStandardMaterial({
      color: 0x050811,
      roughness: 0.85,
      metalness: 0.5
    });

    this.matLimbalRing = new THREE.MeshStandardMaterial({
      color: 0x0b1324,
      roughness: 0.1,
      metalness: 0.95
    });

    this.matIris = new THREE.MeshStandardMaterial({
      color: p.eyeColor || p.accent,
      emissive: p.glow,
      emissiveIntensity: 1.6,
      roughness: 0.12,
      metalness: 0.6
    });

    this.matPupilObsidian = new THREE.MeshBasicMaterial({
      color: 0x03050a
    });

    this.matPupilCore = new THREE.MeshBasicMaterial({
      color: 0xffffff
    });

    this.matCatchlight = new THREE.MeshBasicMaterial({
      color: 0xffffff
    });

    // Optical Cornea: Ultra-Clear Glass Dome (High clarity, zero milky fog)
    this.matEyeLens = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.02,
      metalness: 0.15,
      transparent: true,
      opacity: 0.14
    });

    this.matPupil = new THREE.MeshBasicMaterial({
      color: p.pupilColor
    });

    this.matJoint = new THREE.MeshStandardMaterial({
      color: p.joint,
      roughness: 0.25,
      metalness: 0.95
    });

    this.matChrome = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.08,
      metalness: 0.98
    });

    // --- REALISTIC HUMAN DERMAL & MUSCLE SHADING ---
    // Sculpted face skin material with dedicated UV facial vitality texture
    this.matFaceSkin = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: this.texFaceSkin || this.texSkin || null,
      bumpMap: this.texSkinBump || null,
      bumpScale: 0.0005,
      roughness: 0.56,
      metalness: 0.0
    });

    // Body / ears / neck / limb clear skin (matches UV face skin base seamlessly)
    this.matSkin = new THREE.MeshStandardMaterial({
      color: this.texSkin ? 0xffffff : 0xd59a78,
      map: this.texSkin || null,
      bumpMap: this.texSkinBump || null,
      bumpScale: 0.0004,
      roughness: 0.56,
      metalness: 0.0
    });

    // High-points subtle skin highlight
    this.matSkinHighlight = new THREE.MeshStandardMaterial({
      color: 0xe3b192,
      map: this.texSkin || null,
      roughness: 0.44,
      metalness: 0.0
    });

    // Subtle ear/crease shadow tone
    this.matSkinShadow = new THREE.MeshStandardMaterial({
      color: 0xb67b5e,
      map: this.texSkin || null,
      roughness: 0.62,
      metalness: 0.0
    });

    // Subtle natural masculine vascularity (veins on pumped biceps/forearms)
    this.matVein = new THREE.MeshStandardMaterial({
      color: 0x668599,
      roughness: 0.35,
      metalness: 0.04,
      transparent: true,
      opacity: 0.0 // Ramped up dynamically when muscle level is high
    });

    // --- REALISTIC HUMAN HAIR GROWTH & ANISOTROPIC CUTICLE MATERIALS ---
    this.matHair = new THREE.MeshPhysicalMaterial({
      color: 0x1d1613, // Deep natural espresso brunette base tone
      map: this.texHair || null,
      bumpMap: this.texHairBump || null,
      bumpScale: 0.014,
      roughness: 0.46,
      metalness: 0.05,
      clearcoat: 0.22,
      clearcoatRoughness: 0.38,
      emissive: 0x0c0806,
      emissiveIntensity: 0.05
    });

    this.matHairHighlight = new THREE.MeshPhysicalMaterial({
      color: 0x35281f, // Warm sun-lit chestnut strand highlight
      map: this.texHair || null,
      bumpMap: this.texHairBump || null,
      bumpScale: 0.016,
      roughness: 0.38,
      metalness: 0.07,
      clearcoat: 0.30,
      clearcoatRoughness: 0.32,
      emissive: 0x120b07,
      emissiveIntensity: 0.05
    });

    this.matHairDeep = new THREE.MeshPhysicalMaterial({
      color: 0x100d0b, // Deep root / under-layer follicular shadow
      map: this.texHair || null,
      bumpMap: this.texHairBump || null,
      bumpScale: 0.011,
      roughness: 0.58,
      metalness: 0.03,
      clearcoat: 0.14,
      clearcoatRoughness: 0.45,
      emissive: 0x070504,
      emissiveIntensity: 0.04
    });

    this.matHairFine = new THREE.MeshPhysicalMaterial({
      color: 0x29201a, // Fine feathered hairline transition micro-strands
      map: this.texHair || null,
      bumpMap: this.texHairBump || null,
      bumpScale: 0.012,
      roughness: 0.48,
      metalness: 0.04,
      clearcoat: 0.20,
      clearcoatRoughness: 0.38,
      emissive: 0x0b0806,
      emissiveIntensity: 0.04
    });

    // Handsome Groomed Male Beard & Stubble Materials
    this.matBeard = new THREE.MeshStandardMaterial({
      color: 0x1c1511, // Deep natural dark espresso brown beard
      roughness: 0.70,
      metalness: 0.04
    });

    this.matBeardHighlight = new THREE.MeshStandardMaterial({
      color: 0x2e2018, // Warm chestnut highlight on beard contours
      roughness: 0.60,
      metalness: 0.06
    });

    this.matBeardShadow = new THREE.MeshStandardMaterial({
      color: 0xd29d84, // Subtle follicular transition tone blending into glowing skin
      roughness: 0.55,
      metalness: 0.02
    });

    this.matEyebrow = new THREE.MeshStandardMaterial({
      color: 0x1a1512, // Deep natural espresso brown
      roughness: 0.88,
      metalness: 0.0
    });

    this.matLips = new THREE.MeshStandardMaterial({
      color: this.texLips ? 0xffffff : 0xb77166, // Natural healthy masculine rose-terracotta lips
      map: this.texLips || null,
      bumpMap: this.texLips || null,
      bumpScale: 0.0014,
      roughness: 0.38,
      metalness: 0.0
    });

    this.matSclera = new THREE.MeshStandardMaterial({
      color: this.texSclera ? 0xffffff : 0xf6f3ee, // Warm biological off-white
      map: this.texSclera || null,
      roughness: 0.06,
      metalness: 0.0,
      emissive: 0x080604,
      emissiveIntensity: 0.02
    });

    this.matCaruncle = new THREE.MeshStandardMaterial({
      color: 0xde7b76, // Natural tear duct lacrimal node pink
      roughness: 0.35,
      metalness: 0.0
    });

    this.matNails = new THREE.MeshStandardMaterial({
      color: 0xf2d5c4, // Natural male fingernails with subtle healthy sheen
      roughness: 0.30,
      metalness: 0.04
    });

    this.matTeeth = new THREE.MeshStandardMaterial({
      color: 0xfdfbf7, // Natural pearlescent human enamel
      roughness: 0.18,
      metalness: 0.04
    });

    this.matEyelash = new THREE.MeshStandardMaterial({
      color: 0x0a0908, // Fine soft black human cilia
      roughness: 0.88,
      metalness: 0.0
    });

    // --- BIOLOGICAL ORAL ANATOMY & LIVING EYE MATERIALS ---
    this.matTongue = new THREE.MeshStandardMaterial({
      color: 0xce5e64, // Natural warm vascular tongue muscular tissue
      roughness: 0.38,
      metalness: 0.0
    });

    this.matTongueSulcus = new THREE.MeshStandardMaterial({
      color: 0xb54c52, // Deeper cleft tone for median longitudinal sulcus
      roughness: 0.50,
      metalness: 0.02
    });

    this.matGingiva = new THREE.MeshStandardMaterial({
      color: 0xbe5662, // Healthy natural pink gingival mucosa (gums)
      roughness: 0.44,
      metalness: 0.02
    });

    this.matOralCavity = new THREE.MeshStandardMaterial({
      color: 0x1f0a0e, // Deep warm mucosal shadow of the oral pharynx
      roughness: 0.90,
      metalness: 0.04
    });

    this.matHumanIris = new THREE.MeshStandardMaterial({
      color: this.texIris ? 0xffffff : 0x482a18, // Rich natural warm chestnut/hazel biological human iris
      map: this.texIris || null,
      roughness: 0.20,
      metalness: 0.03
    });

    this.matHumanIrisCollarette = new THREE.MeshStandardMaterial({
      color: 0x6e3e1d, // Warm golden pupillary collarette & striae ring
      roughness: 0.28,
      metalness: 0.04
    });

    this.matHumanIrisFibers = new THREE.MeshStandardMaterial({
      color: 0x8a5a2b, // Warm amber-hazel radial ciliary fibers
      roughness: 0.25,
      metalness: 0.02
    });

    // --- REFINED HUMAN MENSWEAR CLOTHING MATERIALS ---
    this.matSuitNavy = new THREE.MeshStandardMaterial({
      color: 0x1e293b, // Tailored navy/slate fine wool blazer
      roughness: 0.74,
      metalness: 0.04
    });

    this.matSuitLapel = new THREE.MeshStandardMaterial({
      color: 0x172033, // Fine grosgrain/satin lapel finish
      roughness: 0.56,
      metalness: 0.08
    });

    this.matSuitButtons = new THREE.MeshStandardMaterial({
      color: 0x0f172a, // Polished dark horn button
      roughness: 0.32,
      metalness: 0.15
    });

    this.matShirtWhite = new THREE.MeshStandardMaterial({
      color: 0xf8fafc, // Crisp poplin dress shirt
      roughness: 0.44,
      metalness: 0.02
    });

    this.matShirtCollar = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.38,
      metalness: 0.02
    });

    this.matTieRed = new THREE.MeshStandardMaterial({
      color: 0x991b1b, // Luxurious rich crimson woven silk tie
      roughness: 0.32,
      metalness: 0.14,
      emissive: 0x450a0a,
      emissiveIntensity: 0.15
    });

    this.matTieClip = new THREE.MeshStandardMaterial({
      color: 0xd4af37, // Polished 18k gold tie bar & cufflinks
      roughness: 0.18,
      metalness: 0.95
    });

    this.matPocketSquare = new THREE.MeshStandardMaterial({
      color: 0xffffff, // Crisp linen pocket square
      roughness: 0.35
    });

    this.matBelt = new THREE.MeshStandardMaterial({
      color: 0x18181b, // Italian dark leather
      roughness: 0.38,
      metalness: 0.05
    });

    this.matBeltBuckle = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0, // Polished brushed steel/palladium buckle
      roughness: 0.18,
      metalness: 0.96
    });

    this.matTrousers = new THREE.MeshStandardMaterial({
      color: 0x1e293b, // Tailored wool trousers matching jacket
      roughness: 0.75,
      metalness: 0.04
    });

    this.matTrouserCrease = new THREE.MeshStandardMaterial({
      color: 0x172130, // Sharp pressed trouser crease accent
      roughness: 0.68,
      metalness: 0.04
    });

    this.matShoes = new THREE.MeshStandardMaterial({
      color: 0x1c120c, // Hand-burnished mahogany espresso leather
      roughness: 0.32,
      metalness: 0.08
    });

    this.matSole = new THREE.MeshStandardMaterial({
      color: 0x0c0a09, // Leather welt & stacked heel sole
      roughness: 0.65,
      metalness: 0.05
    });

    this.matLaces = new THREE.MeshStandardMaterial({
      color: 0x18181b,
      roughness: 0.75
    });

    // Wardrobe Specific Materials
    this.matLabCoat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.42, metalness: 0.02 });
    this.matHoodie = new THREE.MeshStandardMaterial({ color: 0x2b3648, roughness: 0.78, metalness: 0.02 });
    this.matJeans = new THREE.MeshStandardMaterial({ color: 0x1e3a8a, roughness: 0.72, metalness: 0.02 });
    this.matSpaceGold = new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.85, roughness: 0.22 });
    this.matHeart = new THREE.MeshStandardMaterial({ color: 0xf43f5e, emissive: 0xf43f5e, emissiveIntensity: 0.8 });
    this.matAreola = new THREE.MeshStandardMaterial({ color: 0xb5786c, roughness: 0.65 });
    this.matMissionBlue = new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.35 });
    this.matSlateTrousers = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.76, metalness: 0.03 });
    this.matSpaceSuit = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.36, metalness: 0.28 });
    this.matStethoscope = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.25, metalness: 0.8 });

    // New Designer Wardrobe Materials (Gala Tuxedo, Royal Sherwani, Trench Coat, Varsity)
    this.matTuxBlack = new THREE.MeshStandardMaterial({ color: 0x111319, roughness: 0.62, metalness: 0.06 });
    this.matSatinBlack = new THREE.MeshStandardMaterial({ color: 0x090b10, roughness: 0.22, metalness: 0.26 });
    this.matSherwaniIvory = new THREE.MeshStandardMaterial({ color: 0xf3ead3, roughness: 0.48, metalness: 0.08 });
    this.matSherwaniCrimson = new THREE.MeshStandardMaterial({ color: 0x881337, roughness: 0.44, metalness: 0.14 });
    this.matAntiqueGold = new THREE.MeshStandardMaterial({ color: 0xd9a441, roughness: 0.24, metalness: 0.88 });
    this.matTrenchCamel = new THREE.MeshStandardMaterial({ color: 0xc2986b, roughness: 0.76, metalness: 0.03 });
    this.matTrenchTrim = new THREE.MeshStandardMaterial({ color: 0xa67c52, roughness: 0.68, metalness: 0.05 });
    this.matCharcoalKnit = new THREE.MeshStandardMaterial({ color: 0x1c1f26, roughness: 0.86, metalness: 0.02 });
    this.matVarsityCrimson = new THREE.MeshStandardMaterial({ color: 0xb91c1c, roughness: 0.76, metalness: 0.04 });
    this.matVarsityCream = new THREE.MeshStandardMaterial({ color: 0xf5efe6, roughness: 0.46, metalness: 0.05 });
    this.matBlackChino = new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.74, metalness: 0.04 });

    // --- ENHANCED FACIAL DETAIL MATERIALS ---
    this.matScleraVein = new THREE.MeshStandardMaterial({ color: 0xdd8888, roughness: 0.5, metalness: 0.0, transparent: true, opacity: 0.5 });
    this.matIrisRing = new THREE.MeshStandardMaterial({ color: 0x1a1a2e, roughness: 0.2, metalness: 0.3 });
    this.matIrisRing2 = new THREE.MeshStandardMaterial({ color: 0x2a1a1a, roughness: 0.2, metalness: 0.3 });
    this.matPalate = new THREE.MeshStandardMaterial({ color: 0xd4a0a0, roughness: 0.5 });
    this.matUvula = new THREE.MeshStandardMaterial({ color: 0xc06870, roughness: 0.45 });
    this.matFrenulum = new THREE.MeshStandardMaterial({ color: 0xc06060, roughness: 0.5, transparent: true, opacity: 0.8 });
    this.matTongueBump = new THREE.MeshStandardMaterial({ color: 0xd47070, roughness: 0.5 });
    this.matHairFlyaway = new THREE.MeshStandardMaterial({ color: 0x251e18, roughness: 0.60, metalness: 0.05, transparent: true, opacity: 0.75 });
    this.matEarCrux = new THREE.MeshStandardMaterial({ color: 0xd4a090, roughness: 0.52 });
    this.matNoseHighlight = new THREE.MeshStandardMaterial({ color: 0xeecbba, roughness: 0.28, metalness: 0.06 });
    this.matScleraBorder = new THREE.MeshStandardMaterial({ color: 0xe8e0d0, roughness: 0.20 });
  }

  setTheme(themeKey) {
    if (!this.themes[themeKey]) return;
    this.currentTheme = themeKey;
    const p = this.themes[themeKey];

    this.matArmor.color.setHex(p.armor);
    this.matChassis.color.setHex(p.chassis);
    this.matVisor.color.setHex(p.visor);
    this.matAccent.color.setHex(p.accent);
    this.matAccent.emissive.setHex(p.glow);
    this.matPupil.color.setHex(p.pupilColor);
    this.matJoint.color.setHex(p.joint);

    if (this.matIris) {
      this.matIris.color.setHex(p.eyeColor || p.accent);
      this.matIris.emissive.setHex(p.glow);
    }
    // Maintain bright, expressive, rich biological human iris colors across all themes
    if (this.matHumanIris) {
      this.matHumanIris.color.setHex(this.texIris ? 0xffffff : 0x6e4326);
    }
    if (this.matHumanIrisCollarette) {
      this.matHumanIrisCollarette.color.setHex(0x8e5225);
    }
    if (this.leftEye && this.leftEye.userData.aperture) {
      this.leftEye.userData.aperture.material.color.setHex(p.accent);
      this.leftEye.userData.aperture.material.emissive.setHex(p.glow);
    }
    if (this.rightEye && this.rightEye.userData.aperture) {
      this.rightEye.userData.aperture.material.color.setHex(p.accent);
      this.rightEye.userData.aperture.material.emissive.setHex(p.glow);
    }

    if (this.coreLight) this.coreLight.color.setHex(p.light);
    if (this.rimLight) this.rimLight.color.setHex(p.light);
    if (this.groundLight) this.groundLight.color.setHex(p.light);
    // Eye lights stay clean, warm natural portrait studio light (not colored neon)
    if (this.leftEyeLight) this.leftEyeLight.color.setHex(0xfff6ed);
    if (this.rightEyeLight) this.rightEyeLight.color.setHex(0xfff6ed);

    // Sync 3D Animated AI Chatbot Wallpaper Colors
    if (this.matWallpaperNode) this.matWallpaperNode.color.setHex(p.glow);
    if (this.matWallpaperLine) this.matWallpaperLine.color.setHex(p.accent);
    if (this.matWallpaperRing) this.matWallpaperRing.color.setHex(p.accent);
    if (this.matWallpaperParticle) this.matWallpaperParticle.color.setHex(p.glow);
  }

  buildHumanoidRobot() {
    this.robotGroup = new THREE.Group();
    this.scene.add(this.robotGroup);

    // 1. Humanoid Head with Clear 3D Nose, Eyes, Mouth & Brows
    this.buildHumanoidHead();

    // 2. Humanoid Torso & Quantum Core Arc Reactor
    this.buildHumanoidTorso();

    // 3. Two Articulated Arms with 5-Digit Hands
    this.buildHumanoidArmsAndHands();

    // 4. TWO REAL ARTICULATED HUMANOID LEGS (Thighs, Knee Caps, Calves, Ankles, Boots)
    this.buildHumanoidLegs();

    // 5. Modular Wardrobe Outfits (Student, Scientist, Hoodie, Astronaut, Cyber)
    this.buildWardrobeOutfits();

    // 6. Holographic Ground Platform
    this.buildHoloPlatform();

    // 7. Ensure active wardrobe outfit is properly initialized without audio trigger
    this.setOutfit(this.currentOutfit, false);
  }

  buildHumanoidHead() {
    this.headGroup = new THREE.Group();
    this.headGroup.position.set(0, 0.78, 0);
    this.headGroup.scale.set(0.68, 0.68, 0.68); // 8-head canonical athletic human male proportion

    // Reusable smooth Gaussian & Hermite curve builders
    const smoothstep = (a, b, x) => {
      const u = Math.max(0, Math.min(1, (x - a) / (b - a)));
      return u * u * (3.0 - 2.0 * u);
    };
    const gauss = (dx, dy, sx, sy) => Math.exp(-0.5 * ((dx * dx) / (sx * sx) + (dy * dy) / (sy * sy)));

    // Anatomical Hairline Curve Y(x) on anterior head (clean high forehead, slight central peak, temple curves)
    const getHairlineY = (x, z) => {
      const absX = Math.abs(x);
      if (z >= 0.04) {
        return 0.285 + 0.018 * Math.cos(x * 7.5) - 0.16 * (absX * absX * 4.0) - Math.max(0, 0.18 - z) * 0.45;
      }
      return -0.26 + smoothstep(-0.35, 0.04, z) * 0.42;
    };

    const getHairMask = (x, y, z) => {
      const hY = getHairlineY(x, z);
      const topMask = smoothstep(hY - 0.025, hY + 0.035, y);
      // Exclude ear opening zone around (|x| > 0.34, y in -0.09..0.11, z in -0.10..0.06)
      const earClear = 1.0 - smoothstep(0.06, 0.12, 0.12 - Math.hypot((Math.abs(x) - 0.38) * 1.4, y - 0.02, z + 0.02));
      return topMask * Math.max(0.0, Math.min(1.0, earClear));
    };

    // ==========================================
    // 1. UNIFIED SCULPTED ANATOMICAL HUMAN HEAD & FACE SHELL
    // ==========================================
    // High-resolution sphere rotated so u=0.5 sits dead-center on anterior +Z face axis
    const headGeo = new THREE.SphereGeometry(0.46, 112, 84);
    headGeo.rotateY(-Math.PI / 2);

    const posAttr = headGeo.attributes.position;
    const baseHeadPositions = new Float32Array(posAttr.array.length);

    for (let i = 0; i < posAttr.count; i++) {
      let vx = posAttr.getX(i);
      let vy = posAttr.getY(i);
      let vz = posAttr.getZ(i);

      // Base human cranial dimensions
      vx *= 0.85;
      vy *= 1.11;
      vz *= 0.92;

      // Taper lower face neatly into handsome youthful male jawline & chin
      if (vy < -0.04 && vz > -0.10) {
        const jawT = Math.min(1.0, (-0.04 - vy) / 0.42);
        vx *= 1.0 - 0.37 * jawT * jawT;
        // Subtle handsome gonial jaw angle
        const gonialMask = gauss(Math.abs(vx) - 0.20, vy + 0.21, 0.060, 0.060) * smoothstep(-0.08, 0.12, vz);
        vx += Math.sign(vx) * 0.018 * gonialMask;
      }
      // Pull submental floor cleanly up under chin toward neck
      if (vy < -0.32) {
        vy = -0.32 - (-0.32 - vy) * 0.48;
      }

      // Flatten anterior facial plane slightly (eliminates round-balloon distortion)
      const frontWeight = smoothstep(0.06, 0.24, vz);
      if (vz > 0.14 && vy > -0.36 && vy < 0.32) {
        vz -= 0.028 * frontWeight * smoothstep(-0.36, -0.10, vy) * (1.0 - smoothstep(0.18, 0.32, vy));
      }

      if (frontWeight > 0.001) {
        const ax = Math.abs(vx);
        // Sculpted brow ridge + smooth glabella
        const brow = 0.020 * gauss(ax - 0.145, vy - 0.168, 0.095, 0.032) +
                     0.012 * gauss(vx, vy - 0.155, 0.055, 0.038);
        // Concave orbital eye sockets (seats eyeballs cleanly with smooth lower-lid cheek transition)
        const eyeSocket = -0.042 * gauss(ax - 0.145, vy - 0.095, 0.076, 0.042);
        // Temple hollow
        const temple = -0.018 * gauss(ax - 0.295, vy - 0.155, 0.058, 0.075);
        // High cheekbones & subtle sub-malar face cut
        const cheekbone = 0.026 * gauss(ax - 0.195, vy + 0.008, 0.088, 0.050);
        const cheekHollow = -0.013 * gauss(ax - 0.180, vy + 0.115, 0.068, 0.065);
        // Seamless integrated male nose (crisp dorsal bridge, defined tip, alar wings, columella & nostril pockets)
        const noseBridge = 0.062 * gauss(vx, vy - 0.050, 0.023, 0.064);
        const noseTip = 0.106 * gauss(vx, vy + 0.028, 0.027, 0.025);
        const noseWings = 0.045 * gauss(ax - 0.030, vy + 0.036, 0.019, 0.015);
        const columella = 0.016 * gauss(vx, vy + 0.044, 0.007, 0.014);
        const nostrilPocket = -0.026 * gauss(ax - 0.018, vy + 0.048, 0.008, 0.007);
        // Perioral convex dental muzzle + philtrum groove + recessed oral socket
        const muzzle = 0.020 * gauss(vx, vy + 0.148, 0.115, 0.072);
        const philtrum = -0.012 * gauss(vx, vy + 0.088, 0.013, 0.024);
        const mouthSocket = -0.046 * gauss(vx, vy + 0.152, 0.068, 0.018);
        // Mentolabial groove + sculpted masculine chin
        const chinCrease = -0.016 * gauss(vx, vy + 0.215, 0.052, 0.019);
        const chinShape = 0.032 * gauss(vx, vy + 0.278, 0.066, 0.044);

        const dz = frontWeight * (
          brow + eyeSocket + temple + cheekbone + cheekHollow +
          noseBridge + noseTip + noseWings + columella + nostrilPocket +
          muzzle + philtrum + mouthSocket + chinCrease + chinShape
        );
        vz += dz;
      }

      posAttr.setXYZ(i, vx, vy, vz);
      baseHeadPositions[i * 3] = vx;
      baseHeadPositions[i * 3 + 1] = vy;
      baseHeadPositions[i * 3 + 2] = vz;
    }

    headGeo.computeVertexNormals();
    const headMesh = new THREE.Mesh(headGeo, this.matFaceSkin);
    this.headGroup.add(headMesh);

    // Sculpted dark nostril openings visibly seated inside inferior nasal pockets
    [-0.018, 0.018].forEach((nx) => {
      const nostril = new THREE.Mesh(new THREE.SphereGeometry(0.0074, 12, 10), this.matOralCavity);
      nostril.scale.set(1.12, 0.50, 1.25);
      nostril.rotation.x = 0.34;
      nostril.rotation.z = nx < 0 ? 0.22 : -0.22;
      nostril.position.set(nx, -0.049, 0.486);
      this.headGroup.add(nostril);
    });

    // ==========================================
    // 4. REALISTIC SCULPTED HUMAN HAIR SYSTEM (Curved Tapered Ribbon Strands & Fiber Sheen)
    // ==========================================
    const hairRoot = new THREE.Group();

    const buildTaperedHairStrand = (ctrlPts, rRoot, rMid, rTip, widthScale = 1.68, tubularSegs = 14, radialSegs = 8) => {
      const vecs = ctrlPts.map((pt) => new THREE.Vector3(pt[0], pt[1], pt[2]));
      const curve = new THREE.CatmullRomCurve3(vecs);
      const frames = curve.computeFrenetFrames(tubularSegs, false);

      const positions = [];
      const uvs = [];
      const indices = [];

      for (let i = 0; i <= tubularSegs; i++) {
        const t = i / tubularSegs;
        const p = curve.getPointAt(t);
        const N = frames.normals[i];
        const B = frames.binormals[i];

        // Smooth organic taper: root -> lush mid-shaft -> fine tapered feather tip
        let radius;
        if (t < 0.45) {
          const u = t / 0.45;
          radius = rRoot + (rMid - rRoot) * (u * (2 - u));
        } else {
          const u = (t - 0.45) / 0.55;
          radius = rMid + (rTip - rMid) * (u * u);
        }

        for (let j = 0; j <= radialSegs; j++) {
          const theta = (j / radialSegs) * Math.PI * 2;
          const cos = Math.cos(theta);
          const sin = Math.sin(theta);

          const rx = cos * radius * widthScale;
          const ry = sin * radius * 0.72; // Flat ribbon profile overlaps cleanly like real locks

          const vx = p.x + B.x * rx + N.x * ry;
          const vy = p.y + B.y * rx + N.y * ry;
          const vz = p.z + B.z * rx + N.z * ry;
          positions.push(vx, vy, vz);
          uvs.push(j / radialSegs, t);
        }
      }

      const rowStride = radialSegs + 1;
      for (let i = 0; i < tubularSegs; i++) {
        for (let j = 0; j < radialSegs; j++) {
          const a = i * rowStride + j;
          const b = (i + 1) * rowStride + j;
          const c = (i + 1) * rowStride + (j + 1);
          const d = i * rowStride + (j + 1);
          indices.push(a, b, d, b, c, d);
        }
      }

      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
      geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
      geo.setIndex(indices);
      geo.computeVertexNormals();
      return geo;
    };

    this._buildTaperedRibbon = buildTaperedHairStrand;

    // 4a. Anatomical Cranial Scalp Base (Uses sculpted hairline + ear-clearance mask from getHairMask)
    const hairScalpGeo = headGeo.clone();
    const hairPos = hairScalpGeo.attributes.position;
    for (let i = 0; i < hairPos.count; i++) {
      const hx = hairPos.getX(i);
      const hy = hairPos.getY(i);
      const hz = hairPos.getZ(i);
      const mask = getHairMask(hx, hy, hz);
      const len = Math.sqrt(hx * hx + hy * hy + hz * hz) || 1.0;
      // Tuck non-hairline vertices -0.014 inside skull so zero hair geometry ever covers face/eyes
      const radialOffset = mask > 0.02 ? (0.004 + 0.024 * mask) : -0.014;
      hairPos.setXYZ(
        i,
        hx + (hx / len) * radialOffset,
        hy + (hy / len) * radialOffset,
        hz + (hz / len) * radialOffset
      );
    }
    hairScalpGeo.computeVertexNormals();
    const hairCap = new THREE.Mesh(hairScalpGeo, this.matHairDeep);
    hairRoot.add(hairCap);

    // 4b. Feathered Organic Hairline Transition & Baby Hairs (Strictly above y=0.285 on forehead)
    const hairlineArcs = [
      { pts: [[0.0, 0.34, 0.345], [0.006, 0.37, 0.32], [0.015, 0.415, 0.265]], r: [0.008, 0.018, 0.020], mat: this.matHairHighlight },
      { pts: [[-0.06, 0.34, 0.34], [-0.075, 0.37, 0.31], [-0.09, 0.415, 0.25]], r: [0.008, 0.018, 0.020], mat: this.matHair },
      { pts: [[-0.125, 0.335, 0.315], [-0.145, 0.365, 0.285], [-0.165, 0.405, 0.22]], r: [0.007, 0.016, 0.018], mat: this.matHairHighlight },
      { pts: [[-0.19, 0.315, 0.27], [-0.215, 0.345, 0.235], [-0.24, 0.38, 0.17]], r: [0.007, 0.015, 0.017], mat: this.matHairFine },
      { pts: [[0.06, 0.34, 0.34], [0.075, 0.37, 0.31], [0.09, 0.415, 0.25]], r: [0.008, 0.018, 0.020], mat: this.matHair },
      { pts: [[0.125, 0.335, 0.315], [0.145, 0.365, 0.285], [0.165, 0.405, 0.22]], r: [0.007, 0.016, 0.018], mat: this.matHairHighlight },
      { pts: [[0.19, 0.315, 0.27], [0.215, 0.345, 0.235], [0.24, 0.38, 0.17]], r: [0.007, 0.015, 0.017], mat: this.matHairFine }
    ];
    hairlineArcs.forEach((h) => {
      const geo = buildTaperedHairStrand(h.pts, h.r[0], h.r[1], h.r[2], 1.75, 8, 7);
      hairRoot.add(new THREE.Mesh(geo, h.mat));
    });

    // 4c. Layered Crown Whorl & Flowing Organic Top Locks
    const crownWhorlStrands = [
      { pts: [[0.01, 0.49, -0.14], [-0.03, 0.545, 0.0], [-0.07, 0.525, 0.15], [-0.11, 0.445, 0.28]], r: [0.036, 0.048, 0.010], mat: this.matHair },
      { pts: [[0.0, 0.48, -0.20], [-0.08, 0.53, -0.06], [-0.15, 0.495, 0.09], [-0.21, 0.41, 0.23]], r: [0.034, 0.044, 0.009], mat: this.matHairHighlight },
      { pts: [[-0.02, 0.46, -0.24], [-0.13, 0.495, -0.10], [-0.23, 0.44, 0.05], [-0.29, 0.345, 0.18]], r: [0.032, 0.042, 0.008], mat: this.matHairDeep },
      { pts: [[0.02, 0.50, -0.08], [-0.01, 0.555, 0.06], [-0.04, 0.52, 0.20], [-0.08, 0.43, 0.31]], r: [0.032, 0.044, 0.009], mat: this.matHairHighlight },
      { pts: [[0.02, 0.49, -0.14], [0.06, 0.545, 0.0], [0.10, 0.52, 0.15], [0.14, 0.44, 0.28]], r: [0.036, 0.048, 0.010], mat: this.matHairHighlight },
      { pts: [[0.02, 0.48, -0.20], [0.11, 0.53, -0.06], [0.18, 0.49, 0.09], [0.23, 0.405, 0.23]], r: [0.034, 0.044, 0.009], mat: this.matHair },
      { pts: [[0.03, 0.46, -0.24], [0.15, 0.495, -0.10], [0.25, 0.435, 0.05], [0.30, 0.34, 0.18]], r: [0.032, 0.042, 0.008], mat: this.matHairDeep },
      { pts: [[0.03, 0.50, -0.06], [0.04, 0.555, 0.07], [0.07, 0.515, 0.21], [0.10, 0.425, 0.31]], r: [0.032, 0.044, 0.009], mat: this.matHair },
      { pts: [[-0.08, 0.47, -0.16], [-0.19, 0.485, -0.04], [-0.28, 0.405, 0.07], [-0.33, 0.275, 0.14]], r: [0.030, 0.038, 0.007], mat: this.matHair },
      { pts: [[0.08, 0.47, -0.16], [0.19, 0.485, -0.04], [0.28, 0.405, 0.07], [0.33, 0.275, 0.14]], r: [0.030, 0.038, 0.007], mat: this.matHair },
      { pts: [[0.0, 0.48, -0.18], [0.0, 0.415, -0.32], [0.0, 0.27, -0.40], [0.0, 0.11, -0.415]], r: [0.042, 0.052, 0.012], mat: this.matHair },
      { pts: [[-0.09, 0.45, -0.20], [-0.13, 0.38, -0.31], [-0.16, 0.23, -0.38], [-0.17, 0.08, -0.39]], r: [0.036, 0.046, 0.010], mat: this.matHairHighlight },
      { pts: [[0.09, 0.45, -0.20], [0.13, 0.38, -0.31], [0.16, 0.23, -0.38], [0.17, 0.08, -0.39]], r: [0.036, 0.046, 0.010], mat: this.matHairHighlight }
    ];
    crownWhorlStrands.forEach((s) => {
      const sGeo = buildTaperedHairStrand(s.pts, s.r[0], s.r[1], s.r[2], 1.85, 14, 8);
      hairRoot.add(new THREE.Mesh(sGeo, s.mat));
    });

    // 4d. Natural Swept Front Quiff (Stays cleanly above forehead line y >= 0.31)
    const quiffGroup = new THREE.Group();
    quiffGroup.position.set(0, 0.44, 0.13);

    const curtainStrands = [
      { pts: [[-0.015, -0.04, 0.16], [-0.05, 0.03, 0.17], [-0.10, 0.08, 0.10], [-0.16, 0.05, 0.0]], r: [0.016, 0.032, 0.008], mat: this.matHairHighlight },
      { pts: [[-0.06, -0.05, 0.15], [-0.11, 0.01, 0.15], [-0.18, 0.04, 0.07], [-0.24, -0.02, -0.04]], r: [0.016, 0.030, 0.007], mat: this.matHair },
      { pts: [[-0.12, -0.07, 0.12], [-0.18, -0.02, 0.11], [-0.25, -0.01, 0.02], [-0.30, -0.09, -0.08]], r: [0.014, 0.026, 0.006], mat: this.matHairDeep },
      { pts: [[0.015, -0.04, 0.16], [0.06, 0.03, 0.17], [0.12, 0.08, 0.10], [0.18, 0.05, 0.0]], r: [0.018, 0.034, 0.008], mat: this.matHairHighlight },
      { pts: [[0.06, -0.05, 0.15], [0.12, 0.01, 0.15], [0.19, 0.04, 0.07], [0.25, -0.02, -0.04]], r: [0.016, 0.030, 0.007], mat: this.matHair },
      { pts: [[0.12, -0.07, 0.12], [0.18, -0.02, 0.11], [0.25, -0.01, 0.02], [0.30, -0.09, -0.08]], r: [0.014, 0.026, 0.006], mat: this.matHairDeep }
    ];

    curtainStrands.forEach((c) => {
      const qGeo = buildTaperedHairStrand(c.pts, c.r[0], c.r[1], c.r[2], 1.65, 14, 8);
      quiffGroup.add(new THREE.Mesh(qGeo, c.mat));
    });

    this.hairQuiff = quiffGroup;
    hairRoot.add(quiffGroup);

    // 4e. Tapered Temporal Side Sweeps & Tapered Sideburns (Seated flush onto 0.391 cranial sides)
    [-1, 1].forEach((dir) => {
      const sideStrands = [
        { pts: [[dir * 0.22, 0.35, 0.04], [dir * 0.34, 0.25, 0.04], [dir * 0.375, 0.11, 0.01], [dir * 0.365, -0.06, -0.06]], r: [0.028, 0.038, 0.008], mat: this.matHair },
        { pts: [[dir * 0.28, 0.28, 0.08], [dir * 0.36, 0.17, 0.04], [dir * 0.37, 0.04, -0.03], [dir * 0.34, -0.10, -0.10]], r: [0.024, 0.032, 0.007], mat: this.matHairHighlight },
        { pts: [[dir * 0.29, 0.24, -0.08], [dir * 0.36, 0.09, -0.11], [dir * 0.35, -0.08, -0.12], [dir * 0.30, -0.22, -0.10]], r: [0.028, 0.036, 0.008], mat: this.matHairDeep }
      ];
      sideStrands.forEach((s) => {
        const geo = buildTaperedHairStrand(s.pts, s.r[0], s.r[1], s.r[2], 1.65, 14, 8);
        hairRoot.add(new THREE.Mesh(geo, s.mat));
      });

      // 4f. Clean Short Tapered Male Sideburns (Right ahead of ears)
      const sideburnStrands = [
        { pts: [[dir * 0.355, 0.16, 0.085], [dir * 0.365, 0.06, 0.08], [dir * 0.35, -0.03, 0.075]], r: [0.016, 0.018, 0.004], mat: this.matHair }
      ];
      sideburnStrands.forEach((sb) => {
        const sbGeo = buildTaperedHairStrand(sb.pts, sb.r[0], sb.r[1], sb.r[2], 1.5, 10, 7);
        hairRoot.add(new THREE.Mesh(sbGeo, sb.mat));
      });
    });

    // 4g. Natural Rounded Occipital Volume & Tiered S-Curved Nape Locks
    const occipitalBulge = new THREE.Mesh(
      new THREE.SphereGeometry(0.245, 22, 20),
      this.matHairDeep
    );
    occipitalBulge.scale.set(1.38, 1.08, 0.80);
    occipitalBulge.position.set(0, 0.08, -0.30);
    hairRoot.add(occipitalBulge);

    const curvedNapeStrands = [
      { pts: [[0.0, 0.16, -0.40], [0.0, 0.0, -0.41], [0.0, -0.16, -0.38], [0.0, -0.28, -0.32]], r: [0.042, 0.050, 0.009], mat: this.matHair },
      { pts: [[-0.09, 0.14, -0.39], [-0.10, -0.02, -0.39], [-0.11, -0.18, -0.36], [-0.10, -0.28, -0.30]], r: [0.038, 0.044, 0.008], mat: this.matHairHighlight },
      { pts: [[0.09, 0.14, -0.39], [0.10, -0.02, -0.39], [0.11, -0.18, -0.36], [0.10, -0.28, -0.30]], r: [0.038, 0.044, 0.008], mat: this.matHairHighlight },
      { pts: [[-0.18, 0.12, -0.34], [-0.20, -0.03, -0.34], [-0.20, -0.18, -0.30], [-0.18, -0.27, -0.25]], r: [0.032, 0.040, 0.007], mat: this.matHair },
      { pts: [[0.18, 0.12, -0.34], [0.20, -0.03, -0.34], [0.20, -0.18, -0.30], [0.18, -0.27, -0.25]], r: [0.032, 0.040, 0.007], mat: this.matHair },
      { pts: [[-0.26, 0.10, -0.25], [-0.28, -0.04, -0.25], [-0.27, -0.16, -0.22], [-0.24, -0.25, -0.18]], r: [0.028, 0.034, 0.006], mat: this.matHairDeep },
      { pts: [[0.26, 0.10, -0.25], [0.28, -0.04, -0.25], [0.27, -0.16, -0.22], [0.24, -0.25, -0.18]], r: [0.028, 0.034, 0.006], mat: this.matHairDeep }
    ];

    curvedNapeStrands.forEach((n) => {
      const napeGeo = buildTaperedHairStrand(n.pts, n.r[0], n.r[1], n.r[2], 1.72, 14, 8);
      hairRoot.add(new THREE.Mesh(napeGeo, n.mat));
    });

    this.hairGroup = hairRoot;
    this.headGroup.add(hairRoot);

    // 4i. Fine Curved Flyaway Micro-Hair Filaments
    const flyawayCurves = [
      [[0.04, 0.54, 0.12], [0.08, 0.585, 0.18], [0.13, 0.56, 0.24]],
      [[-0.03, 0.54, 0.14], [-0.08, 0.59, 0.20], [-0.14, 0.555, 0.26]],
      [[0.15, 0.49, 0.08], [0.22, 0.535, 0.14], [0.27, 0.47, 0.20]],
      [[-0.15, 0.49, 0.08], [-0.22, 0.535, 0.14], [-0.27, 0.47, 0.20]],
      [[0.0, 0.545, 0.04], [0.01, 0.595, 0.10], [0.02, 0.57, 0.17]]
    ];
    flyawayCurves.forEach((pts) => {
      const fwGeo = buildTaperedHairStrand(pts, 0.0022, 0.0018, 0.0007, 1.1, 8, 5);
      this.headGroup.add(new THREE.Mesh(fwGeo, this.matHairFlyaway));
    });

    // 4j. Soft Natural Parting Groove
    const partGeo = buildTaperedHairStrand(
      [[0.01, 0.51, -0.08], [0.02, 0.53, 0.07], [0.015, 0.475, 0.22]],
      0.0035, 0.005, 0.0025, 1.2, 8, 6
    );
    this.headGroup.add(new THREE.Mesh(partGeo, this.matHairDeep));

    // ==========================================
    // 5. AUTHENTIC ANATOMICAL HUMAN EARS
    // ==========================================
    [-0.388, 0.388].forEach((ex) => {
      const isLeft = ex < 0;
      const earGroup = new THREE.Group();
      earGroup.position.set(ex, 0.025, -0.02);
      earGroup.rotation.y = isLeft ? -0.22 : 0.22; // Natural 12-15 degree cranial ear angle

      // 5a. Auricle Concha Base & Acoustic Meatus Canal Entrance
      const conchaBase = new THREE.Mesh(
        new THREE.CylinderGeometry(0.045, 0.035, 0.030, 16),
        this.matSkinShadow
      );
      conchaBase.rotation.z = Math.PI / 2;
      conchaBase.scale.set(1.0, 1.45, 0.85);
      conchaBase.position.set(isLeft ? -0.008 : 0.008, 0.005, 0.0);
      earGroup.add(conchaBase);

      const earCanal = new THREE.Mesh(
        new THREE.CylinderGeometry(0.012, 0.010, 0.025, 12),
        this.matOralCavity
      );
      earCanal.rotation.z = Math.PI / 2;
      earCanal.position.set(isLeft ? -0.018 : 0.018, -0.005, 0.005);
      earGroup.add(earCanal);

      // 5b. Outer Helix Rim (Cartilaginous superior and posterior rim)
      const helixGeo = new THREE.TorusGeometry(0.066, 0.0125, 12, 28, Math.PI * 1.25);
      const helix = new THREE.Mesh(helixGeo, this.matSkin);
      helix.rotation.y = Math.PI / 2;
      helix.rotation.z = isLeft ? -0.25 : 0.25;
      helix.position.set(isLeft ? -0.012 : 0.012, 0.015, -0.005);
      earGroup.add(helix);

      // Crus of Helix (Ascending root of helix entering concha bowl)
      const crusGeo = new THREE.CylinderGeometry(0.007, 0.008, 0.042, 10);
      const crus = new THREE.Mesh(crusGeo, this.matSkin);
      crus.rotation.x = Math.PI / 2;
      crus.rotation.z = isLeft ? 0.45 : -0.45;
      crus.position.set(isLeft ? -0.010 : 0.010, 0.012, 0.012);
      earGroup.add(crus);

      // 5c. Antihelix Y-Fold (Inner cartilage fold with superior & inferior crura)
      const antihelixGeo = new THREE.TorusGeometry(0.045, 0.009, 10, 22, Math.PI * 0.95);
      const antihelix = new THREE.Mesh(antihelixGeo, this.matSkin);
      antihelix.rotation.y = Math.PI / 2;
      antihelix.rotation.z = isLeft ? -0.15 : 0.15;
      antihelix.position.set(isLeft ? -0.014 : 0.014, 0.010, -0.012);
      earGroup.add(antihelix);

      // Scaphoid Fossa (Anatomical groove between helix and antihelix)
      const scaphoidFossa = new THREE.Mesh(
        new THREE.CylinderGeometry(0.006, 0.006, 0.075, 8),
        this.matSkinShadow
      );
      scaphoidFossa.rotation.x = isLeft ? -0.25 : 0.25;
      scaphoidFossa.position.set(isLeft ? -0.016 : 0.016, 0.022, -0.024);
      earGroup.add(scaphoidFossa);

      // 5d. Tragus (Fleshy prominence anterior to external acoustic meatus)
      const tragusGeo = new THREE.SphereGeometry(0.014, 10, 10);
      tragusGeo.scale(0.70, 1.25, 0.95);
      const tragus = new THREE.Mesh(tragusGeo, this.matSkin);
      tragus.position.set(isLeft ? -0.006 : 0.006, -0.006, 0.025);
      earGroup.add(tragus);

      // 5e. Antitragus & Intertragic Notch
      const antitragusGeo = new THREE.SphereGeometry(0.012, 10, 10);
      antitragusGeo.scale(0.85, 0.95, 0.90);
      const antitragus = new THREE.Mesh(antitragusGeo, this.matSkin);
      antitragus.position.set(isLeft ? -0.012 : 0.012, -0.032, 0.008);
      earGroup.add(antitragus);

      // 5f. Fleshy Lobule (Natural soft male earlobe at base)
      const lobuleGeo = new THREE.SphereGeometry(0.022, 12, 12);
      lobuleGeo.scale(0.88, 1.35, 0.88);
      const lobule = new THREE.Mesh(lobuleGeo, this.matSkin);
      lobule.position.set(isLeft ? -0.010 : 0.010, -0.065, -0.002);
      earGroup.add(lobule);

      // 5g. Darwin's Tubercle (Small cartilaginous node on helix apex - evolutionary remnant)
      const darwinGeo = new THREE.SphereGeometry(0.009, 8, 8);
      const darwin = new THREE.Mesh(darwinGeo, this.matSkin);
      darwin.position.set(isLeft ? -0.015 : 0.015, 0.058, -0.018);
      earGroup.add(darwin);

      // 5h. Cymba Conchae (Upper hollow bowl above crus of helix)
      const cymba = new THREE.Mesh(new THREE.SphereGeometry(0.018, 10, 8), this.matSkinShadow);
      cymba.scale.set(0.65, 0.5, 0.45);
      cymba.position.set(isLeft ? -0.008 : 0.008, 0.028, 0.008);
      earGroup.add(cymba);

      // 5i. Triangular Fossa (Depression in upper antihelix)
      const fossaGeo = new THREE.SphereGeometry(0.014, 8, 8);
      const triangFossa = new THREE.Mesh(fossaGeo, this.matSkinShadow);
      triangFossa.scale.set(0.7, 0.4, 0.5);
      triangFossa.position.set(isLeft ? -0.010 : 0.010, 0.040, -0.014);
      earGroup.add(triangFossa);

      // 5j. Tragal Micro-Hair tufts
      [0, 1].forEach(ti => {
        const tHair = new THREE.Mesh(
          new THREE.CylinderGeometry(0.001, 0.002, 0.012, 4),
          this.matHairFlyaway
        );
        tHair.position.set(isLeft ? -(0.003 + ti * 0.004) : (0.003 + ti * 0.004), -0.002 + ti * 0.004, 0.028 + ti * 0.003);
        tHair.rotation.set(0.3 + ti * 0.2, 0, isLeft ? -0.3 : 0.3);
        earGroup.add(tHair);
      });

      // 5k. Superior Ear Skin Crease
      const earCrease = new THREE.Mesh(new THREE.TorusGeometry(0.062, 0.004, 6, 16, Math.PI * 0.5), this.matEarCrux);
      earCrease.rotation.y = Math.PI / 2;
      earCrease.rotation.z = isLeft ? 0.80 : -0.80;
      earCrease.position.set(isLeft ? -0.018 : 0.018, 0.028, -0.038);
      earGroup.add(earCrease);

      this.headGroup.add(earGroup);
    });

    // ==========================================
    // 6. CLEAN HUMAN NECK (TUCKED CLEANLY UNDER SUBMENTAL JAW)
    // ==========================================
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.155, 0.185, 0.25, 24), this.matSkin);
    neck.position.set(0, -0.37, -0.045);
    this.headGroup.add(neck);

    const collarRing = new THREE.Mesh(new THREE.TorusGeometry(0.185, 0.028, 16, 32), this.matChassis);
    collarRing.rotation.x = Math.PI / 2;
    collarRing.position.set(0, -0.49, -0.025);
    this.headGroup.add(collarRing);
    if (this.cyberElements) this.cyberElements.push(collarRing);

    // Nose anchor handle for dynamic facial references (sculpted seamlessly onto headMesh)
    const noseGroup = new THREE.Group();
    noseGroup.position.set(0, 0.028, 0.418);
    this.faceNose = noseGroup;
    this.headGroup.add(noseGroup);

    // ==========================================
    // 8. PHOTOREALISTIC EYES SEATED INSIDE ORBITAL SOCKETS
    // ==========================================
    this.leftEye = this.createHumanoidEye(-0.145);
    this.rightEye = this.createHumanoidEye(0.145);
    this.headGroup.add(this.leftEye);
    this.headGroup.add(this.rightEye);

    // ==========================================
    // 9. GROOMED NATURAL HAIR-STRAND MASCULINE EYEBROWS
    // ==========================================
    this.leftBrow = this.createEyebrow(-0.145, true);
    this.rightBrow = this.createEyebrow(0.145, false);
    this.headGroup.add(this.leftBrow);
    this.headGroup.add(this.rightBrow);

    // ==========================================
    // 10. SCULPTED CURVED LIPS, RECESSED DENTAL ARCH & REAL ORAL SOCKET
    // ==========================================
    const mouthRoot = new THREE.Group();
    mouthRoot.position.set(0, -0.152, 0.365);

    // 10a. Recessed Dark Oral Cavity Cup (Strictly deep behind closed lips, never visible at rest)
    const oralBackdrop = new THREE.Mesh(
      new THREE.SphereGeometry(0.052, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.5),
      this.matOralCavity
    );
    oralBackdrop.rotation.x = Math.PI / 2;
    oralBackdrop.scale.set(0.95, 0.32, 0.42);
    oralBackdrop.position.set(0, 0, -0.016);
    mouthRoot.add(oralBackdrop);

    // 10b. Recessed Upper Dental Arch (Tucked strictly behind closed lips, visible when speaking/smiling wide)
    const upperTeethGroup = new THREE.Group();
    const upperTeethSpecs = [
      { x: -0.006, y: 0.004, z: -0.003, w: 0.010, h: 0.011, d: 0.007, rotY: 0.05 },
      { x: 0.006, y: 0.004, z: -0.003, w: 0.010, h: 0.011, d: 0.007, rotY: -0.05 },
      { x: -0.017, y: 0.004, z: -0.005, w: 0.009, h: 0.010, d: 0.007, rotY: 0.18 },
      { x: 0.017, y: 0.004, z: -0.005, w: 0.009, h: 0.010, d: 0.007, rotY: -0.18 },
      { x: -0.028, y: 0.003, z: -0.008, w: 0.008, h: 0.010, d: 0.007, rotY: 0.34 },
      { x: 0.028, y: 0.003, z: -0.008, w: 0.008, h: 0.010, d: 0.007, rotY: -0.34 }
    ];
    upperTeethSpecs.forEach((t) => {
      const tooth = new THREE.Mesh(new THREE.BoxGeometry(t.w, t.h, t.d), this.matTeeth);
      tooth.position.set(t.x, t.y, t.z);
      tooth.rotation.y = t.rotY;
      upperTeethGroup.add(tooth);
    });
    this.upperTeeth = upperTeethGroup;
    mouthRoot.add(upperTeethGroup);

    // 10c. Muscular Tongue tucked deeply inside oral pocket
    const tongueGroup = new THREE.Group();
    tongueGroup.position.set(0, -0.009, -0.018);
    const tongueBodyGeo = new THREE.SphereGeometry(0.022, 14, 12);
    tongueBodyGeo.scale(1.10, 0.35, 1.15);
    tongueGroup.add(new THREE.Mesh(tongueBodyGeo, this.matTongue));
    this.tongue = tongueGroup;
    mouthRoot.add(tongueGroup);

    // 10d. Articulated Lower Mouth / Jaw & Natural Closed Lower Lip (Soft masculine smile)
    const lowerMouthGroup = new THREE.Group();
    lowerMouthGroup.position.set(0, 0, 0);

    const lowerTeethGroup = new THREE.Group();
    [-0.005, 0.005, -0.015, 0.015].forEach((tx, idx) => {
      const tooth = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.009, 0.006), this.matTeeth);
      tooth.position.set(tx, -0.005, -0.004 - Math.floor(idx / 2) * 0.002);
      lowerTeethGroup.add(tooth);
    });
    lowerMouthGroup.add(lowerTeethGroup);
    this.lowerTeeth = lowerTeethGroup;

    const lowerLipGroup = new THREE.Group();
    const lowerLipGeo = this._buildTaperedRibbon(
      [
        [-0.062, 0.0055, -0.005],
        [-0.028, -0.0055, 0.017],
        [0.0, -0.0085, 0.022],
        [0.028, -0.0055, 0.017],
        [0.062, 0.0055, -0.005]
      ],
      0.0032, 0.0112, 0.0032, 1.36, 18, 8
    );
    lowerLipGroup.add(new THREE.Mesh(lowerLipGeo, this.matLips));
    lowerMouthGroup.add(lowerLipGroup);
    this.lowerLip = lowerLipGroup;
    this.lowerMouth = lowerMouthGroup;
    mouthRoot.add(lowerMouthGroup);

    // 10e. Sculpted Cupid's Bow Upper Lip Meeting Lower Lip Cleanly with Subtle Friendly Smile
    const upperLipGroup = new THREE.Group();
    upperLipGroup.position.set(0, 0, 0);
    const upperLipGeo = this._buildTaperedRibbon(
      [
        [-0.064, 0.0055, -0.005],
        [-0.026, 0.009, 0.018],
        [-0.009, 0.012, 0.022],
        [0.0, 0.007, 0.023],
        [0.009, 0.012, 0.022],
        [0.026, 0.009, 0.018],
        [0.064, 0.0055, -0.005]
      ],
      0.0032, 0.0095, 0.0032, 1.45, 22, 8
    );
    upperLipGroup.add(new THREE.Mesh(upperLipGeo, this.matLips));
    this.upperLip = upperLipGroup;
    mouthRoot.add(upperLipGroup);

    // Subtle oral commissure contours aligned seamlessly with lifted mouth corners
    [-0.063, 0.063].forEach((mx) => {
      const corner = new THREE.Mesh(new THREE.SphereGeometry(0.0020, 8, 8), this.matSkinShadow);
      corner.position.set(mx, 0.0055, -0.007);
      mouthRoot.add(corner);
    });

    this.faceLips = mouthRoot;
    this.headGroup.add(mouthRoot);

    // 11. Clean-shaven face
    this.beardGroup = new THREE.Group();
    this.beardGroup.name = "humanoidBeard";
    this.headGroup.add(this.beardGroup);

    this.robotGroup.add(this.headGroup);
  }

  buildHumanoidBeard() {
    const beardGroup = new THREE.Group();
    beardGroup.name = "humanoidBeard";
    this.beardGroup = beardGroup;
    return beardGroup;
  }

  createHumanoidEye(xPos) {
    const isLeft = xPos < 0;
    const eyeGroup = new THREE.Group();
    // Seated cleanly deep inside the sculpted orbital sockets!
    eyeGroup.position.set(xPos, 0.096, 0.340);

    // ── 1. ANATOMICAL WHITE EYEBALL SCLERA GLOBE (Flattened front pole z=+0.0454 so iris+pupil are 100% clear) ──
    const eyeball = new THREE.Mesh(new THREE.SphereGeometry(0.054, 36, 28), this.matSclera);
    eyeball.scale.set(1.0, 1.0, 0.84);
    eyeGroup.add(eyeball);

    // Subtle moist inner caruncle tear duct tucked gently in medial corner
    const caruncle = new THREE.Mesh(new THREE.SphereGeometry(0.0082, 10, 10), this.matCaruncle);
    caruncle.scale.set(1.2, 0.75, 0.8);
    caruncle.position.set(isLeft ? 0.044 : -0.044, -0.004, 0.030);
    eyeGroup.add(caruncle);

    // ── 2. REALISTIC LAYERED IRIS & PUPIL GAZE ASSEMBLY (Strictly IN FRONT of sclera +0.0454) ──
    const gazeGroup = new THREE.Group();
    gazeGroup.position.set(0, 0, 0);
    eyeGroup.add(gazeGroup);

    const irisHolder = new THREE.Group();
    irisHolder.position.set(0, 0, 0.0472);
    gazeGroup.add(irisHolder);

    const limbalRing = new THREE.Mesh(new THREE.TorusGeometry(0.0255, 0.0022, 12, 36), this.matIrisRing);
    limbalRing.position.set(0, 0, 0.0005);
    irisHolder.add(limbalRing);

    const irisDisk = new THREE.Mesh(new THREE.CircleGeometry(0.025, 42), this.matHumanIris);
    irisDisk.position.set(0, 0, 0.0012);
    irisHolder.add(irisDisk);

    const collarette = new THREE.Mesh(new THREE.TorusGeometry(0.0135, 0.0012, 10, 30), this.matHumanIrisCollarette);
    collarette.position.set(0, 0, 0.0018);
    irisHolder.add(collarette);

    const pupilObsidian = new THREE.Mesh(new THREE.CircleGeometry(0.0108, 32), new THREE.MeshBasicMaterial({ color: 0x030406 }));
    pupilObsidian.position.set(0, 0, 0.0024);
    irisHolder.add(pupilObsidian);

    // Sharp natural catchlights on crystal cornea surface (bright expressive sparkle)
    const catchlight1 = new THREE.Mesh(
      new THREE.SphereGeometry(0.0032, 10, 10),
      new THREE.MeshBasicMaterial({ color: 0xffffff })
    );
    catchlight1.position.set(0.0072, 0.0078, 0.0046);
    irisHolder.add(catchlight1);

    const catchlight2 = new THREE.Mesh(
      new THREE.SphereGeometry(0.0017, 8, 8),
      new THREE.MeshBasicMaterial({ color: 0xeaf4ff })
    );
    catchlight2.position.set(-0.0062, -0.0062, 0.0038);
    irisHolder.add(catchlight2);

    // ── 3. GLOSSY CONVEX CORNEA DOME ──────────────────────────────────────
    const cornea = new THREE.Mesh(
      new THREE.SphereGeometry(0.0550, 28, 20, 0, Math.PI * 2, 0, Math.PI * 0.36),
      new THREE.MeshPhysicalMaterial({
        color: 0xffffff,
        roughness: 0.03,
        metalness: 0.0,
        clearcoat: 1.0,
        clearcoatRoughness: 0.02,
        transparent: true,
        opacity: 0.08
      })
    );
    cornea.rotation.x = Math.PI / 2;
    eyeGroup.add(cornea);

    // ── 4. SCULPTED WRAPPING UPPER & LOWER EYELIDS (Clean bright alert expression, zero eye bags) ──
    const upperLidGeo = new THREE.SphereGeometry(0.0562, 30, 18, 0, Math.PI * 2, 0, Math.PI * 0.47);
    const eyelid = new THREE.Mesh(upperLidGeo, this.matSkin);
    eyelid.rotation.x = -0.26; // Bright alert eyelid draping lightly across top ~10% of iris
    eyeGroup.add(eyelid);

    const buildLashArc = (pts, rad) => this._buildTaperedRibbon(pts, rad * 0.45, rad, rad * 0.40, 1.25, 14, 6);

    const upperLidRim = new THREE.Mesh(
      this._buildTaperedRibbon(
        [
          [isLeft ? 0.044 : -0.044, -0.001, 0.034],
          [isLeft ? 0.022 : -0.022, 0.0145, 0.051],
          [0.0, 0.0185, 0.0545],
          [isLeft ? -0.024 : 0.024, 0.0145, 0.050],
          [isLeft ? -0.046 : 0.046, 0.002, 0.032]
        ],
        0.0024, 0.0036, 0.0022, 1.25, 16, 6
      ),
      this.matSkin
    );
    eyeGroup.add(upperLidRim);

    const upperLashLine = new THREE.Mesh(
      buildLashArc(
        [
          [isLeft ? 0.042 : -0.042, -0.001, 0.036],
          [isLeft ? 0.020 : -0.020, 0.013, 0.0525],
          [0.0, 0.0165, 0.0558],
          [isLeft ? -0.022 : 0.022, 0.013, 0.0515],
          [isLeft ? -0.045 : 0.045, 0.002, 0.034]
        ],
        0.0022
      ),
      this.matEyelash
    );
    eyeGroup.add(upperLashLine);

    // Flush slim lower eyelid margin (tucked tight to sclera without protruding under-eye bags)
    const lowerLidCap = new THREE.Mesh(
      new THREE.SphereGeometry(0.0542, 26, 10, 0, Math.PI * 2, Math.PI * 0.57, Math.PI * 0.13),
      this.matSkin
    );
    lowerLidCap.scale.set(1.0, 1.0, 0.88);
    lowerLidCap.rotation.x = 0.02;
    eyeGroup.add(lowerLidCap);

    const lowerLidRim = new THREE.Mesh(
      this._buildTaperedRibbon(
        [
          [isLeft ? 0.042 : -0.042, -0.002, 0.035],
          [isLeft ? 0.018 : -0.018, -0.010, 0.049],
          [0.0, -0.0115, 0.0518],
          [isLeft ? -0.021 : 0.021, -0.0095, 0.0485],
          [isLeft ? -0.043 : 0.043, -0.001, 0.033]
        ],
        0.0018, 0.0026, 0.0016, 1.15, 14, 6
      ),
      this.matSkin
    );
    eyeGroup.add(lowerLidRim);

    // ── 5. DELICATE CORNEA CATCHLIGHT (Ultra-low intensity so skin keeps natural warm tone) ──
    const eyeLight = new THREE.PointLight(0xfff6ed, 0.015, 0.6);
    eyeLight.position.set(0, 0.02, 0.14);
    eyeGroup.add(eyeLight);

    if (isLeft) this.leftEyeLight = eyeLight;
    else this.rightEyeLight = eyeLight;

    eyeGroup.userData = {
      eyelid: eyelid,
      gazeGroup: irisHolder,
      pupil: gazeGroup,
      pupilCore: pupilObsidian,
      irisDisk: irisDisk,
      collarette: collarette,
      catchlight1: catchlight1,
      catchlight2: catchlight2
    };

    return eyeGroup;
  }

  createEyebrow(xPos, isLeft) {
    const brow = new THREE.Group();
    brow.position.set(xPos, 0.172, 0.398);

    // Natural Sculpted Hair-Strand Masculine Eyebrow conforming along brow arch
    const sign = isLeft ? 1 : -1;
    const mainBrowGeo = this._buildTaperedRibbon(
      [
        [sign * 0.062, -0.006, 0.014],
        [sign * 0.024, 0.005, 0.016],
        [-sign * 0.018, 0.007, 0.006],
        [-sign * 0.064, -0.009, -0.022]
      ],
      0.0085, 0.0075, 0.0022, 1.15, 16, 7
    );
    brow.add(new THREE.Mesh(mainBrowGeo, this.matEyebrow));

    const highlightBrowGeo = this._buildTaperedRibbon(
      [
        [sign * 0.056, -0.002, 0.016],
        [sign * 0.016, 0.007, 0.017],
        [-sign * 0.026, 0.006, 0.006],
        [-sign * 0.058, -0.006, -0.018]
      ],
      0.006, 0.0055, 0.0018, 1.1, 14, 6
    );
    brow.add(new THREE.Mesh(highlightBrowGeo, this.matHairDeep));

    return brow;
  }

  buildHumanoidTorso() {
    this.torsoGroup = new THREE.Group();
    this.torsoGroup.position.set(0, 0.15, 0);

    // Bare skin and muscle group (culled when wearing covered clothing)
    this.torsoSkinGroup = new THREE.Group();
    this.torsoSkinGroup.name = "torsoSkinGroup";
    this.torsoGroup.add(this.torsoSkinGroup);

    // ==========================================
    // 1. SLIM HANDSOME GUY TORSO FOUNDATION (RIBCAGE & SPINE)
    // ==========================================
    // Slim athletic human ribcage foundation
    const ribcageGeo = new THREE.SphereGeometry(0.23, 24, 24);
    ribcageGeo.scale(1.02, 1.08, 0.68);
    const ribcage = new THREE.Mesh(ribcageGeo, this.matSkin);
    ribcage.position.set(0, 0.08, 0.02);
    this.torsoSkinGroup.add(ribcage);

    // Latissimus dorsi (Slim natural athletic back taper)
    [-0.15, 0.15].forEach((lx) => {
      const isLeft = lx < 0;
      const latGeo = new THREE.SphereGeometry(0.11, 16, 16);
      latGeo.scale(0.75, 1.30, 0.55);
      const lat = new THREE.Mesh(latGeo, this.matSkin);
      lat.position.set(lx, 0.07, -0.05);
      lat.rotation.z = isLeft ? -0.18 : 0.18;
      lat.rotation.y = isLeft ? 0.12 : -0.12;
      this.torsoSkinGroup.add(lat);
    });

    // Serratus anterior muscle digitations (Slim athletic ribs)
    [-0.15, 0.15].forEach((sx) => {
      const isLeft = sx < 0;
      [0.05, -0.02, -0.09].forEach((sy, idx) => {
        const serratus = new THREE.Mesh(new THREE.BoxGeometry(0.032 - idx * 0.003, 0.022, 0.08), this.matSkin);
        serratus.position.set(sx, sy, 0.05);
        serratus.rotation.z = isLeft ? -0.18 : 0.18;
        this.torsoSkinGroup.add(serratus);
      });
    });

    // Muscular spinal column along the back
    const spineColumn = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.028, 0.54, 16), this.matSkinShadow);
    spineColumn.position.set(0, 0.02, -0.085);
    this.torsoSkinGroup.add(spineColumn);

    // Erector spinae muscular ridges flanking spine
    [-0.045, 0.045].forEach((ex) => {
      const erector = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.022, 0.50, 14), this.matSkin);
      erector.position.set(ex, 0.02, -0.080);
      this.torsoSkinGroup.add(erector);
    });

    // ==========================================
    // 2. SLIM HANDSOME COLLARBONES & NATURAL SHOULDERS
    // ==========================================
    // Suprasternal jugular notch depression at throat base
    const jugularNotch = new THREE.Mesh(new THREE.SphereGeometry(0.024, 12, 12), this.matSkinShadow);
    jugularNotch.scale.set(1.3, 0.75, 0.55);
    jugularNotch.position.set(0, 0.275, 0.105);
    this.torsoSkinGroup.add(jugularNotch);

    // Left and Right Clavicles (Slim, elegant collarbones)
    [-0.11, 0.11].forEach((cx) => {
      const isLeft = cx < 0;
      const clavicle = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.010, 0.17, 16), this.matSkin);
      clavicle.rotation.z = isLeft ? 1.48 : -1.48;
      clavicle.rotation.y = isLeft ? -0.16 : 0.16;
      clavicle.rotation.x = -0.08;
      clavicle.position.set(cx, 0.27, 0.085);
      this.torsoSkinGroup.add(clavicle);
    });

    // Trapezius muscle slope connecting neck base to shoulder acromion
    [-0.13, 0.13].forEach((tx) => {
      const isLeft = tx < 0;
      const trap = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.08, 0.12), this.matSkin);
      trap.position.set(tx, 0.25, -0.02);
      trap.rotation.z = isLeft ? -0.28 : 0.28;
      this.torsoSkinGroup.add(trap);
    });

    // Acromion process & lateral shoulder contour connecting to deltoid
    [-0.22, 0.22].forEach((ax) => {
      const isLeft = ax < 0;
      const acromion = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.07, 0.11), this.matSkin);
      acromion.position.set(ax, 0.26, 0.01);
      acromion.rotation.z = isLeft ? -0.12 : 0.12;
      this.torsoSkinGroup.add(acromion);
    });

    // ==========================================
    // 3. SLIM ATHLETIC PECTORAL CHEST
    // ==========================================
    [-0.10, 0.10].forEach((px) => {
      const isLeft = px < 0;
      const pecGroup = new THREE.Group();
      pecGroup.position.set(px, 0.11, 0.095);

      // Main Pectoral Muscle Slab (Slim natural athletic contour)
      const pecGeo = new THREE.SphereGeometry(0.105, 18, 18);
      pecGeo.scale(1.10, 0.78, 0.40);
      const pec = new THREE.Mesh(pecGeo, this.matSkin);
      pec.rotation.z = isLeft ? -0.06 : 0.06;
      pec.rotation.y = isLeft ? 0.06 : -0.06;
      pecGroup.add(pec);

      // Defined Upper Clavicular Pectoral Head
      const pecUpper = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.055, 0.04), this.matSkin);
      pecUpper.position.set(isLeft ? 0.012 : -0.012, 0.045, 0.012);
      pecUpper.rotation.z = isLeft ? 0.08 : -0.08;
      pecGroup.add(pecUpper);

      // Defined Lower Pectoral Inframammary Fold
      const pecLower = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.028, 0.035), this.matSkinShadow);
      pecLower.position.set(0, -0.05, 0.010);
      pecGroup.add(pecLower);

      // Subtle male areola
      const areola = new THREE.Mesh(new THREE.CircleGeometry(0.010, 14), this.matAreola);
      areola.position.set(isLeft ? -0.024 : 0.024, -0.010, 0.058);
      pecGroup.add(areola);

      this.torsoSkinGroup.add(pecGroup);
    });

    // ==========================================
    // 4. QUANTUM ARC REACTOR CORE (FLUSH EMBEDDED IN STERNUM)
    // ==========================================
    const coreGroup = new THREE.Group();
    coreGroup.position.set(0, 0.105, 0.112);

    // Polished Chrome Bezel Framing Core
    const coreBezel = new THREE.Mesh(new THREE.TorusGeometry(0.056, 0.010, 16, 32), this.matChrome);
    coreGroup.add(coreBezel);

    // Stepped Inner Titanium Ring
    const coreInnerRing = new THREE.Mesh(new THREE.TorusGeometry(0.044, 0.006, 12, 24), this.matChassis);
    coreGroup.add(coreInnerRing);

    // Glowing Neon Emitter Core
    this.coreMesh = new THREE.Mesh(new THREE.CircleGeometry(0.042, 32), this.matAccent);
    this.coreMesh.position.set(0, 0, 0.005);
    coreGroup.add(this.coreMesh);

    // Sternal cleft furrow extending above and below reactor
    const sternalFurrow = new THREE.Mesh(new THREE.BoxGeometry(0.010, 0.22, 0.012), this.matSkinShadow);
    sternalFurrow.position.set(0, 0.105, 0.105);
    this.torsoSkinGroup.add(sternalFurrow);

    this.torsoGroup.add(coreGroup);
    if (this.cyberElements) this.cyberElements.push(coreGroup);

    // ==========================================
    // 5. SLIM ATHLETIC 6-PACK ABS & LINEA ALBA
    // ==========================================
    // Linea alba (Vertical central tendon depression)
    const lineaAlba = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.22, 0.016), this.matSkinShadow);
    lineaAlba.position.set(0, -0.075, 0.092);
    this.torsoSkinGroup.add(lineaAlba);

    // 3 Tiers of Paired Abdominal Muscle Packs
    const abTiers = [
      { y: 0.005, w: 0.068, h: 0.052, d: 0.028, z: 0.092 },  // Upper Abs
      { y: -0.065, w: 0.070, h: 0.054, d: 0.030, z: 0.088 }, // Mid Abs
      { y: -0.135, w: 0.064, h: 0.056, d: 0.026, z: 0.080 }  // Lower Abs
    ];

    abTiers.forEach((t) => {
      [-0.042, 0.042].forEach((ax) => {
        const isLeft = ax < 0;
        const abMesh = new THREE.Mesh(new THREE.BoxGeometry(t.w, t.h, t.d), this.matSkin);
        abMesh.position.set(ax, t.y, t.z);
        abMesh.rotation.z = isLeft ? -0.03 : 0.03;
        abMesh.rotation.y = isLeft ? 0.06 : -0.06;
        this.torsoSkinGroup.add(abMesh);
      });

      // Horizontal tendinous intersection groove
      const groove = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.007, 0.012), this.matSkinShadow);
      groove.position.set(0, t.y - t.h / 2, t.z + 0.006);
      this.torsoSkinGroup.add(groove);
    });

    // Anatomical Umbilicus (Navel / Belly Button)
    const navel = new THREE.Mesh(new THREE.SphereGeometry(0.009, 10, 10), this.matSkinShadow);
    navel.scale.set(1.0, 1.3, 0.55);
    navel.position.set(0, -0.095, 0.092);
    this.torsoSkinGroup.add(navel);

    // ==========================================
    // 6. SLIM EXTERNAL OBLIQUES & V-CUT
    // ==========================================
    [-0.125, 0.125].forEach((ox) => {
      const isLeft = ox < 0;
      const obliqueGeo = new THREE.SphereGeometry(0.080, 14, 14);
      obliqueGeo.scale(0.75, 1.5, 0.58);
      const oblique = new THREE.Mesh(obliqueGeo, this.matSkin);
      oblique.position.set(ox, -0.095, 0.035);
      oblique.rotation.z = isLeft ? 0.16 : -0.16;
      this.torsoSkinGroup.add(oblique);

      // Lateral Iliac Crest & Waist-Down Flank Sculpt (eliminates waist-to-hip side pinch/gap)
      const iliacGeo = new THREE.SphereGeometry(0.092, 14, 14);
      iliacGeo.scale(0.78, 1.42, 1.08);
      const iliacFlank = new THREE.Mesh(iliacGeo, this.matSkin);
      iliacFlank.position.set(isLeft ? -0.142 : 0.142, -0.195, 0.015);
      this.torsoSkinGroup.add(iliacFlank);
    });

    // Athletic Inguinal Crease (V-Cut lines tapering down to groin)
    [-0.070, 0.070].forEach((ix) => {
      const isLeft = ix < 0;
      const vCut = new THREE.Mesh(new THREE.BoxGeometry(0.080, 0.010, 0.012), this.matSkinShadow);
      vCut.position.set(ix, -0.18, 0.070);
      vCut.rotation.z = isLeft ? 0.50 : -0.50;
      vCut.rotation.y = isLeft ? 0.10 : -0.10;
      this.torsoSkinGroup.add(vCut);
    });

    // ==========================================
    // 7. SLIM ANATOMICAL PELVIS & GLUTEAL CONTOURS
    // ==========================================
    // Pelvic basin in matSkin (generous lateral waist-down wrap)
    const pelvisGeo = new THREE.SphereGeometry(0.20, 20, 20);
    pelvisGeo.scale(1.02, 0.72, 0.72);
    const pelvis = new THREE.Mesh(pelvisGeo, this.matSkin);
    pelvis.position.set(0, -0.225, 0.02);
    this.torsoSkinGroup.add(pelvis);

    const skinWaistWrapGeo = new THREE.CylinderGeometry(0.184, 0.194, 0.19, 22);
    skinWaistWrapGeo.scale(1.06, 1.0, 0.68);
    const skinWaistWrap = new THREE.Mesh(skinWaistWrapGeo, this.matSkin);
    skinWaistWrap.position.set(0, -0.225, 0.018);
    this.torsoSkinGroup.add(skinWaistWrap);

    // Left and Right Gluteal Musculature at the back
    [-0.09, 0.09].forEach((gx) => {
      const gluteGeo = new THREE.SphereGeometry(0.105, 14, 14);
      gluteGeo.scale(0.95, 1.10, 0.90);
      const glute = new THREE.Mesh(gluteGeo, this.matSkin);
      glute.position.set(gx, -0.22, -0.065);
      this.torsoSkinGroup.add(glute);
    });

    // Dual Pelvic Hip Ball Sockets interfacing with legs
    [-0.13, 0.13].forEach((px) => {
      const hipSocket = new THREE.Mesh(new THREE.SphereGeometry(0.076, 16, 16), this.matSkin);
      hipSocket.position.set(px, -0.265, 0.02);
      this.torsoSkinGroup.add(hipSocket);
    });

    // ==========================================
    // 8. CONTINUOUS ANATOMICAL TRUNK CORE & HIP BRIDGE (IN torsoSkinGroup FOR CLEAN OUTFIT CULLING)
    // ==========================================
    // Oval-proportioned bare trunk core hidden automatically when clothed so skin never pokes through outfits
    const trunkCoreGeo = new THREE.CylinderGeometry(0.175, 0.165, 0.46, 20);
    trunkCoreGeo.scale(1.0, 1.0, 0.56);
    const trunkCore = new THREE.Mesh(trunkCoreGeo, this.matSkin);
    trunkCore.position.set(0, -0.085, 0.01);
    this.torsoSkinGroup.add(trunkCore);

    // Anatomical Pelvic Basin Saddle in natural skin (Continuous groin, seat & hip bridge when bare)
    const pelvicBridgeGeo = new THREE.CylinderGeometry(0.18, 0.185, 0.18, 20);
    pelvicBridgeGeo.scale(1.04, 1.0, 0.64);
    const pelvicBridge = new THREE.Mesh(pelvicBridgeGeo, this.matSkin);
    pelvicBridge.position.set(0, -0.23, 0.02);
    this.torsoSkinGroup.add(pelvicBridge);

    // Continuous Left & Right Hip Ball Collars in natural skin (Seamlessly interface torso directly into leg thighs)
    [-0.13, 0.13].forEach((hx) => {
      const hipCollar = new THREE.Mesh(new THREE.SphereGeometry(0.088, 16, 16), this.matSkin);
      hipCollar.position.set(hx, -0.26, 0.02);
      this.torsoSkinGroup.add(hipCollar);
    });

    this.robotGroup.add(this.torsoGroup);
  }

  buildHumanoidArmsAndHands() {
    this.leftArm = this.createHumanoidArm(-0.27, "left");
    this.rightArm = this.createHumanoidArm(0.27, "right");
    this.torsoGroup.add(this.leftArm.group);
    this.torsoGroup.add(this.rightArm.group);
  }

  createHumanoidArm(shoulderX, side) {
    const isLeft = side === "left";
    const armGroup = new THREE.Group();
    armGroup.position.set(shoulderX, 0.24, 0.01);

    // 1. SLIM NATURAL HUMAN DELTOID (SHOULDER CAP)
    const deltoidGroup = new THREE.Group();
    deltoidGroup.position.set(isLeft ? -0.015 : 0.015, 0.02, 0);

    const deltoidGeo = new THREE.SphereGeometry(0.095, 18, 18);
    deltoidGeo.scale(1.02, 1.18, 0.98);
    const deltoid = new THREE.Mesh(deltoidGeo, this.matSkin);
    deltoidGroup.add(deltoid);

    // Subtle cybernetic biometric seam line tracing deltoid contour
    const deltoidSeam = new THREE.Mesh(new THREE.TorusGeometry(0.080, 0.004, 12, 24, Math.PI), this.matAccent);
    deltoidSeam.rotation.y = isLeft ? -0.4 : 0.4;
    deltoidSeam.position.set(0, -0.045, 0.02);
    deltoidGroup.add(deltoidSeam);
    if (this.cyberElements) this.cyberElements.push(deltoidSeam);

    armGroup.add(deltoidGroup);

    // 2. UPPER ARM (SLIM ATHLETIC BICEPS & TRICEPS) — initialized in resting idle pose (zero startup snap)
    const upperArm = new THREE.Group();
    upperArm.position.set(isLeft ? -0.018 : 0.018, -0.04, 0);
    upperArm.rotation.x = 0.25;
    upperArm.rotation.z = isLeft ? -0.14 : 0.14;
    armGroup.add(upperArm);

    // Bare Upper Arm Skin Group (culled when wearing covered outfit)
    const upperSkinGroup = new THREE.Group();
    upperSkinGroup.name = "upperSkinGroup";
    upperArm.add(upperSkinGroup);

    // Upper arm structural humeral core
    const humerus = new THREE.Mesh(new THREE.CylinderGeometry(0.046, 0.042, 0.28, 16), this.matSkin);
    humerus.position.set(0, -0.14, 0);
    upperSkinGroup.add(humerus);

    // Biceps Brachii: Slim athletic bicep
    const bicepGeo = new THREE.SphereGeometry(0.054, 14, 14);
    bicepGeo.scale(0.85, 1.30, 0.75);
    const bicep = new THREE.Mesh(bicepGeo, this.matSkin);
    bicep.position.set(isLeft ? 0.006 : -0.006, -0.13, 0.022);
    upperSkinGroup.add(bicep);

    // Triceps Brachii: Slim athletic tricep contour
    const tricepGeo = new THREE.SphereGeometry(0.056, 14, 14);
    tricepGeo.scale(0.90, 1.35, 0.78);
    const tricep = new THREE.Mesh(tricepGeo, this.matSkin);
    tricep.position.set(isLeft ? -0.006 : 0.006, -0.13, -0.022);
    upperSkinGroup.add(tricep);

    // 3. ELBOW JOINT
    const elbow = new THREE.Group();
    elbow.position.set(0, -0.28, 0);
    upperArm.add(elbow);

    const olecranon = new THREE.Mesh(new THREE.SphereGeometry(0.044, 14, 14), this.matSkin);
    olecranon.position.set(0, 0, -0.010);
    upperSkinGroup.add(olecranon);

    const elbowHinge = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.08, 14), this.matSkin);
    elbowHinge.rotation.z = Math.PI / 2;
    upperSkinGroup.add(elbowHinge);

    // 4. FOREARM (SLIM HANDSOME GUY FOREARM) — initialized at resting idle angle
    const forearm = new THREE.Group();
    forearm.rotation.x = -1.05;
    forearm.rotation.y = 0.0;
    elbow.add(forearm);

    // Bare Forearm Skin Group (culled when wearing covered outfit)
    const foreSkinGroup = new THREE.Group();
    foreSkinGroup.name = "foreSkinGroup";
    forearm.add(foreSkinGroup);

    const forearmGeo = new THREE.CylinderGeometry(0.046, 0.036, 0.25, 18);
    forearmGeo.scale(1.05, 1.0, 0.86);
    const forearmMesh = new THREE.Mesh(forearmGeo, this.matSkin);
    forearmMesh.position.set(0, -0.12, 0);
    foreSkinGroup.add(forearmMesh);

    // Brachioradialis muscle sweep
    const brachioGeo = new THREE.SphereGeometry(0.042, 12, 12);
    brachioGeo.scale(0.80, 1.40, 0.82);
    const brachioradialis = new THREE.Mesh(brachioGeo, this.matSkin);
    brachioradialis.position.set(isLeft ? -0.025 : 0.025, -0.075, 0.012);
    foreSkinGroup.add(brachioradialis);

    // Cybernetic conduit tracing forearm
    const armConduit = new THREE.Mesh(new THREE.BoxGeometry(0.006, 0.18, 0.006), this.matAccent);
    armConduit.position.set(isLeft ? 0.032 : -0.032, -0.12, 0.022);
    forearm.add(armConduit);
    if (this.cyberElements) this.cyberElements.push(armConduit);

    // 5. WRIST JOINT
    const wrist = new THREE.Group();
    wrist.position.set(0, -0.25, 0);
    forearm.add(wrist);

    const wristMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.033, 0.035, 14), this.matSkin);
    foreSkinGroup.add(wristMesh);

    [-0.032, 0.032].forEach((wx) => {
      const styloid = new THREE.Mesh(new THREE.SphereGeometry(0.008, 8, 8), this.matSkin);
      styloid.position.set(wx, 0, 0);
      foreSkinGroup.add(styloid);
    });

    // 6. CLEAR 5-DIGIT ARTICULATED HUMAN HAND — initialized at resting idle angle
    const hand = this.createHumanoidHand(side);
    hand.position.set(0, -0.045, 0);
    hand.rotation.x = -0.25;
    hand.rotation.y = isLeft ? 0.40 : -0.40;
    wrist.add(hand);

    return {
      group: armGroup,
      deltoidGroup: deltoidGroup,
      upperArm: upperArm,
      elbow: elbow,
      forearm: forearm,
      wrist: wrist,
      hand: hand,
      side: side,
      upperSkinGroup: upperSkinGroup,
      foreSkinGroup: foreSkinGroup
    };
  }

  createHumanoidHand(side) {
    const isLeft = side === "left";
    const handGroup = new THREE.Group();

    // 1. Natural Sculpted Human Palm
    // Trapezoidal palm base tapering gracefully from knuckles to wrist
    const palmGeo = new THREE.BoxGeometry(0.108, 0.102, 0.030);
    const palm = new THREE.Mesh(palmGeo, this.matSkin);
    palm.position.set(0, -0.050, 0);
    handGroup.add(palm);

    // Thenar Eminence (fleshy teardrop cushion at the base of the thumb)
    const thenarGeo = new THREE.SphereGeometry(0.028, 14, 14);
    thenarGeo.scale(1.15, 1.45, 0.90);
    const thenar = new THREE.Mesh(thenarGeo, this.matSkin);
    thenar.position.set(isLeft ? 0.038 : -0.038, -0.040, 0.010);
    handGroup.add(thenar);

    // Hypothenar Eminence (elongated muscular mound on outer/ulnar edge of palm)
    const hypothenarGeo = new THREE.SphereGeometry(0.024, 12, 12);
    hypothenarGeo.scale(0.92, 1.50, 0.80);
    const hypothenar = new THREE.Mesh(hypothenarGeo, this.matSkin);
    hypothenar.position.set(isLeft ? -0.038 : 0.038, -0.048, 0.008);
    handGroup.add(hypothenar);

    // Palmar Hollow & Life Line (Thenar Flexion Crease)
    const creaseGeo = new THREE.TorusGeometry(0.036, 0.0018, 8, 16, Math.PI * 0.55);
    const lifeLine = new THREE.Mesh(creaseGeo, this.matSkinShadow);
    lifeLine.position.set(isLeft ? 0.015 : -0.015, -0.044, 0.016);
    lifeLine.rotation.z = isLeft ? 0.45 : -0.45;
    handGroup.add(lifeLine);

    // Palmar Head & Heart Creases (transverse flexure lines across mid palm)
    const midCreaseGeo = new THREE.CylinderGeometry(0.0015, 0.0015, 0.065, 8);
    const midCrease = new THREE.Mesh(midCreaseGeo, this.matSkinShadow);
    midCrease.position.set(0, -0.065, 0.016);
    midCrease.rotation.z = isLeft ? 0.18 : -0.18;
    midCrease.rotation.x = Math.PI / 2;
    handGroup.add(midCrease);

    // Dorsal Extensor Tendons (4 subtle anatomical ridges on back of hand running to knuckles)
    [-0.035, -0.012, 0.012, 0.035].forEach((tx) => {
      const tendonGeo = new THREE.CylinderGeometry(0.0018, 0.0014, 0.090, 8);
      const tendon = new THREE.Mesh(tendonGeo, this.matSkinShadow);
      tendon.position.set(tx * 0.78, -0.048, -0.016);
      tendon.rotation.z = (tx / 0.035) * (isLeft ? -0.06 : 0.06);
      handGroup.add(tendon);
    });

    // 4 Articulated Human Fingers along natural curved knuckle arch
    // Specs for 4 fingers: Index, Middle (longest), Ring, Pinky (shortest, lower set)
    const specs = [
      { name: "index", x: isLeft ? 0.035 : -0.035, len: 0.114, yArch: 0.003, zArch: 0.001, spread: isLeft ? 0.07 : -0.07, r: 0.0105 },
      { name: "middle", x: isLeft ? 0.012 : -0.012, len: 0.126, yArch: 0.008, zArch: 0.003, spread: 0.0, r: 0.0110 },
      { name: "ring", x: isLeft ? -0.012 : 0.012, len: 0.116, yArch: 0.004, zArch: 0.001, spread: isLeft ? -0.04 : 0.04, r: 0.0102 },
      { name: "pinky", x: isLeft ? -0.035 : 0.035, len: 0.092, yArch: -0.006, zArch: -0.003, spread: isLeft ? -0.09 : 0.09, r: 0.0092 }
    ];

    const fingers = [];

    specs.forEach((s, idx) => {
      // 1. Root Group at MCP Knuckle
      const fGroup = new THREE.Group();
      fGroup.position.set(s.x, -0.118 + s.yArch, s.zArch);
      fGroup.rotation.z = s.spread; // Natural resting finger spread / splay

      // Metacarpophalangeal (MCP) Knuckle Prominence
      const mcpKnuckle = new THREE.Mesh(new THREE.SphereGeometry(s.r * 1.15, 14, 14), this.matSkin);
      fGroup.add(mcpKnuckle);

      // Proximal Phalanx (P1)
      const p1Len = s.len * 0.44;
      const p1Geo = new THREE.CylinderGeometry(s.r * 0.92, s.r * 0.84, p1Len, 12);
      const p1 = new THREE.Mesh(p1Geo, this.matSkin);
      p1.position.set(0, -p1Len / 2, 0);
      fGroup.add(p1);

      // Palmar Pad on P1 (volar side +Z)
      const p1PadGeo = new THREE.SphereGeometry(s.r * 0.78, 10, 10);
      p1PadGeo.scale(0.85, 1.8, 0.45);
      const p1Pad = new THREE.Mesh(p1PadGeo, this.matSkin);
      p1Pad.position.set(0, -p1Len / 2, s.r * 0.42);
      fGroup.add(p1Pad);

      // 2. Proximal Interphalangeal (PIP) Joint Group
      const pipGroup = new THREE.Group();
      pipGroup.position.set(0, -p1Len, 0);

      // PIP Knuckle Joint Node
      const pipKnuckle = new THREE.Mesh(new THREE.SphereGeometry(s.r * 0.95, 12, 12), this.matSkin);
      pipGroup.add(pipKnuckle);

      // Volar Flexion Crease at PIP (palmar side +Z)
      const pipCrease = new THREE.Mesh(new THREE.CylinderGeometry(0.0014, 0.0014, s.r * 1.6, 8), this.matSkinShadow);
      pipCrease.position.set(0, 0, s.r * 0.65);
      pipCrease.rotation.z = Math.PI / 2;
      pipGroup.add(pipCrease);

      // Intermediate Phalanx (P2)
      const p2Len = s.len * 0.31;
      const p2Geo = new THREE.CylinderGeometry(s.r * 0.82, s.r * 0.74, p2Len, 12);
      const p2 = new THREE.Mesh(p2Geo, this.matSkin);
      p2.position.set(0, -p2Len / 2, 0);
      pipGroup.add(p2);

      // Palmar Pad on P2 (volar side +Z)
      const p2PadGeo = new THREE.SphereGeometry(s.r * 0.70, 10, 10);
      p2PadGeo.scale(0.82, 1.7, 0.42);
      const p2Pad = new THREE.Mesh(p2PadGeo, this.matSkin);
      p2Pad.position.set(0, -p2Len / 2, s.r * 0.38);
      pipGroup.add(p2Pad);

      // 3. Distal Interphalangeal (DIP) Joint Group
      const dipGroup = new THREE.Group();
      dipGroup.position.set(0, -p2Len, 0);

      // DIP Knuckle Joint Node
      const dipKnuckle = new THREE.Mesh(new THREE.SphereGeometry(s.r * 0.80, 12, 12), this.matSkin);
      dipGroup.add(dipKnuckle);

      // Volar Flexion Crease at DIP (palmar side +Z)
      const dipCrease = new THREE.Mesh(new THREE.CylinderGeometry(0.0012, 0.0012, s.r * 1.4, 8), this.matSkinShadow);
      dipCrease.position.set(0, 0, s.r * 0.55);
      dipCrease.rotation.z = Math.PI / 2;
      dipGroup.add(dipCrease);

      // Distal Phalanx (P3)
      const p3Len = s.len * 0.25;
      const p3Geo = new THREE.CylinderGeometry(s.r * 0.72, s.r * 0.58, p3Len, 12);
      const p3 = new THREE.Mesh(p3Geo, this.matSkin);
      p3.position.set(0, -p3Len / 2, 0);
      dipGroup.add(p3);

      // Natural Human Fingertip Pulp Pad (fleshy tactile pad on palmar side +Z)
      const pulpPadGeo = new THREE.SphereGeometry(s.r * 0.68, 12, 12);
      pulpPadGeo.scale(0.95, 1.35, 0.65);
      const pulpPad = new THREE.Mesh(pulpPadGeo, this.matSkin);
      pulpPad.position.set(0, -p3Len * 0.55, s.r * 0.35);
      dipGroup.add(pulpPad);

      // Rounded Soft Fingertip
      const tipGeo = new THREE.SphereGeometry(s.r * 0.60, 12, 12);
      const tip = new THREE.Mesh(tipGeo, this.matSkin);
      tip.position.set(0, -p3Len, 0);
      dipGroup.add(tip);

      // Natural Human Fingernail on Dorsal Face (-Z side)
      const nailWidth = s.r * 1.25;
      const nailHeight = p3Len * 0.55;
      const nailGeo = new THREE.BoxGeometry(nailWidth, nailHeight, s.r * 0.28);
      const nail = new THREE.Mesh(nailGeo, this.matNails);
      nail.position.set(0, -p3Len * 0.50, -s.r * 0.62);
      nail.rotation.x = -0.06;
      dipGroup.add(nail);

      // Cuticle Line at base of nail
      const cuticle = new THREE.Mesh(new THREE.CylinderGeometry(0.0010, 0.0010, nailWidth * 0.9, 8), this.matSkinShadow);
      cuticle.position.set(0, -p3Len * 0.22, -s.r * 0.65);
      cuticle.rotation.z = Math.PI / 2;
      dipGroup.add(cuticle);

      // Assemble hierarchy: DIP -> PIP -> MCP (fGroup) -> handGroup
      pipGroup.add(dipGroup);
      fGroup.add(pipGroup);
      handGroup.add(fGroup);

      // Store references for hierarchical 3-joint synergy animation
      fGroup.userData = {
        isThumb: false,
        side: side,
        index: idx,
        baseSpread: s.spread,
        pip: pipGroup,
        dip: dipGroup
      };

      fingers.push(fGroup);
    });

    // 5. Naturally Opposable Articulated Human Thumb
    const thumbGroup = new THREE.Group();
    const tx = isLeft ? 0.065 : -0.065;
    thumbGroup.position.set(tx, -0.048, 0.016);
    // Opposed inward toward fingers and tilted forward
    thumbGroup.rotation.z = isLeft ? -0.52 : 0.52;
    thumbGroup.rotation.y = isLeft ? -0.44 : 0.44;
    thumbGroup.rotation.x = 0.22;

    const tr = 0.0135; // Sturdier thumb radius

    // 1st Metacarpophalangeal (MCP) Joint Node
    const tKnuckle = new THREE.Mesh(new THREE.SphereGeometry(tr * 1.15, 14, 14), this.matSkin);
    thumbGroup.add(tKnuckle);

    // Thumb Proximal Phalanx
    const tp1Len = 0.048;
    const tp1Geo = new THREE.CylinderGeometry(tr * 0.95, tr * 0.85, tp1Len, 12);
    const tp1 = new THREE.Mesh(tp1Geo, this.matSkin);
    tp1.position.set(0, -tp1Len / 2, 0);
    thumbGroup.add(tp1);

    // Thumb Interphalangeal (IP) Joint Group
    const thumbIpGroup = new THREE.Group();
    thumbIpGroup.position.set(0, -tp1Len, 0);

    const tipKnuckle = new THREE.Mesh(new THREE.SphereGeometry(tr * 0.90, 12, 12), this.matSkin);
    thumbIpGroup.add(tipKnuckle);

    // Thumb Volar Crease at IP Joint
    const tipCrease = new THREE.Mesh(new THREE.CylinderGeometry(0.0014, 0.0014, tr * 1.6, 8), this.matSkinShadow);
    tipCrease.position.set(0, 0, tr * 0.62);
    tipCrease.rotation.z = Math.PI / 2;
    thumbIpGroup.add(tipCrease);

    // Thumb Distal Phalanx
    const tp2Len = 0.040;
    const tp2Geo = new THREE.CylinderGeometry(tr * 0.82, tr * 0.68, tp2Len, 12);
    const tp2 = new THREE.Mesh(tp2Geo, this.matSkin);
    tp2.position.set(0, -tp2Len / 2, 0);
    thumbIpGroup.add(tp2);

    // Broad Fleshy Palmar Thumb Pulp Pad (volar side +Z)
    const tPadGeo = new THREE.SphereGeometry(tr * 0.78, 12, 12);
    tPadGeo.scale(1.10, 1.45, 0.70);
    const tPad = new THREE.Mesh(tPadGeo, this.matSkin);
    tPad.position.set(0, -tp2Len * 0.55, tr * 0.40);
    thumbIpGroup.add(tPad);

    // Soft Rounded Thumb Tip
    const tTipGeo = new THREE.SphereGeometry(tr * 0.68, 12, 12);
    const tTip = new THREE.Mesh(tTipGeo, this.matSkin);
    tTip.position.set(0, -tp2Len, 0);
    thumbIpGroup.add(tTip);

    // Wide Convex Groomed Thumbnail on Dorsal Face (-Z)
    const tNailWidth = tr * 1.45;
    const tNailHeight = tp2Len * 0.58;
    const tNailGeo = new THREE.BoxGeometry(tNailWidth, tNailHeight, tr * 0.30);
    const tNail = new THREE.Mesh(tNailGeo, this.matNails);
    tNail.position.set(0, -tp2Len * 0.50, -tr * 0.65);
    tNail.rotation.x = -0.06;
    thumbIpGroup.add(tNail);

    // Thumbnail Cuticle
    const tCuticle = new THREE.Mesh(new THREE.CylinderGeometry(0.0012, 0.0012, tNailWidth * 0.9, 8), this.matSkinShadow);
    tCuticle.position.set(0, -tp2Len * 0.20, -tr * 0.68);
    tCuticle.rotation.z = Math.PI / 2;
    thumbIpGroup.add(tCuticle);

    thumbGroup.add(thumbIpGroup);
    handGroup.add(thumbGroup);

    thumbGroup.userData = {
      isThumb: true,
      side: side,
      ip: thumbIpGroup,
      baseRotX: 0.22,
      baseRotY: isLeft ? -0.44 : 0.44,
      baseRotZ: isLeft ? -0.52 : 0.52
    };

    fingers.push(thumbGroup);

    if (isLeft) this.leftFingers = fingers;
    else this.rightFingers = fingers;

    return handGroup;
  }

  // --- TWO REAL ARTICULATED HUMANOID LEGS (SCULPTED QUADRICEPS, PATELLA, CALVES & FEET) ---
  buildHumanoidLegs() {
    this.legsGroup = new THREE.Group();
    this.leftLeg = this.createHumanoidLeg(-0.13, "left");
    this.rightLeg = this.createHumanoidLeg(0.13, "right");
    this.legsGroup.add(this.leftLeg.group);
    this.legsGroup.add(this.rightLeg.group);
    this.robotGroup.add(this.legsGroup);
  }

  createHumanoidLeg(hipX, side) {
    const isLeft = side === "left";
    const legGroup = new THREE.Group();
    // Seated cleanly at y = -0.16 so hips & thighs lock directly into pelvic bridge with ZERO gap
    legGroup.position.set(hipX, -0.16, 0.02);

    // Bare Hip Skin Group
    const hipSkinGroup = new THREE.Group();
    hipSkinGroup.name = "hipSkinGroup";
    legGroup.add(hipSkinGroup);

    // 1. HIP JOINT ASSEMBLY & GREATER TROCHANTER
    const hipSocket = new THREE.Mesh(new THREE.SphereGeometry(0.076, 16, 16), this.matSkin);
    hipSkinGroup.add(hipSocket);

    // Greater trochanter lateral hip prominence
    const trochanter = new THREE.Mesh(new THREE.SphereGeometry(0.052, 14, 14), this.matSkin);
    trochanter.position.set(isLeft ? -0.050 : 0.050, 0.01, 0);
    hipSkinGroup.add(trochanter);

    // 2. THIGH GROUP (GAPLESS CONNECTION TO HIP & KNEE)
    const thighGroup = new THREE.Group();
    legGroup.add(thighGroup);

    // Bare Thigh Skin Group (culled when wearing covered outfit)
    const thighSkinGroup = new THREE.Group();
    thighSkinGroup.name = "thighSkinGroup";
    thighGroup.add(thighSkinGroup);

    // Femur core column in matSkin (height 0.58 centered at -0.22 overlaps up into pelvis & past knee pivot -0.48)
    const femur = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.060, 0.58, 18), this.matSkin);
    femur.position.set(0, -0.22, 0);
    thighSkinGroup.add(femur);

    const thighHipCap = new THREE.Mesh(new THREE.SphereGeometry(0.076, 16, 16), this.matSkin);
    thighHipCap.position.set(0, 0.01, 0);
    thighSkinGroup.add(thighHipCap);

    // Rectus femoris
    const rectusGeo = new THREE.CylinderGeometry(0.038, 0.032, 0.42, 14);
    rectusGeo.scale(1.10, 1.0, 0.70);
    const rectusFemoris = new THREE.Mesh(rectusGeo, this.matSkin);
    rectusFemoris.position.set(0, -0.22, 0.036);
    thighSkinGroup.add(rectusFemoris);

    // Vastus lateralis
    const vastusLatGeo = new THREE.SphereGeometry(0.062, 14, 14);
    vastusLatGeo.scale(0.80, 1.85, 0.82);
    const vastusLateralis = new THREE.Mesh(vastusLatGeo, this.matSkin);
    vastusLateralis.position.set(isLeft ? -0.034 : 0.034, -0.21, 0.012);
    thighSkinGroup.add(vastusLateralis);

    // Vastus medialis teardrop
    const teardropGeo = new THREE.SphereGeometry(0.052, 14, 14);
    teardropGeo.scale(0.85, 1.35, 0.90);
    const vastusMedialis = new THREE.Mesh(teardropGeo, this.matSkin);
    vastusMedialis.position.set(isLeft ? 0.028 : -0.028, -0.34, 0.032);
    thighSkinGroup.add(vastusMedialis);

    // Hamstrings
    const hamstringGeo = new THREE.SphereGeometry(0.060, 14, 14);
    hamstringGeo.scale(0.85, 1.80, 0.90);
    const hamstrings = new THREE.Mesh(hamstringGeo, this.matSkin);
    hamstrings.position.set(0, -0.22, -0.034);
    thighSkinGroup.add(hamstrings);

    // Cybernetic conduit strip
    const thighConduit = new THREE.Mesh(new THREE.BoxGeometry(0.007, 0.30, 0.007), this.matAccent);
    thighConduit.position.set(isLeft ? -0.068 : 0.068, -0.23, 0.01);
    thighGroup.add(thighConduit);
    if (this.cyberElements) this.cyberElements.push(thighConduit);

    // 3. KNEE JOINT ASSEMBLY (MOUNTED ON kneeGroup SO BENDING NEVER CREATES A GAP)
    const kneeGroup = new THREE.Group();
    kneeGroup.position.set(0, -0.48, 0);
    thighGroup.add(kneeGroup);

    const kneeSkinGroup = new THREE.Group();
    kneeSkinGroup.name = "kneeSkinGroup";
    kneeGroup.add(kneeSkinGroup);

    // Knee Hinge Capsule scaled along vertical axis so straight or 90°-bent knee stays completely sealed
    const kneeHingeGeo = new THREE.SphereGeometry(0.064, 18, 18);
    kneeHingeGeo.scale(1.02, 1.22, 1.08);
    const kneeHinge = new THREE.Mesh(kneeHingeGeo, this.matSkin);
    kneeSkinGroup.add(kneeHinge);

    // Sculpted Human Patella (Kneecap)
    const patellaGeo = new THREE.SphereGeometry(0.044, 14, 14);
    patellaGeo.scale(1.0, 1.15, 0.65);
    const patella = new THREE.Mesh(patellaGeo, this.matSkin);
    patella.position.set(0, 0.006, 0.036);
    kneeSkinGroup.add(patella);

    // Patellar Ligament & Popliteal Back-Knee Cushion
    const patellarTendon = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.068, 0.014), this.matSkinShadow);
    patellarTendon.position.set(0, -0.042, 0.035);
    kneeSkinGroup.add(patellarTendon);

    const poplitealFossa = new THREE.Mesh(new THREE.SphereGeometry(0.056, 14, 14), this.matSkin);
    poplitealFossa.position.set(0, 0, -0.014);
    kneeSkinGroup.add(poplitealFossa);

    // Medial & Lateral Femoral Condyles
    [-0.042, 0.042].forEach((cx) => {
      const condyle = new THREE.Mesh(new THREE.SphereGeometry(0.028, 12, 12), this.matSkin);
      condyle.position.set(cx, 0.006, 0.010);
      kneeSkinGroup.add(condyle);
    });

    // 4. SHIN & CALF GROUP
    const calfGroup = new THREE.Group();
    kneeGroup.add(calfGroup);

    // Bare Calf Skin Group (culled when wearing covered outfit)
    const calfSkinGroup = new THREE.Group();
    calfSkinGroup.name = "calfSkinGroup";
    calfGroup.add(calfSkinGroup);

    // Structural Tibia core cylinder (height 0.58 centered at -0.22 overlaps up into knee cap & down to ankle)
    const tibia = new THREE.Mesh(new THREE.CylinderGeometry(0.060, 0.046, 0.58, 18), this.matSkin);
    tibia.position.set(0, -0.22, 0);
    calfSkinGroup.add(tibia);

    const tibialPlateau = new THREE.Mesh(new THREE.SphereGeometry(0.058, 14, 14), this.matSkin);
    tibialPlateau.position.set(0, 0.01, 0);
    calfSkinGroup.add(tibialPlateau);

    // Anterior Tibial Crest
    const shinRidge = new THREE.Mesh(new THREE.BoxGeometry(0.010, 0.36, 0.016), this.matSkin);
    shinRidge.position.set(0, -0.24, 0.048);
    calfSkinGroup.add(shinRidge);

    // Gastrocnemius (Calf bellies)
    const medialCalfGeo = new THREE.SphereGeometry(0.048, 14, 14);
    medialCalfGeo.scale(0.80, 1.40, 0.90);
    const medialCalf = new THREE.Mesh(medialCalfGeo, this.matSkin);
    medialCalf.position.set(isLeft ? 0.018 : -0.018, -0.16, -0.032);
    calfSkinGroup.add(medialCalf);

    const lateralCalfGeo = new THREE.SphereGeometry(0.046, 14, 14);
    lateralCalfGeo.scale(0.78, 1.35, 0.88);
    const lateralCalf = new THREE.Mesh(lateralCalfGeo, this.matSkin);
    lateralCalf.position.set(isLeft ? -0.018 : 0.018, -0.15, -0.030);
    calfSkinGroup.add(lateralCalf);

    // Soleus & Achilles Tendon
    const achilles = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.013, 0.22, 12), this.matSkin);
    achilles.position.set(0, -0.34, -0.028);
    calfSkinGroup.add(achilles);

    // Cybernetic conduit tracing shin
    const shinConduit = new THREE.Mesh(new THREE.BoxGeometry(0.007, 0.28, 0.007), this.matAccent);
    shinConduit.position.set(isLeft ? -0.042 : 0.042, -0.25, 0.024);
    calfGroup.add(shinConduit);
    if (this.cyberElements) this.cyberElements.push(shinConduit);

    // 5. ANKLE JOINT (POSITIONED AT -0.50 TO ELIMINATE ANKLE GAP)
    const ankleGroup = new THREE.Group();
    ankleGroup.position.set(0, -0.50, 0);
    calfGroup.add(ankleGroup);

    const ankleJoint = new THREE.Mesh(new THREE.SphereGeometry(0.044, 14, 14), this.matSkin);
    ankleJoint.position.set(0, -0.50, 0);
    calfSkinGroup.add(ankleJoint);

    const innerAnkle = new THREE.Mesh(new THREE.SphereGeometry(0.015, 10, 10), this.matSkin);
    innerAnkle.position.set(isLeft ? 0.034 : -0.034, -0.495, 0);
    calfSkinGroup.add(innerAnkle);

    const outerAnkle = new THREE.Mesh(new THREE.SphereGeometry(0.016, 10, 10), this.matSkin);
    outerAnkle.position.set(isLeft ? -0.036 : 0.036, -0.510, 0);
    calfSkinGroup.add(outerAnkle);

    // 6. SCULPTED HUMAN FOOT (ARCH, HEEL, BALL & 5 TOES)
    const footGroup = new THREE.Group();
    footGroup.position.set(0, -0.055, 0.035);
    footGroup.rotation.y = isLeft ? 0.08 : -0.08;
    ankleGroup.add(footGroup);

    // Bare Foot Skin Group (culled when wearing covered shoes/boots)
    const footSkinGroup = new THREE.Group();
    footSkinGroup.name = "footSkinGroup";
    footGroup.add(footSkinGroup);

    // Calcaneus (Heel bone)
    const heel = new THREE.Mesh(new THREE.SphereGeometry(0.044, 12, 12), this.matSkin);
    heel.scale.set(0.95, 0.90, 1.25);
    heel.position.set(0, 0.01, -0.065);
    footSkinGroup.add(heel);

    // Midfoot & Plantar Arch
    const midfoot = new THREE.Mesh(new THREE.BoxGeometry(0.095, 0.048, 0.16), this.matSkin);
    midfoot.position.set(0, 0.010, 0.012);
    footSkinGroup.add(midfoot);

    // Ball of the Foot
    const footBall = new THREE.Mesh(new THREE.SphereGeometry(0.048, 12, 12), this.matSkin);
    footBall.scale.set(1.08, 0.72, 1.15);
    footBall.position.set(0, 0.005, 0.095);
    footSkinGroup.add(footBall);

    // 5 Sculpted Human Toes along natural foot arch
    const toeSpecs = [
      { name: "bigToe", x: isLeft ? 0.030 : -0.030, z: 0.148, r: 0.015, len: 0.042 },
      { name: "indexToe", x: isLeft ? 0.015 : -0.015, z: 0.154, r: 0.013, len: 0.038 },
      { name: "midToe", x: 0, z: 0.150, r: 0.012, len: 0.035 },
      { name: "fourthToe", x: isLeft ? -0.015 : 0.015, z: 0.142, r: 0.011, len: 0.032 },
      { name: "pinkyToe", x: isLeft ? -0.030 : 0.030, z: 0.134, r: 0.010, len: 0.028 }
    ];

    toeSpecs.forEach((ts) => {
      const toe = new THREE.Mesh(new THREE.SphereGeometry(ts.r, 8, 8), this.matSkin);
      toe.scale.set(1.0, 0.85, 1.35);
      toe.position.set(ts.x, -0.005, ts.z);
      footSkinGroup.add(toe);

      const toenail = new THREE.Mesh(new THREE.BoxGeometry(ts.r * 1.3, 0.004, ts.r * 1.1), this.matNails);
      toenail.position.set(ts.x, 0.004, ts.z + ts.r * 0.4);
      footSkinGroup.add(toenail);
    });

    // Sleek ground contact sole pad
    const solePad = new THREE.Mesh(new THREE.BoxGeometry(0.105, 0.012, 0.22), this.matChassis);
    solePad.position.set(0, -0.018, 0.024);
    footSkinGroup.add(solePad);

    return {
      group: legGroup,
      hipSkinGroup: hipSkinGroup,
      thighSkinGroup: thighSkinGroup,
      kneeSkinGroup: kneeSkinGroup,
      calfSkinGroup: calfSkinGroup,
      footSkinGroup: footSkinGroup,
      thigh: thighGroup,
      knee: kneeGroup,
      calf: calfGroup,
      ankle: ankleGroup,
      foot: footGroup,
      side: side
    };
  }

  buildWardrobeOutfits() {
    this.wardrobeParts = {
      suit: [],
      tuxedo: [],
      royal: [],
      trench: [],
      varsity: [],
      cyber: [],
      student: [],
      scientist: [],
      hoodie: [],
      astronaut: []
    };

    const register = (outfitKey, mesh, parent) => {
      mesh.visible = false;
      parent.add(mesh);
      this.wardrobeParts[outfitKey].push(mesh);
      return mesh;
    };

    // Register all cybernetic mechanical conduits & arc reactor into 'cyber' outfit
    if (this.cyberElements) {
      this.cyberElements.forEach((elem) => {
        elem.visible = false;
        this.wardrobeParts["cyber"].push(elem);
      });
    }

    // Shared tailored jacket & coat builder (contoured anatomical V-taper + lapel collar yoke)
    const attachContouredTorso = (targetTorso, outerMat, opts = {}) => {
      const {
        rTop = 0.222,
        rBot = 0.194,
        height = 0.47,
        scaleX = 1.12,
        scaleZ = 0.56,
        y = 0.045,
        z = 0.015,
        openFrontAngle = 0.34,
        skirtHeight = 0.0,
        skirtBotScale = 1.14,
        skirtSplitAngle = 0.06
      } = opts;

      const thetaStart = openFrontAngle > 0 ? openFrontAngle : 0;
      const thetaLen = openFrontAngle > 0 ? Math.PI * 2 - openFrontAngle * 2 : Math.PI * 2;
      const shellGeo = new THREE.CylinderGeometry(rTop, rBot, height, 28, 1, false, thetaStart, thetaLen);
      shellGeo.scale(scaleX, 1.0, scaleZ);
      const shellMesh = new THREE.Mesh(shellGeo, outerMat);
      shellMesh.position.set(0, y, z);
      targetTorso.add(shellMesh);

      // Sloped bespoke shoulder yoke bridging neck naturally out to tailored sleeves
      const shoulderYokeGeo = new THREE.SphereGeometry(0.118, 20, 14);
      shoulderYokeGeo.scale(2.38, 0.44, 0.92);
      const shoulderYoke = new THREE.Mesh(shoulderYokeGeo, outerMat);
      shoulderYoke.position.set(0, 0.242, 0.012);
      targetTorso.add(shoulderYoke);

      // Tailored neck yoke collar ring sealing jacket smoothly into lower neck
      const collarRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.118, 0.022, 12, 24, Math.PI * 1.45),
        outerMat
      );
      collarRing.rotation.x = Math.PI / 2;
      collarRing.rotation.z = -Math.PI * 0.225;
      collarRing.position.set(0, 0.275, 0.008);
      targetTorso.add(collarRing);

      // Optional flowing lower coat / sherwani flare skirt flaring comfortably outside trouser pelvis
      if (skirtHeight > 0.01) {
        const splitA = skirtSplitAngle;
        const skirtGeo = new THREE.CylinderGeometry(
          rBot * 1.07,
          rBot * skirtBotScale * 1.08,
          skirtHeight,
          28,
          1,
          true,
          splitA,
          Math.PI * 2 - splitA * 2
        );
        skirtGeo.scale(scaleX * 1.05, 1.0, scaleZ * 1.26);
        const skirtMat = outerMat.clone();
        skirtMat.side = THREE.DoubleSide;
        const skirtMesh = new THREE.Mesh(skirtGeo, skirtMat);
        skirtMesh.position.set(0, y - height / 2 - skirtHeight / 2 + 0.03, z + 0.005);
        targetTorso.add(skirtMesh);
      }
    };

    // Shared recessed dress shirt + spread collar + tie / bow-tie + lapels builder
    const attachDressShirtAndLapels = (targetTorso, jacketMat, lapelMat, shirtMat, opts = {}) => {
      const {
        tieMat = this.matTieRed,
        tieClipMat = this.matTieClip,
        isBowTie = false,
        btnMat = this.matTieClip,
        buttonYs = [-0.02, -0.09, -0.15]
      } = opts;

      // Inner shirt chest & placket (sits neatly inside open-front jacket at z <= 0.124)
      const shirtShellGeo = new THREE.CylinderGeometry(0.202, 0.178, 0.44, 24);
      shirtShellGeo.scale(1.04, 1.0, 0.52);
      const shirtBody = new THREE.Mesh(shirtShellGeo, shirtMat);
      shirtBody.position.set(0, 0.055, 0.016);
      targetTorso.add(shirtBody);

      const shirtPlacket = new THREE.Mesh(new THREE.BoxGeometry(0.115, 0.30, 0.016), shirtMat);
      shirtPlacket.position.set(0, 0.115, 0.120);
      targetTorso.add(shirtPlacket);

      // Spread shirt collar leaves framing neck cleanly
      [-1, 1].forEach((dir) => {
        const collar = new THREE.Mesh(new THREE.BoxGeometry(0.064, 0.052, 0.014), shirtMat);
        collar.position.set(dir * 0.044, 0.258, 0.116);
        collar.rotation.z = dir * 0.44;
        collar.rotation.y = -dir * 0.22;
        targetTorso.add(collar);
      });

      if (isBowTie) {
        // Satin tuxedo bow tie
        const bowKnot = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.022, 0.018), tieMat);
        bowKnot.position.set(0, 0.232, 0.129);
        targetTorso.add(bowKnot);

        [-1, 1].forEach((dir) => {
          const wing = new THREE.Mesh(new THREE.ConeGeometry(0.022, 0.044, 4), tieMat);
          wing.rotation.z = dir * (Math.PI / 2);
          wing.position.set(dir * 0.028, 0.232, 0.129);
          targetTorso.add(wing);
        });

        // Glossy evening studs down front pleated placket
        [0.175, 0.115, 0.055].forEach((sy) => {
          const stud = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.008, 10), btnMat);
          stud.rotation.x = Math.PI / 2;
          stud.position.set(0, sy, 0.130);
          targetTorso.add(stud);
        });
      } else {
        // Full Windsor tie knot, blade & horizontal metallic tie bar
        const tieKnot = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.032, 0.018), tieMat);
        tieKnot.position.set(0, 0.222, 0.128);
        targetTorso.add(tieKnot);

        const tieBlade = new THREE.Mesh(new THREE.ConeGeometry(0.028, 0.23, 4), tieMat);
        tieBlade.position.set(0, 0.095, 0.129);
        tieBlade.rotation.x = Math.PI;
        targetTorso.add(tieBlade);

        if (tieClipMat) {
          const tieClip = new THREE.Mesh(new THREE.BoxGeometry(0.034, 0.006, 0.009), tieClipMat);
          tieClip.position.set(0.002, 0.112, 0.136);
          targetTorso.add(tieClip);
        }
      }

      // Contoured lower jacket front closure overlapping seamlessly from lapel break to waist
      const jacketClosure = new THREE.Mesh(new THREE.BoxGeometry(0.178, 0.22, 0.026), jacketMat);
      jacketClosure.position.set(0, -0.080, 0.120);
      targetTorso.add(jacketClosure);

      // Clean diagonal V-lapels framing shirt & tie seamlessly
      [-1, 1].forEach((dir) => {
        const lapel = new THREE.Mesh(new THREE.BoxGeometry(0.062, 0.27, 0.016), lapelMat);
        lapel.position.set(dir * 0.068, 0.128, 0.130);
        lapel.rotation.z = -dir * 0.24;
        lapel.rotation.y = dir * 0.14;
        targetTorso.add(lapel);
      });

      buttonYs.forEach((by) => {
        const btn = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.012, 12), btnMat);
        btn.rotation.x = Math.PI / 2;
        btn.position.set(0.010, by, 0.135);
        targetTorso.add(btn);
      });
    };

    // Shared full-arm tailored sleeve system (sloped shoulder cap + upper sleeve + elbow + forearm + cuff)
    const attachTailoredSleeves = (outfitKey, capMat, upperMat, foreMat, cuffMat = null, wristTrimMat = null, extraFn = null) => {
      [-1, 1].forEach((dir) => {
        const isLeft = dir === -1;
        const armGroup = isLeft ? this.leftArm.group : this.rightArm.group;
        const upperArm = isLeft ? this.leftArm.upperArm : this.rightArm.upperArm;
        const elbow = isLeft ? this.leftArm.elbow : this.rightArm.elbow;
        const forearm = isLeft ? this.leftArm.forearm : this.rightArm.forearm;

        // Sloped tailored shoulder cap seamlessly tucked into shoulder yoke (zero bulb protrusion)
        const shoulderCapGeo = new THREE.SphereGeometry(0.068, 18, 18);
        shoulderCapGeo.scale(1.0, 0.90, 0.96);
        const shoulderCap = new THREE.Mesh(shoulderCapGeo, capMat);
        shoulderCap.position.set(isLeft ? 0.006 : -0.006, -0.016, 0);
        register(outfitKey, shoulderCap, armGroup);

        // Tailored upper arm sleeve
        const upperSleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.058, 0.30, 18), upperMat);
        upperSleeve.position.set(0, -0.14, 0);
        register(outfitKey, upperSleeve, upperArm);

        // Seamless articulated elbow sleeve joint
        const elbowGeo = new THREE.SphereGeometry(0.058, 16, 16);
        elbowGeo.scale(1.04, 1.12, 1.02);
        const elbowCap = new THREE.Mesh(elbowGeo, foreMat);
        register(outfitKey, elbowCap, elbow);

        // Forearm sleeve
        const lowerSleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.057, 0.046, 0.25, 18), foreMat);
        lowerSleeve.position.set(0, -0.12, 0);
        register(outfitKey, lowerSleeve, forearm);

        if (cuffMat) {
          const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.041, 0.040, 16), cuffMat);
          cuff.position.set(0, -0.236, 0);
          register(outfitKey, cuff, forearm);
        }

        if (wristTrimMat) {
          const trim = new THREE.Mesh(new THREE.TorusGeometry(0.046, 0.0055, 8, 20), wristTrimMat);
          trim.rotation.x = Math.PI / 2;
          trim.position.set(0, -0.218, 0);
          register(outfitKey, trim, forearm);
        }

        if (extraFn) extraFn(isLeft, armGroup, upperArm, forearm);
      });
    };

    // Shared contoured waist-down pelvis wrap & hip cuffs (zero groin or side gaps)
    const attachPelvisWrap = (targetTorso, matPelvis, radiusScale = 1.0) => {
      const wrapGeo = new THREE.CylinderGeometry(0.194 * radiusScale, 0.200 * radiusScale, 0.21, 24);
      wrapGeo.scale(1.07, 1.0, 0.68);
      const wrapMesh = new THREE.Mesh(wrapGeo, matPelvis);
      wrapMesh.position.set(0, -0.225, 0.02);
      targetTorso.add(wrapMesh);

      const coreSeat = new THREE.Mesh(new THREE.BoxGeometry(0.37 * radiusScale, 0.19, 0.21 * radiusScale), matPelvis);
      coreSeat.position.set(0, -0.23, 0.02);
      targetTorso.add(coreSeat);

      [-0.13, 0.13].forEach((sx) => {
        const hipCuff = new THREE.Mesh(new THREE.CylinderGeometry(0.092 * radiusScale, 0.086 * radiusScale, 0.20, 20), matPelvis);
        hipCuff.position.set(sx, -0.25, 0.02);
        targetTorso.add(hipCuff);
      });
    };

    // Shared tailored trouser leg segments (thigh, knee patella seal, calf, optional crease)
    const attachTrouserSegments = (outfitKey, legMat, creaseMat = null, radiusBoost = 0) => {
      if (!this.leftLeg || !this.rightLeg) return;
      [this.leftLeg, this.rightLeg].forEach((leg) => {
        const hipBall = new THREE.Mesh(new THREE.SphereGeometry(0.084 + radiusBoost, 18, 18), legMat);
        register(outfitKey, hipBall, leg.thigh);

        const thighMesh = new THREE.Mesh(
          new THREE.CylinderGeometry(0.081 + radiusBoost, 0.071 + radiusBoost, 0.57, 18),
          legMat
        );
        thighMesh.position.set(0, -0.225, 0);
        register(outfitKey, thighMesh, leg.thigh);

        const kneeCapsuleGeo = new THREE.SphereGeometry(0.072 + radiusBoost, 18, 18);
        kneeCapsuleGeo.scale(1.03, 1.26, 1.12);
        const kneeCapsule = new THREE.Mesh(kneeCapsuleGeo, legMat);
        register(outfitKey, kneeCapsule, leg.knee);

        const kneeFrontCapGeo = new THREE.SphereGeometry(0.058 + radiusBoost, 14, 14);
        kneeFrontCapGeo.scale(0.96, 1.15, 0.72);
        const kneeFrontCap = new THREE.Mesh(kneeFrontCapGeo, legMat);
        kneeFrontCap.position.set(0, 0.005, 0.022);
        register(outfitKey, kneeFrontCap, leg.knee);

        const calfMesh = new THREE.Mesh(
          new THREE.CylinderGeometry(0.069 + radiusBoost, 0.056 + radiusBoost, 0.56, 18),
          legMat
        );
        calfMesh.position.set(0, -0.225, 0);
        register(outfitKey, calfMesh, leg.calf);

        if (creaseMat) {
          const creaseThigh = new THREE.Mesh(new THREE.BoxGeometry(0.006, 0.50, 0.012), creaseMat);
          creaseThigh.position.set(0, -0.23, 0.074);
          register(outfitKey, creaseThigh, leg.thigh);

          const creaseCalf = new THREE.Mesh(new THREE.BoxGeometry(0.006, 0.48, 0.012), creaseMat);
          creaseCalf.position.set(0, -0.24, 0.062);
          register(outfitKey, creaseCalf, leg.calf);
        }
      });
    };

    // Shared tailored footwear builder
    const attachFootwear = (outfitKey, upperMat, soleMat, detailMat = null, style = "oxford") => {
      if (!this.leftLeg || !this.rightLeg) return;
      [this.leftLeg, this.rightLeg].forEach((leg) => {
        const shoeGroup = new THREE.Group();
        shoeGroup.position.set(0, 0, 0.020);

        const upper = new THREE.Mesh(new THREE.BoxGeometry(0.115, 0.056, 0.23), upperMat);
        shoeGroup.add(upper);

        const toeR = style === "mojari" ? 0.036 : 0.048;
        const toe = new THREE.Mesh(new THREE.CylinderGeometry(toeR, 0.050, 0.100, 14), upperMat);
        toe.rotation.z = Math.PI / 2;
        toe.position.set(0, style === "mojari" ? 0.012 : 0.005, style === "mojari" ? 0.125 : 0.110);
        shoeGroup.add(toe);

        const sole = new THREE.Mesh(new THREE.BoxGeometry(0.120, 0.015, 0.25), soleMat);
        sole.position.set(0, -0.030, 0.01);
        shoeGroup.add(sole);

        if (detailMat) {
          const detail = new THREE.Mesh(new THREE.BoxGeometry(0.042, 0.008, 0.068), detailMat);
          detail.position.set(0, 0.032, 0.035);
          shoeGroup.add(detail);
        }

        register(outfitKey, shoeGroup, leg.foot);
      });
    };

    // ==========================================
    // 0. DISCIPLINED BESPOKE TAILORED NAVY SUIT
    // ==========================================
    const suitTorso = new THREE.Group();
    attachContouredTorso(suitTorso, this.matSuitNavy, { openFrontAngle: 0.34 });
    attachDressShirtAndLapels(suitTorso, this.matSuitNavy, this.matSuitLapel, this.matShirtWhite, {
      tieMat: this.matTieRed,
      tieClipMat: this.matTieClip,
      btnMat: this.matTieClip
    });

    // Tailored waistband & brushed palladium buckle
    const suitBeltGeo = new THREE.CylinderGeometry(0.198, 0.198, 0.044, 24);
    suitBeltGeo.scale(1.08, 1.0, 0.68);
    const suitBelt = new THREE.Mesh(suitBeltGeo, this.matBelt);
    suitBelt.position.set(0, -0.185, 0.02);
    suitTorso.add(suitBelt);

    const suitBuckle = new THREE.Mesh(new THREE.BoxGeometry(0.052, 0.042, 0.016), this.matBeltBuckle);
    suitBuckle.position.set(0, -0.185, 0.140);
    suitTorso.add(suitBuckle);

    attachPelvisWrap(suitTorso, this.matTrousers);

    // Welt breast pocket, silk pocket square & honor ribbon bar
    const breastPocket = new THREE.Mesh(new THREE.BoxGeometry(0.068, 0.015, 0.012), this.matSuitLapel);
    breastPocket.position.set(-0.118, 0.130, 0.126);
    breastPocket.rotation.y = -0.18;
    suitTorso.add(breastPocket);

    const pocketSquare = new THREE.Mesh(new THREE.BoxGeometry(0.050, 0.022, 0.010), this.matPocketSquare);
    pocketSquare.position.set(-0.118, 0.148, 0.128);
    pocketSquare.rotation.z = -0.08;
    pocketSquare.rotation.y = -0.18;
    suitTorso.add(pocketSquare);

    const ribbonGroup = new THREE.Group();
    ribbonGroup.position.set(-0.118, 0.098, 0.128);
    ribbonGroup.rotation.y = -0.18;
    [this.matRibbonRed, this.matRibbonBlue, this.matRibbonGold].forEach((rMat, idx) => {
      const bar = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.008, 0.008), rMat);
      bar.position.set((idx - 1) * 0.018, 0, 0);
      ribbonGroup.add(bar);
    });
    suitTorso.add(ribbonGroup);

    register("suit", suitTorso, this.torsoGroup);

    attachTailoredSleeves("suit", this.matSuitNavy, this.matSuitNavy, this.matSuitNavy, this.matShirtWhite, null, (isLeft, armGroup, _upperArm, forearm) => {
      // Shoulder Officer Epaulette seated flush on sloped navy shoulder
      const epauletteGroup = new THREE.Group();
      epauletteGroup.position.set(isLeft ? 0.008 : -0.008, 0.044, 0);
      epauletteGroup.rotation.z = isLeft ? 0.14 : -0.14;
      epauletteGroup.add(new THREE.Mesh(new THREE.BoxGeometry(0.095, 0.014, 0.070), this.matSuitNavy));
      const cord = new THREE.Mesh(new THREE.TorusGeometry(0.038, 0.004, 8, 16), this.matTieClip);
      cord.rotation.x = Math.PI / 2;
      epauletteGroup.add(cord);
      register("suit", epauletteGroup, armGroup);

      // 18k Gold Cufflink & Left Wristwatch
      const cufflink = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.007, 0.010, 8), this.matTieClip);
      cufflink.rotation.x = Math.PI / 2;
      cufflink.position.set(isLeft ? 0.042 : -0.042, -0.236, 0);
      register("suit", cufflink, forearm);

      if (isLeft) {
        const watchGroup = new THREE.Group();
        watchGroup.position.set(0, -0.212, 0);
        const watchBand = new THREE.Mesh(new THREE.TorusGeometry(0.044, 0.007, 8, 20), this.matBelt);
        watchBand.rotation.x = Math.PI / 2;
        watchGroup.add(watchBand);
        const watchBezel = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.010, 14), this.matTieClip);
        watchBezel.rotation.z = Math.PI / 2;
        watchBezel.position.set(0.044, 0, 0);
        watchGroup.add(watchBezel);
        register("suit", watchGroup, forearm);
      }
    });

    attachTrouserSegments("suit", this.matTrousers, this.matTrouserCrease);
    attachFootwear("suit", this.matShoes, this.matSole, this.matLaces, "oxford");

    // ==========================================
    // 0b. NOIR GALA TUXEDO (SATIN SHAWL LAPELS, BOW TIE & CUMMERBUND)
    // ==========================================
    const tuxTorso = new THREE.Group();
    attachContouredTorso(tuxTorso, this.matTuxBlack, { openFrontAngle: 0.36 });
    attachDressShirtAndLapels(tuxTorso, this.matTuxBlack, this.matSatinBlack, this.matShirtCollar, {
      tieMat: this.matSatinBlack,
      tieClipMat: null,
      isBowTie: true,
      btnMat: this.matChrome,
      buttonYs: [-0.04]
    });

    // Glossy Black Satin Cummerbund Waist Sash & Crisp White Silk Pocket Square
    const cummerbundGeo = new THREE.CylinderGeometry(0.200, 0.198, 0.075, 24);
    cummerbundGeo.scale(1.08, 1.0, 0.67);
    const cummerbund = new THREE.Mesh(cummerbundGeo, this.matSatinBlack);
    cummerbund.position.set(0, -0.165, 0.020);
    tuxTorso.add(cummerbund);

    const tuxPocket = new THREE.Mesh(new THREE.BoxGeometry(0.054, 0.022, 0.010), this.matPocketSquare);
    tuxPocket.position.set(-0.118, 0.145, 0.128);
    tuxPocket.rotation.z = -0.06;
    tuxPocket.rotation.y = -0.18;
    tuxTorso.add(tuxPocket);

    attachPelvisWrap(tuxTorso, this.matTuxBlack);
    register("tuxedo", tuxTorso, this.torsoGroup);

    attachTailoredSleeves("tuxedo", this.matTuxBlack, this.matTuxBlack, this.matTuxBlack, this.matShirtCollar, null, (isLeft, _arm, _ua, forearm) => {
      const silverStud = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.007, 0.010, 8), this.matChrome);
      silverStud.rotation.x = Math.PI / 2;
      silverStud.position.set(isLeft ? 0.042 : -0.042, -0.236, 0);
      register("tuxedo", silverStud, forearm);
    });
    attachTrouserSegments("tuxedo", this.matTuxBlack, this.matSatinBlack);
    attachFootwear("tuxedo", this.matSatinBlack, this.matSole, this.matChrome, "oxford");

    // ==========================================
    // 0c. ROYAL IMPERIAL SHERWANI (IVORY BANDHGALA COAT, GOLD ZARI & DRAPED CRIMSON STOLE)
    // ==========================================
    const royalTorso = new THREE.Group();
    attachContouredTorso(royalTorso, this.matSherwaniIvory, {
      rTop: 0.226,
      rBot: 0.206,
      openFrontAngle: 0.0,
      skirtHeight: 0.28,
      skirtBotScale: 1.18
    });

    // Embossed Antique Gold Mandarin Bandhgala Collar
    const mandarinCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.116, 0.122, 0.058, 22), this.matSherwaniIvory);
    mandarinCollar.position.set(0, 0.295, 0.012);
    royalTorso.add(mandarinCollar);

    const collarGoldTrim = new THREE.Mesh(new THREE.TorusGeometry(0.118, 0.006, 8, 24), this.matAntiqueGold);
    collarGoldTrim.rotation.x = Math.PI / 2;
    collarGoldTrim.position.set(0, 0.320, 0.012);
    royalTorso.add(collarGoldTrim);

    // Ornate Antique Gold Center Placket & Jewel Buttons
    const goldPlacket = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.44, 0.012), this.matAntiqueGold);
    goldPlacket.position.set(0, 0.055, 0.132);
    royalTorso.add(goldPlacket);

    [0.24, 0.17, 0.10, 0.03, -0.04, -0.11].forEach((by) => {
      const jewelBtn = new THREE.Mesh(new THREE.SphereGeometry(0.011, 10, 10), this.matAntiqueGold);
      jewelBtn.position.set(0, by, 0.138);
      royalTorso.add(jewelBtn);
    });

    const kalgiPin = new THREE.Mesh(new THREE.SphereGeometry(0.018, 12, 12), this.matAntiqueGold);
    kalgiPin.scale.set(0.85, 1.35, 0.6);
    kalgiPin.position.set(-0.115, 0.145, 0.125);
    royalTorso.add(kalgiPin);

    // Draped Crimson Silk Imperial Stole across shoulder & chest
    const stoleShoulder = new THREE.Mesh(new THREE.BoxGeometry(0.092, 0.025, 0.17), this.matSherwaniCrimson);
    stoleShoulder.position.set(-0.165, 0.275, 0.012);
    royalTorso.add(stoleShoulder);

    const stoleFront = new THREE.Mesh(new THREE.BoxGeometry(0.088, 0.48, 0.018), this.matSherwaniCrimson);
    stoleFront.position.set(-0.125, 0.05, 0.136);
    stoleFront.rotation.z = -0.22;
    stoleFront.rotation.y = -0.16;
    royalTorso.add(stoleFront);

    const stoleGoldBorder = new THREE.Mesh(new THREE.BoxGeometry(0.092, 0.024, 0.020), this.matAntiqueGold);
    stoleGoldBorder.position.set(-0.172, -0.16, 0.134);
    stoleGoldBorder.rotation.z = -0.22;
    royalTorso.add(stoleGoldBorder);

    attachPelvisWrap(royalTorso, this.matSherwaniIvory, 0.99);
    register("royal", royalTorso, this.torsoGroup);

    attachTailoredSleeves("royal", this.matSherwaniIvory, this.matSherwaniIvory, this.matSherwaniIvory, this.matAntiqueGold, this.matSherwaniCrimson);
    attachTrouserSegments("royal", this.matSherwaniIvory, null, -0.004);
    attachFootwear("royal", this.matAntiqueGold, this.matSole, this.matSherwaniCrimson, "mojari");

    // ==========================================
    // 0d. CLASSIC CAMEL TRENCH COAT (DOUBLE-BREASTED BELTED GABARDINE & TURTLENECK)
    // ==========================================
    const trenchTorso = new THREE.Group();
    attachContouredTorso(trenchTorso, this.matTrenchCamel, {
      rTop: 0.226,
      rBot: 0.204,
      openFrontAngle: 0.30,
      skirtHeight: 0.30,
      skirtBotScale: 1.18
    });

    // Dark Charcoal Mock Turtleneck Base inside coat V
    const turtleneck = new THREE.Mesh(
      new THREE.CylinderGeometry(0.112, 0.118, 0.068, 20),
      this.matCharcoalKnit
    );
    turtleneck.position.set(0, 0.290, 0.012);
    trenchTorso.add(turtleneck);

    const knitChestGeo = new THREE.CylinderGeometry(0.204, 0.180, 0.44, 22);
    knitChestGeo.scale(1.04, 1.0, 0.52);
    const knitChest = new THREE.Mesh(knitChestGeo, this.matCharcoalKnit);
    knitChest.position.set(0, 0.055, 0.016);
    trenchTorso.add(knitChest);

    // Wide Storm Trench Lapels & Double-Breasted Horn Buttons
    [-1, 1].forEach((dir) => {
      const stormLapel = new THREE.Mesh(new THREE.BoxGeometry(0.072, 0.24, 0.016), this.matTrenchTrim);
      stormLapel.position.set(dir * 0.076, 0.135, 0.132);
      stormLapel.rotation.z = -dir * 0.24;
      stormLapel.rotation.y = dir * 0.16;
      trenchTorso.add(stormLapel);
    });

    // Contoured double-breasted coat panels extending cleanly down into coat skirt
    const trenchFrontClosure = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.25, 0.026), this.matTrenchCamel);
    trenchFrontClosure.position.set(0, -0.065, 0.122);
    trenchTorso.add(trenchFrontClosure);

    const trenchLowerOverlap = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.28, 0.028), this.matTrenchCamel);
    trenchLowerOverlap.position.set(0, -0.285, 0.145);
    trenchTorso.add(trenchLowerOverlap);

    [0.01, -0.08].forEach((by) => {
      [-0.045, 0.045].forEach((bx) => {
        const hornBtn = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.012, 10), this.matBelt);
        hornBtn.rotation.x = Math.PI / 2;
        hornBtn.position.set(bx, by, 0.135);
        trenchTorso.add(hornBtn);
      });
    });

    // Gabardine Waist Tie Belt & Buckle
    const trenchBeltGeo = new THREE.CylinderGeometry(0.206, 0.206, 0.048, 24);
    trenchBeltGeo.scale(1.08, 1.0, 0.66);
    const trenchBelt = new THREE.Mesh(trenchBeltGeo, this.matTrenchTrim);
    trenchBelt.position.set(0, -0.145, 0.020);
    trenchTorso.add(trenchBelt);

    const trenchBuckle = new THREE.Mesh(new THREE.BoxGeometry(0.052, 0.052, 0.016), this.matBelt);
    trenchBuckle.position.set(0, -0.145, 0.144);
    trenchTorso.add(trenchBuckle);

    attachPelvisWrap(trenchTorso, this.matCharcoalKnit, 0.88);
    register("trench", trenchTorso, this.torsoGroup);

    attachTailoredSleeves("trench", this.matTrenchCamel, this.matTrenchCamel, this.matTrenchCamel, this.matTrenchTrim, this.matBelt);
    attachTrouserSegments("trench", this.matCharcoalKnit, this.matBelt);
    attachFootwear("trench", this.matShoes, this.matSole, this.matBelt, "oxford");

    // ==========================================
    // 0e. ATHLETIC VARSITY BOMBER JACKET (CRIMSON WOOL, CREAM LEATHER SLEEVES & CHINOS)
    // ==========================================
    const varsityTorso = new THREE.Group();
    attachContouredTorso(varsityTorso, this.matVarsityCrimson, {
      rTop: 0.228,
      rBot: 0.202,
      openFrontAngle: 0.0
    });

    const varsityCollar = new THREE.Mesh(new THREE.TorusGeometry(0.118, 0.026, 12, 24), this.matBlackChino);
    varsityCollar.rotation.x = Math.PI / 2;
    varsityCollar.position.set(0, 0.278, 0.010);
    varsityTorso.add(varsityCollar);

    const varsityHemGeo = new THREE.CylinderGeometry(0.204, 0.200, 0.052, 24);
    varsityHemGeo.scale(1.12, 1.0, 0.58);
    const varsityHem = new THREE.Mesh(varsityHemGeo, this.matBlackChino);
    varsityHem.position.set(0, -0.180, 0.015);
    varsityTorso.add(varsityHem);

    const snapStrip = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.43, 0.012), this.matVarsityCream);
    snapStrip.position.set(0, 0.055, 0.130);
    varsityTorso.add(snapStrip);

    [0.21, 0.13, 0.05, -0.03, -0.11].forEach((sy) => {
      const snap = new THREE.Mesh(new THREE.CylinderGeometry(0.010, 0.010, 0.010, 12), this.matVarsityCream);
      snap.rotation.x = Math.PI / 2;
      snap.position.set(0, sy, 0.137);
      varsityTorso.add(snap);
    });

    const varsityCrest = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.028, 0.012, 6), this.matVarsityCream);
    varsityCrest.rotation.x = Math.PI / 2;
    varsityCrest.position.set(-0.112, 0.135, 0.125);
    varsityTorso.add(varsityCrest);

    const varsityCrestGold = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.030, 0.010), this.matAntiqueGold);
    varsityCrestGold.position.set(-0.112, 0.135, 0.130);
    varsityTorso.add(varsityCrestGold);

    attachPelvisWrap(varsityTorso, this.matBlackChino);
    register("varsity", varsityTorso, this.torsoGroup);

    attachTailoredSleeves("varsity", this.matVarsityCream, this.matVarsityCream, this.matVarsityCream, this.matBlackChino, this.matVarsityCrimson);
    attachTrouserSegments("varsity", this.matBlackChino);
    attachFootwear("varsity", this.matVarsityCream, this.matVarsityCrimson, this.matVarsityCrimson, "oxford");

    // ==========================================
    // 1. NOVA-X GEN-2 CYBER ANDROID (AERODYNAMIC NANO-CERAMIC ARMOR & QUANTUM SINGULARITY)
    // ==========================================
    const cyberTorso = new THREE.Group();
    cyberTorso.position.set(0, 0, 0);

    // Sleek matte-dark internal chassis torso frame (behind pec/ab plates so zero bare skin shows)
    const cyberCoreSpineGeo = new THREE.CylinderGeometry(0.185, 0.168, 0.48, 22);
    cyberCoreSpineGeo.scale(1.06, 1.0, 0.54);
    const cyberCoreSpine = new THREE.Mesh(cyberCoreSpineGeo, this.matChassis);
    cyberCoreSpine.position.set(0, 0.04, 0.012);
    cyberTorso.add(cyberCoreSpine);

    // 1a. Contoured Aerodynamic Pectoral Shells (Curved Ceramic Composite)
    [-0.115, 0.115].forEach((cx) => {
      const isLeft = cx < 0;
      const pecShellGeo = new THREE.SphereGeometry(0.125, 20, 20);
      pecShellGeo.scale(1.12, 0.85, 0.44);
      const chestPlate = new THREE.Mesh(pecShellGeo, this.matArmor);
      chestPlate.position.set(cx, 0.11, 0.115);
      chestPlate.rotation.z = isLeft ? -0.10 : 0.10;
      chestPlate.rotation.y = isLeft ? 0.10 : -0.10;
      cyberTorso.add(chestPlate);

      // Polished Chrome Clavicular Border
      const clavBorder = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.016, 0.025), this.matChrome);
      clavBorder.position.set(cx, 0.18, 0.125);
      clavBorder.rotation.z = isLeft ? 0.12 : -0.12;
      cyberTorso.add(clavBorder);

      // Glowing Chevron Neural Waveguide
      const chevronGlow = new THREE.Mesh(new THREE.BoxGeometry(0.010, 0.10, 0.010), this.matAccent);
      chevronGlow.position.set(cx + (isLeft ? -0.03 : 0.03), 0.115, 0.138);
      chevronGlow.rotation.z = isLeft ? -0.25 : 0.25;
      cyberTorso.add(chevronGlow);
    });

    // 1b. Multi-Stage Quantum Singularity Core V2 (Toroidal Magnetic Confinement)
    const coreV2Group = new THREE.Group();
    coreV2Group.position.set(0, 0.105, 0.128);

    const outerBezel = new THREE.Mesh(new THREE.TorusGeometry(0.068, 0.010, 16, 36), this.matChrome);
    coreV2Group.add(outerBezel);

    const innerAccelerator = new THREE.Mesh(new THREE.TorusGeometry(0.052, 0.007, 14, 28), this.matAccent);
    coreV2Group.add(innerAccelerator);

    const plasmaCore = new THREE.Mesh(new THREE.SphereGeometry(0.032, 18, 18), this.matAccent);
    coreV2Group.add(plasmaCore);

    cyberTorso.add(coreV2Group);

    // 1c. Anatomical 6-Pack Articulated Abdominal Shells
    [-0.042, 0.042].forEach((ax) => {
      const isLeft = ax < 0;
      [0.01, -0.060, -0.13].forEach((ay, idx) => {
        const abTileGeo = new THREE.BoxGeometry(0.068, 0.048, 0.020);
        const abTile = new THREE.Mesh(abTileGeo, this.matChassis);
        abTile.position.set(ax, ay, 0.108 + (2 - idx) * 0.004);
        abTile.rotation.y = isLeft ? 0.06 : -0.06;
        cyberTorso.add(abTile);

        // Micro-LED Status Node on each ab tile
        const abLed = new THREE.Mesh(new THREE.BoxGeometry(0.010, 0.006, 0.008), this.matAccent);
        abLed.position.set(ax + (isLeft ? 0.018 : -0.018), ay, 0.120);
        cyberTorso.add(abLed);
      });
    });

    // Central Glowing Linea Alba Neural Strip
    const lineaAlbaGlow = new THREE.Mesh(new THREE.BoxGeometry(0.007, 0.20, 0.010), this.matAccent);
    lineaAlbaGlow.position.set(0, -0.065, 0.112);
    cyberTorso.add(lineaAlbaGlow);

    // Ergonomic Cybernetic Pelvis & Hip Joint Shields (Zero waist-down gap)
    const cyberBeltGeo = new THREE.CylinderGeometry(0.195, 0.190, 0.065, 24);
    cyberBeltGeo.scale(1.06, 1.0, 0.68);
    const cyberBelt = new THREE.Mesh(cyberBeltGeo, this.matJoint);
    cyberBelt.position.set(0, -0.185, 0.02);
    cyberTorso.add(cyberBelt);

    attachPelvisWrap(cyberTorso, this.matChassis);

    [-0.15, 0.15].forEach((hx) => {
      const isLeft = hx < 0;
      const hipCowl = new THREE.Mesh(new THREE.SphereGeometry(0.072, 16, 16), this.matArmor);
      hipCowl.scale.set(0.85, 1.35, 1.20);
      hipCowl.position.set(hx, -0.22, 0.035);
      cyberTorso.add(hipCowl);

      const hipGlow = new THREE.Mesh(new THREE.BoxGeometry(0.010, 0.09, 0.010), this.matAccent);
      hipGlow.position.set(hx + (isLeft ? -0.015 : 0.015), -0.22, 0.068);
      cyberTorso.add(hipGlow);
    });

    register("cyber", cyberTorso, this.torsoGroup);

    // 1d. Next-Gen Deltoid Pauldrons & Arm Waveguides
    [-1, 1].forEach((dir) => {
      const armGroup = (dir === -1) ? this.leftArm.group : this.rightArm.group;
      const upperArm = (dir === -1) ? this.leftArm.upperArm : this.rightArm.upperArm;
      const forearm = (dir === -1) ? this.leftArm.forearm : this.rightArm.forearm;
      const isLeft = dir === -1;

      // Sculpted Aerodynamic Deltoid Pauldron
      const shoulderGroup = new THREE.Group();
      shoulderGroup.position.set(isLeft ? -0.015 : 0.015, 0.03, 0);

      const cyberShoulderGeo = new THREE.SphereGeometry(0.12, 18, 18);
      cyberShoulderGeo.scale(1.10, 0.92, 1.05);
      const cyberShoulder = new THREE.Mesh(cyberShoulderGeo, this.matArmor);
      shoulderGroup.add(cyberShoulder);

      const shoulderHalo = new THREE.Mesh(new THREE.TorusGeometry(0.090, 0.008, 12, 28), this.matAccent);
      shoulderHalo.rotation.y = Math.PI / 2;
      shoulderGroup.add(shoulderHalo);

      const shoulderChromeFin = new THREE.Mesh(new THREE.BoxGeometry(0.010, 0.10, 0.13), this.matChrome);
      shoulderChromeFin.position.set(isLeft ? -0.06 : 0.06, 0.015, 0);
      shoulderGroup.add(shoulderChromeFin);

      register("cyber", shoulderGroup, armGroup);

      // Upper Arm Armor Bracer
      const upperBracer = new THREE.Mesh(new THREE.CylinderGeometry(0.070, 0.062, 0.24, 18), this.matChassis);
      upperBracer.position.set(0, -0.14, 0);
      register("cyber", upperBracer, upperArm);

      const upperGlowStrip = new THREE.Mesh(new THREE.BoxGeometry(0.010, 0.18, 0.010), this.matAccent);
      upperGlowStrip.position.set(isLeft ? -0.062 : 0.062, -0.14, 0.015);
      register("cyber", upperGlowStrip, upperArm);

      // Sealed Chrome-Titanium Elbow Rotary Joint
      const cyberElbow = new THREE.Mesh(
        new THREE.SphereGeometry(0.059, 16, 16).scale(1.04, 1.12, 1.02),
        this.matJoint
      );
      register("cyber", cyberElbow, isLeft ? this.leftArm.elbow : this.rightArm.elbow);

      // Forearm Tactical Gauntlet & Cybernetic Wrist Display
      const forearmGauntlet = new THREE.Mesh(new THREE.CylinderGeometry(0.064, 0.052, 0.22, 18), this.matArmor);
      forearmGauntlet.position.set(0, -0.12, 0);
      register("cyber", forearmGauntlet, forearm);

      const wristHudDisplay = new THREE.Mesh(new THREE.BoxGeometry(0.042, 0.028, 0.012), this.matAccent);
      wristHudDisplay.position.set(0, -0.18, 0.060);
      register("cyber", wristHudDisplay, forearm);
    });

    // 1e. Cybernetic Leg Exoskeleton & High-Tech Mag-Lev Combat Boots (Gapless Armor & Under-frame)
    if (this.leftLeg && this.rightLeg) {
      [-1, 1].forEach((dir) => {
        const leg = (dir === -1) ? this.leftLeg : this.rightLeg;
        const isLeft = dir === -1;

        // Aerodynamic Thigh Armor Shield with Full Hip-to-Knee Inner Core
        const cyberHipBall = new THREE.Mesh(new THREE.SphereGeometry(0.082, 18, 18), this.matChassis);
        register("cyber", cyberHipBall, leg.thigh);

        const thighGroup = new THREE.Group();
        thighGroup.position.set(0, -0.22, 0);

        const thighCore = new THREE.Mesh(new THREE.CylinderGeometry(0.080, 0.068, 0.56, 18), this.matChassis);
        thighCore.position.set(0, -0.005, 0);
        thighGroup.add(thighCore);

        const thighShieldGeo = new THREE.CylinderGeometry(0.090, 0.076, 0.44, 18);
        thighShieldGeo.scale(1.10, 1.0, 0.88);
        const thighShield = new THREE.Mesh(thighShieldGeo, this.matArmor);
        thighShield.position.set(0, -0.01, 0);
        thighGroup.add(thighShield);

        const thighGlow = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.26, 0.014), this.matAccent);
        thighGlow.position.set(0, 0, 0.078);
        thighGroup.add(thighGlow);

        const hydraulicStrut = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.28, 10), this.matChrome);
        hydraulicStrut.position.set(isLeft ? -0.085 : 0.085, 0, 0);
        thighGroup.add(hydraulicStrut);

        register("cyber", thighGroup, leg.thigh);

        // Full-Seal Knee Joint Core + Rotary Drum + Titanium Shield
        const kneeSealGeo = new THREE.SphereGeometry(0.072, 18, 18);
        kneeSealGeo.scale(1.03, 1.24, 1.12);
        const kneeJointSeal = new THREE.Mesh(kneeSealGeo, this.matChassis);
        register("cyber", kneeJointSeal, leg.knee);

        const kneeDrum = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.058, 0.136, 18), this.matJoint);
        kneeDrum.rotation.z = Math.PI / 2;
        kneeDrum.position.set(0, 0, -0.010);
        register("cyber", kneeDrum, leg.knee);

        const kneeGroup = new THREE.Group();
        kneeGroup.position.set(0, 0.006, 0.032);

        const kneeCap = new THREE.Mesh(new THREE.SphereGeometry(0.064, 18, 18), this.matChrome);
        kneeCap.scale.set(1.02, 1.18, 1.25);
        kneeGroup.add(kneeCap);

        const kneeHalo1 = new THREE.Mesh(new THREE.TorusGeometry(0.052, 0.007, 12, 24), this.matAccent);
        kneeHalo1.position.set(0, 0, 0.045);
        kneeGroup.add(kneeHalo1);

        const kneeHalo2 = new THREE.Mesh(new THREE.TorusGeometry(0.038, 0.006, 10, 20), this.matAccent);
        kneeHalo2.position.set(0, 0, 0.065);
        kneeGroup.add(kneeHalo2);

        register("cyber", kneeGroup, leg.knee);

        // Sculpted Shin Greaves with Full Knee-to-Boot Inner Core
        const calfGroup = new THREE.Group();
        calfGroup.position.set(0, -0.225, 0);

        const shinCore = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.054, 0.56, 18), this.matChassis);
        shinCore.position.set(0, 0, 0);
        calfGroup.add(shinCore);

        const shinGreaveGeo = new THREE.CylinderGeometry(0.078, 0.066, 0.44, 18);
        shinGreaveGeo.scale(1.12, 1.0, 0.85);
        const shinGuard = new THREE.Mesh(shinGreaveGeo, this.matArmor);
        shinGuard.position.set(0, 0.02, 0);
        calfGroup.add(shinGuard);

        const shinGlow = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.26, 0.014), this.matAccent);
        shinGlow.position.set(0, 0, 0.075);
        calfGroup.add(shinGlow);

        register("cyber", calfGroup, leg.calf);

        // Mag-Lev Cyber Combat Boots with Illuminated Neon Hover Soles
        const bootGroup = new THREE.Group();
        bootGroup.position.set(0, 0, 0.02);

        const bootPlate = new THREE.Mesh(new THREE.BoxGeometry(0.120, 0.060, 0.24), this.matChassis);
        bootGroup.add(bootPlate);

        const toeCap = new THREE.Mesh(new THREE.CylinderGeometry(0.050, 0.050, 0.105, 16), this.matChrome);
        toeCap.rotation.z = Math.PI / 2;
        toeCap.position.set(0, 0.008, 0.115);
        bootGroup.add(toeCap);

        // Neon Hover Sole Glow Strips
        const bootSole = new THREE.Mesh(new THREE.BoxGeometry(0.125, 0.016, 0.25), this.matAccent);
        bootSole.position.set(0, -0.032, 0.01);
        bootGroup.add(bootSole);

        const heelGlow = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.07, 10), this.matChrome);
        heelGlow.rotation.x = Math.PI / 2;
        heelGlow.position.set(0, -0.008, -0.09);
        bootGroup.add(heelGlow);

        register("cyber", bootGroup, leg.foot);
      });
    }

    // 1f. Futuristic Temporal Cyber Nodes on Head
    const headCyberGroup = new THREE.Group();
    headCyberGroup.position.set(0, 0.12, 0.18);

    [-0.28, 0.28].forEach((tx) => {
      const isLeft = tx < 0;
      const temporalNode = new THREE.Mesh(new THREE.CylinderGeometry(0.020, 0.020, 0.028, 16), this.matChrome);
      temporalNode.rotation.z = Math.PI / 2;
      temporalNode.position.set(tx, 0, 0);
      headCyberGroup.add(temporalNode);

      const nodeRing = new THREE.Mesh(new THREE.TorusGeometry(0.018, 0.005, 8, 20), this.matAccent);
      nodeRing.rotation.y = Math.PI / 2;
      nodeRing.position.set(tx + (isLeft ? -0.014 : 0.014), 0, 0);
      headCyberGroup.add(nodeRing);
    });

    register("cyber", headCyberGroup, this.headGroup);

    // ==========================================
    // 1. STUDENT SCHOOL UNIFORM (CONTOURED BLAZER, SHIELD CREST, FULL SLEEVES & CAP)
    // ==========================================
    const studentTorso = new THREE.Group();
    attachContouredTorso(studentTorso, this.matSuitNavy, { openFrontAngle: 0.34 });
    attachDressShirtAndLapels(studentTorso, this.matSuitNavy, this.matSuitLapel, this.matShirtWhite, {
      tieMat: this.matTieRed,
      tieClipMat: null,
      btnMat: this.matSpaceGold,
      buttonYs: [-0.04, -0.12]
    });

    // Academic Crest Shield Symbol on Left Breast Pocket
    const crestGroup = new THREE.Group();
    crestGroup.position.set(-0.118, 0.125, 0.126);
    crestGroup.rotation.y = -0.18;

    crestGroup.add(new THREE.Mesh(new THREE.BoxGeometry(0.062, 0.076, 0.012), this.matSpaceGold));
    const bookSymbol = new THREE.Mesh(new THREE.BoxGeometry(0.040, 0.030, 0.010), this.matSuitNavy);
    bookSymbol.position.set(0, 0.008, 0.008);
    crestGroup.add(bookSymbol);
    const starSymbol = new THREE.Mesh(new THREE.CircleGeometry(0.010, 8), this.matSpaceGold);
    starSymbol.position.set(0, -0.020, 0.012);
    crestGroup.add(starSymbol);
    studentTorso.add(crestGroup);

    attachPelvisWrap(studentTorso, this.matSuitNavy);
    register("student", studentTorso, this.torsoGroup);

    // Academic Graduation Mortarboard Cap (Fitted onto sculpted cranium)
    const studentCap = new THREE.Group();
    studentCap.position.set(0, 0.43, -0.01);

    const capBase = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.26, 0.12, 24), this.matSuitNavy);
    capBase.position.set(0, 0.02, 0);
    studentCap.add(capBase);

    const capPlate = new THREE.Mesh(new THREE.BoxGeometry(0.50, 0.018, 0.50), this.matSuitNavy);
    capPlate.position.set(0, 0.08, 0);
    capPlate.rotation.x = 0.06;
    studentCap.add(capPlate);

    const tasselButton = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.016, 12), this.matSpaceGold);
    tasselButton.position.set(0, 0.10, 0);
    studentCap.add(tasselButton);

    const tasselCord = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.011, 0.20, 8), this.matSpaceGold);
    tasselCord.position.set(0.18, 0.02, 0.09);
    tasselCord.rotation.z = -0.3;
    studentCap.add(tasselCord);

    register("student", studentCap, this.headGroup);

    attachTailoredSleeves("student", this.matSuitNavy, this.matSuitNavy, this.matSuitNavy, this.matShirtWhite);
    attachTrouserSegments("student", this.matSuitNavy);
    attachFootwear("student", this.matChassis, this.matSole, this.matLaces, "oxford");

    // ==========================================
    // 2. SCIENTIST LAB COAT (TAILORED LAB COAT, STETHOSCOPE, BADGE & GLASSES)
    // ==========================================
    const scientistTorso = new THREE.Group();
    attachContouredTorso(scientistTorso, this.matLabCoat, {
      openFrontAngle: 0.34,
      skirtHeight: 0.26,
      skirtBotScale: 1.15
    });
    attachDressShirtAndLapels(scientistTorso, this.matLabCoat, this.matLabCoat, this.matShirtWhite, {
      tieMat: this.matMissionBlue,
      tieClipMat: this.matChrome,
      btnMat: this.matChrome,
      buttonYs: [-0.04, -0.12]
    });

    // Pinned Research ID Badge on Right Chest
    const badgeGroup = new THREE.Group();
    badgeGroup.position.set(0.122, 0.122, 0.128);
    badgeGroup.rotation.y = 0.18;

    badgeGroup.add(new THREE.Mesh(new THREE.BoxGeometry(0.070, 0.092, 0.012), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.2 })));
    const badgePhoto = new THREE.Mesh(new THREE.BoxGeometry(0.048, 0.040, 0.008), this.matMissionBlue);
    badgePhoto.position.set(0, 0.018, 0.008);
    badgeGroup.add(badgePhoto);
    const badgeBarcode = new THREE.Mesh(new THREE.BoxGeometry(0.052, 0.013, 0.008), this.matJoint);
    badgeBarcode.position.set(0, -0.026, 0.008);
    badgeGroup.add(badgeBarcode);
    const badgeClip = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.018, 0.014), this.matChrome);
    badgeClip.position.set(0, 0.055, 0.008);
    badgeGroup.add(badgeClip);
    scientistTorso.add(badgeGroup);

    // Left Coat Pocket with Silver & Blue Technical Pens
    const sciPocket = new THREE.Mesh(new THREE.BoxGeometry(0.076, 0.072, 0.014), this.matLabCoat);
    sciPocket.position.set(-0.122, 0.095, 0.126);
    sciPocket.rotation.y = -0.18;
    scientistTorso.add(sciPocket);

    const silverPen = new THREE.Mesh(new THREE.CylinderGeometry(0.0045, 0.0045, 0.085, 8), this.matChrome);
    silverPen.position.set(-0.114, 0.140, 0.132);
    scientistTorso.add(silverPen);

    const bluePen = new THREE.Mesh(new THREE.CylinderGeometry(0.0045, 0.0045, 0.085, 8), this.matMissionBlue);
    bluePen.position.set(-0.130, 0.140, 0.132);
    scientistTorso.add(bluePen);

    // Scientific Stethoscope draped naturally around collar
    const stethTubing = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.011, 12, 28), this.matStethoscope);
    stethTubing.position.set(0, 0.25, 0.03);
    stethTubing.rotation.x = Math.PI / 2.2;
    scientistTorso.add(stethTubing);

    const chestPiece = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.012, 16), this.matChrome);
    chestPiece.rotation.x = Math.PI / 2;
    chestPiece.position.set(0.06, -0.04, 0.136);
    scientistTorso.add(chestPiece);

    attachPelvisWrap(scientistTorso, this.matSlateTrousers, 0.88);
    register("scientist", scientistTorso, this.torsoGroup);

    // Smart Research Spectacles seated right across orbital eye centers (±0.145, 0.096, 0.422)
    const glassesGroup = new THREE.Group();
    glassesGroup.position.set(0, 0.096, 0.422);

    [-0.145, 0.145].forEach((gx) => {
      const frame = new THREE.Mesh(new THREE.TorusGeometry(0.064, 0.0075, 12, 26), this.matSpaceGold);
      frame.position.set(gx, 0, 0);
      glassesGroup.add(frame);
    });

    const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.008, 0.012), this.matSpaceGold);
    bridge.position.set(0, 0.012, 0.015);
    glassesGroup.add(bridge);

    register("scientist", glassesGroup, this.headGroup);

    attachTailoredSleeves("scientist", this.matLabCoat, this.matLabCoat, this.matLabCoat, this.matShirtWhite);
    attachTrouserSegments("scientist", this.matSlateTrousers);
    attachFootwear("scientist", this.matLabCoat, this.matChassis, this.matLaces, "oxford");

    // ==========================================
    // 3. STREETWEAR HOODIE (SCULPTED PULLOVER, FULL SLEEVES, KANGAROO POUCH & DENIM)
    // ==========================================
    const hoodieTorso = new THREE.Group();
    attachContouredTorso(hoodieTorso, this.matHoodie, {
      rTop: 0.228,
      rBot: 0.204,
      openFrontAngle: 0.0
    });

    const kPouch = new THREE.Mesh(
      new THREE.BoxGeometry(0.25, 0.14, 0.032),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.82 })
    );
    kPouch.position.set(0, -0.065, 0.128);
    hoodieTorso.add(kPouch);

    const hoodCollar = new THREE.Mesh(new THREE.TorusGeometry(0.165, 0.052, 12, 24), this.matHoodie);
    hoodCollar.position.set(0, 0.285, -0.025);
    hoodCollar.rotation.x = Math.PI / 2.6;
    hoodieTorso.add(hoodCollar);

    // Glowing Neon Cyber Tech Symbol on Center Chest
    const neonSymbol = new THREE.Mesh(new THREE.ConeGeometry(0.042, 0.075, 3), this.matAccent);
    neonSymbol.rotation.z = Math.PI;
    neonSymbol.position.set(0, 0.125, 0.132);
    hoodieTorso.add(neonSymbol);

    [-0.058, 0.058].forEach((dx) => {
      const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.005, 0.15, 8), this.matShirtWhite);
      cord.position.set(dx, 0.14, 0.132);
      hoodieTorso.add(cord);
    });

    attachPelvisWrap(hoodieTorso, this.matJeans);
    register("hoodie", hoodieTorso, this.torsoGroup);

    attachTailoredSleeves("hoodie", this.matHoodie, this.matHoodie, this.matHoodie, this.matHoodie, this.matShirtWhite);
    attachTrouserSegments("hoodie", this.matJeans);
    attachFootwear("hoodie", this.matShirtWhite, this.matAccent, this.matHoodie, "oxford");

    // ==========================================
    // 4. ASTRONAUT SPACE SUIT (PRESSURIZED EVA SHELL, TELEMETRY LEDS & FULL SLEEVES)
    // ==========================================
    const astroTorso = new THREE.Group();
    attachContouredTorso(astroTorso, this.matSpaceSuit, {
      rTop: 0.232,
      rBot: 0.208,
      openFrontAngle: 0.0
    });

    [-0.12, 0.12].forEach((vx) => {
      const valve = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.032, 16), this.matSpaceGold);
      valve.rotation.x = Math.PI / 2;
      valve.position.set(vx, 0.13, 0.132);
      astroTorso.add(valve);
    });

    // Spaceflight Mission Patch Symbol on Chest
    const patchGroup = new THREE.Group();
    patchGroup.position.set(-0.125, 0.145, 0.134);
    patchGroup.add(new THREE.Mesh(new THREE.CircleGeometry(0.034, 20), this.matMissionBlue));
    const patchOrbit = new THREE.Mesh(new THREE.TorusGeometry(0.023, 0.0045, 8, 16), this.matSpaceGold);
    patchOrbit.position.set(0, 0, 0.004);
    patchGroup.add(patchOrbit);
    const patchStar = new THREE.Mesh(new THREE.CircleGeometry(0.008, 8), this.matShirtWhite);
    patchStar.position.set(0, 0, 0.008);
    patchGroup.add(patchStar);
    astroTorso.add(patchGroup);

    // Chest Telemetry Status Box with Flush Multi-Colored LEDs
    const telemetryBox = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.068, 0.024), this.matJoint);
    telemetryBox.position.set(0, 0.015, 0.132);
    astroTorso.add(telemetryBox);

    [
      { x: -0.048, color: 0x22c55e },
      { x: 0.0, color: 0xf59e0b },
      { x: 0.048, color: 0x38bdf8 }
    ].forEach((led) => {
      const dot = new THREE.Mesh(new THREE.SphereGeometry(0.009, 8, 8), new THREE.MeshStandardMaterial({
        color: led.color,
        emissive: led.color,
        emissiveIntensity: 0.9
      }));
      dot.position.set(led.x, 0.015, 0.146);
      astroTorso.add(dot);
    });

    const backpack = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.41, 0.16), this.matChassis);
    backpack.position.set(0, 0.06, -0.155);
    astroTorso.add(backpack);

    [-0.13, 0.13].forEach((tx) => {
      const thruster = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.036, 0.06, 16), this.matSpaceGold);
      thruster.position.set(tx, 0.28, -0.155);
      astroTorso.add(thruster);
    });

    attachPelvisWrap(astroTorso, this.matSpaceSuit, 1.04);
    register("astronaut", astroTorso, this.torsoGroup);

    // Comms Headset seated cleanly over right ear (0.395, 0.025, 0)
    const commsGroup = new THREE.Group();
    const commsBase = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.026, 16), this.matChassis);
    commsBase.rotation.z = Math.PI / 2;
    commsBase.position.set(0.395, 0.025, 0.0);
    commsGroup.add(commsBase);

    const micBoom = new THREE.Mesh(new THREE.CylinderGeometry(0.0055, 0.0055, 0.21, 8), this.matSpaceGold);
    micBoom.rotation.x = Math.PI / 2.8;
    micBoom.rotation.z = -Math.PI / 3.5;
    micBoom.position.set(0.31, -0.045, 0.16);
    commsGroup.add(micBoom);

    register("astronaut", commsGroup, this.headGroup);

    attachTailoredSleeves("astronaut", this.matSpaceSuit, this.matSpaceSuit, this.matSpaceSuit, this.matSpaceSuit, this.matSpaceGold);
    attachTrouserSegments("astronaut", this.matSpaceSuit, null, 0.003);
    attachFootwear("astronaut", this.matSpaceSuit, this.matChassis, this.matSpaceGold, "oxford");
  }

  setOutfit(outfitKey, playSound = false) {
    if (!outfitKey) return this.currentOutfit;
    let cleanKey = outfitKey.toLowerCase().trim();
    if (cleanKey === "v2" || cleanKey === "v2_cyber" || cleanKey === "android" || cleanKey === "robot" || cleanKey === "new") {
      cleanKey = "cyber";
    } else if (cleanKey === "tux" || cleanKey === "gala" || cleanKey === "dinner_suit") {
      cleanKey = "tuxedo";
    } else if (cleanKey === "sherwani" || cleanKey === "kurta" || cleanKey === "ethnic" || cleanKey === "traditional") {
      cleanKey = "royal";
    } else if (cleanKey === "coat" || cleanKey === "trenchcoat" || cleanKey === "detective") {
      cleanKey = "trench";
    } else if (cleanKey === "bomber" || cleanKey === "letterman" || cleanKey === "jacket") {
      cleanKey = "varsity";
    }
    const validOutfits = ["suit", "tuxedo", "royal", "trench", "varsity", "cyber", "student", "scientist", "hoodie", "astronaut", "physique", "none"];
    if (!validOutfits.includes(cleanKey)) return this.currentOutfit;
    this.currentOutfit = cleanKey;

    if (this.wardrobeParts) {
      Object.keys(this.wardrobeParts).forEach((key) => {
        const isSelected = (key === cleanKey);
        this.wardrobeParts[key].forEach((part) => {
          part.visible = isSelected;
        });
      });
    }

    // Dynamic Skin Culling: Hide bare chest, shoulders, upper/forearms & legs when clothed (hands stay visible!)
    const coveredOutfits = ["suit", "tuxedo", "royal", "trench", "varsity", "cyber", "student", "scientist", "hoodie", "astronaut"];
    const isCovered = coveredOutfits.includes(cleanKey);

    if (this.robotGroup) this.robotGroup.visible = true;
    if (this.headGroup) this.headGroup.visible = true;
    if (this.torsoGroup) this.torsoGroup.visible = true;
    if (this.legsGroup) this.legsGroup.visible = true;

    if (this.torsoSkinGroup) {
      this.torsoSkinGroup.visible = !isCovered;
    }
    // Exposed skin groups on shoulders/arms hide under full-sleeve garments while sculpted hands remain 100% visible
    [this.leftArm, this.rightArm].forEach((arm) => {
      if (!arm) return;
      if (arm.group) arm.group.visible = true;
      if (arm.deltoidGroup) arm.deltoidGroup.visible = !isCovered;
      if (arm.upperSkinGroup) arm.upperSkinGroup.visible = !isCovered;
      if (arm.foreSkinGroup) arm.foreSkinGroup.visible = !isCovered;
      if (arm.hand) arm.hand.visible = true;
    });
    [this.leftLeg, this.rightLeg].forEach((leg) => {
      if (!leg) return;
      if (leg.hipSkinGroup) leg.hipSkinGroup.visible = !isCovered;
      if (leg.thighSkinGroup) leg.thighSkinGroup.visible = !isCovered;
      if (leg.kneeSkinGroup) leg.kneeSkinGroup.visible = !isCovered;
      if (leg.calfSkinGroup) leg.calfSkinGroup.visible = !isCovered;
      if (leg.footSkinGroup) leg.footSkinGroup.visible = !isCovered;
    });

    // Play transformation SFX only if interactively requested
    if (playSound && window.AudioEngine) {
      try {
        if (window.AudioEngine.playChime) window.AudioEngine.playChime();
        else if (window.AudioEngine.playRobotChirp) window.AudioEngine.playRobotChirp();
      } catch (audioErr) {
        // Silently ignore audio autoplay restrictions
      }
    }
    return this.currentOutfit;
  }

  setMuscleLevel(level) {
    const levels = {
      lean: 0.75,
      athletic: 1.0,
      muscular: 1.38,
      bodybuilder: 1.75
    };
    if (typeof level === "string") {
      const key = level.toLowerCase().trim();
      if (levels[key] !== undefined) {
        this.targetMuscleLevel = levels[key];
        this.muscleLevel = levels[key];
        this.muscleLevelName = key;
      }
    } else if (typeof level === "number") {
      this.targetMuscleLevel = level;
      this.muscleLevel = level;
    }
    return this.getMuscleLevelName();
  }

  getMuscleLevelName() {
    if (this.muscleLevelName) return this.muscleLevelName;
    const val = this.targetMuscleLevel || this.muscleLevel || 1.0;
    if (val < 0.88) return "lean";
    if (val < 1.18) return "athletic";
    if (val < 1.55) return "muscular";
    return "bodybuilder";
  }

  gainMuscle() {
    const cycle = ["lean", "athletic", "muscular", "bodybuilder"];
    const current = this.getMuscleLevelName();
    const nextIdx = (cycle.indexOf(current) + 1) % cycle.length;
    const next = cycle[nextIdx];
    this.setMuscleLevel(next);
    return next;
  }

  buildHoloPlatform() {
    this.holoStage = new THREE.Group();
    this.holoStage.position.set(0, -1.33, 0);

    // Main Hologram Projector Ring
    const baseDisk = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.05, 0.06, 36), this.matChassis);
    this.holoStage.add(baseDisk);

    const outerRing = new THREE.Mesh(new THREE.TorusGeometry(0.92, 0.025, 16, 40), this.matChrome);
    outerRing.rotation.x = Math.PI / 2;
    outerRing.position.set(0, 0.035, 0);
    this.holoStage.add(outerRing);

    const innerGlowRing = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.02, 16, 40), this.matAccent);
    innerGlowRing.rotation.x = Math.PI / 2;
    innerGlowRing.position.set(0, 0.036, 0);
    this.holoStage.add(innerGlowRing);

    // Dual Foot Contact Target Rings directly beneath each foot
    [-0.22, 0.22].forEach((fx) => {
      const footTarget = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.012, 12, 24), this.matAccent);
      footTarget.rotation.x = Math.PI / 2;
      footTarget.position.set(fx, 0.037, 0.05);
      this.holoStage.add(footTarget);
    });

    this.scene.add(this.holoStage);
  }

  buildAIWallpaper() {
    this.aiWallpaperGroup = new THREE.Group();
    this.aiWallpaperGroup.position.set(0, 0.25, -4.8); // Deep in background behind platform & avatar
    this.aiWallpaperGroup.renderOrder = -1; // Render background elements first
    this.scene.add(this.aiWallpaperGroup);

    const p = this.themes[this.currentTheme] || this.themes["amber_hazard"];
    const accentCol = p.accent || 0xff7700;
    const glowCol = p.glow || 0xff9900;

    // Dedicated materials for the 3D wallpaper (depthWrite: false ensures background never clips foreground robot)
    this.matWallpaperNode = new THREE.MeshBasicMaterial({
      color: glowCol,
      transparent: true,
      opacity: 0.85,
      depthWrite: false
    });

    this.matWallpaperLine = new THREE.LineBasicMaterial({
      color: accentCol,
      transparent: true,
      opacity: 0.28,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    this.matWallpaperRing = new THREE.MeshBasicMaterial({
      color: accentCol,
      wireframe: true,
      transparent: true,
      opacity: 0.35,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    this.matWallpaperParticle = new THREE.MeshBasicMaterial({
      color: glowCol,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    // 1. Synaptic Neural Network Nodes & Connections
    const nodeCount = 64;
    const nodeCoords = [];
    this.aiWallpaperNodes = [];

    const nodeGeo = new THREE.SphereGeometry(0.038, 8, 8);
    for (let i = 0; i < nodeCount; i++) {
      const theta = Math.random() * Math.PI * 2;
      const u = Math.random() * 2 - 1;
      const r = 2.0 + Math.random() * 2.8;
      const x = Math.sqrt(1 - u * u) * Math.cos(theta) * r * 1.5;
      const y = Math.sqrt(1 - u * u) * Math.sin(theta) * r * 0.95;
      const z = (Math.random() - 0.5) * 2.2;

      const nodeMesh = new THREE.Mesh(nodeGeo, this.matWallpaperNode);
      nodeMesh.position.set(x, y, z);
      nodeMesh.userData = {
        baseX: x, baseY: y, baseZ: z,
        phase: Math.random() * Math.PI * 2,
        speed: 0.8 + Math.random() * 1.2
      };
      this.aiWallpaperGroup.add(nodeMesh);
      this.aiWallpaperNodes.push(nodeMesh);
      nodeCoords.push(new THREE.Vector3(x, y, z));
    }

    // Proximity neural filaments (LineSegments)
    const linePositions = [];
    const maxDist = 1.65;
    for (let i = 0; i < nodeCoords.length; i++) {
      let connections = 0;
      for (let j = i + 1; j < nodeCoords.length; j++) {
        const d = nodeCoords[i].distanceTo(nodeCoords[j]);
        if (d < maxDist && connections < 4) {
          linePositions.push(nodeCoords[i].x, nodeCoords[i].y, nodeCoords[i].z);
          linePositions.push(nodeCoords[j].x, nodeCoords[j].y, nodeCoords[j].z);
          connections++;
        }
      }
    }

    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute("position", new THREE.Float32BufferAttribute(linePositions, 3));
    this.aiWallpaperLines = new THREE.LineSegments(lineGeo, this.matWallpaperLine);
    this.aiWallpaperGroup.add(this.aiWallpaperLines);

    // 2. Concentric Biometric AI Consciousness Halo Rings
    this.aiWallpaperRings = [];
    const ringSpecs = [
      { radius: 1.15, tube: 0.012, segs: 48, rotSpeed: 0.08, tilt: 0.08 },
      { radius: 1.85, tube: 0.009, segs: 64, rotSpeed: -0.05, tilt: -0.12 },
      { radius: 2.75, tube: 0.007, segs: 72, rotSpeed: 0.03, tilt: 0.04 }
    ];

    ringSpecs.forEach((spec, idx) => {
      const ringGeo = new THREE.TorusGeometry(spec.radius, spec.tube, 8, spec.segs);
      const ringMesh = new THREE.Mesh(ringGeo, this.matWallpaperRing);
      ringMesh.rotation.x = spec.tilt;
      ringMesh.rotation.y = idx * 0.4;
      ringMesh.userData = { rotSpeed: spec.rotSpeed, baseRadius: spec.radius };
      this.aiWallpaperGroup.add(ringMesh);
      this.aiWallpaperRings.push(ringMesh);

      // Biometric radial tick notches
      if (idx > 0) {
        const notchCount = 12;
        for (let k = 0; k < notchCount; k++) {
          const angle = (k / notchCount) * Math.PI * 2;
          const notch = new THREE.Mesh(new THREE.BoxGeometry(0.015, 0.08, 0.015), this.matWallpaperNode);
          notch.position.set(Math.cos(angle) * spec.radius, Math.sin(angle) * spec.radius, 0);
          notch.rotation.z = angle;
          ringMesh.add(notch);
        }
      }
    });

    // 3. Floating AI Data Glyphs / Synergistic Ambient Holographic Particles
    this.aiWallpaperDataParticles = [];
    const particleCount = 45;
    const particleGeo = new THREE.BoxGeometry(0.045, 0.045, 0.045);
    for (let i = 0; i < particleCount; i++) {
      const pMesh = new THREE.Mesh(particleGeo, this.matWallpaperParticle);
      const px = (Math.random() - 0.5) * 8.0;
      const py = -2.5 + Math.random() * 5.5;
      const pz = (Math.random() - 0.5) * 3.5;
      pMesh.position.set(px, py, pz);
      pMesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
      pMesh.userData = {
        vy: 0.15 + Math.random() * 0.25,
        rotX: (Math.random() - 0.5) * 1.5,
        rotY: (Math.random() - 0.5) * 1.5,
        initialY: -2.5,
        maxY: 3.2
      };
      this.aiWallpaperGroup.add(pMesh);
      this.aiWallpaperDataParticles.push(pMesh);
    }
  }

  // --- INTERACTIVE ACTIONS & GESTURES ARCHITECTURE ---

  /**
   * Execute a robot action gesture with promise-based lifecycle.
   * @param {string} actionName - 'hello', 'bye', 'hifi', 'kiss', 'salute', 'think', 'nod', 'shakeHead', 'celebrate', 'dance'
   * @param {Function} [onComplete] - Optional callback invoked when action concludes
   * @param {number} [duration] - Optional override duration in seconds
   * @param {Object} [options] - Options such as { silent: true }
   * @returns {Promise<void>}
   */
  doAction(actionName, onComplete, duration = null, options = {}) {
    // Prevent re-triggering or repeating the same gesture (especially "hello") mid-action or on rapid double calls
    const nowMs = Date.now();
    if (actionName === "hello" && (this.currentAction === "hello" || (this._lastHelloTrigger && nowMs - this._lastHelloTrigger < 1200))) {
      return Promise.resolve();
    }
    if (this.currentAction === actionName && this.actionTimer < 1.8) {
      return Promise.resolve();
    }
    if (actionName === "hello") {
      this._lastHelloTrigger = nowMs;
    }

    this.currentAction = actionName;
    this.actionTimer = 0;
    this.actionDuration = duration || (actionName === "dance" ? 12.0 : (actionName === "hello" ? 4.8 : null));
    const isSilent = Boolean(options && options.silent);

    return new Promise((resolve) => {
      this._actionResolver = () => {
        if (typeof onComplete === "function") {
          try { onComplete(); } catch (err) { console.error("Action onComplete error:", err); }
        }
        resolve();
      };

      if (actionName === "hello") {
        this.setExpression("happy");
      } else if (actionName === "bye") {
        this.setExpression("happy");
      } else if (actionName === "hifi") {
        this.setExpression("happy");
        this.isHifiReady = true;
        this.hifiSlapped = false;
        if (window.AudioEngine) {
          window.AudioEngine.playRobotChirp();
        }
      } else if (actionName === "kiss") {
        this.setExpression("happy");
        if (window.AudioEngine) {
          if (window.AudioEngine.playKissSound) window.AudioEngine.playKissSound();
          else window.AudioEngine.playRobotChirp();
        }
        setTimeout(() => this.spawnHeartParticles(), 1200);
      } else if (actionName === "salute") {
        this.setExpression("idle");
        if (window.AudioEngine) {
          if (window.AudioEngine.playSalute) window.AudioEngine.playSalute();
          else window.AudioEngine.playServoHum();
        }
      } else if (actionName === "think") {
        this.setExpression("thinking");
        if (window.AudioEngine && window.AudioEngine.playServoHum) {
          window.AudioEngine.playServoHum();
        }
      } else if (actionName === "nod") {
        this.setExpression("happy");
        if (window.AudioEngine && window.AudioEngine.playChime) {
          window.AudioEngine.playChime();
        }
      } else if (actionName === "shakeHead") {
        this.setExpression("idle");
        if (window.AudioEngine && window.AudioEngine.playHydraulicClick) {
          window.AudioEngine.playHydraulicClick();
        }
      } else if (actionName === "celebrate") {
        this.setExpression("happy");
        if (window.AudioEngine) {
          if (window.AudioEngine.playVictoryFanfare) window.AudioEngine.playVictoryFanfare();
          else if (window.AudioEngine.playChime) window.AudioEngine.playChime();
        }
      } else if (actionName === "flex") {
        this.setExpression("happy");
        if (window.AudioEngine) {
          if (window.AudioEngine.playServoHum) window.AudioEngine.playServoHum();
        }
      } else if (actionName === "dance") {
        this.setExpression("happy");
        // DANCE MODE: Stop any voice synthesis immediately — give pure music groove and dance choreography
        if (window.AudioEngine) {
          if (window.AudioEngine.stopSpeaking) window.AudioEngine.stopSpeaking();
          if (window.AudioEngine.playDanceBeat) window.AudioEngine.playDanceBeat(this.actionDuration || 12.0);
        }
      }
    });
  }

  endAction() {
    this.currentAction = null;
    this.actionTimer = 0;
    this.isHifiReady = false;
    this.hifiSlapped = false;
    if (this.robotGroup) {
      this.robotGroup.position.y = 0;
      this.robotGroup.position.x = 0;
      this.robotGroup.position.z = 0;
      this.robotGroup.rotation.y = 0;
    }
    if (this.torsoGroup) {
      this.torsoGroup.rotation.x = 0;
      this.torsoGroup.rotation.y = 0;
      this.torsoGroup.rotation.z = 0;
    }
    if (window.AudioEngine && typeof window.AudioEngine.stopDanceBeat === "function") {
      window.AudioEngine.stopDanceBeat();
    }
    this.setExpression("idle");
    if (this._actionResolver) {
      const resolve = this._actionResolver;
      this._actionResolver = null;
      resolve();
    }
  }

  // First-Class Convenient Action Methods
  dance(onComplete) {
    return this.doAction("dance", onComplete, 12.0, { silent: true });
  }
  hello(onComplete, options = {}) {
    return this.doAction("hello", onComplete, 2.6, options);
  }

  bye(onComplete, options = {}) {
    return this.doAction("bye", onComplete, null, options);
  }

  hifi(onComplete) {
    return this.doAction("hifi", onComplete);
  }

  kiss(onComplete) {
    return this.doAction("kiss", onComplete);
  }

  salute(onComplete) {
    return this.doAction("salute", onComplete);
  }

  think(duration = 2.5, onComplete) {
    return this.doAction("think", onComplete, duration);
  }

  nod(onComplete) {
    return this.doAction("nod", onComplete);
  }

  shakeHead(onComplete) {
    return this.doAction("shakeHead", onComplete);
  }

  celebrate(onComplete) {
    return this.doAction("celebrate", onComplete);
  }

  flex(onComplete) {
    return this.doAction("flex", onComplete, 3.2);
  }

  stopAction() {
    this.endAction();
  }

  spawnHeartParticles() {
    const x = 0, y = 0;
    const heartShape = new THREE.Shape();
    heartShape.moveTo(x + 0.05, y + 0.05);
    heartShape.bezierCurveTo(x + 0.05, y + 0.05, x + 0.04, y, x, y);
    heartShape.bezierCurveTo(x - 0.06, y, x - 0.06, y + 0.07, x - 0.06, y + 0.07);
    heartShape.bezierCurveTo(x - 0.06, y + 0.11, x - 0.03, y + 0.154, x + 0.05, y + 0.19);
    heartShape.bezierCurveTo(x + 0.12, y + 0.154, x + 0.16, y + 0.11, x + 0.16, y + 0.07);
    heartShape.bezierCurveTo(x + 0.16, y + 0.07, x + 0.16, y, x + 0.10, y);
    heartShape.bezierCurveTo(x + 0.07, y, x + 0.05, y + 0.05, x + 0.05, y + 0.05);

    for (let i = 0; i < 10; i++) {
      const heartGeo = new THREE.ShapeGeometry(heartShape);
      const heart = new THREE.Mesh(heartGeo, this.matHeart);
      heart.rotation.z = Math.PI;
      heart.scale.set(0.38, 0.38, 0.38);
      heart.position.set(
        0.12 + (Math.random() - 0.5) * 0.14,
        0.48 + (Math.random() - 0.5) * 0.10,
        0.58 + Math.random() * 0.12
      );
      heart.userData = {
        vx: (Math.random() - 0.5) * 0.40,
        vy: 0.25 + Math.random() * 0.35,
        vz: 1.1 + Math.random() * 0.7,
        rotV: (Math.random() - 0.5) * 4.0,
        life: 1.2
      };
      this.heartParticles.push(heart);
      this.scene.add(heart);
    }
  }

  // --- CURSOR ORBIT, DRAG & ZOOM CONTROLS ---

  setupInteractions() {
    // 1. Mouse Drag to Orbit 360-Degrees Around Humanoid Model
    this.container.addEventListener("mousedown", (e) => {
      this.isDragging = true;
      this.previousMousePosition = { x: e.clientX, y: e.clientY };

      // High-five clap interaction if in hifi action mode
      if (this.isHifiReady) {
        this.triggerHighFiveClap();
      }
    });

    window.addEventListener("mouseup", () => {
      this.isDragging = false;
    });

    window.addEventListener("mousemove", (e) => {
      const rect = this.container.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      // Normalized coordinates (-1 to +1) for Head Inverse Kinematics
      this.mouse.targetX = (x / rect.width) * 2 - 1;
      this.mouse.targetY = -(y / rect.height) * 2 + 1;

      // Orbit Dragging
      if (this.isDragging) {
        const deltaX = e.clientX - this.previousMousePosition.x;
        const deltaY = e.clientY - this.previousMousePosition.y;

        this.targetRotationY += deltaX * 0.008;
        this.targetRotationX += deltaY * 0.008;

        // Clamp vertical pitch to prevent flipping
        this.targetRotationX = Math.max(-0.6, Math.min(0.6, this.targetRotationX));

        this.previousMousePosition = { x: e.clientX, y: e.clientY };
      }
    });

    // 2. Cursor Scroll Wheel Zoom (Smoothly Zoom In / Out)
    this.container.addEventListener("wheel", (e) => {
      e.preventDefault();
      const zoomDelta = e.deltaY * 0.0025;
      this.targetCameraDistance += zoomDelta;
      // Clamp zoom limits: close macro inspection (1.2) to wide full view with ample space (7.5)
      this.targetCameraDistance = Math.max(1.2, Math.min(7.5, this.targetCameraDistance));
    }, { passive: false });

    // Double-click to reset view
    this.container.addEventListener("dblclick", () => {
      this.resetCameraView();
    });

    window.addEventListener("resize", () => this.onResize());
  }

  triggerHighFiveClap() {
    if (!this.isHifiReady) return;
    this.isHifiReady = false;
    this.hifiSlapped = true;
    this.hifiSlapTimer = 0;
    if (window.AudioEngine) {
      if (window.AudioEngine.playClap) window.AudioEngine.playClap();
      else if (window.AudioEngine.playHydraulicClick) window.AudioEngine.playHydraulicClick();
    }
    this.setExpression("happy");
  }

  onHifiHit() {
    this.triggerHighFiveClap();
  }

  resetCameraView() {
    this.targetCameraDistance = 5.55;
    this.targetRotationX = 0.05;
    this.targetRotationY = 0;
    this.cameraLookTarget.set(0, 0.08, 0);
  }

  setCameraView(mode, immediate = false) {
    if (mode === "command" || mode === "full") {
      this.targetCameraDistance = 5.55;
      this.targetRotationX = 0.05;
      this.targetRotationY = 0;
      this.cameraLookTarget.set(0, 0.08, 0);
    } else if (mode === "legs") {
      this.targetCameraDistance = 3.2;
      this.targetRotationX = -0.05;
      this.targetRotationY = 0;
      this.cameraLookTarget.set(0, -0.65, 0);
    } else if (mode === "eyes") {
      this.targetCameraDistance = 1.15;
      this.targetRotationX = 0.02;
      this.targetRotationY = 0;
      this.cameraLookTarget.set(0, 0.80, 0.14);
    } else if (mode === "hands") {
      this.targetCameraDistance = 2.4;
      this.targetRotationX = 0.15;
      this.targetRotationY = 0;
      this.cameraLookTarget.set(0, 0.05, 0);
    }
    if (immediate) {
      this.cameraDistance = this.targetCameraDistance;
      this.cameraRotationX = this.targetRotationX;
      this.cameraRotationY = this.targetRotationY;
      this.updateCameraPosition();
    }
  }

  toggleOrbit() {
    this.isOrbiting = !this.isOrbiting;
    if (!this.isOrbiting) {
      this.resetCameraView();
    }
    return this.isOrbiting;
  }

  toggleHoloStage() {
    this.holoStageVisible = !this.holoStageVisible;
    if (this.holoStage) this.holoStage.visible = this.holoStageVisible;
    return this.holoStageVisible;
  }

  pokeRobot() {
    this.isPoked = true;
    this.setExpression("happy");
    if (window.AudioEngine) window.AudioEngine.playRobotChirp();

    setTimeout(() => {
      this.isPoked = false;
      this.setExpression("idle");
    }, 1200);
  }

  setExpression(expr) {
    this.expression = expr;
    if (!this.leftBrow || !this.rightBrow) return;

    if (expr === "happy") {
      this.leftBrow.rotation.z = -0.10;
      this.rightBrow.rotation.z = 0.10;
      this.leftBrow.position.y = 0.180;
      this.rightBrow.position.y = 0.180;
      if (this.faceLips) this.faceLips.scale.set(1.06, 0.96, 1.0);
      if (this.leftEye) this.leftEye.scale.set(1.0, 0.94, 1.0);
      if (this.rightEye) this.rightEye.scale.set(1.0, 0.94, 1.0);
    } else if (expr === "speaking") {
      this.leftBrow.rotation.z = -0.05;
      this.rightBrow.rotation.z = 0.05;
      this.leftBrow.position.y = 0.176;
      this.rightBrow.position.y = 0.176;
      if (this.faceLips) this.faceLips.scale.set(1.0, 1.0, 1.0);
      if (this.leftEye) this.leftEye.scale.set(1.0, 1.0, 1.0);
      if (this.rightEye) this.rightEye.scale.set(1.0, 1.0, 1.0);
    } else if (expr === "surprised") {
      this.leftBrow.rotation.z = 0.02;
      this.rightBrow.rotation.z = -0.02;
      this.leftBrow.position.y = 0.188;
      this.rightBrow.position.y = 0.188;
      if (this.faceLips) this.faceLips.scale.set(0.94, 1.08, 1.0);
      if (this.leftEye) this.leftEye.scale.set(1.04, 1.06, 1.0);
      if (this.rightEye) this.rightEye.scale.set(1.04, 1.06, 1.0);
    } else if (expr === "thinking") {
      this.leftBrow.rotation.z = -0.14;
      this.rightBrow.rotation.z = 0.06;
      this.leftBrow.position.y = 0.166;
      this.rightBrow.position.y = 0.177;
      if (this.faceLips) this.faceLips.scale.set(0.96, 0.96, 1.0);
      if (this.leftEye) this.leftEye.scale.set(1.0, 0.97, 1.0);
      if (this.rightEye) this.rightEye.scale.set(1.0, 0.97, 1.0);
    } else {
      // Idle (aligned smoothly with sculpted brow ridge y=0.172 and orbital eye centers)
      this.leftBrow.rotation.z = -0.04;
      this.rightBrow.rotation.z = 0.04;
      this.leftBrow.position.y = 0.172;
      this.rightBrow.position.y = 0.172;
      if (this.faceLips) this.faceLips.scale.set(1.0, 1.0, 1.0);
      if (this.leftEye) this.leftEye.scale.set(1.0, 1.0, 1.0);
      if (this.rightEye) this.rightEye.scale.set(1.0, 1.0, 1.0);
    }
  }

  smile(duration = 4500) {
    this.setExpression("happy");
    if (duration > 0) {
      if (this.smileTimeout) clearTimeout(this.smileTimeout);
      this.smileTimeout = setTimeout(() => {
        if (this.expression === "happy") {
          this.setExpression("idle");
        }
      }, duration);
    }
  }

  triggerOverdrive(duration = 3500) {
    this.isOverdrive = true;
    this.setExpression("surprised");
    setTimeout(() => {
      this.isOverdrive = false;
      this.setExpression("idle");
    }, duration);
  }

  onResize() {
    if (!this.container || !this.renderer || !this.camera) return;
    const rect = (this.container && this.container.getBoundingClientRect) ? this.container.getBoundingClientRect() : null;
    const w = (rect && rect.width > 0) ? rect.width : (this.container.clientWidth || (typeof window !== "undefined" ? window.innerWidth * 0.48 : 600));
    const h = (rect && rect.height > 0) ? rect.height : (this.container.clientHeight || (typeof window !== "undefined" ? window.innerHeight - 56 : 750));
    if (w <= 0 || h <= 0 || isNaN(w) || isNaN(h)) return;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
  }

  updateCameraPosition() {
    // Spherical orbit calculation based on user drag & zoom
    this.cameraDistance += (this.targetCameraDistance - this.cameraDistance) * 0.08;
    this.cameraRotationX += (this.targetRotationX - this.cameraRotationX) * 0.08;
    this.cameraRotationY += (this.targetRotationY - this.cameraRotationY) * 0.08;

    const cx = this.cameraDistance * Math.sin(this.cameraRotationY) * Math.cos(this.cameraRotationX);
    const cy = this.cameraDistance * Math.sin(this.cameraRotationX) + this.cameraLookTarget.y;
    const cz = this.cameraDistance * Math.cos(this.cameraRotationY) * Math.cos(this.cameraRotationX);

    this.camera.position.set(cx, cy, cz);
    this.camera.lookAt(this.cameraLookTarget);
  }

  animate() {
    const raf = typeof requestAnimationFrame !== "undefined" ? requestAnimationFrame : (typeof window !== "undefined" && window.requestAnimationFrame ? window.requestAnimationFrame : ((cb) => setTimeout(cb, 16)));
    raf(() => this.animate());

    // Clamp delta tightly to 33ms max to prevent bone/animation jumps on startup or tab resume
    const delta = Math.min(this.clock.getDelta(), 0.033);
    const time = this.clock.getElapsedTime();

    // 1. Camera Orbit & Zoom Update
    if (this.isOrbiting) {
      this.targetRotationY += delta * 0.45;
    }
    this.updateCameraPosition();

    // 2. Mouse Damping for head IK
    this.mouse.x += (this.mouse.targetX - this.mouse.x) * 0.08;
    this.mouse.y += (this.mouse.targetY - this.mouse.y) * 0.08;

    // 3. Compute Smooth Base Head Target (merged smoothly with action targets in Step 6 — no fighting)
    let baseHeadTarget = { x: -this.mouse.y * 0.30, y: this.mouse.x * 0.45, z: 0 };
    if (this.headGroup && !this.isDragging) {
      if (this.expression === "thinking") {
        baseHeadTarget = { x: -0.15 + Math.sin(time * 3.0) * 0.03, y: this.mouse.x * 0.25 + 0.16, z: 0.14 };
      } else if (this.expression === "speaking") {
        baseHeadTarget = { x: -this.mouse.y * 0.28 + Math.sin(time * 2.8) * 0.022, y: this.mouse.x * 0.40, z: Math.sin(time * 1.6) * 0.012 };
      } else if (this.expression === "happy") {
        baseHeadTarget = { x: -this.mouse.y * 0.22 + Math.sin(time * 3.2) * 0.02, y: this.mouse.x * 0.38, z: 0.03 };
      }

      // Natural human hair micro-dynamics
      if (this.hairQuiff) {
        const hairSway = Math.sin(time * 3.2) * 0.008 + (this.expression === "speaking" ? Math.sin(time * 3.0) * 0.010 : 0);
        this.hairQuiff.rotation.x = hairSway;
        this.hairQuiff.rotation.z = Math.cos(time * 2.8) * 0.005;
      }
    }

    if (this.leftEye && this.rightEye) {
      const gx = this.mouse.x * 0.026;
      const gy = this.mouse.y * 0.018;

      if (this.leftEye.userData.gazeGroup) {
        this.leftEye.userData.gazeGroup.position.x = gx;
        this.leftEye.userData.gazeGroup.position.y = gy;
      }
      if (this.rightEye.userData.gazeGroup) {
        this.rightEye.userData.gazeGroup.position.x = gx;
        this.rightEye.userData.gazeGroup.position.y = gy;
      }

      // Smooth Natural Eyelid Blinking & Calm Human Drape (rotation.x < 0 lifts lid slightly, > 0 closes down over iris)
      const blinkCycle = (time % 3.8);
      let blinkOpen = 1.0;
      if (blinkCycle < 0.14) {
        const t = blinkCycle / 0.14;
        blinkOpen = Math.max(0.0, 1.0 - Math.sin(t * Math.PI));
      }
      let openAngle = -0.26; // Bright awake resting drape lightly grazing top ~10% of iris
      if (this.expression === "happy") {
        openAngle = -0.14; // Warm charming smiling eye crinkle
      } else if (this.expression === "surprised") {
        openAngle = -0.36; // Wide attentive gaze
      } else if (this.expression === "thinking") {
        openAngle = -0.20;
      }

      const lidAngle = openAngle * blinkOpen + 0.34 * (1.0 - blinkOpen);
      if (this.leftEye.userData.eyelid) this.leftEye.userData.eyelid.rotation.x = lidAngle;
      if (this.rightEye.userData.eyelid) this.rightEye.userData.eyelid.rotation.x = lidAngle;

      // Biological Human Pupil Response (Cognitive Dilation & Saccadic Fixation)
      let pupilScale = 1.0;
      if (this.expression === "thinking") {
        pupilScale = 1.14 + Math.sin(time * 3.0) * 0.04;
      } else if (this.expression === "speaking") {
        pupilScale = 1.08 + Math.sin(time * 4.5) * 0.05;
      } else if (this.expression === "surprised") {
        pupilScale = 1.24;
      } else {
        pupilScale = 1.0 + Math.sin(time * 1.5) * 0.02;
      }

      if (this.leftEye.userData.pupilCore) this.leftEye.userData.pupilCore.scale.set(pupilScale, pupilScale, 1);
      if (this.rightEye.userData.pupilCore) this.rightEye.userData.pupilCore.scale.set(pupilScale, pupilScale, 1);
      if (this.leftEyeLight) this.leftEyeLight.intensity = 0.015;
      if (this.rightEyeLight) this.rightEyeLight.intensity = 0.015;
    }

    // 4. Subtle Humanoid Breathing & Idle Weight Shifting on Two Legs
    if (this.robotGroup) {
      const breath = Math.sin(time * 2.0) * 0.015;
      if (this.torsoGroup) this.torsoGroup.position.y = 0.15 + breath;
      if (this.headGroup) this.headGroup.position.y = 0.78 + breath;

      if (this.isPoked) {
        // Joyful bounce on legs
        const pokeBounce = Math.abs(Math.sin(time * 10)) * 0.08;
        this.robotGroup.position.y = pokeBounce;
        if (this.leftLeg && this.rightLeg) {
          this.leftLeg.knee.rotation.x = pokeBounce * 1.8;
          this.rightLeg.knee.rotation.x = pokeBounce * 1.8;
        }
      } else {
        this.robotGroup.position.y = 0;

        // Kinematic weight shift targets between left and right leg
        let targetLeftLeg = { thighX: 0, thighZ: 0, kneeX: 0 };
        let targetRightLeg = { thighX: 0, thighZ: 0, kneeX: 0 };

        if (this.currentAction === "dance") {
          // ========================================================
          // AUTHENTIC MICHAEL JACKSON SIGNATURE DANCE KINEMATICS
          // 4-Phase Choreography: Moonwalk Glide, Fedora Pelvic Pop, Billie Jean Spin & Toe-Stand, Thriller Stomp
          // ========================================================
          const mjTime = this.actionTimer;

          if (mjTime < 3.2) {
            // ----------------------------------------------------
            // 1. THE MOONWALK GLIDE (0.0s - 3.2s)
            // Signature alternating slide: one leg pops high on toe with deep knee bend (-1.05 rad),
            // while the other leg remains straight with flat foot gliding backward!
            // ----------------------------------------------------
            const stepPeriod = 0.8;
            const stepPhase = (mjTime % (stepPeriod * 2)) / stepPeriod; // 0.0 to 2.0
            const glideOffset = Math.sin(mjTime * (Math.PI / 1.6)) * 0.14;
            this.robotGroup.position.z = -glideOffset; // Smooth backward glide illusion
            this.robotGroup.position.y = 0.02;

            if (this.torsoGroup) {
              this.torsoGroup.rotation.x = 0.12; // Focused forward torso lean
              this.torsoGroup.rotation.y = Math.sin(mjTime * 7.5) * 0.08;
              this.torsoGroup.rotation.z = 0;
            }

            if (stepPhase < 1.0) {
              // Right leg: POPPED ON TOE, DEEP KNEE BEND (bearing weight)
              // Left leg: FLAT FOOT, GLIDING STRAIGHT BACKWARD
              const t = stepPhase;
              targetRightLeg = {
                thighX: 0.22,
                thighZ: 0.04,
                kneeX: 1.05 // Deep physiological knee bend on the ball of the foot
              };
              targetLeftLeg = {
                thighX: -0.32 + t * 0.15,
                thighZ: -0.04,
                kneeX: 0.02 // Straight gliding leg
              };
            } else {
              // Inverted: Left leg popped on toe, Right leg flat gliding backward
              const t = stepPhase - 1.0;
              targetLeftLeg = {
                thighX: 0.22,
                thighZ: -0.04,
                kneeX: 1.05 // Deep physiological knee bend on the ball of the foot
              };
              targetRightLeg = {
                thighX: -0.32 + t * 0.15,
                thighZ: 0.04,
                kneeX: 0.02 // Straight gliding leg
              };
            }

          } else if (mjTime < 6.4) {
            // ----------------------------------------------------
            // 2. FEDORA HAT TILT & PELVIC POP / HIP THRUST (3.2s - 6.4s)
            // Staccato explosive forward hip thrust with athletic crouch & arched back
            // ----------------------------------------------------
            const popBeat = (mjTime - 3.2) * 6.28;
            const thrust = Math.max(0, Math.sin(popBeat));
            const hipForward = thrust * thrust;

            this.robotGroup.position.z = 0.08 * hipForward;
            this.robotGroup.position.y = -0.03 * hipForward;

            if (this.torsoGroup) {
              this.torsoGroup.rotation.x = -0.26 * hipForward; // Upper body arches back as hips snap forward
              this.torsoGroup.rotation.y = -0.16;
              this.torsoGroup.rotation.z = 0.06 * hipForward;
            }

            // Grounded athletic power crouch with knees flared outward & flexed
            targetLeftLeg = {
              thighX: 0.15 + hipForward * 0.16,
              thighZ: 0.16,
              kneeX: 0.54 + hipForward * 0.28
            };
            targetRightLeg = {
              thighX: 0.15 + hipForward * 0.16,
              thighZ: -0.16,
              kneeX: 0.54 + hipForward * 0.28
            };

          } else if (mjTime < 9.0) {
            // ----------------------------------------------------
            // 3. BILLIE JEAN 360 SPIN & TOE-STAND FREEZE (6.4s - 9.0s)
            // ----------------------------------------------------
            if (mjTime < 7.6) {
              // Rapid tight 360-degree pirouette spin
              const spinProgress = (mjTime - 6.4) / 1.2;
              this.robotGroup.rotation.y = spinProgress * Math.PI * 2;
              this.robotGroup.position.y = 0.04;
              targetLeftLeg = { thighX: 0.05, thighZ: 0.02, kneeX: 0.25 };
              targetRightLeg = { thighX: 0.05, thighZ: -0.02, kneeX: 0.25 };
            } else {
              // THE ICONIC BILLIE JEAN TOE-STAND FREEZE (7.6s - 9.0s)
              this.robotGroup.rotation.y = 0;
              this.robotGroup.position.y = 0.14; // Elevated high onto the tips of the toes!
              this.robotGroup.position.z = 0;

              if (this.torsoGroup) {
                this.torsoGroup.rotation.x = -0.12; // Proud expanded chest
                this.torsoGroup.rotation.y = 0;
                this.torsoGroup.rotation.z = 0;
              }

              // Both knees flexed deeply forward with heels high in air
              targetLeftLeg = { thighX: -0.18, thighZ: 0.08, kneeX: 0.94 };
              targetRightLeg = { thighX: -0.18, thighZ: -0.08, kneeX: 0.94 };
            }

          } else {
            // ----------------------------------------------------
            // 4. THRILLER ZOMBIE CLAW & STOMP GROOVE (9.0s - 12.0s)
            // ----------------------------------------------------
            this.robotGroup.rotation.y = 0;
            this.robotGroup.position.z = 0;

            const stompFreq = 7.5;
            const stompPhase = Math.sin((mjTime - 9.0) * stompFreq);
            const bounce = Math.abs(Math.sin((mjTime - 9.0) * stompFreq)) * 0.07;
            this.robotGroup.position.y = bounce;

            if (this.torsoGroup) {
              this.torsoGroup.rotation.y = stompPhase * 0.24;
              this.torsoGroup.rotation.x = 0.08;
              this.torsoGroup.rotation.z = -stompPhase * 0.06;
            }

            if (stompPhase > 0) {
              targetLeftLeg = { thighX: 0.34, thighZ: 0.08, kneeX: 0.76 };
              targetRightLeg = { thighX: -0.10, thighZ: -0.06, kneeX: 0.10 };
            } else {
              targetLeftLeg = { thighX: -0.10, thighZ: 0.06, kneeX: 0.10 };
              targetRightLeg = { thighX: 0.34, thighZ: -0.08, kneeX: 0.76 };
            }
          }
        } else if (this.currentAction === "salute") {
          // Standing rigid at attention: heels aligned, zero sway
          targetLeftLeg = { thighX: 0, thighZ: 0, kneeX: 0 };
          targetRightLeg = { thighX: 0, thighZ: 0, kneeX: 0 };
        } else if (this.currentAction === "flex") {
          // Broad athletic power stance during front double-biceps flex
          targetLeftLeg = { thighX: 0.08, thighZ: 0.08, kneeX: -0.10 };
          targetRightLeg = { thighX: 0.08, thighZ: -0.08, kneeX: -0.10 };
        } else if (this.currentAction === "hifi") {
          // Athletic grounded stance
          targetLeftLeg = { thighX: 0.10, thighZ: -0.04, kneeX: -0.12 };
          targetRightLeg = { thighX: -0.06, thighZ: 0.04, kneeX: 0.06 };
        } else if (this.currentAction === "hello" || this.currentAction === "bye") {
          // Weight shifted toward left hip to balance right arm gesture
          targetLeftLeg = { thighX: 0.04, thighZ: 0.035, kneeX: 0.02 };
          targetRightLeg = { thighX: -0.04, thighZ: -0.035, kneeX: 0.04 };
        } else {
          // Natural idle breathing weight shift
          const shift = Math.sin(time * 1.5);
          targetLeftLeg = { thighX: shift * 0.022, thighZ: shift * 0.022, kneeX: Math.max(0, -shift * 0.025) };
          targetRightLeg = { thighX: -shift * 0.022, thighZ: -shift * 0.022, kneeX: Math.max(0, shift * 0.025) };
        }

        if (this.leftLeg && this.rightLeg) {
          const legAlpha = Math.min(1.0, delta * 8.0);
          this.leftLeg.thigh.rotation.x += (targetLeftLeg.thighX - this.leftLeg.thigh.rotation.x) * legAlpha;
          this.leftLeg.thigh.rotation.z += (targetLeftLeg.thighZ - this.leftLeg.thigh.rotation.z) * legAlpha;
          this.leftLeg.knee.rotation.x += (targetLeftLeg.kneeX - this.leftLeg.knee.rotation.x) * legAlpha;

          this.rightLeg.thigh.rotation.x += (targetRightLeg.thighX - this.rightLeg.thigh.rotation.x) * legAlpha;
          this.rightLeg.thigh.rotation.z += (targetRightLeg.thighZ - this.rightLeg.thigh.rotation.z) * legAlpha;
          this.rightLeg.knee.rotation.x += (targetRightLeg.kneeX - this.rightLeg.knee.rotation.x) * legAlpha;
        }
      }
    }

    // 5. DYNAMIC HUMAN SPEECH, TONGUE, TEETH & LIPS ARTICULATION ("lips for a moment")
    if (this.lowerMouth && this.upperLip && this.tongue) {
      let targetJawX = 0;
      let targetJawY = 0;
      let targetUpperLipY = 0;
      let targetTongueY = 0;
      let targetTongueZ = 0;
      let targetTongueRotX = 0;

      if (this.expression === "speaking") {
        // 5a. Calm, Deliberate Speech Articulation Synced to Slower Voice Speed:
        const vRate = (window.AudioEngine && window.AudioEngine.voiceRate) ? window.AudioEngine.voiceRate : 0.78;
        const speechFreq = 7.8 * Math.max(0.60, Math.min(1.15, vRate));
        const viseme1 = Math.sin(time * speechFreq);
        const viseme2 = Math.cos(time * (speechFreq * 0.72));
        const viseme3 = Math.sin(time * (speechFreq * 0.48));

        // Jaw drops downward and moves slightly forward to articulate syllables
        const jawDrop = Math.max(0, viseme1 * 0.16 + viseme2 * 0.08 + 0.08);
        targetJawX = jawDrop;
        targetJawY = -jawDrop * 0.025;

        // Upper lip elevates slightly, exposing the upper enamel incisors
        targetUpperLipY = Math.max(0, viseme2) * 0.007;

        // Active muscular tongue articulation:
        // Elevates and touches alveolar ridge / incisors for "t", "d", "n", "l" consonants;
        // drops and retracts for open vowels ("a", "o")
        targetTongueY = Math.sin(time * 11.0) * 0.008 + 0.004;
        targetTongueZ = Math.cos(time * 9.5) * 0.007;
        targetTongueRotX = Math.sin(time * 12.0) * 0.18;

      } else if (this.expression === "happy") {
        // 5b. Warm Charismatic Smile:
        // Lips part wide, mouth corners lift, exposing clean enamel teeth and resting tongue
        targetJawX = 0.095;
        targetJawY = -0.008;
        targetUpperLipY = 0.014;
        targetTongueY = 0.002;
        targetTongueZ = 0.003;
        targetTongueRotX = 0.04;

      } else if (this.expression === "thinking") {
        // 5c. Deep Contemplative Lip Compression:
        // Subtle pursing of the lips in deep focus
        targetJawX = 0.015;
        targetJawY = 0.002;
        targetUpperLipY = -0.003;
        targetTongueY = -0.002;
        targetTongueZ = -0.004;
        targetTongueRotX = -0.05;

      } else if (this.expression === "surprised") {
        // 5d. Inquisitive Surprised Expression:
        // Parted rounded "O" lips exposing dental arches and oral cavity
        targetJawX = 0.22;
        targetJawY = -0.015;
        targetUpperLipY = 0.010;
        targetTongueY = -0.005;
        targetTongueZ = -0.002;
        targetTongueRotX = 0.10;

      } else {
        // 5e. Idle Natural Resting Breath ("lips for a moment"):
        // Real human beings subtly micro-part their lips during natural breathing.
        // During the peak of inhalation, the lips gently separate ("lips for a moment"),
        // revealing a subtle glistening sliver of upper enamel teeth and resting tongue tip,
        // then softly relax back together during exhalation!
        const breathCycle = Math.sin(time * 2.2);
        const microPart = Math.max(0, breathCycle) * 0.038;
        targetJawX = microPart;
        targetJawY = -microPart * 0.012;
        targetUpperLipY = microPart * 0.003;
        targetTongueY = Math.sin(time * 2.2) * 0.0015;
        targetTongueZ = 0;
        targetTongueRotX = 0;
      }

      // Organic kinematic smoothing with tissue elasticity damping
      const mouthAlpha = Math.min(1.0, delta * 16.0);
      this.lowerMouth.rotation.x += (targetJawX - this.lowerMouth.rotation.x) * mouthAlpha;
      this.lowerMouth.position.y += (targetJawY - this.lowerMouth.position.y) * mouthAlpha;
      this.upperLip.position.y += (targetUpperLipY - this.upperLip.position.y) * mouthAlpha;
      this.tongue.position.y += (targetTongueY - this.tongue.position.y) * mouthAlpha;
      this.tongue.position.z += (targetTongueZ - this.tongue.position.z) * mouthAlpha;
      this.tongue.rotation.x += (targetTongueRotX - this.tongue.rotation.x) * mouthAlpha;
    }

    // 6. Kinematic Action Gestures & Pose Interpolation
    if (this.leftArm && this.rightArm) {
      const breathe = Math.sin(time * 1.8) * 0.03;

      // Default Neutral Idle Poses with Dynamic Expression Articulation (naturally outside body)
      const targetLeft = {
        upper: { x: 0.25 + breathe, y: 0.0, z: -0.14 },
        fore: { x: -1.05 + breathe, y: 0.0, z: 0.0 },
        hand: { x: -0.25, y: 0.40, z: 0.0 }
      };
      const targetRight = {
        upper: { x: 0.25 + breathe, y: 0.0, z: 0.14 },
        fore: { x: -1.05 + breathe, y: 0.0, z: 0.0 },
        hand: { x: -0.25, y: -0.40, z: 0.0 }
      };
      const targetHead = { x: baseHeadTarget.x, y: baseHeadTarget.y, z: baseHeadTarget.z };
      let leftFingersTarget = Math.sin(time * 2.2) * 0.12 + 0.18;
      let rightFingersTarget = Math.sin(time * 2.2) * 0.12 + 0.18;

      // Inquisitive Contemplative Arm Gestures during Thinking (arms naturally outside body)
      if (this.expression === "thinking" && !this.currentAction) {
        targetLeft.upper = { x: 0.48 + breathe, y: 0.24, z: -0.28 };
        targetLeft.fore = { x: -1.82, y: 0.18, z: 0.08 };
        targetLeft.hand = { x: -0.10, y: 0.38, z: 0.14 };
        leftFingersTarget = 0.32; // gently curled fingers near chin
      } else if (this.expression === "speaking" && !this.currentAction) {
        // Calm, unhurried conversational Explaining Gesture synced to slower talking speed
        const talkWave = Math.sin(time * 2.6) * 0.10;
        targetRight.upper = { x: 0.30 + talkWave * 0.35, y: -0.10, z: 0.25 };
        targetRight.fore = { x: -1.42 + talkWave, y: 0.14, z: -0.08 };
        targetRight.hand = { x: 0.10, y: -0.20 + talkWave * 0.6, z: 0.0 };
        rightFingersTarget = 0.08 + Math.abs(talkWave) * 0.20;
      }

      if (this.currentAction === "hello") {
        this.actionTimer += delta;
        // Normal Human-Speed Friendly Greeting Wave (2.6s total, C2 smooth ease-in/out & 2 natural waves):
        const smootherstep = (a, b, x) => {
          const u = Math.max(0, Math.min(1, (x - a) / (b - a)));
          return u * u * u * (u * (u * 6.0 - 15.0) + 10.0);
        };
        const t = this.actionTimer;
        const tTotal = 2.6;
        const lift = smootherstep(0.0, 0.55, t) * (1.0 - smootherstep(2.05, tTotal, t));
        const waveU = Math.max(0, Math.min(1, (t - 0.45) / 1.65));
        const waveWin = Math.sin(waveU * Math.PI);
        const wave = Math.sin(waveU * Math.PI * 4.0) * 0.26 * waveWin;

        targetRight.upper = {
          x: 0.25 + (0.40 - 0.25) * lift,
          y: -0.20 * lift,
          z: 0.14 + (1.84 - 0.14) * lift
        };
        targetRight.fore = {
          x: -1.05 + (-0.42 - -1.05) * lift,
          y: 0.08 * lift,
          z: 1.72 * lift + wave * 0.14
        };
        targetRight.hand = {
          x: -0.25 + (0.14 - -0.25) * lift,
          y: -0.40 + (-0.70 - -0.40) * lift,
          z: -0.32 * lift + wave
        };
        rightFingersTarget = 0.18 * (1.0 - lift) + -0.02 * lift;

        // Blend Left Arm smoothly by the exact same lift envelope
        targetLeft.upper = {
          x: 0.25 + breathe * (1.0 - lift) + (0.18 - 0.25) * lift,
          y: 0.0,
          z: -0.14 + (-0.18 - -0.14) * lift
        };
        targetLeft.fore = {
          x: -1.05 + breathe * (1.0 - lift) + (-0.92 - -1.05) * lift,
          y: -0.28 * lift,
          z: 0.0
        };
        targetLeft.hand = {
          x: -0.25 + (-0.16 - -0.25) * lift,
          y: 0.40 + (-0.20 - 0.40) * lift,
          z: 0.0
        };

        targetHead.z = baseHeadTarget.z * (1.0 - lift) + (0.055 * lift + wave * 0.025);
        targetHead.x = baseHeadTarget.x * (1.0 - lift) + (-0.025 * lift);

        if (t >= tTotal) {
          this.endAction();
        }
      } else if (this.currentAction === "bye") {
        this.actionTimer += delta;
        // Distinct Farewell "Bye-Bye" Animation:
        // Mid-height forward arm stance with signature finger-curling fluttering wave & warm head tilt
        // Step 1 (0.0s - 0.6s): Right hand raises forward to chest/shoulder height with open palm facing user
        // Step 2 (0.6s - 2.6s): Hand rocks gently while fingers flutter in a distinct rhythmic "bye-bye" wave
        // Step 3 (2.6s - 3.2s): Hand lowers softly back to idle stance
        if (this.actionTimer < 0.6) {
          // Phase 1: Smooth lift forward to chest/shoulder level
          targetRight.upper = { x: -0.79, y: -0.62, z: 1.46 };
          targetRight.fore = { x: -0.40, y: -1.84, z: 1.35 };
          targetRight.hand = { x: 0.79, y: -0.68, z: -0.42 };
          rightFingersTarget = 0.08;
          targetHead.z = -0.10;
          targetHead.x = -0.05;
        } else if (this.actionTimer < 2.6) {
          // Phase 2: Distinct Farewell Wave — gentle hand sway + signature finger flutter ("bye-bye" 👋)
          const byeWave = Math.sin((this.actionTimer - 0.6) * 5.0) * 0.25;
          const fingerFlutter = Math.sin((this.actionTimer - 0.6) * 7.5) * 0.28;
          targetRight.upper = { x: -0.79, y: -0.62, z: 1.46 };
          targetRight.fore = { x: -0.40, y: -1.84, z: 1.35 + byeWave * 0.20 };
          targetRight.hand = { x: 0.79, y: -0.68, z: -0.42 + byeWave };
          rightFingersTarget = 0.20 + fingerFlutter; // Continuous rhythmic finger wave
          targetHead.z = -0.14 + byeWave * 0.04; // Kind affectionate head tilt
          targetHead.x = -0.06;
        } else {
          // Phase 3: Lower smoothly back down
          if (this.actionTimer > 3.2) {
            this.endAction();
          }
        }

        // Left arm in relaxed gentlemanly resting posture
        targetLeft.upper = { x: 0.12, y: 0.0, z: -0.15 };
        targetLeft.fore = { x: -0.85, y: -0.35, z: 0.0 };
        targetLeft.hand = { x: -0.10, y: -0.20, z: 0.0 };
      } else if (this.currentAction === "hifi") {
        this.actionTimer += delta;
        // Step-by-Step High-Five:
        // Right hand reaches distinctly FORWARD toward the user/camera (Z = 0.50, Y = 0.70, X = 0.55)
        if (this.hifiSlapped) {
          this.hifiSlapTimer += delta;
          // Kinetic physical recoil from slap with damped harmonic recovery
          const recoil = Math.sin(Math.min(Math.PI, this.hifiSlapTimer * 7.0)) * Math.exp(-this.hifiSlapTimer * 2.2) * 0.40;
          targetRight.upper = { x: 0.44 - recoil * 0.40, y: -0.47, z: 2.45 };
          targetRight.fore = { x: -0.98 + recoil * 0.30, y: 0.18, z: 0.65 };
          targetRight.hand = { x: 1.63, y: -0.68, z: 1.03 };
          rightFingersTarget = 0.02;

          targetLeft.upper = { x: -0.18, y: 0.0, z: -0.22 };
          targetHead.x = -recoil * 0.18;

          if (this.hifiSlapTimer > 0.85) {
            this.endAction();
          }
        } else {
          // Right hand held high, reaching FORWARD toward the user/camera, palm facing flat forward
          targetRight.upper = { x: 0.44, y: -0.47, z: 2.45 }; // Upper arm extends forward & out
          targetRight.fore = { x: -0.98, y: 0.18, z: 0.65 };  // Forearm reaches forward into screen at Z=0.50
          targetRight.hand = { x: 1.63, y: -0.68, z: 1.03 };  // Hand upright, flat palm facing user
          rightFingersTarget = -0.05; // Flat open high-five palm

          targetLeft.upper = { x: -0.15, y: 0.0, z: -0.20 };   // Braced athletic stance outside body
          targetLeft.fore = { x: -0.65, y: -0.35, z: 0.0 };
          targetLeft.hand = { x: 0.0, y: -0.30, z: 0.0 };
          leftFingersTarget = 0.20;

          targetHead.x = 0.05;

          if (this.actionTimer > 2.6) {
            this.endAction();
          }
        }
      } else if (this.currentAction === "kiss") {
        this.actionTimer += delta;
        // Step-by-Step Flying Kiss:
        // Step 1: Right hand goes to lips with elbow outside body
        // Step 2: "Flew it" (extends arm forward & sweeps OUTWARD from body, releasing flying hearts)
        // Step 3: Smooth return to idle
        if (this.actionTimer < 1.2) {
          // Step 1: Right hand goes directly to lips with gentle head bow, elbow flared outside
          targetRight.upper = { x: 0.89, y: -0.16, z: 2.87 };
          targetRight.fore = { x: -1.52, y: 0.0, z: 1.41 };
          targetRight.hand = { x: 0.0, y: 1.41, z: 0.0 };
          rightFingersTarget = 0.25; // Gently cupped at lips
          targetHead.x = -0.12; // Bow head gently toward fingertips
        } else if (this.actionTimer < 2.8) {
          // Step 2: "Flew it" — arm sweeps OUTWARD from body into the air, blowing kiss!
          const sway = Math.sin((this.actionTimer - 1.2) * 3.5) * 0.08;
          targetRight.upper = { x: -1.16, y: -1.24, z: 0.64 };
          targetRight.fore = { x: -1.06, y: 0.80, z: 0.35 };
          targetRight.hand = { x: 1.69, y: 0.69 + sway, z: 0.09 }; // palm up pushing kiss outward into air
          rightFingersTarget = -0.05; // Open fingers releasing the kiss
          targetHead.x = 0.08;
          targetHead.z = 0.05;
        } else {
          // Step 3: Smooth return to idle
          if (this.actionTimer > 3.5) {
            this.endAction();
          }
        }
        targetLeft.upper = { x: 0.10, y: 0.0, z: -0.16 };
        targetLeft.fore = { x: -0.75, y: -0.35, z: 0.0 };
        targetLeft.hand = { x: -0.10, y: -0.30, z: 0.0 };
      } else if (this.currentAction === "salute") {
        this.actionTimer += delta;
        // Crisp Salute Strictly Outside Right Ear/Temple (Tip at x=0.290, y=0.870, z=0.123 vs Ear x=0.264 — zero head clipping!)
        if (this.actionTimer < 2.4) {
          targetRight.upper = { x: -0.50, y: -0.50, z: 1.63 };
          targetRight.fore = { x: -1.90, y: 0.0, z: 0.85 };
          targetRight.hand = { x: 0.05, y: 0.25, z: 0.10 };
          rightFingersTarget = 0.0; // Pinned straight fingers holding crisp salute near outer ear

          targetLeft.upper = { x: 0.08, y: 0.0, z: -0.10 };
          targetLeft.fore = { x: -0.35, y: 0.0, z: 0.0 };
          targetLeft.hand = { x: -0.05, y: 0.15, z: 0.0 };
          leftFingersTarget = 0.12;

          targetHead.x = 0.02;
          targetHead.y = 0.0;
          targetHead.z = 0.0;
        } else {
          // Smooth return down to resting posture
          if (this.actionTimer > 3.0) {
            this.endAction();
          }
        }
      } else if (this.currentAction === "think") {
        this.actionTimer += delta;
        const dur = this.actionDuration || 2.5;
        // Pondering pose: right hand under chin, left arm crossed supporting elbow
        targetRight.upper = { x: 0.65, y: -0.10, z: 0.25 };
        targetRight.fore = { x: -2.15, y: -0.15, z: 0.0 };
        targetRight.hand = { x: 0.45, y: 0.10, z: -0.10 };
        rightFingersTarget = 0.25;

        targetLeft.upper = { x: 0.35, y: 0.0, z: -0.25 };
        targetLeft.fore = { x: -1.35, y: -0.55, z: 0.0 };
        targetLeft.hand = { x: -0.10, y: -0.50, z: 0.0 };

        targetHead.z = -0.14;
        targetHead.x = -0.06;

        if (this.actionTimer > dur) {
          this.endAction();
        }
      } else if (this.currentAction === "nod") {
        this.actionTimer += delta;
        const nod = Math.sin(this.actionTimer * 8.5) * 0.16;
        targetHead.x = nod;
        if (this.actionTimer > 1.5) {
          this.endAction();
        }
      } else if (this.currentAction === "shakeHead") {
        this.actionTimer += delta;
        const shake = Math.sin(this.actionTimer * 8.5) * 0.20;
        targetHead.y = shake;
        if (this.actionTimer > 1.5) {
          this.endAction();
        }
      } else if (this.currentAction === "celebrate") {
        this.actionTimer += delta;
        // Double victory arm raise with fists OUTWARD from body
        targetLeft.upper = { x: 0.20, y: 0.0, z: -1.35 };
        targetRight.upper = { x: 0.20, y: 0.0, z: 1.35 };
        targetLeft.fore = { x: -1.15, y: 0.0, z: 0.0 };
        targetRight.fore = { x: -1.15, y: 0.0, z: 0.0 };
        targetLeft.hand = { x: 0.30, y: 0.0, z: 0.0 };
        targetRight.hand = { x: 0.30, y: 0.0, z: 0.0 };
        leftFingersTarget = 0.55; // clenched victory fist
        rightFingersTarget = 0.55;
        targetHead.x = -0.14; // head lifted high in victory

        if (this.actionTimer > 2.4) {
          this.endAction();
        }
      } else if (this.currentAction === "flex") {
        this.actionTimer += delta;
        // Front Double-Biceps Bodybuilding Pose:
        // Upper arms abducted 90°, elbows flexed, fists clenched, chest high!
        targetRight.upper = { x: 0.15, y: -0.20, z: 1.55 };
        targetRight.fore = { x: -1.45, y: 0.35, z: 0.20 };
        targetRight.hand = { x: 0.20, y: -0.35, z: 0.10 };
        rightFingersTarget = 0.95; // Clenched fist

        targetLeft.upper = { x: 0.15, y: 0.20, z: -1.55 };
        targetLeft.fore = { x: -1.45, y: -0.35, z: -0.20 };
        targetLeft.hand = { x: 0.20, y: 0.35, z: -0.10 };
        leftFingersTarget = 0.95; // Clenched fist

        targetHead.y = 0;
        targetHead.x = -0.06;

        if (this.actionTimer > 3.2) {
          this.endAction();
        }
      } else if (this.currentAction === "dance") {
        this.actionTimer += delta;
        const dur = this.actionDuration || 12.0;

        // Smile and groove during dancing!
        if (this.expression !== "happy" && this.expression !== "speaking") {
          this.setExpression("happy");
        }

        const mjTime = this.actionTimer;

        if (mjTime < 3.2) {
          // ========================================================
          // DANCE MOVE 1: THE MOONWALK ARM SWING & POP (0.0s - 3.2s)
          // ========================================================
          // Staccato rhythmic counter-swinging arms with sharp wrist locks
          const armSwing = Math.sin(mjTime * (Math.PI / 0.8));

          targetRight.upper = { x: 0.18 + armSwing * 0.25, y: -0.12, z: 0.45 };
          targetRight.fore = { x: -0.75 - Math.max(0, armSwing) * 0.45, y: -0.10, z: 0.0 };
          targetRight.hand = { x: armSwing * 0.25, y: -0.15, z: 0.0 };
          rightFingersTarget = 0.25;

          targetLeft.upper = { x: 0.18 - armSwing * 0.25, y: 0.12, z: -0.45 };
          targetLeft.fore = { x: -0.75 - Math.max(0, -armSwing) * 0.45, y: 0.10, z: 0.0 };
          targetLeft.hand = { x: -armSwing * 0.25, y: 0.15, z: 0.0 };
          leftFingersTarget = 0.25;

          targetHead.x = 0.10; // Intense stage focus toward floor/audience
          targetHead.y = Math.sin(mjTime * 7.5) * 0.08;
          targetHead.z = 0;

        } else if (mjTime < 6.4) {
          // ========================================================
          // DANCE MOVE 2: FEDORA HAT TILT & PELVIC POP (3.2s - 6.4s)
          // Accurate physiological joint bends: 120° sharp elbow flexion
          // touching fedora brim at temple + opposite hand clasping belt
          // ========================================================
          const popBeat = (mjTime - 3.2) * 6.28;
          const thrust = Math.max(0, Math.sin(popBeat));
          const hipForward = thrust * thrust;

          // Right arm: 120° sharp physiological elbow bend touching fedora brim
          targetRight.upper = { x: 0.42 + hipForward * 0.08, y: -0.32, z: 1.20 };
          targetRight.fore = { x: -2.18, y: 0.22, z: 0.14 }; // 125° elbow flexion toward brow
          targetRight.hand = { x: 0.28, y: -0.34, z: 0.12 };
          rightFingersTarget = 0.10; // Two fingers lightly touching fedora brim

          // Left arm: Firmly locked onto belt buckle / pelvic seam
          targetLeft.upper = { x: 0.12, y: 0.26, z: -0.52 };
          targetLeft.fore = { x: -1.78, y: -0.36, z: 0.12 }; // Deep elbow bend onto hip
          targetLeft.hand = { x: 0.26, y: 0.32, z: 0.0 };
          leftFingersTarget = 0.88; // Clenched hand on belt

          // Iconic MJ head tilt: chin tucked, looking down and sideways
          targetHead.x = 0.22 - hipForward * 0.08;
          targetHead.y = -0.22;
          targetHead.z = -0.10;

        } else if (mjTime < 9.0) {
          // ========================================================
          // DANCE MOVE 3: 360 SPIN & BILLIE JEAN TOE STAND (6.4s - 9.0s)
          // ========================================================
          if (mjTime < 7.6) {
            // Rapid pirouette spin: arms tucked in tightly across chest
            targetRight.upper = { x: 0.45, y: -0.20, z: 0.28 };
            targetRight.fore = { x: -1.95, y: 0.0, z: 0.0 };
            targetRight.hand = { x: 0.20, y: 0.0, z: 0.0 };
            rightFingersTarget = 0.70;

            targetLeft.upper = { x: 0.45, y: 0.20, z: -0.28 };
            targetLeft.fore = { x: -1.95, y: 0.0, z: 0.0 };
            targetLeft.hand = { x: 0.20, y: 0.0, z: 0.0 };
            leftFingersTarget = 0.70;

            targetHead.y = 0;
            targetHead.x = 0;
            targetHead.z = 0;
          } else {
            // BILLIE JEAN TOE-STAND FREEZE: High vertical sky punch + splayed low hand
            targetRight.upper = { x: 0.10, y: -0.06, z: 2.96 }; // Punch straight to heaven
            targetRight.fore = { x: -0.06, y: 0.0, z: 0.0 };
            targetRight.hand = { x: 0.18, y: 0.0, z: 0.0 };
            rightFingersTarget = 0.98; // Clenched victory power fist

            targetLeft.upper = { x: -0.38, y: 0.22, z: -0.98 }; // Swept low and back
            targetLeft.fore = { x: -0.22, y: 0.0, z: 0.0 };
            targetLeft.hand = { x: -0.15, y: 0.20, z: 0.0 };
            leftFingersTarget = 0.06; // Dramatic splayed fingers

            targetHead.x = -0.24; // Head tilted back toward the sky
            targetHead.y = 0.0;
            targetHead.z = 0.0;
          }

        } else {
          // ========================================================
          // DANCE MOVE 4: THRILLER ZOMBIE CLAW & STOMP (9.0s - 12.0s)
          // Exact 90° right angle elbows, downward flexed wrists & clawed fingers
          // ========================================================
          const stompFreq = 7.5;
          const headSnap = Math.sin((mjTime - 9.0) * stompFreq);

          // Exact 90° right angles at both elbows
          targetRight.upper = { x: 0.68, y: -0.18, z: 0.42 };
          targetRight.fore = { x: -1.57, y: 0.0, z: 0.0 }; // Exactly -90° elbow flexion!
          targetRight.hand = { x: 0.68, y: -0.15, z: 0.0 }; // Sharp downward wrist flexion
          rightFingersTarget = 0.35; // Open claw grip

          targetLeft.upper = { x: 0.68, y: 0.18, z: -0.42 };
          targetLeft.fore = { x: -1.57, y: 0.0, z: 0.0 };  // Exactly -90° elbow flexion!
          targetLeft.hand = { x: 0.68, y: 0.15, z: 0.0 };  // Sharp downward wrist flexion
          leftFingersTarget = 0.35; // Open claw grip

          // Staccato Thriller head snap side to side
          targetHead.x = -0.06;
          targetHead.y = headSnap > 0 ? 0.32 : -0.32;
          targetHead.z = 0;

          if (this.actionTimer > dur) {
            this.endAction();
          }
        }
      } else if (this.expression === "speaking") {
        // Conversational Gesturing: Both hands articulate with natural speech rhythm outside body
        const wave1 = Math.sin(time * 3.8) * 0.16;
        const wave2 = Math.cos(time * 3.2) * 0.14;
        targetRight.upper = { x: 0.32 + wave1 * 0.4, y: -0.12, z: 0.25 };
        targetRight.fore = { x: -1.25 + wave1, y: -0.25, z: 0.0 };
        targetRight.hand = { x: 0.10, y: -0.30 + wave1 * 0.6, z: 0.0 };

        targetLeft.upper = { x: 0.30 + wave2 * 0.4, y: 0.12, z: -0.25 };
        targetLeft.fore = { x: -1.20 + wave2, y: 0.25, z: 0.0 };
        targetLeft.hand = { x: 0.10, y: 0.30 + wave2 * 0.6, z: 0.0 };

        targetHead.x = Math.sin(time * 3.8) * 0.04;
        targetHead.y = Math.cos(time * 2.2) * 0.06;
      }

      // Smooth Kinematic Rotation Interpolation (quintic smootherstep handles ease-in/ease-out cleanly)
      const lerpSpeed = this.currentAction === "hello" ? 10.0 : 12.0;
      const alpha = Math.min(1.0, delta * lerpSpeed);

      const lerpBone = (bone, target) => {
        if (!bone || !target) return;
        if (target.x !== undefined) bone.rotation.x += (target.x - bone.rotation.x) * alpha;
        if (target.y !== undefined) bone.rotation.y += (target.y - bone.rotation.y) * alpha;
        if (target.z !== undefined) bone.rotation.z += (target.z - bone.rotation.z) * alpha;
      };

      lerpBone(this.leftArm.upperArm, targetLeft.upper);
      lerpBone(this.leftArm.forearm, targetLeft.fore);
      lerpBone(this.leftArm.hand, targetLeft.hand);

      lerpBone(this.rightArm.upperArm, targetRight.upper);
      lerpBone(this.rightArm.forearm, targetRight.fore);
      lerpBone(this.rightArm.hand, targetRight.hand);

      if (this.headGroup) {
        const headAlpha = Math.min(1.0, delta * 8.0);
        this.headGroup.rotation.x += (targetHead.x - this.headGroup.rotation.x) * headAlpha;
        this.headGroup.rotation.y += (targetHead.y - this.headGroup.rotation.y) * headAlpha;
        this.headGroup.rotation.z += (targetHead.z - this.headGroup.rotation.z) * headAlpha;
      }

      // 7. Realistic 3-Joint Human Finger Articulation (MCP, PIP, DIP Synergy + Splay)
      const updateHumanFingers = (fingerList, baseTarget, isSalute, isHighFive) => {
        fingerList.forEach((f) => {
          const ud = f.userData;
          if (!ud) return;

          if (ud.isThumb) {
            // Human Thumb Kinematics
            if (isSalute) {
              // Military salute: thumb aligned cleanly along index finger
              const tRotZ = ud.side === "left" ? -0.22 : 0.22;
              f.rotation.z += (tRotZ - f.rotation.z) * alpha;
              f.rotation.x += (0.10 - f.rotation.x) * alpha;
              if (ud.ip) ud.ip.rotation.x += (0.05 - ud.ip.rotation.x) * alpha;
            } else if (isHighFive) {
              // High-Five: thumb abducted wide away from fingers
              const tRotZ = ud.side === "left" ? 0.18 : -0.18;
              f.rotation.z += (tRotZ - f.rotation.z) * alpha;
              f.rotation.x += (0.16 - f.rotation.x) * alpha;
              if (ud.ip) ud.ip.rotation.x += (0.0 - ud.ip.rotation.x) * alpha;
            } else {
              // Natural thumb curl toward palm center
              const tRotZ = ud.baseRotZ + (baseTarget > 0.15 ? (ud.side === "left" ? -0.12 : 0.12) * baseTarget : 0);
              f.rotation.z += (tRotZ - f.rotation.z) * alpha;
              const tRotX = ud.baseRotX - baseTarget * 0.45;
              f.rotation.x += (tRotX - f.rotation.x) * alpha;
              if (ud.ip) {
                const ipTarget = -Math.max(0, baseTarget * 0.75);
                ud.ip.rotation.x += (ipTarget - ud.ip.rotation.x) * alpha;
              }
            }
          } else {
            // 4 Articulated Human Fingers (Index, Middle, Ring, Pinky)
            // Natural resting cascade: pinky curls slightly more than index
            const restCascade = baseTarget > 0.05 ? ud.index * 0.035 : 0;
            const curl = baseTarget + restCascade;

            // Rotation around X: negative curls forward into palm (+Z)
            const mcpRotX = -curl;
            const pipRotX = -curl * 1.20;
            const dipRotX = -curl * 0.78;

            f.rotation.x += (mcpRotX - f.rotation.x) * alpha;

            // Abduction / Adduction (finger splay)
            let splay = ud.baseSpread;
            if (isSalute) {
              splay = 0; // Pinned straight and tight together
            } else if (isHighFive) {
              splay = ud.baseSpread * 1.45; // Gracefully fanned open for high five
            } else if (baseTarget > 0.35) {
              splay = ud.baseSpread * 0.25; // Fingers converge when closing into a fist
            }
            f.rotation.z += (splay - f.rotation.z) * alpha;

            // Hierarchical PIP and DIP joint flexion
            if (ud.pip) {
              ud.pip.rotation.x += (pipRotX - ud.pip.rotation.x) * alpha;
            }
            if (ud.dip) {
              ud.dip.rotation.x += (dipRotX - ud.dip.rotation.x) * alpha;
            }
          }
        });
      };

      const isRightSalute = this.currentAction === "salute";
      const isRightHighFive = this.currentAction === "hifi";
      updateHumanFingers(this.leftFingers, leftFingersTarget, false, false);
      updateHumanFingers(this.rightFingers, rightFingersTarget, isRightSalute, isRightHighFive);
    }

    // 8. Animate Floating 3D Hearts (Flying Kiss Action)
    for (let i = this.heartParticles.length - 1; i >= 0; i--) {
      const h = this.heartParticles[i];
      h.position.x += h.userData.vx * delta;
      h.position.y += h.userData.vy * delta;
      h.position.z += h.userData.vz * delta;
      h.userData.life -= delta * 0.45;
      h.scale.multiplyScalar(0.99);

      if (h.userData.life <= 0) {
        this.scene.remove(h);
        this.heartParticles.splice(i, 1);
      }
    }

    // 9. Quantum Core Pulse with Adaptive Cognitive Feedback
    if (this.coreMesh) {
      const pulseRate = this.isOverdrive ? 8.5 : (this.expression === "thinking" ? 7.0 : (this.expression === "speaking" ? 5.5 : 2.5));
      const amp = this.isOverdrive ? 0.22 : (this.expression === "thinking" ? 0.18 : (this.expression === "speaking" ? 0.15 : 0.08));
      const s = 1.0 + Math.sin(time * pulseRate) * amp;
      this.coreMesh.scale.set(s, s, 1);
    }

    // 10. Hologram Ring Spin
    if (this.holoStage) {
      this.holoStage.rotation.y += delta * 0.2;
    }

    // 11. 3D AI Chatbot Animated Wallpaper Dynamics
    if (this.aiWallpaperGroup) {
      // Gentle overall rotational drift
      this.aiWallpaperGroup.rotation.y = Math.sin(time * 0.22) * 0.10;
      this.aiWallpaperGroup.rotation.x = Math.cos(time * 0.18) * 0.05;

      // Halo rings counter-rotation & cognitive breathing pulse
      const isAIThinking = (this.expression === "thinking" || this.expression === "speaking" || this.isOverdrive);
      const ringPulseSpeed = isAIThinking ? 3.5 : 1.2;
      const ringPulseAmp = isAIThinking ? 0.06 : 0.025;
      const pulseScale = 1.0 + Math.sin(time * ringPulseSpeed) * ringPulseAmp;

      if (this.aiWallpaperRings) {
        this.aiWallpaperRings.forEach((ring) => {
          ring.rotation.z += delta * ring.userData.rotSpeed * (isAIThinking ? 2.0 : 1.0);
          ring.scale.set(pulseScale, pulseScale, 1.0);
        });
      }

      // Synaptic Neural Nodes organic oscillation
      if (this.aiWallpaperNodes) {
        this.aiWallpaperNodes.forEach((node) => {
          const ud = node.userData;
          const oscY = Math.sin(time * ud.speed + ud.phase) * 0.08;
          const oscX = Math.cos(time * (ud.speed * 0.7) + ud.phase) * 0.06;
          node.position.y = ud.baseY + oscY;
          node.position.x = ud.baseX + oscX;
        });
      }

      // Line segments breathing opacity based on AI cognition
      if (this.matWallpaperLine) {
        const baseOpacity = isAIThinking ? 0.48 : 0.26;
        this.matWallpaperLine.opacity = baseOpacity + Math.sin(time * 2.5) * 0.10;
      }

      // Floating holographic AI data bits drifting upwards
      if (this.aiWallpaperDataParticles) {
        this.aiWallpaperDataParticles.forEach((pMesh) => {
          const ud = pMesh.userData;
          pMesh.position.y += ud.vy * delta;
          pMesh.rotation.x += ud.rotX * delta;
          pMesh.rotation.y += ud.rotY * delta;
          if (pMesh.position.y > ud.maxY) {
            pMesh.position.y = ud.initialY;
          }
        });
      }
    }

    this.renderer.render(this.scene, this.camera);
  }
}

window.Robot3D = Robot3D;
