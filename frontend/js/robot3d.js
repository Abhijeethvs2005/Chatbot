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

    // Camera Orbit & Cursor Zoom Parameters (Spacious framing showing clear full body from head to boots)
    this.cameraDistance = 5.20;
    this.targetCameraDistance = 5.20;
    this.cameraRotationX = 0.06;
    this.cameraRotationY = 0;
    this.targetRotationX = 0.06;
    this.targetRotationY = 0;
    this.cameraLookTarget = new THREE.Vector3(0, -0.05, 0);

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

    // Ensure accurate sizing immediately and on subsequent layout stabilization ticks
    this.onResize();
    if (typeof requestAnimationFrame !== "undefined") {
      requestAnimationFrame(() => this.onResize());
    }
    setTimeout(() => this.onResize(), 150);
    setTimeout(() => this.onResize(), 600);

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
    // Cinematic ambient light — reduced to preserve form shadows along jawline and cheekbones
    this.ambientLight = new THREE.AmbientLight(0xfff6ec, 0.38);
    this.scene.add(this.ambientLight);

    // Key light — primary sculpted illumination (warm directional angle carving facial planes)
    this.keyLight = new THREE.DirectionalLight(0xfff5e8, 1.28);
    this.keyLight.position.set(3.2, 5.2, 4.5);
    this.scene.add(this.keyLight);

    // Fill light — soft warm bounce from left (gentle contrast balance)
    this.fillLight = new THREE.DirectionalLight(0xffe8d4, 0.40);
    this.fillLight.position.set(-3.8, 3.5, 3.2);
    this.scene.add(this.fillLight);

    // Portrait front fill — subtle illumination for facial features without washing out face cut contours
    this.faceLight = new THREE.DirectionalLight(0xfff8f2, 0.22);
    this.faceLight.position.set(0, 0.8, 4.5);
    this.scene.add(this.faceLight);

    // Eye-level portrait light — soft fill for eye sockets
    this.eyePortraitLight = new THREE.DirectionalLight(0xfff2e8, 0.32);
    this.eyePortraitLight.position.set(0, 0.3, 4.0);
    this.scene.add(this.eyePortraitLight);

    // Rim / hair backlight — soft warm studio backlight
    this.rimLight = new THREE.DirectionalLight(0xffeedd, 0.48);
    this.rimLight.position.set(-4, 3, -3);
    this.scene.add(this.rimLight);

    // Dedicated Jawline & Cheek Cut Rim Light — grazes along the left mandibular blade & zygomatic arch
    this.rimJawLight = new THREE.DirectionalLight(0xffebd2, 0.48);
    this.rimJawLight.position.set(-3.5, 0.1, 1.8);
    this.scene.add(this.rimJawLight);

    // Soft warm floor bounce light
    this.groundLight = new THREE.PointLight(0xe8d0b8, 0.35, 3.5);
    this.groundLight.position.set(0, -1.1, 0.8);
    this.scene.add(this.groundLight);

    // Under-chin micro fill — tuned low to preserve crisp submandibular shadow separating jaw from neck
    this.chinFillLight = new THREE.PointLight(0xffe8d4, 0.10, 1.8);
    this.chinFillLight.position.set(0, 0.55, 1.2);
    this.scene.add(this.chinFillLight);
  }

  createProceduralTextures() {
    this.texSkin = null;
    this.texSkinBump = null;
    this.texIris = null;
    this.texSclera = null;
    this.texLips = null;

    if (typeof document === "undefined" || !document.createElement) return;

    try {
      // 1. SEAMLESS UNIFORM HUMAN DERMAL TEXTURE (1024 x 1024)
      // Generates an isotropic, seamless subcutaneous stroma pattern.
      // Every separate mesh on the face and body shares the identical radiant skin tone with zero visible seams!
      const skinCanvas = document.createElement("canvas");
      skinCanvas.width = 1024;
      skinCanvas.height = 1024;
      const sctx = skinCanvas.getContext ? skinCanvas.getContext("2d") : null;
      if (sctx) {
        // Base tone: Healthy, glowing, radiant human complexion
        sctx.fillStyle = "#f5d0b8";
        sctx.fillRect(0, 0, 1024, 1024);

        if (sctx.getImageData && sctx.putImageData) {
          try {
            const imgData = sctx.getImageData(0, 0, 1024, 1024);
            const data = imgData.data;
            for (let y = 0; y < 1024; y++) {
              for (let x = 0; x < 1024; x++) {
                const i = (y * 1024 + x) * 4;
                // High frequency micro-pore grain
                const grain = (Math.random() - 0.5) * 8;
                // Subcutaneous cellular capillary wave (simulates microscopic subsurface scattering)
                const subCap = Math.sin(x * 0.06) * Math.cos(y * 0.06) * 3.5;
                data[i] = Math.max(0, Math.min(255, data[i] + grain + subCap));
                data[i + 1] = Math.max(0, Math.min(255, data[i + 1] + grain * 0.85 + subCap * 0.7));
                data[i + 2] = Math.max(0, Math.min(255, data[i + 2] + grain * 0.65 + subCap * 0.4));
              }
            }
            sctx.putImageData(imgData, 0, 0);
          } catch (e) { }
        }

        this.texSkin = new THREE.CanvasTexture(skinCanvas);
        this.texSkin.wrapS = THREE.RepeatWrapping;
        this.texSkin.wrapT = THREE.RepeatWrapping;
      }

      // 2. EPIDERMAL PORE BUMP MAP (1024 x 1024)
      const bumpCanvas = document.createElement("canvas");
      bumpCanvas.width = 1024;
      bumpCanvas.height = 1024;
      const bctx = bumpCanvas.getContext ? bumpCanvas.getContext("2d") : null;
      if (bctx) {
        bctx.fillStyle = "#808080";
        bctx.fillRect(0, 0, 1024, 1024);

        if (bctx.getImageData && bctx.putImageData) {
          try {
            const bImgData = bctx.getImageData(0, 0, 1024, 1024);
            const bData = bImgData.data;
            for (let i = 0; i < bData.length; i += 4) {
              const poreNoise = (Math.random() - 0.5) * 22;
              const val = Math.max(0, Math.min(255, 128 + poreNoise));
              bData[i] = val;
              bData[i + 1] = val;
              bData[i + 2] = val;
            }
            bctx.putImageData(bImgData, 0, 0);
          } catch (e) { }
        }

        this.texSkinBump = new THREE.CanvasTexture(bumpCanvas);
        this.texSkinBump.wrapS = THREE.RepeatWrapping;
        this.texSkinBump.wrapT = THREE.RepeatWrapping;
      }

      // 3. PHOTOREALISTIC HUMAN IRIS TEXTURE (512 x 512)
      const irisCanvas = document.createElement("canvas");
      irisCanvas.width = 512;
      irisCanvas.height = 512;
      const ictx = irisCanvas.getContext ? irisCanvas.getContext("2d") : null;
      if (ictx) {
        const cx = 256, cy = 256, radius = 240;
        const irisGrad = ictx.createRadialGradient(cx, cy, 45, cx, cy, radius);
        irisGrad.addColorStop(0.0, "#2a1b10");
        irisGrad.addColorStop(0.25, "#744b24");
        irisGrad.addColorStop(0.55, "#a26a35");
        irisGrad.addColorStop(0.85, "#56371c");
        irisGrad.addColorStop(0.96, "#19110a");
        irisGrad.addColorStop(1.0, "rgba(10, 8, 6, 0.0)");
        ictx.fillStyle = irisGrad;
        ictx.fillRect(0, 0, 512, 512);

        ictx.save();
        ictx.translate(cx, cy);
        const spokeColors = ["#8a5928", "#b87c3c", "#6e421a", "#d49a52", "#4a2c14"];
        for (let s = 0; s < 180; s++) {
          const angle = (s / 180) * Math.PI * 2;
          const length = radius * (0.45 + (s % 5) * 0.10);
          ictx.rotate(angle);
          ictx.beginPath();
          ictx.moveTo(55, 0);
          ictx.lineTo(length, (Math.random() - 0.5) * 2.5);
          ictx.strokeStyle = spokeColors[s % spokeColors.length];
          ictx.globalAlpha = 0.35 + (s % 3) * 0.15;
          ictx.lineWidth = 1.2 + (s % 2) * 0.8;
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
        ictx.strokeStyle = "rgba(225, 175, 95, 0.65)";
        ictx.lineWidth = 2.5;
        ictx.stroke();

        const limbalGrad = ictx.createRadialGradient(cx, cy, radius - 26, cx, cy, radius);
        limbalGrad.addColorStop(0.0, "rgba(20, 14, 10, 0.0)");
        limbalGrad.addColorStop(0.5, "rgba(18, 12, 8, 0.75)");
        limbalGrad.addColorStop(0.92, "rgba(10, 8, 6, 0.95)");
        limbalGrad.addColorStop(1.0, "rgba(10, 8, 6, 0.0)");
        ictx.fillStyle = limbalGrad;
        ictx.fillRect(0, 0, 512, 512);

        const pupilGrad = ictx.createRadialGradient(cx, cy, 0, cx, cy, 65);
        pupilGrad.addColorStop(0.0, "#000000");
        pupilGrad.addColorStop(0.85, "#000000");
        pupilGrad.addColorStop(1.0, "rgba(10, 6, 3, 0.85)");
        ictx.fillStyle = pupilGrad;
        ictx.beginPath();
        ictx.arc(cx, cy, 65, 0, Math.PI * 2);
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

      // 5. LIVING VERMILION LIPS TEXTURE (512 x 512)
      const lipCanvas = document.createElement("canvas");
      lipCanvas.width = 512;
      lipCanvas.height = 512;
      const lpctx = lipCanvas.getContext ? lipCanvas.getContext("2d") : null;
      if (lpctx) {
        const lGrad = lpctx.createLinearGradient(0, 0, 0, 512);
        lGrad.addColorStop(0.0, "#d88285");
        lGrad.addColorStop(0.5, "#c4676b");
        lGrad.addColorStop(1.0, "#b35256");
        lpctx.fillStyle = lGrad;
        lpctx.fillRect(0, 0, 512, 512);

        lpctx.strokeStyle = "rgba(140, 50, 55, 0.28)";
        lpctx.lineWidth = 1.4;
        for (let x = 12; x < 500; x += 10 + (x % 7)) {
          lpctx.beginPath();
          lpctx.moveTo(x, 15);
          lpctx.quadraticCurveTo(x + (Math.random() - 0.5) * 6, 256, x + (Math.random() - 0.5) * 4, 495);
          lpctx.stroke();
        }

        this.texLips = new THREE.CanvasTexture(lipCanvas);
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
    // Primary human skin: Clear, radiant, glowing healthy human complexion with procedural pore & cellular texture
    this.matSkin = new THREE.MeshStandardMaterial({
      color: 0xf5d0b7,
      map: this.texSkin || null,
      bumpMap: this.texSkinBump || null,
      bumpScale: 0.0018,
      roughness: 0.42,
      metalness: 0.02,
      emissive: 0x3d1410,
      emissiveIntensity: 0.08
    });

    // Muscle highlight: specular dermal sheen on facial high points (brow, cheekbones, nose bridge, chin)
    this.matSkinHighlight = new THREE.MeshStandardMaterial({
      color: 0xffeedf,
      map: this.texSkin || null,
      roughness: 0.32,
      metalness: 0.02,
      emissive: 0x32120a,
      emissiveIntensity: 0.06
    });

    // Muscle shadow/separation: soft warm anatomical contours and creases
    this.matSkinShadow = new THREE.MeshStandardMaterial({
      color: 0xdfb49c,
      map: this.texSkin || null,
      roughness: 0.48,
      metalness: 0.0,
      emissive: 0x2c0f08,
      emissiveIntensity: 0.05
    });

    // Subtle natural masculine vascularity (veins on pumped biceps/forearms)
    this.matVein = new THREE.MeshStandardMaterial({
      color: 0x668599,
      roughness: 0.35,
      metalness: 0.04,
      transparent: true,
      opacity: 0.0 // Ramped up dynamically when muscle level is high
    });

    // --- REALISTIC HUMAN HAIR GROWTH & FOLLICULAR MATERIALS ---
    this.matHair = new THREE.MeshStandardMaterial({
      color: 0x1a1614, // Deep espresso brunette base root tone
      roughness: 0.65,
      metalness: 0.06
    });

    this.matHairHighlight = new THREE.MeshStandardMaterial({
      color: 0x2e241d, // Sun-kissed warm chestnut strand highlight
      roughness: 0.56,
      metalness: 0.08
    });

    this.matHairDeep = new THREE.MeshStandardMaterial({
      color: 0x0e0c0a, // Deep root / under-layer follicular shadow
      roughness: 0.78,
      metalness: 0.04
    });

    this.matHairFine = new THREE.MeshStandardMaterial({
      color: 0x261f1a, // Fine hairline transition micro-strands
      roughness: 0.62,
      metalness: 0.05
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
      color: this.texLips ? 0xffffff : 0xc87376, // Healthy natural masculine vermilion lips with living warmth
      map: this.texLips || null,
      bumpMap: this.texLips || null,
      bumpScale: 0.0022,
      roughness: 0.28,
      metalness: 0.0,
      emissive: 0x481014,
      emissiveIntensity: 0.16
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
    this.matLabCoat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.35 });
    this.matHoodie = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.75 });
    this.matJeans = new THREE.MeshStandardMaterial({ color: 0x1e3a8a, roughness: 0.7 });
    this.matSpaceGold = new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.85, roughness: 0.2 });
    this.matHeart = new THREE.MeshStandardMaterial({ color: 0xf43f5e, emissive: 0xf43f5e, emissiveIntensity: 0.8 });
    this.matAreola = new THREE.MeshStandardMaterial({ color: 0xb5786c, roughness: 0.65 });
    this.matMissionBlue = new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.35 });
    this.matSlateTrousers = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.75 });
    this.matSpaceSuit = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.35, metalness: 0.3 });
    this.matStethoscope = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.25, metalness: 0.8 });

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
    // Maintain natural biological human iris colors across all themes
    if (this.matHumanIris) {
      this.matHumanIris.color.setHex(0x482a18);
    }
    if (this.matHumanIrisCollarette) {
      this.matHumanIrisCollarette.color.setHex(0x6e3e1d);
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

    // ==========================================
    // 1. MASCULINE CRANIUM & FOREHEAD (FRONTAL BONE)
    // ==========================================
    // Proportional masculine cranium foundation
    const craniumGeo = new THREE.SphereGeometry(0.50, 36, 36);
    craniumGeo.scale(0.88, 1.05, 0.94);
    const cranium = new THREE.Mesh(craniumGeo, this.matSkin);
    cranium.position.set(0, 0.02, -0.02);
    this.headGroup.add(cranium);

    // Curved Frontal Bone (Smooth forehead curvature without box edges)
    const foreheadGeo = new THREE.SphereGeometry(0.36, 28, 28);
    foreheadGeo.scale(1.15, 0.74, 0.82);
    const forehead = new THREE.Mesh(foreheadGeo, this.matSkin);
    forehead.position.set(0, 0.22, 0.26);
    forehead.rotation.x = -0.10;
    this.headGroup.add(forehead);

    // Central Glabella (Depression between the brows above nasal root)
    const glabella = new THREE.Mesh(new THREE.SphereGeometry(0.065, 16, 16), this.matSkin);
    glabella.scale.set(1.15, 0.80, 0.65);
    glabella.position.set(0, 0.145, 0.405);
    this.headGroup.add(glabella);

    // Supraorbital Brow Ridge (Left & Right sculpted masculine brow arches)
    [-0.19, 0.19].forEach((bx) => {
      const isLeft = bx < 0;
      const browArchGeo = new THREE.SphereGeometry(0.14, 16, 16);
      browArchGeo.scale(1.28, 0.42, 0.72);
      const browArch = new THREE.Mesh(browArchGeo, this.matSkin);
      browArch.position.set(bx, 0.150, 0.395);
      browArch.rotation.z = isLeft ? -0.08 : 0.08;
      browArch.rotation.y = isLeft ? 0.12 : -0.12;
      this.headGroup.add(browArch);
    });

    // Fronto-Temporal Planar Facets (Crisp architectural transition between forehead and temples)
    [-0.24, 0.24].forEach((tx) => {
      const isLeft = tx < 0;
      const temporalGeo = new THREE.BoxGeometry(0.065, 0.18, 0.14);
      const temporalPlane = new THREE.Mesh(temporalGeo, this.matSkin);
      temporalPlane.position.set(tx, 0.20, 0.22);
      temporalPlane.rotation.y = isLeft ? -0.42 : 0.42;
      temporalPlane.rotation.z = isLeft ? 0.15 : -0.15;
      this.headGroup.add(temporalPlane);

      // Temporal Crest Line (Sharp highlight ridge defining lateral forehead angle)
      const crestGeo = new THREE.CylinderGeometry(0.005, 0.005, 0.18, 8);
      const crest = new THREE.Mesh(crestGeo, this.matSkinHighlight);
      crest.position.set(tx * 0.94, 0.21, 0.29);
      crest.rotation.y = isLeft ? -0.35 : 0.35;
      crest.rotation.z = isLeft ? 0.14 : -0.14;
      this.headGroup.add(crest);
    });

    // ==========================================
    // 2. CHISELED ZYGOMATIC CHEEKBONES, HIGH SHELF & BUCCAL HOLLOW (FACE CUT)
    // ==========================================
    [-0.205, 0.205].forEach((cx) => {
      const isLeft = cx < 0;

      // 2a. Zygomatic Bone Body (High, angular lateral cheekbone prominence)
      const cheekGeo = new THREE.BoxGeometry(0.12, 0.10, 0.15);
      const cheek = new THREE.Mesh(cheekGeo, this.matSkin);
      cheek.position.set(cx, -0.012, 0.315);
      cheek.rotation.y = isLeft ? 0.35 : -0.35;
      cheek.rotation.z = isLeft ? -0.15 : 0.15;
      cheek.rotation.x = -0.10;
      this.headGroup.add(cheek);

      // 2b. High Zygomatic Arch Shelf (Horizontal high-fashion cheekbone ledge)
      const archShelfGeo = new THREE.CylinderGeometry(0.016, 0.022, 0.19, 12);
      archShelfGeo.scale(1.0, 1.0, 0.65);
      const archShelf = new THREE.Mesh(archShelfGeo, this.matSkin);
      archShelf.position.set(cx * 1.02, 0.005, 0.285);
      archShelf.rotation.z = isLeft ? 1.45 : -1.45;
      archShelf.rotation.y = isLeft ? -0.30 : 0.30;
      archShelf.rotation.x = 0.12;
      this.headGroup.add(archShelf);

      // 2c. Specular Cheekbone Crest Highlight (Catches directional key light for razor-sharp cheek cut)
      const crestGeo = new THREE.CylinderGeometry(0.006, 0.007, 0.17, 8);
      const crest = new THREE.Mesh(crestGeo, this.matSkinHighlight);
      crest.position.set(cx * 1.03, 0.016, 0.320);
      crest.rotation.z = isLeft ? 1.45 : -1.45;
      crest.rotation.y = isLeft ? -0.32 : 0.32;
      crest.rotation.x = 0.10;
      this.headGroup.add(crest);

      // 2d. Chiseled Buccal Hollow (Sunken cheek cavity underneath the zygomatic shelf)
      // This concavity between cheekbone and jawline creates the chiseled supermodel face cut
      const buccalGeo = new THREE.BoxGeometry(0.065, 0.11, 0.13);
      const buccalHollow = new THREE.Mesh(buccalGeo, this.matSkinShadow);
      buccalHollow.position.set(cx * 0.88, -0.095, 0.285);
      buccalHollow.rotation.y = isLeft ? 0.32 : -0.32;
      buccalHollow.rotation.z = isLeft ? -0.10 : 0.10;
      buccalHollow.rotation.x = 0.08;
      this.headGroup.add(buccalHollow);

      // 2e. Canine Fossa & Maxillary Midface Contour (slopes gracefully to mouth)
      const maxillaGeo = new THREE.SphereGeometry(0.095, 16, 16);
      maxillaGeo.scale(0.85, 1.20, 0.85);
      const maxilla = new THREE.Mesh(maxillaGeo, this.matSkin);
      maxilla.position.set(cx * 0.58, -0.075, 0.375);
      maxilla.rotation.y = isLeft ? 0.22 : -0.22;
      this.headGroup.add(maxilla);
    });

    // ==========================================
    // 3. CHISELED MANDIBLE JAWLINE, GONIAL ANGLE, UNDERCUT & SQUARE CHIN (FACE CUT)
    // ==========================================
    [-0.20, 0.20].forEach((jx) => {
      const isLeft = jx < 0;

      // 3a. Sharp Gonial Angle (Crisp 115° corner of the jaw where ramus meets mandibular body)
      const gonionGeo = new THREE.BoxGeometry(0.055, 0.125, 0.120);
      const gonion = new THREE.Mesh(gonionGeo, this.matSkin);
      gonion.position.set(jx * 1.05, -0.155, 0.160);
      gonion.rotation.y = isLeft ? 0.32 : -0.32;
      gonion.rotation.z = isLeft ? -0.18 : 0.18;
      this.headGroup.add(gonion);

      // Gonial Corner Peak Highlight (Sharp specular point at the jaw angle)
      const gonionPeakGeo = new THREE.SphereGeometry(0.024, 12, 12);
      gonionPeakGeo.scale(0.80, 1.10, 1.20);
      const gonionPeak = new THREE.Mesh(gonionPeakGeo, this.matSkinHighlight);
      gonionPeak.position.set(jx * 1.08, -0.165, 0.165);
      this.headGroup.add(gonionPeak);

      // 3b. Mandibular Body Blade (Sculpted angular blade cutting from gonion forward to chin)
      const jawBladeGeo = new THREE.BoxGeometry(0.042, 0.058, 0.23);
      const jawBlade = new THREE.Mesh(jawBladeGeo, this.matSkin);
      jawBlade.position.set(jx * 0.72, -0.190, 0.265);
      jawBlade.rotation.y = isLeft ? 0.40 : -0.40;
      jawBlade.rotation.z = isLeft ? -0.16 : 0.16;
      jawBlade.rotation.x = -0.06;
      this.headGroup.add(jawBlade);

      // 3c. Jawline Sharp Top Crest Highlight (Specular dermal line defining the visible jawline cut)
      const jawCrestGeo = new THREE.CylinderGeometry(0.005, 0.006, 0.22, 8);
      const jawCrest = new THREE.Mesh(jawCrestGeo, this.matSkinHighlight);
      jawCrest.position.set(jx * 0.74, -0.182, 0.272);
      jawCrest.rotation.x = 1.48;
      jawCrest.rotation.y = isLeft ? 0.42 : -0.42;
      jawCrest.rotation.z = isLeft ? -0.14 : 0.14;
      this.headGroup.add(jawCrest);

      // 3d. Submandibular Undercut Shelf (Inward-angled shadow plane carving the jaw separation from neck)
      // This creates the razor-sharp dark shadow line along the bottom of the jaw
      const undercutGeo = new THREE.BoxGeometry(0.038, 0.025, 0.22);
      const undercut = new THREE.Mesh(undercutGeo, this.matSkinShadow);
      undercut.position.set(jx * 0.68, -0.212, 0.245);
      undercut.rotation.y = isLeft ? 0.40 : -0.40;
      undercut.rotation.x = isLeft ? 0.28 : -0.28;
      undercut.rotation.z = isLeft ? -0.25 : 0.25;
      this.headGroup.add(undercut);

      // 3e. Ascending Ramus of Mandible (Vertical jaw bone plane rising to ear)
      const ramusGeo = new THREE.BoxGeometry(0.036, 0.16, 0.055);
      const ramus = new THREE.Mesh(ramusGeo, this.matSkin);
      ramus.position.set(jx * 1.02, -0.075, 0.135);
      ramus.rotation.y = isLeft ? 0.15 : -0.15;
      ramus.rotation.z = isLeft ? -0.08 : 0.08;
      this.headGroup.add(ramus);
    });

    // 3f. Chiseled Square Male Chin (Mental Protuberance with crisp planar facets)
    // Anterior Flat Facet (The front plane of the square chin)
    const chinFrontGeo = new THREE.BoxGeometry(0.135, 0.082, 0.075);
    const chinFront = new THREE.Mesh(chinFrontGeo, this.matSkin);
    chinFront.position.set(0, -0.218, 0.370);
    this.headGroup.add(chinFront);

    // Chin Core Volume
    const chinCoreGeo = new THREE.SphereGeometry(0.120, 20, 20);
    chinCoreGeo.scale(1.15, 0.85, 0.98);
    const chinCore = new THREE.Mesh(chinCoreGeo, this.matSkin);
    chinCore.position.set(0, -0.212, 0.335);
    this.headGroup.add(chinCore);

    // Dual Mental Tubercles (Left & Right corner bosses creating the angular square chin cut)
    [-0.056, 0.056].forEach((tx) => {
      const isLeft = tx < 0;
      const tubercleGeo = new THREE.BoxGeometry(0.042, 0.055, 0.048);
      const tubercle = new THREE.Mesh(tubercleGeo, this.matSkin);
      tubercle.position.set(tx, -0.222, 0.402);
      tubercle.rotation.y = isLeft ? 0.25 : -0.25;
      this.headGroup.add(tubercle);

      // Highlight on chin corner peaks
      const tubPeak = new THREE.Mesh(new THREE.SphereGeometry(0.016, 10, 10), this.matSkinHighlight);
      tubPeak.position.set(tx * 1.05, -0.222, 0.418);
      this.headGroup.add(tubPeak);
    });

    // 3g. Deep Labiomental Sulcus Crease (Crisp horizontal shadow groove separating lower lip from chin)
    const labioCreaseGeo = new THREE.CylinderGeometry(0.007, 0.007, 0.13, 12);
    labioCreaseGeo.scale(1.0, 1.0, 0.45);
    const labioCrease = new THREE.Mesh(labioCreaseGeo, this.matSkinShadow);
    labioCrease.rotation.z = Math.PI / 2;
    labioCrease.position.set(0, -0.165, 0.395);
    this.headGroup.add(labioCrease);

    // 3h. Submental Undercut Shelf (Deep shadow floor under the chin carving it from the submental neck)
    const submentalGeo = new THREE.BoxGeometry(0.13, 0.024, 0.085);
    const submental = new THREE.Mesh(submentalGeo, this.matSkinShadow);
    submental.position.set(0, -0.248, 0.325);
    submental.rotation.x = -0.32;
    this.headGroup.add(submental);

    // ==========================================
    // 4. NORMAL HUMAN HAIR GROWTH SYSTEM
    // ==========================================
    const hairRoot = new THREE.Group();

    // 4a. Anatomical Cranial Scalp Base (Follicular Sub-layer)
    // Conforms cleanly to vertex, parietal bones, and occipital contour
    const hairCapGeo = new THREE.SphereGeometry(0.512, 32, 24, 0, Math.PI * 2, 0, Math.PI * 0.54);
    hairCapGeo.scale(0.92, 1.05, 0.98);
    const hairCap = new THREE.Mesh(hairCapGeo, this.matHairDeep);
    hairCap.position.set(0, 0.055, -0.015);
    hairRoot.add(hairCap);

    // 4b. Natural Hairline Boundary & Feathered Baby Hair Locks
    // Real hairlines curve gently with a subtle central peak, temporal recession, and parietal points
    const hairlinePoints = [
      // Central Forehead Peak (Apex)
      { x: 0.0, y: 0.385, z: 0.370, scale: [0.075, 0.024, 0.050], rotX: 0.28, rotZ: 0.0, mat: this.matHairHighlight },
      // Left Frontal Arc
      { x: -0.075, y: 0.380, z: 0.362, scale: [0.070, 0.022, 0.048], rotX: 0.26, rotZ: -0.12, mat: this.matHair },
      { x: -0.145, y: 0.368, z: 0.342, scale: [0.065, 0.022, 0.045], rotX: 0.24, rotZ: -0.22, mat: this.matHairHighlight },
      // Left Temporal Recession & Fronto-Temporal Angle
      { x: -0.215, y: 0.345, z: 0.305, scale: [0.060, 0.025, 0.045], rotX: 0.20, rotZ: -0.35, mat: this.matHairFine },
      { x: -0.275, y: 0.305, z: 0.245, scale: [0.055, 0.030, 0.045], rotX: 0.15, rotZ: -0.45, mat: this.matHairFine },
      // Right Frontal Arc
      { x: 0.075, y: 0.380, z: 0.362, scale: [0.070, 0.022, 0.048], rotX: 0.26, rotZ: 0.12, mat: this.matHair },
      { x: 0.145, y: 0.368, z: 0.342, scale: [0.065, 0.022, 0.045], rotX: 0.24, rotZ: 0.22, mat: this.matHairHighlight },
      // Right Temporal Recession & Fronto-Temporal Angle
      { x: 0.215, y: 0.345, z: 0.305, scale: [0.060, 0.025, 0.045], rotX: 0.20, rotZ: 0.35, mat: this.matHairFine },
      { x: 0.275, y: 0.305, z: 0.245, scale: [0.055, 0.030, 0.045], rotX: 0.15, rotZ: 0.45, mat: this.matHairFine }
    ];

    hairlinePoints.forEach(p => {
      const lock = new THREE.Mesh(new THREE.CylinderGeometry(p.scale[0] * 0.4, p.scale[0], p.scale[1], 10), p.mat);
      lock.position.set(p.x, p.y, p.z);
      lock.rotation.x = p.rotX;
      lock.rotation.z = p.rotZ;
      hairRoot.add(lock);
    });

    // 4c. Crown Whorl & Volumetric Top Hair Growth Strands
    // Flowing from parietal crown vertex radiating forward and laterally
    const topStrands = [
      // Central & Crown Whorl Core
      { x: 0.02, y: 0.525, z: -0.06, sx: 0.38, sy: 0.11, sz: 0.34, rotX: -0.04, rotY: 0.04, rotZ: 0.02, mat: this.matHair },
      { x: -0.08, y: 0.520, z: -0.02, sx: 0.24, sy: 0.10, sz: 0.32, rotX: -0.03, rotY: -0.08, rotZ: -0.06, mat: this.matHairHighlight },
      { x: 0.10, y: 0.518, z: -0.02, sx: 0.24, sy: 0.10, sz: 0.32, rotX: -0.03, rotY: 0.08, rotZ: 0.06, mat: this.matHairHighlight },
      // Mid-Scalp Forward Flow Clumps
      { x: -0.12, y: 0.510, z: 0.12, sx: 0.18, sy: 0.09, sz: 0.26, rotX: 0.08, rotY: -0.10, rotZ: -0.08, mat: this.matHair },
      { x: 0.0, y: 0.515, z: 0.14, sx: 0.22, sy: 0.10, sz: 0.28, rotX: 0.10, rotY: 0.02, rotZ: 0.01, mat: this.matHairHighlight },
      { x: 0.12, y: 0.510, z: 0.12, sx: 0.18, sy: 0.09, sz: 0.26, rotX: 0.08, rotY: 0.10, rotZ: 0.08, mat: this.matHair }
    ];

    topStrands.forEach(s => {
      const lockGeo = new THREE.BoxGeometry(s.sx, s.sy, s.sz);
      const lockMesh = new THREE.Mesh(lockGeo, s.mat);
      lockMesh.position.set(s.x, s.y, s.z);
      lockMesh.rotation.set(s.rotX, s.rotY, s.rotZ);
      hairRoot.add(lockMesh);
    });

    // 4d. Medium-Long Front Curtain Locks & Fringe (Flowing past forehead down to cheekbones)
    const quiffGroup = new THREE.Group();
    quiffGroup.position.set(0, 0.44, 0.20);

    const mediumLongLocks = [
      // Central Parted Left Curtain Lock (Flowing gracefully down across left forehead and cheek)
      { x: -0.065, y: -0.04, z: 0.08, rTop: 0.026, rBot: 0.065, len: 0.38, rotX: 0.36, rotY: -0.16, rotZ: -0.22, mat: this.matHairHighlight },
      { x: -0.145, y: -0.10, z: 0.05, rTop: 0.022, rBot: 0.058, len: 0.36, rotX: 0.30, rotY: -0.25, rotZ: -0.32, mat: this.matHair },
      { x: -0.220, y: -0.16, z: 0.01, rTop: 0.018, rBot: 0.050, len: 0.34, rotX: 0.24, rotY: -0.32, rotZ: -0.38, mat: this.matHairDeep },

      // Central Parted Right Curtain Lock (Flowing gracefully down across right forehead and cheek)
      { x: 0.065, y: -0.04, z: 0.08, rTop: 0.026, rBot: 0.065, len: 0.38, rotX: 0.36, rotY: 0.16, rotZ: 0.22, mat: this.matHairHighlight },
      { x: 0.145, y: -0.10, z: 0.05, rTop: 0.022, rBot: 0.058, len: 0.36, rotX: 0.30, rotY: 0.25, rotZ: 0.32, mat: this.matHair },
      { x: 0.220, y: -0.16, z: 0.01, rTop: 0.018, rBot: 0.050, len: 0.34, rotX: 0.24, rotY: 0.32, rotZ: 0.38, mat: this.matHairDeep },

      // Upper Volume Crest Strands
      { x: -0.05, y: 0.08, z: 0.02, rTop: 0.024, rBot: 0.065, len: 0.30, rotX: 0.18, rotY: -0.08, rotZ: -0.08, mat: this.matHair },
      { x: 0.05, y: 0.08, z: 0.02, rTop: 0.024, rBot: 0.065, len: 0.30, rotX: 0.18, rotY: 0.08, rotZ: 0.08, mat: this.matHairHighlight }
    ];

    mediumLongLocks.forEach(q => {
      const qGeo = new THREE.CylinderGeometry(q.rTop, q.rBot, q.len, 12);
      const qMesh = new THREE.Mesh(qGeo, q.mat);
      qMesh.position.set(q.x, q.y, q.z);
      qMesh.rotation.set(q.rotX, q.rotY, q.rotZ);
      quiffGroup.add(qMesh);
    });

    this.hairQuiff = quiffGroup;
    hairRoot.add(quiffGroup);

    // 4e. Medium-Long Cascading Side Locks (Left & Right Sides falling past ears to jawline & neck)
    [-0.34, 0.34].forEach((tx) => {
      const isLeft = tx < 0;
      // Upper parietal ridge volume
      const parietalLock = new THREE.Mesh(
        new THREE.CylinderGeometry(0.065, 0.095, 0.36, 14),
        this.matHair
      );
      parietalLock.position.set(tx * 1.05, 0.22, 0.02);
      parietalLock.rotation.z = isLeft ? 0.35 : -0.35;
      parietalLock.rotation.y = isLeft ? 0.22 : -0.22;
      hairRoot.add(parietalLock);

      // Primary Medium-Long Side Cascade (Descends past ear and frames the jaw down to neck)
      const sideCascadeGeo = new THREE.CylinderGeometry(0.055, 0.075, 0.44, 14);
      const sideCascade = new THREE.Mesh(sideCascadeGeo, this.matHairHighlight);
      sideCascade.position.set(isLeft ? -0.40 : 0.40, -0.06, 0.04);
      sideCascade.rotation.z = isLeft ? 0.22 : -0.22;
      sideCascade.rotation.x = 0.12;
      hairRoot.add(sideCascade);

      // Deep Inner Side Lock (Behind ear descending along lateral neck)
      const retroEarGeo = new THREE.CylinderGeometry(0.050, 0.065, 0.42, 12);
      const retroEarLock = new THREE.Mesh(retroEarGeo, this.matHairDeep);
      retroEarLock.position.set(isLeft ? -0.38 : 0.38, -0.10, -0.08);
      retroEarLock.rotation.z = isLeft ? 0.16 : -0.16;
      retroEarLock.rotation.x = -0.12;
      hairRoot.add(retroEarLock);

      // Supra-auricular curved wave arching over the top of the ear
      const earArchLockGeo = new THREE.TorusGeometry(0.14, 0.038, 10, 22, Math.PI * 0.70);
      const earArchLock = new THREE.Mesh(earArchLockGeo, this.matHairDeep);
      earArchLock.position.set(isLeft ? -0.39 : 0.39, 0.14, -0.02);
      earArchLock.rotation.y = Math.PI / 2;
      earArchLock.rotation.x = isLeft ? -0.22 : 0.22;
      hairRoot.add(earArchLock);
    });

    // 4f. Medium-Long Natural Sideburns & Jaw Framing Tendrils
    [-0.41, 0.41].forEach((sx) => {
      const isLeft = sx < 0;
      const sideburnGroup = new THREE.Group();
      sideburnGroup.position.set(sx, -0.02, 0.08);

      // Upper lock
      const sbUpper = new THREE.Mesh(
        new THREE.BoxGeometry(0.036, 0.22, 0.08),
        this.matHair
      );
      sideburnGroup.add(sbUpper);

      // Lower flowing tip curling gently toward cheek
      const sbLower = new THREE.Mesh(
        new THREE.ConeGeometry(0.026, 0.18, 12),
        this.matHairFine
      );
      sbLower.position.set(isLeft ? 0.005 : -0.005, -0.16, 0.01);
      sbLower.rotation.x = Math.PI - 0.15;
      sbLower.rotation.z = isLeft ? -0.15 : 0.15;
      sideburnGroup.add(sbLower);

      hairRoot.add(sideburnGroup);
    });

    // 4g. Medium-Long Occipital & Cascading Nape Locks (Flowing down back of neck toward shoulders)
    const occipitalBulge = new THREE.Mesh(
      new THREE.SphereGeometry(0.26, 18, 18),
      this.matHairDeep
    );
    occipitalBulge.scale.set(1.48, 1.15, 0.85);
    occipitalBulge.position.set(0, 0.06, -0.36);
    hairRoot.add(occipitalBulge);

    // Cascading Tiered Nape Strands (Medium-long flowing hair reaching upper neck/shoulder base)
    const mediumLongNapeLocks = [
      { x: 0.0, y: -0.18, z: -0.36, w: 0.34, h: 0.32, d: 0.14, rotX: -0.22, rotZ: 0.0, mat: this.matHair },
      { x: -0.15, y: -0.20, z: -0.32, w: 0.20, h: 0.30, d: 0.12, rotX: -0.18, rotZ: -0.18, mat: this.matHairHighlight },
      { x: 0.15, y: -0.20, z: -0.32, w: 0.20, h: 0.30, d: 0.12, rotX: -0.18, rotZ: 0.18, mat: this.matHairHighlight },
      { x: -0.08, y: -0.28, z: -0.34, w: 0.18, h: 0.24, d: 0.11, rotX: -0.26, rotZ: -0.08, mat: this.matHairDeep },
      { x: 0.08, y: -0.28, z: -0.34, w: 0.18, h: 0.24, d: 0.11, rotX: -0.26, rotZ: 0.08, mat: this.matHairDeep }
    ];

    mediumLongNapeLocks.forEach(n => {
      const napeMesh = new THREE.Mesh(new THREE.BoxGeometry(n.w, n.h, n.d), n.mat);
      napeMesh.position.set(n.x, n.y, n.z);
      napeMesh.rotation.x = n.rotX;
      if (n.rotZ) napeMesh.rotation.z = n.rotZ;
      hairRoot.add(napeMesh);
    });

    // 4h. Subtle Natural Masculine Jawline Shadow (Delicate 5 o'clock stubble shadow)
    [-0.24, 0.24].forEach((jx) => {
      const isLeft = jx < 0;
      const jawStubble = new THREE.Mesh(
        new THREE.CylinderGeometry(0.016, 0.022, 0.20, 10),
        this.matBeardShadow
      );
      jawStubble.position.set(jx, -0.22, 0.25);
      jawStubble.rotation.z = isLeft ? -0.48 : 0.48;
      jawStubble.rotation.y = isLeft ? 0.32 : -0.32;
      hairRoot.add(jawStubble);
    });

    this.hairGroup = hairRoot;
    this.headGroup.add(hairRoot);

    // 4i. Fine Flyaway Micro-Hair Strands (Wispy individual hairs catching light)
    const flyawayData = [
      { x: 0.08, y: 0.56, z: 0.30, len: 0.14, rotX: 0.55, rotY: 0.10, rotZ: 0.08 },
      { x: -0.06, y: 0.57, z: 0.32, len: 0.12, rotX: 0.50, rotY: -0.14, rotZ: -0.06 },
      { x: 0.22, y: 0.52, z: 0.22, len: 0.11, rotX: 0.42, rotY: 0.22, rotZ: 0.14 },
      { x: -0.22, y: 0.52, z: 0.22, len: 0.11, rotX: 0.42, rotY: -0.22, rotZ: -0.14 },
      { x: 0.0, y: 0.59, z: 0.18, len: 0.10, rotX: 0.60, rotY: 0.0, rotZ: 0.0 },
      { x: 0.14, y: 0.55, z: 0.26, len: 0.09, rotX: 0.48, rotY: 0.16, rotZ: 0.10 },
      { x: -0.14, y: 0.55, z: 0.26, len: 0.09, rotX: 0.48, rotY: -0.16, rotZ: -0.10 },
      { x: 0.30, y: 0.46, z: 0.14, len: 0.08, rotX: 0.35, rotY: 0.30, rotZ: 0.22 },
      { x: -0.30, y: 0.46, z: 0.14, len: 0.08, rotX: 0.35, rotY: -0.30, rotZ: -0.22 },
    ];
    flyawayData.forEach(f => {
      const fw = new THREE.Mesh(new THREE.CylinderGeometry(0.001, 0.003, f.len, 5), this.matHairFlyaway);
      fw.position.set(f.x, f.y, f.z);
      fw.rotation.set(f.rotX, f.rotY, f.rotZ);
      this.headGroup.add(fw);
    });

    // 4j. Natural Part Line (Central scalp separation groove)
    const partLine = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.005, 0.28), this.matHairDeep);
    partLine.position.set(0.02, 0.51, 0.08);
    partLine.rotation.x = 0.05;
    this.headGroup.add(partLine);

    // 4k. Additional Temple Volume Hair Clumps
    [-0.33, 0.33].forEach(tx => {
      const isLeft = tx < 0;
      [0, 1, 2].forEach(i => {
        const tClump = new THREE.Mesh(
          new THREE.CylinderGeometry(0.012 - i * 0.002, 0.020 - i * 0.003, 0.14 - i * 0.02, 8),
          i === 1 ? this.matHairHighlight : this.matHair
        );
        tClump.position.set(tx, 0.14 - i * 0.06, 0.18 + i * 0.04);
        tClump.rotation.z = isLeft ? (0.55 + i * 0.08) : -(0.55 + i * 0.08);
        tClump.rotation.y = isLeft ? 0.22 : -0.22;
        this.headGroup.add(tClump);
      });
    });

    // ==========================================
    // 5. AUTHENTIC ANATOMICAL HUMAN EARS
    // ==========================================
    [-0.45, 0.45].forEach((ex) => {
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
    // 6. MUSCULAR MALE NECK & ADAM'S APPLE
    // ==========================================
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.21, 0.24, 24), this.matSkin);
    neck.position.set(0, -0.36, 0);
    this.headGroup.add(neck);

    // Sternocleidomastoid muscle bands running obliquely down neck
    [-0.10, 0.10].forEach((sx) => {
      const isLeft = sx < 0;
      const scm = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.018, 0.22, 12), this.matSkin);
      scm.position.set(sx, -0.36, 0.10);
      scm.rotation.z = isLeft ? -0.18 : 0.18;
      scm.rotation.x = -0.12;
      this.headGroup.add(scm);
    });

    // Prominent Thyroid Cartilage (Adam's Apple)
    const adamsApple = new THREE.Mesh(new THREE.ConeGeometry(0.032, 0.065, 16), this.matSkin);
    adamsApple.rotation.x = Math.PI / 2;
    adamsApple.position.set(0, -0.33, 0.185);
    this.headGroup.add(adamsApple);

    const collarRing = new THREE.Mesh(new THREE.TorusGeometry(0.20, 0.03, 16, 32), this.matChassis);
    collarRing.rotation.x = Math.PI / 2;
    collarRing.position.set(0, -0.48, 0);
    this.headGroup.add(collarRing);
    if (this.cyberElements) this.cyberElements.push(collarRing);

    // ==========================================
    // 7. HIGH-FIDELITY ANATOMICAL MALE NOSE
    // ==========================================
    const noseGroup = new THREE.Group();
    noseGroup.position.set(0, 0.035, 0.42);

    // 7a. Nasion & Straight Nasal Dorsal Bridge
    const bridgeGeo = new THREE.CylinderGeometry(0.024, 0.034, 0.155, 16);
    bridgeGeo.scale(1.05, 1.0, 1.25);
    const bridge = new THREE.Mesh(bridgeGeo, this.matSkin);
    bridge.rotation.x = 0.30;
    bridge.position.set(0, 0.025, 0.035);
    noseGroup.add(bridge);

    // Lateral Nasal Sidewalls (Smooth anatomical bridge slope)
    [-0.032, 0.032].forEach((nx) => {
      const isLeft = nx < 0;
      const sidewallGeo = new THREE.CylinderGeometry(0.012, 0.018, 0.12, 12);
      sidewallGeo.scale(1.0, 1.0, 0.65);
      const sidewall = new THREE.Mesh(sidewallGeo, this.matSkin);
      sidewall.position.set(nx, 0.020, 0.028);
      sidewall.rotation.y = isLeft ? 0.35 : -0.35;
      sidewall.rotation.x = 0.28;
      noseGroup.add(sidewall);
    });

    // 7b. Sculpted Nose Tip (Apex / Lobule with Supra-tip break)
    const tipGeo = new THREE.SphereGeometry(0.036, 18, 18);
    tipGeo.scale(1.15, 0.95, 1.20);
    const noseTip = new THREE.Mesh(tipGeo, this.matSkin);
    noseTip.position.set(0, -0.052, 0.105);
    noseGroup.add(noseTip);

    // 7c. Symmetrical Curved Alar Nostril Wings
    [-0.042, 0.042].forEach((nx) => {
      const ala = new THREE.Mesh(new THREE.SphereGeometry(0.023, 16, 16), this.matSkin);
      ala.scale.set(0.88, 0.82, 1.12);
      ala.position.set(nx, -0.062, 0.085);
      noseGroup.add(ala);

      // Anatomical Teardrop Nostril Openings
      const nostril = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.010, 0.016, 10), this.matEyeSocket);
      nostril.position.set(nx * 0.72, -0.078, 0.082);
      nostril.rotation.x = 0.55;
      noseGroup.add(nostril);
    });

    // 7d. Nasal Columella (Central column dividing nostrils)
    const columellaGeo = new THREE.CylinderGeometry(0.008, 0.009, 0.028, 12);
    columellaGeo.scale(0.85, 1.0, 1.2);
    const columella = new THREE.Mesh(columellaGeo, this.matSkin);
    columella.position.set(0, -0.072, 0.082);
    noseGroup.add(columella);

    // 7d2. Rhinion Highlight (Specular point at nasal tip where light catches)
    const rhinion = new THREE.Mesh(new THREE.SphereGeometry(0.012, 12, 12), this.matNoseHighlight);
    rhinion.scale.set(0.9, 0.7, 1.1);
    rhinion.position.set(0, -0.032, 0.115);
    noseGroup.add(rhinion);

    // 7d3. Alar Facial Groove Shadows (Nasolabial crease start points)
    [-0.052, 0.052].forEach(ax => {
      const alarGrooveGeo = new THREE.CylinderGeometry(0.004, 0.004, 0.045, 8);
      const alarGroove = new THREE.Mesh(alarGrooveGeo, this.matSkinShadow);
      alarGroove.position.set(ax, -0.072, 0.065);
      alarGroove.rotation.y = ax < 0 ? 0.4 : -0.4;
      alarGroove.rotation.z = ax < 0 ? -0.15 : 0.15;
      noseGroup.add(alarGroove);
    });

    // 7d4. Nasal Sill (Horizontal shelf below nostrils)
    const nasalSillGeo = new THREE.CylinderGeometry(0.006, 0.006, 0.065, 10);
    const nasalSill = new THREE.Mesh(nasalSillGeo, this.matSkin);
    nasalSill.rotation.z = Math.PI / 2;
    nasalSill.position.set(0, -0.082, 0.072);
    noseGroup.add(nasalSill);

    // 7d5. Inter-alar Width Shadows (Shade under alar base)
    [-0.038, 0.038].forEach(iax => {
      const alarBase = new THREE.Mesh(new THREE.SphereGeometry(0.012, 10, 10), this.matSkinShadow);
      alarBase.scale.set(1.0, 0.5, 0.8);
      alarBase.position.set(iax, -0.082, 0.072);
      noseGroup.add(alarBase);
    });

    // 7e. Philtrum Columns & Central Groove (Connecting cleanly to Cupid's Bow)
    [-0.016, 0.016].forEach((px) => {
      const column = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.005, 0.060, 12), this.matSkin);
      column.position.set(px, -0.110, 0.058);
      noseGroup.add(column);
    });

    const philtrumGrooveGeo = new THREE.CylinderGeometry(0.006, 0.006, 0.055, 10);
    philtrumGrooveGeo.scale(1.2, 1.0, 0.45);
    const philtrumGroove = new THREE.Mesh(philtrumGrooveGeo, this.matSkinShadow);
    philtrumGroove.position.set(0, -0.110, 0.056);
    noseGroup.add(philtrumGroove);

    this.faceNose = noseGroup;
    this.headGroup.add(noseGroup);

    // ==========================================
    // 8. HIGH-CLARITY ALMOND EYES & EYELIDS
    // ==========================================
    this.leftEye = this.createHumanoidEye(-0.19);
    this.rightEye = this.createHumanoidEye(0.19);
    this.headGroup.add(this.leftEye);
    this.headGroup.add(this.rightEye);

    // ==========================================
    // 9. GROOMED 3-PART MASCULINE EYEBROWS
    // ==========================================
    this.leftBrow = this.createEyebrow(-0.19, true);
    this.rightBrow = this.createEyebrow(0.19, false);
    this.headGroup.add(this.leftBrow);
    this.headGroup.add(this.rightBrow);

    // ==========================================
    // 10. ANATOMICAL ORAL CAVITY, TEETH, TONGUE & DYNAMIC LIPS (GOLDEN RATIO)
    // ==========================================
    const mouthRoot = new THREE.Group();
    mouthRoot.position.set(0, -0.115, 0.415);

    // 10a. Deep Oral Cavity Pharynx Chamber (Organic mucosal depth)
    const oralCavity = new THREE.Mesh(
      new THREE.BoxGeometry(0.155, 0.065, 0.060),
      this.matOralCavity
    );
    oralCavity.position.set(0, 0.0, -0.025);
    mouthRoot.add(oralCavity);

    // 10a2. Palate Roof (Hard Palate - Dome arch behind upper teeth)
    const palateGeo = new THREE.SphereGeometry(0.065, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.42);
    const palate = new THREE.Mesh(palateGeo, this.matPalate);
    palate.rotation.x = Math.PI;
    palate.position.set(0, 0.025, -0.022);
    mouthRoot.add(palate);

    // 10a3. Palatal Rugae (Transverse ridges on hard palate - 3 pairs)
    [0, 1, 2].forEach(ri => {
      [-0.028, 0.028].forEach(rx => {
        const rugaGeo = new THREE.BoxGeometry(0.028, 0.004, 0.006);
        const ruga = new THREE.Mesh(rugaGeo, this.matUvula);
        ruga.position.set(rx, 0.030, -0.010 - ri * 0.012);
        ruga.rotation.y = rx < 0 ? 0.18 : -0.18;
        mouthRoot.add(ruga);
      });
    });

    // Buccal Mucosa Walls (Inner cheek tissue framing the oral cavity)
    [-0.075, 0.075].forEach((bx) => {
      const isLeft = bx < 0;
      const cheekWall = new THREE.Mesh(
        new THREE.BoxGeometry(0.012, 0.055, 0.050),
        this.matSkinShadow
      );
      cheekWall.position.set(bx, 0.0, -0.020);
      cheekWall.rotation.y = isLeft ? 0.25 : -0.25;
      mouthRoot.add(cheekWall);
    });

    // 10b. Maxillary (Upper) Dental Arch & Gingiva
    const upperJawGroup = new THREE.Group();
    upperJawGroup.position.set(0, 0.012, 0.004);

    // Upper Gingiva (Pink gum arch)
    const upperGingivaGeo = new THREE.TorusGeometry(0.064, 0.008, 10, 24, Math.PI * 0.82);
    upperGingivaGeo.scale(1.15, 0.70, 1.0);
    const upperGingiva = new THREE.Mesh(upperGingivaGeo, this.matGingiva);
    upperGingiva.rotation.x = Math.PI / 2;
    upperGingiva.position.set(0, 0.008, -0.008);
    upperJawGroup.add(upperGingiva);

    // Upper Dental Arch: Individual Sculpted Teeth (Central/Lateral Incisors, Canines, Premolars)
    const upperTeethGroup = new THREE.Group();
    const upperTeethSpecs = [
      // Central Incisors (prominent clean enamel front incisors)
      { x: -0.008, y: 0.0, z: 0.009, w: 0.0135, h: 0.017, d: 0.010, rotY: 0.05 },
      { x: 0.008, y: 0.0, z: 0.009, w: 0.0135, h: 0.017, d: 0.010, rotY: -0.05 },
      // Lateral Incisors (slightly narrower)
      { x: -0.023, y: 0.001, z: 0.006, w: 0.0115, h: 0.015, d: 0.010, rotY: 0.16 },
      { x: 0.023, y: 0.001, z: 0.006, w: 0.0115, h: 0.015, d: 0.010, rotY: -0.16 },
      // Canines (cuspids, subtly longer/curved)
      { x: -0.037, y: -0.001, z: 0.001, w: 0.011, h: 0.016, d: 0.011, rotY: 0.32 },
      { x: 0.037, y: -0.001, z: 0.001, w: 0.011, h: 0.016, d: 0.011, rotY: -0.32 },
      // Premolars (curving backward into arch)
      { x: -0.050, y: 0.001, z: -0.007, w: 0.011, h: 0.014, d: 0.012, rotY: 0.48 },
      { x: 0.050, y: 0.001, z: -0.007, w: 0.011, h: 0.014, d: 0.012, rotY: -0.48 }
    ];

    upperTeethSpecs.forEach(t => {
      const toothGeo = new THREE.BoxGeometry(t.w, t.h, t.d);
      const tooth = new THREE.Mesh(toothGeo, this.matTeeth);
      tooth.position.set(t.x, t.y, t.z);
      tooth.rotation.y = t.rotY;
      upperTeethGroup.add(tooth);
    });
    upperJawGroup.add(upperTeethGroup);
    this.upperTeeth = upperTeethGroup;
    mouthRoot.add(upperJawGroup);

    // 10c. Anatomical Muscular Tongue
    // Sits on oral floor with median longitudinal sulcus and rounded apex tip
    const tongueGroup = new THREE.Group();
    tongueGroup.position.set(0, -0.016, -0.012);

    // Muscular Tongue Dorsum Body
    const tongueBodyGeo = new THREE.SphereGeometry(0.034, 16, 14);
    tongueBodyGeo.scale(1.22, 0.48, 1.48);
    const tongueBody = new THREE.Mesh(tongueBodyGeo, this.matTongue);
    tongueBody.position.set(0, 0.004, -0.004);
    tongueGroup.add(tongueBody);

    // Tongue Apex (Rounded Tip pointing toward front teeth)
    const tongueApexGeo = new THREE.SphereGeometry(0.018, 14, 12);
    tongueApexGeo.scale(1.30, 0.42, 1.10);
    const tongueApex = new THREE.Mesh(tongueApexGeo, this.matTongue);
    tongueApex.position.set(0, 0.006, 0.022);
    tongueGroup.add(tongueApex);

    // Median Longitudinal Sulcus (Anatomical central furrow)
    const sulcusGeo = new THREE.BoxGeometry(0.0032, 0.006, 0.045);
    const sulcus = new THREE.Mesh(sulcusGeo, this.matTongueSulcus);
    sulcus.position.set(0, 0.011, 0.006);
    tongueGroup.add(sulcus);

    this.tongue = tongueGroup;
    mouthRoot.add(tongueGroup);

    // Lingual Frenulum (Vertical mucosal band connecting tongue underside to floor)
    const lingFren = new THREE.Mesh(new THREE.BoxGeometry(0.005, 0.016, 0.004), this.matFrenulum);
    lingFren.position.set(0, -0.024, 0.008);
    mouthRoot.add(lingFren);

    // Fungiform Papillae (Mushroom-shaped taste buds on tongue dorsum - 5 bumps)
    const papillaPositions = [
      { x: 0.0, z: 0.014 }, { x: 0.012, z: 0.004 }, { x: -0.012, z: 0.004 },
      { x: 0.008, z: -0.006 }, { x: -0.008, z: -0.006 }
    ];
    papillaPositions.forEach(pp => {
      const pap = new THREE.Mesh(new THREE.SphereGeometry(0.003, 6, 6), this.matTongueBump);
      pap.position.set(pp.x, 0.012, tongueGroup.position.z + pp.z);
      mouthRoot.add(pap);
    });

    // 10d. Mandibular (Lower) Dental Arch, Lower Gingiva & Lower Mouth / Jaw
    // Articulates dynamically on speech visemes, resting breath, and smiles
    const lowerMouthGroup = new THREE.Group();
    lowerMouthGroup.position.set(0, -0.006, 0.006);

    // Lower Gingiva (Pink gum arch)
    const lowerGingivaGeo = new THREE.TorusGeometry(0.058, 0.007, 10, 24, Math.PI * 0.80);
    lowerGingivaGeo.scale(1.10, 0.65, 1.0);
    const lowerGingiva = new THREE.Mesh(lowerGingivaGeo, this.matGingiva);
    lowerGingiva.rotation.x = -Math.PI / 2;
    lowerGingiva.position.set(0, -0.006, -0.007);
    lowerMouthGroup.add(lowerGingiva);

    // Lower Dental Arch: Individual Sculpted Teeth (Central/Lateral Incisors, Canines, Premolars)
    const lowerTeethGroup = new THREE.Group();
    const lowerTeethSpecs = [
      // Lower Central Incisors (tucked naturally inside upper overbite)
      { x: -0.0065, y: -0.001, z: 0.006, w: 0.011, h: 0.014, d: 0.009, rotY: 0.04 },
      { x: 0.0065, y: -0.001, z: 0.006, w: 0.011, h: 0.014, d: 0.009, rotY: -0.04 },
      // Lower Lateral Incisors
      { x: -0.0195, y: -0.001, z: 0.004, w: 0.011, h: 0.014, d: 0.009, rotY: 0.14 },
      { x: 0.0195, y: -0.001, z: 0.004, w: 0.011, h: 0.014, d: 0.009, rotY: -0.14 },
      // Lower Canines
      { x: -0.032, y: -0.001, z: 0.000, w: 0.010, h: 0.015, d: 0.010, rotY: 0.28 },
      { x: 0.032, y: -0.001, z: 0.000, w: 0.010, h: 0.015, d: 0.010, rotY: -0.28 },
      // Lower Premolars
      { x: -0.044, y: -0.002, z: -0.006, w: 0.010, h: 0.013, d: 0.011, rotY: 0.42 },
      { x: 0.044, y: -0.002, z: -0.006, w: 0.010, h: 0.013, d: 0.011, rotY: -0.42 }
    ];

    lowerTeethSpecs.forEach(t => {
      const toothGeo = new THREE.BoxGeometry(t.w, t.h, t.d);
      const tooth = new THREE.Mesh(toothGeo, this.matTeeth);
      tooth.position.set(t.x, t.y, t.z);
      tooth.rotation.y = t.rotY;
      lowerTeethGroup.add(tooth);
    });
    lowerMouthGroup.add(lowerTeethGroup);
    this.lowerTeeth = lowerTeethGroup;

    // Lower Lip (Dual Cushioned Muscle Pads & Central Vermilion Cushion)
    const lowerLipGroup = new THREE.Group();
    lowerLipGroup.position.set(0, -0.012, 0.018);

    [-0.034, 0.034].forEach((lx) => {
      const isLeft = lx < 0;
      const lowerPadGeo = new THREE.SphereGeometry(0.022, 14, 14);
      lowerPadGeo.scale(1.24, 0.88, 0.92);
      const lowerPad = new THREE.Mesh(lowerPadGeo, this.matLips);
      lowerPad.position.set(lx, 0.0, 0.0);
      lowerPad.rotation.z = isLeft ? 0.08 : -0.08;
      lowerLipGroup.add(lowerPad);
    });

    const lowerCenterCushion = new THREE.Mesh(
      new THREE.CylinderGeometry(0.011, 0.012, 0.032, 12),
      this.matLips
    );
    lowerCenterCushion.rotation.z = Math.PI / 2;
    lowerCenterCushion.position.set(0, 0.001, 0.001);
    lowerLipGroup.add(lowerCenterCushion);

    lowerMouthGroup.add(lowerLipGroup);
    this.lowerLip = lowerLipGroup;

    this.lowerMouth = lowerMouthGroup;
    mouthRoot.add(lowerMouthGroup);

    // 10i. Upper Molar Teeth (deeper in arch, one per side upper)
    [-0.062, 0.062].forEach(mx => {
      const molar = new THREE.Mesh(new THREE.BoxGeometry(0.013, 0.013, 0.014), this.matTeeth);
      molar.position.set(mx, 0.012, -0.014);
      molar.rotation.y = mx < 0 ? 0.60 : -0.60;
      upperJawGroup.add(molar);
    });

    // 10j. Lower Molar Teeth (deeper in arch, one per side lower)
    [-0.056, 0.056].forEach(mx => {
      const lmolar = new THREE.Mesh(new THREE.BoxGeometry(0.013, 0.012, 0.014), this.matTeeth);
      lmolar.position.set(mx, -0.006, -0.012);
      lmolar.rotation.y = mx < 0 ? 0.52 : -0.52;
      lowerMouthGroup.add(lmolar);
    });

    // 10e. Upper Lip (Cupid's Bow, Procheilon Central Tubercle & Lateral Wings)
    const upperLipGroup = new THREE.Group();
    upperLipGroup.position.set(0, 0.018, 0.020);

    // Procheilon (Central Upper Tubercle)
    const upperTubercle = new THREE.Mesh(
      new THREE.SphereGeometry(0.020, 14, 14),
      this.matLips
    );
    upperTubercle.scale.set(1.18, 0.82, 0.92);
    upperTubercle.position.set(0, 0.002, 0.0);
    upperLipGroup.add(upperTubercle);

    // Cupid's Bow Crest Peaks & Lateral Vermilion Wings
    [-0.054, 0.054].forEach((lx) => {
      const isLeft = lx < 0;
      const upperWing = new THREE.Mesh(
        new THREE.CylinderGeometry(0.012, 0.008, 0.072, 12),
        this.matLips
      );
      upperWing.position.set(lx, -0.002, -0.004);
      upperWing.rotation.z = isLeft ? 1.36 : -1.36;
      upperWing.rotation.y = isLeft ? 0.22 : -0.22;
      upperLipGroup.add(upperWing);
    });
    this.upperLip = upperLipGroup;
    mouthRoot.add(upperLipGroup);

    // Labial Frenulum (Mucosal band connecting upper lip to gingiva)
    const labFren = new THREE.Mesh(new THREE.BoxGeometry(0.005, 0.014, 0.004), this.matFrenulum);
    labFren.position.set(0, 0.014, -0.004);
    mouthRoot.add(labFren);

    // 10f. Oral Commissures (Natural dimple nodes at left and right corners of the mouth)
    [-0.088, 0.088].forEach((cx) => {
      const commissure = new THREE.Mesh(
        new THREE.SphereGeometry(0.010, 10, 10),
        this.matSkinShadow
      );
      commissure.position.set(cx, 0.004, 0.014);
      mouthRoot.add(commissure);
    });

    // 10g. Mentolabial Sulcus (Smooth horizontal anatomical depression between lower lip & chin)
    const mentolabialGeo = new THREE.CylinderGeometry(0.006, 0.006, 0.11, 12);
    mentolabialGeo.scale(1.0, 1.0, 0.5);
    const mentolabial = new THREE.Mesh(mentolabialGeo, this.matSkinShadow);
    mentolabial.rotation.z = Math.PI / 2;
    mentolabial.position.set(0, -0.042, 0.014);
    mouthRoot.add(mentolabial);

    // 10h. Uvula (Pendant mucosal dangly hanging from soft palate)
    const uvulaGroup = new THREE.Group();
    uvulaGroup.position.set(0, 0.025, -0.038);
    const uvulaStem = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.005, 0.016, 8), this.matUvula);
    uvulaStem.position.set(0, 0, 0);
    uvulaGroup.add(uvulaStem);
    const uvulaTip = new THREE.Mesh(new THREE.SphereGeometry(0.006, 8, 8), this.matUvula);
    uvulaTip.position.set(0, -0.012, 0);
    uvulaGroup.add(uvulaTip);
    mouthRoot.add(uvulaGroup);
    this.uvula = uvulaGroup;

    this.faceLips = mouthRoot;
    this.headGroup.add(mouthRoot);

    // 11. Sculpted Groomed Masculine Beard & Mustache System
    this.buildHumanoidBeard();

    this.robotGroup.add(this.headGroup);
  }

  buildHumanoidBeard() {
    const beardGroup = new THREE.Group();
    beardGroup.name = "humanoidBeard";

    // 1. MUSTACHE: Left & Right Sculpted Arches along upper lip
    [-0.048, 0.048].forEach((mx) => {
      const isLeft = mx < 0;
      // Main mustache body arching outward and down along upper lip
      const stacheGeo = new THREE.CylinderGeometry(0.015, 0.008, 0.082, 12);
      stacheGeo.scale(1.15, 1.0, 0.75);
      const stache = new THREE.Mesh(stacheGeo, this.matBeard);
      stache.position.set(mx, -0.095, 0.435);
      stache.rotation.z = isLeft ? 1.30 : -1.30;
      stache.rotation.y = isLeft ? -0.22 : 0.22;
      stache.rotation.x = -0.08;
      beardGroup.add(stache);

      // Subtle mustache highlight crest
      const stacheHighGeo = new THREE.CylinderGeometry(0.009, 0.005, 0.068, 8);
      const stacheHigh = new THREE.Mesh(stacheHighGeo, this.matBeardHighlight);
      stacheHigh.position.set(mx * 0.95, -0.092, 0.442);
      stacheHigh.rotation.z = isLeft ? 1.30 : -1.30;
      stacheHigh.rotation.y = isLeft ? -0.22 : 0.22;
      beardGroup.add(stacheHigh);
    });

    // 2. SOUL PATCH: Fleshy tapered droplet in labiomental sulcus below lower lip
    const soulPatchGeo = new THREE.ConeGeometry(0.020, 0.055, 12);
    soulPatchGeo.scale(0.85, 1.0, 0.55);
    const soulPatch = new THREE.Mesh(soulPatchGeo, this.matBeard);
    soulPatch.rotation.x = 0.25;
    soulPatch.position.set(0, -0.155, 0.415);
    beardGroup.add(soulPatch);

    // 3. CHIN BEARD: Chiseled planar coverage hugging the square chin facets
    const chinBeardGeo = new THREE.BoxGeometry(0.134, 0.076, 0.065);
    const chinBeard = new THREE.Mesh(chinBeardGeo, this.matBeard);
    chinBeard.position.set(0, -0.224, 0.380);
    beardGroup.add(chinBeard);

    // Chin beard chiseled goatee apex (downward tapered masculine point)
    const goateeApexGeo = new THREE.ConeGeometry(0.045, 0.075, 12);
    goateeApexGeo.scale(1.10, 1.0, 0.70);
    const goateeApex = new THREE.Mesh(goateeApexGeo, this.matBeardHighlight);
    goateeApex.rotation.x = Math.PI;
    goateeApex.position.set(0, -0.252, 0.382);
    beardGroup.add(goateeApex);

    // Dual chin pad nodes (defining the square chin corner highlights)
    [-0.054, 0.054].forEach((cx) => {
      const isLeft = cx < 0;
      const chinNode = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.052, 0.042), this.matBeard);
      chinNode.position.set(cx, -0.224, 0.408);
      chinNode.rotation.y = isLeft ? 0.25 : -0.25;
      beardGroup.add(chinNode);
    });

    // 4. JAWLINE BEARD: Razor-sharp barbershop line-up along the mandibular blade
    [-0.17, 0.17].forEach((jx) => {
      const isLeft = jx < 0;
      // Mandibular jawline beard blade (aligned with bone blade, keeping submandibular undercut clean)
      const jawBeardGeo = new THREE.BoxGeometry(0.036, 0.042, 0.22);
      const jawBeard = new THREE.Mesh(jawBeardGeo, this.matBeard);
      jawBeard.position.set(jx * 0.76, -0.188, 0.268);
      jawBeard.rotation.y = isLeft ? 0.40 : -0.40;
      jawBeard.rotation.z = isLeft ? -0.16 : 0.16;
      beardGroup.add(jawBeard);

      // Mandibular angle / gonion beard corner (sharp 115° angle trim)
      const gonionBeardGeo = new THREE.BoxGeometry(0.045, 0.095, 0.095);
      const gonionBeard = new THREE.Mesh(gonionBeardGeo, this.matBeard);
      gonionBeard.position.set(jx * 1.06, -0.155, 0.162);
      gonionBeard.rotation.y = isLeft ? 0.32 : -0.32;
      gonionBeard.rotation.z = isLeft ? -0.18 : 0.18;
      beardGroup.add(gonionBeard);

      // Ascending sideburn strip connecting cleanly to temple hair
      const sbConnectGeo = new THREE.BoxGeometry(0.024, 0.13, 0.055);
      const sbConnect = new THREE.Mesh(sbConnectGeo, this.matBeard);
      sbConnect.position.set(jx * 1.05, -0.075, 0.130);
      sbConnect.rotation.y = isLeft ? 0.15 : -0.15;
      sbConnect.rotation.z = isLeft ? -0.08 : 0.08;
      beardGroup.add(sbConnect);
    });

    this.beardGroup = beardGroup;
    this.headGroup.add(beardGroup);
  }

  createHumanoidEye(xPos) {
    const isLeft = xPos < 0;
    const eyeGroup = new THREE.Group();
    eyeGroup.position.set(xPos, 0.065, 0.44);

    // ── 1. ALMOND-SHAPED PALPEBRAL ORBITAL RIM & CANTHI ──────────────────────
    const almondArchGeo = new THREE.TorusGeometry(0.106, 0.012, 18, 36);
    almondArchGeo.scale(1.22, 0.84, 1.0);
    const socketRim = new THREE.Mesh(almondArchGeo, this.matSkin);
    socketRim.rotation.z = isLeft ? 0.08 : -0.08; // Positive natural canthal tilt
    socketRim.position.set(0, 0, 0.018);
    eyeGroup.add(socketRim);

    // Inner Corner (Medial Canthus) with natural tear duct prominence
    const innerCorner = new THREE.Mesh(new THREE.SphereGeometry(0.015, 14, 14), this.matSkin);
    innerCorner.scale.set(1.4, 0.75, 0.75);
    innerCorner.position.set(isLeft ? 0.086 : -0.086, -0.006, 0.016);
    eyeGroup.add(innerCorner);

    // Outer Corner (Lateral Canthus)
    const outerCorner = new THREE.Mesh(new THREE.SphereGeometry(0.013, 12, 12), this.matSkin);
    outerCorner.scale.set(1.2, 0.75, 0.75);
    outerCorner.position.set(isLeft ? -0.088 : 0.088, 0.008, 0.014);
    eyeGroup.add(outerCorner);

    // Lacrimal Caruncle (Natural pink inner tear gland node)
    const caruncle = new THREE.Mesh(new THREE.SphereGeometry(0.012, 12, 12), this.matCaruncle);
    caruncle.scale.set(1.15, 0.80, 0.85);
    caruncle.position.set(isLeft ? 0.076 : -0.076, -0.006, 0.022);
    eyeGroup.add(caruncle);

    // Lacrimal Lake (Moist tear fluid pool at inner corner)
    const lakeGeo = new THREE.SphereGeometry(0.0065, 10, 10);
    const lake = new THREE.Mesh(lakeGeo, new THREE.MeshStandardMaterial({
      color: 0xc8e8f0,
      roughness: 0.0,
      metalness: 0.25,
      transparent: true,
      opacity: 0.65
    }));
    lake.scale.set(1.2, 0.5, 0.9);
    lake.position.set(isLeft ? 0.072 : -0.072, -0.005, 0.026);
    eyeGroup.add(lake);

    // ── 3. WHITE EYEBALL SCLERA GLOBE ─────────────────────────────────────────
    // Eyeball globe sits cleanly inside socket with anterior pole at z = +0.030
    const eyeballGeo = new THREE.SphereGeometry(0.092, 36, 36);
    const eyeball = new THREE.Mesh(eyeballGeo, this.matSclera);
    eyeball.position.set(0, 0, -0.062);
    eyeGroup.add(eyeball);

    // Scleral Upper Eyelid Cast Shadow (Soft anatomical depth shadow across top of globe)
    const scleraShadowGeo = new THREE.TorusGeometry(0.080, 0.007, 10, 28, Math.PI * 0.85);
    scleraShadowGeo.scale(1.22, 0.80, 1.0);
    const scleraShadow = new THREE.Mesh(scleraShadowGeo, new THREE.MeshStandardMaterial({
      color: 0x9e7a68,
      roughness: 0.65,
      metalness: 0.0,
      transparent: true,
      opacity: 0.42
    }));
    scleraShadow.rotation.z = Math.PI + (isLeft ? 0.08 : -0.08);
    scleraShadow.position.set(0, 0.024, 0.026);
    eyeGroup.add(scleraShadow);

    // Scleral Blood Vessels (Fine red episcleral capillary branches)
    const veinData = [
      { x: 0.052, y: 0.018, a: 0.55 },
      { x: -0.048, y: 0.015, a: -0.48 },
      { x: 0.028, y: -0.038, a: -1.25 },
      { x: -0.022, y: -0.034, a: 1.15 },
      { x: 0.038, y: 0.032, a: 0.85 },
      { x: -0.035, y: -0.024, a: -0.95 }
    ];
    veinData.forEach(vp => {
      const veinGeo = new THREE.CylinderGeometry(0.0004, 0.0008, 0.028, 4);
      const vein = new THREE.Mesh(veinGeo, this.matScleraVein);
      vein.position.set(vp.x, vp.y, 0.034);
      vein.rotation.z = vp.a;
      eyeGroup.add(vein);
    });

    // ── 4. GAZE ASSEMBLY (Human Iris, Limbal Ring, Ciliary Fibers, Pupil) ─────
    // Gaze group sits directly on anterior pole of eyeball and moves with eye tracking
    const gazeGroup = new THREE.Group();
    gazeGroup.position.set(0, 0, 0.030);
    eyeGroup.add(gazeGroup);

    // 4a. Deep Obsidian Limbal Ring (Defines biological boundary of iris)
    const limbalRingGeo = new THREE.TorusGeometry(0.0485, 0.0035, 16, 40);
    const limbalRing = new THREE.Mesh(limbalRingGeo, this.matIrisRing);
    limbalRing.position.set(0, 0, 0.0010);
    gazeGroup.add(limbalRing);

    // 4b. Biological Iris Stroma Base (Rich natural hazel-slate human iris)
    const irisDisk = new THREE.Mesh(new THREE.CircleGeometry(0.0480, 48), this.matHumanIris);
    irisDisk.position.set(0, 0, 0.0012);
    gazeGroup.add(irisDisk);

    // 4c. Radial Ciliary Fibers (32 delicate spokes giving rich biological iris depth)
    const fiberColors = [0x8a5b28, 0x6e421a, 0x9b6b33, 0x522f14];
    for (let f = 0; f < 32; f++) {
      const angle = (f / 32) * Math.PI * 2;
      const fiberLen = 0.016 + (f % 3) * 0.003;
      const fiberGeo = new THREE.PlaneGeometry(0.0011, fiberLen);
      const fiberMat = new THREE.MeshStandardMaterial({
        color: fiberColors[f % 4],
        roughness: 0.25,
        metalness: 0.04,
        transparent: true,
        opacity: 0.65
      });
      const fiber = new THREE.Mesh(fiberGeo, fiberMat);
      const rad = 0.036;
      fiber.position.set(Math.cos(angle) * rad, Math.sin(angle) * rad, 0.0020);
      fiber.rotation.z = angle + Math.PI / 2;
      gazeGroup.add(fiber);
    }

    // 4d. Pupillary Collarette (Natural zigzag ring dividing iris zones)
    const collarette = new THREE.Mesh(
      new THREE.TorusGeometry(0.027, 0.0022, 12, 36),
      this.matHumanIrisCollarette
    );
    collarette.position.set(0, 0, 0.0024);
    gazeGroup.add(collarette);

    // 4e. Inner Pupillary Zone (Subtle warm hazel gradient ring near pupil)
    const innerZoneMat = new THREE.MeshStandardMaterial({
      color: 0x261e16,
      roughness: 0.28,
      metalness: 0.02
    });
    const innerZone = new THREE.Mesh(new THREE.RingGeometry(0.017, 0.027, 36), innerZoneMat);
    innerZone.position.set(0, 0, 0.0026);
    gazeGroup.add(innerZone);

    // 4f. Deep Obsidian Human Pupil (Light-absorbing aperture - dilates cognitively)
    const pupilObsidian = new THREE.Mesh(
      new THREE.CircleGeometry(0.0180, 36),
      new THREE.MeshBasicMaterial({ color: 0x000000 })
    );
    pupilObsidian.position.set(0, 0, 0.0030);
    gazeGroup.add(pupilObsidian);

    // 4g. Pupil Sphincter Muscle Ring
    const sphincter = new THREE.Mesh(
      new THREE.TorusGeometry(0.0185, 0.0012, 10, 32),
      this.matIrisRing
    );
    sphincter.position.set(0, 0, 0.0032);
    gazeGroup.add(sphincter);

    // 4h. Primary Specular Catchlight (Key light glint at 1:30 o'clock)
    const catchlight1 = new THREE.Mesh(
      new THREE.SphereGeometry(0.0062, 12, 12),
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        emissive: 0xffffff,
        emissiveIntensity: 1.8,
        roughness: 0.0,
        metalness: 0.0
      })
    );
    catchlight1.position.set(0.012, 0.013, 0.010);
    gazeGroup.add(catchlight1);

    // 4i. Secondary Specular Catchlight (Soft skylight bounce at 7:30 o'clock)
    const catchlight2 = new THREE.Mesh(
      new THREE.SphereGeometry(0.0032, 10, 10),
      new THREE.MeshStandardMaterial({
        color: 0xdceeff,
        emissive: 0xdceeff,
        emissiveIntensity: 0.9,
        roughness: 0.0,
        metalness: 0.0
      })
    );
    catchlight2.position.set(-0.010, -0.011, 0.008);
    gazeGroup.add(catchlight2);

    // ── 5. REFRACTIVE CORNEA DOME (Glassy optical moisture) ───────────────────
    const corneaGeo = new THREE.SphereGeometry(0.052, 32, 24, 0, Math.PI * 2, 0, Math.PI * 0.44);
    const corneaMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.02,
      metalness: 0.04,
      transparent: true,
      opacity: 0.22
    });
    const cornea = new THREE.Mesh(corneaGeo, corneaMat);
    cornea.position.set(0, 0, 0.027);
    eyeGroup.add(cornea);

    // Outer Scleral Moisture Shell (Glossy living sheen over exposed eye)
    const moistureShellGeo = new THREE.SphereGeometry(0.093, 32, 24, 0, Math.PI * 2, 0, Math.PI * 0.44);
    const moistureShell = new THREE.Mesh(moistureShellGeo, new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.02,
      metalness: 0.06,
      transparent: true,
      opacity: 0.08
    }));
    moistureShell.position.set(0, 0, -0.060);
    eyeGroup.add(moistureShell);

    // ── 6. EYELID TARSAL MARGINS & WATERLINE ──────────────────────────────────
    // Upper Waterline (Peach mucosal intermarginal strip)
    const upperWaterlineGeo = new THREE.TorusGeometry(0.076, 0.0038, 10, 32, Math.PI * 0.88);
    upperWaterlineGeo.scale(1.22, 0.82, 1.0);
    const upperWaterline = new THREE.Mesh(upperWaterlineGeo, new THREE.MeshStandardMaterial({
      color: 0xd69a88,
      roughness: 0.55,
      metalness: 0.0
    }));
    upperWaterline.rotation.z = Math.PI + (isLeft ? 0.08 : -0.08);
    upperWaterline.position.set(0, 0.013, 0.028);
    eyeGroup.add(upperWaterline);

    // Lower Waterline
    const lowerWaterlineGeo = new THREE.TorusGeometry(0.074, 0.0032, 10, 28, Math.PI * 0.78);
    lowerWaterlineGeo.scale(1.18, 0.78, 1.0);
    const lowerWaterline = new THREE.Mesh(lowerWaterlineGeo, new THREE.MeshStandardMaterial({
      color: 0xd09484,
      roughness: 0.58,
      metalness: 0.0
    }));
    lowerWaterline.rotation.z = isLeft ? 0.08 : -0.08;
    lowerWaterline.position.set(0, -0.013, 0.026);
    eyeGroup.add(lowerWaterline);

    // ── 7. NATURAL EYELID FOLDS & EYELASHES ────────────────────────────────────
    // Upper Eyelid Fold (wraps top 15% of iris for natural, relaxed human gaze)
    const upperFoldGeo = new THREE.TorusGeometry(0.082, 0.0075, 12, 32, Math.PI * 0.88);
    upperFoldGeo.scale(1.24, 0.82, 1.0);
    const upperFold = new THREE.Mesh(upperFoldGeo, this.matSkin);
    upperFold.rotation.z = Math.PI + (isLeft ? 0.08 : -0.08);
    upperFold.position.set(0, 0.016, 0.025);
    eyeGroup.add(upperFold);

    // Lower Eyelid Fold
    const lowerFoldGeo = new THREE.TorusGeometry(0.078, 0.0055, 10, 28, Math.PI * 0.78);
    lowerFoldGeo.scale(1.18, 0.78, 1.0);
    const lowerFold = new THREE.Mesh(lowerFoldGeo, this.matSkin);
    lowerFold.rotation.z = isLeft ? 0.08 : -0.08;
    lowerFold.position.set(0, -0.015, 0.023);
    eyeGroup.add(lowerFold);

    // Upper Eyelash Fringe (Dense dark lash base)
    const lashGeo = new THREE.TorusGeometry(0.082, 0.0055, 8, 30, Math.PI * 0.88);
    lashGeo.scale(1.23, 0.82, 1.0);
    const lash = new THREE.Mesh(lashGeo, this.matEyelash);
    lash.rotation.z = Math.PI + (isLeft ? 0.08 : -0.08);
    lash.position.set(0, 0.018, 0.027);
    eyeGroup.add(lash);

    // 10 Individual Upper Eyelash Cilia (Curving outward and upward naturally)
    for (let li = 0; li < 10; li++) {
      const t = (li / 9) * Math.PI * 0.86 + Math.PI * 0.07;
      const lx = Math.cos(t + Math.PI) * 0.082 * 1.23;
      const ly = Math.sin(t + Math.PI) * 0.082 * 0.82 + 0.018;
      const lashLength = 0.014 + (li % 3) * 0.003;
      const lashSpike = new THREE.Mesh(
        new THREE.CylinderGeometry(0.0003, 0.0016, lashLength, 4),
        this.matEyelash
      );
      lashSpike.position.set(lx, ly, 0.030);
      lashSpike.rotation.z = t + Math.PI + (isLeft ? 0.08 : -0.08);
      lashSpike.rotation.x = -0.32 - (li % 3) * 0.06;
      eyeGroup.add(lashSpike);
    }

    // Lower Eyelash Waterline & Fine Lower Lashes
    const lowerLashGeo = new THREE.TorusGeometry(0.077, 0.0025, 8, 24, Math.PI * 0.76);
    lowerLashGeo.scale(1.18, 0.78, 1.0);
    const lowerLash = new THREE.Mesh(lowerLashGeo, this.matSkinShadow);
    lowerLash.rotation.z = isLeft ? 0.08 : -0.08;
    lowerLash.position.set(0, -0.016, 0.024);
    eyeGroup.add(lowerLash);

    // 8 Individual Lower Eyelash Cilia
    for (let lli = 0; lli < 8; lli++) {
      const lt = (lli / 7) * Math.PI * 0.74 + Math.PI * 0.13;
      const llx = Math.cos(lt) * 0.077 * 1.18;
      const lly = -Math.sin(lt) * 0.077 * 0.78 - 0.016;
      const lowerLashSpike = new THREE.Mesh(
        new THREE.CylinderGeometry(0.0002, 0.0012, 0.009 + (lli % 2) * 0.003, 4),
        this.matEyelash
      );
      lowerLashSpike.position.set(llx, lly, 0.026);
      lowerLashSpike.rotation.z = lt + (isLeft ? 0.08 : -0.08);
      lowerLashSpike.rotation.x = 0.28;
      eyeGroup.add(lowerLashSpike);
    }

    // ── 8. SUPRATARSAL CREASE & SUB-BROW SHADOW ──────────────────────────────
    // Supratarsal Crease (Classic human double-eyelid fold)
    const creaseGeo = new THREE.TorusGeometry(0.092, 0.0065, 12, 28, Math.PI * 0.84);
    creaseGeo.scale(1.26, 0.82, 1.0);
    const crease = new THREE.Mesh(creaseGeo, this.matSkinShadow);
    crease.rotation.z = Math.PI + (isLeft ? 0.08 : -0.08);
    crease.position.set(0, 0.038, 0.025);
    eyeGroup.add(crease);

    // Sub-Brow Shadow (Soft anatomical hollowness under supraorbital rim)
    const subBrowGeo = new THREE.SphereGeometry(0.060, 14, 14);
    subBrowGeo.scale(1.6, 0.38, 0.45);
    const subBrow = new THREE.Mesh(subBrowGeo, this.matSkinShadow);
    subBrow.position.set(0, 0.058, 0.010);
    eyeGroup.add(subBrow);

    // ── 9. BLINKING EYELID SHUTTER ────────────────────────────────────────────
    // Cleanly sweeps down over the eyeball globe during natural blinks
    const lidGeo = new THREE.SphereGeometry(0.096, 32, 18, 0, Math.PI * 2, 0, Math.PI * 0.52);
    const eyelid = new THREE.Mesh(lidGeo, this.matSkin);
    eyelid.position.set(0, 0, -0.058);
    eyelid.rotation.x = -Math.PI / 2; // Default open
    eyeGroup.add(eyelid);

    // ── 10. HIGH-DEFINITION PORTRAIT STUDIO EYE LIGHT ─────────────────────────
    // Soft warm studio illumination for clear, lifelike catchlights without neon glare
    const eyeLight = new THREE.PointLight(0xfff6ed, 0.28, 1.6);
    eyeLight.position.set(0, 0.02, 0.16);
    eyeGroup.add(eyeLight);

    if (isLeft) this.leftEyeLight = eyeLight;
    else this.rightEyeLight = eyeLight;

    eyeGroup.userData = {
      eyelid: eyelid,
      gazeGroup: gazeGroup,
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
    brow.position.set(xPos, 0.145, 0.455);

    // Groomed Natural Masculine Eyebrow:
    // 1. Head (Medial end at glabella: thicker, angled slightly upward)
    const headGeo = new THREE.CylinderGeometry(0.018, 0.016, 0.076, 14);
    headGeo.scale(1.0, 1.0, 0.65);
    const head = new THREE.Mesh(headGeo, this.matEyebrow);
    head.position.set(isLeft ? 0.065 : -0.065, -0.008, 0.010);
    head.rotation.z = isLeft ? 1.42 : -1.42;
    head.rotation.y = isLeft ? -0.14 : 0.14;
    brow.add(head);

    // 2. Body (Central arched span over supraorbital ridge)
    const bodyGeo = new THREE.CylinderGeometry(0.016, 0.014, 0.092, 14);
    bodyGeo.scale(1.0, 1.0, 0.60);
    const body = new THREE.Mesh(bodyGeo, this.matEyebrow);
    body.position.set(0, 0.003, 0.004);
    body.rotation.z = isLeft ? 1.54 : -1.54;
    brow.add(body);

    // 3. Tail (Lateral tapering end extending toward temple)
    const tailGeo = new THREE.CylinderGeometry(0.012, 0.005, 0.074, 12);
    tailGeo.scale(1.0, 1.0, 0.55);
    const tail = new THREE.Mesh(tailGeo, this.matEyebrow);
    tail.position.set(isLeft ? -0.072 : 0.072, -0.013, -0.012);
    tail.rotation.z = isLeft ? 1.80 : -1.80;
    tail.rotation.y = isLeft ? 0.22 : -0.22;
    brow.add(tail);

    // 4. Follicular Layer: 6 Delicate Brow Hair Tufts for Genuine Hair Texture
    const tuftOffsets = isLeft
      ? [0.06, 0.035, 0.01, -0.02, -0.045, -0.07]
      : [-0.06, -0.035, -0.01, 0.02, 0.045, 0.07];
    tuftOffsets.forEach((tx, ti) => {
      const tuftGeo = new THREE.CylinderGeometry(0.0010, 0.0022, 0.018 - ti * 0.0015, 4);
      const tuft = new THREE.Mesh(tuftGeo, this.matEyebrow);
      tuft.position.set(tx, 0.002 + ti * 0.001, 0.012 - ti * 0.002);
      tuft.rotation.z = isLeft ? (1.40 + ti * 0.08) : -(1.40 + ti * 0.08);
      tuft.rotation.y = isLeft ? -0.15 + ti * 0.06 : 0.15 - ti * 0.06;
      brow.add(tuft);
    });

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
    // Pelvic basin in matSkin
    const pelvisGeo = new THREE.SphereGeometry(0.19, 18, 18);
    pelvisGeo.scale(0.96, 0.68, 0.72);
    const pelvis = new THREE.Mesh(pelvisGeo, this.matSkin);
    pelvis.position.set(0, -0.22, 0.02);
    this.torsoSkinGroup.add(pelvis);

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
      const hipSocket = new THREE.Mesh(new THREE.SphereGeometry(0.065, 14, 14), this.matSkin);
      hipSocket.position.set(px, -0.26, 0.02);
      this.torsoSkinGroup.add(hipSocket);
    });

    // ==========================================
    // 8. CONTINUOUS ANATOMICAL TRUNK CORE & HIP BRIDGE (NATURAL SKIN - ZERO BLACK TYPE)
    // ==========================================
    // Core trunk foundation in torsoGroup guarantees 100% gapless continuous body volume in natural skin
    const trunkCore = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.16, 0.44, 20), this.matSkin);
    trunkCore.position.set(0, -0.08, 0.01);
    this.torsoGroup.add(trunkCore);

    // Anatomical Pelvic Basin Saddle in natural skin (Continuous groin, seat & hip bridge)
    const pelvicBridge = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.16, 0.19), this.matSkin);
    pelvicBridge.position.set(0, -0.22, 0.02);
    this.torsoGroup.add(pelvicBridge);

    // Continuous Left & Right Hip Ball Collars in natural skin (Seamlessly interface torso directly into leg thighs)
    [-0.13, 0.13].forEach((hx) => {
      const hipCollar = new THREE.Mesh(new THREE.SphereGeometry(0.082, 16, 16), this.matSkin);
      hipCollar.position.set(hx, -0.24, 0.02);
      this.torsoGroup.add(hipCollar);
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

    // 2. UPPER ARM (SLIM ATHLETIC BICEPS & TRICEPS)
    const upperArm = new THREE.Group();
    upperArm.position.set(isLeft ? -0.018 : 0.018, -0.04, 0);
    upperArm.rotation.x = 0.25;
    upperArm.rotation.z = isLeft ? -0.12 : 0.12;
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

    // 4. FOREARM (SLIM HANDSOME GUY FOREARM)
    const forearm = new THREE.Group();
    forearm.rotation.x = -1.1;
    forearm.rotation.y = isLeft ? 0.35 : -0.35;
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

    // 6. CLEAR 5-DIGIT ARTICULATED HUMAN HAND
    const hand = this.createHumanoidHand(side);
    hand.position.set(0, -0.045, 0);
    hand.rotation.x = -0.25;
    hand.rotation.y = isLeft ? 0.35 : -0.35;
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
    legGroup.position.set(hipX, -0.22, 0.02);

    // Bare Hip Skin Group
    const hipSkinGroup = new THREE.Group();
    hipSkinGroup.name = "hipSkinGroup";
    legGroup.add(hipSkinGroup);

    // 1. HIP JOINT ASSEMBLY & GREATER TROCHANTER
    const hipSocket = new THREE.Mesh(new THREE.SphereGeometry(0.072, 16, 16), this.matSkin);
    hipSkinGroup.add(hipSocket);

    // Greater trochanter lateral hip prominence
    const trochanter = new THREE.Mesh(new THREE.SphereGeometry(0.050, 14, 14), this.matSkin);
    trochanter.position.set(isLeft ? -0.052 : 0.052, 0.01, 0);
    hipSkinGroup.add(trochanter);

    // 2. THIGH GROUP (SLIM ATHLETIC QUADRICEPS & HAMSTRINGS)
    const thighGroup = new THREE.Group();
    legGroup.add(thighGroup);

    // Bare Thigh Skin Group (culled when wearing covered outfit)
    const thighSkinGroup = new THREE.Group();
    thighSkinGroup.name = "thighSkinGroup";
    thighGroup.add(thighSkinGroup);

    // Femur core column in matSkin
    const femur = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.054, 0.44, 18), this.matSkin);
    femur.position.set(0, -0.24, 0);
    thighSkinGroup.add(femur);

    // Rectus femoris
    const rectusGeo = new THREE.CylinderGeometry(0.038, 0.032, 0.38, 14);
    rectusGeo.scale(1.10, 1.0, 0.70);
    const rectusFemoris = new THREE.Mesh(rectusGeo, this.matSkin);
    rectusFemoris.position.set(0, -0.23, 0.036);
    thighSkinGroup.add(rectusFemoris);

    // Vastus lateralis
    const vastusLatGeo = new THREE.SphereGeometry(0.060, 14, 14);
    vastusLatGeo.scale(0.80, 1.80, 0.82);
    const vastusLateralis = new THREE.Mesh(vastusLatGeo, this.matSkin);
    vastusLateralis.position.set(isLeft ? -0.034 : 0.034, -0.22, 0.012);
    thighSkinGroup.add(vastusLateralis);

    // Vastus medialis teardrop
    const teardropGeo = new THREE.SphereGeometry(0.050, 14, 14);
    teardropGeo.scale(0.85, 1.30, 0.90);
    const vastusMedialis = new THREE.Mesh(teardropGeo, this.matSkin);
    vastusMedialis.position.set(isLeft ? 0.028 : -0.028, -0.34, 0.032);
    thighSkinGroup.add(vastusMedialis);

    // Hamstrings
    const hamstringGeo = new THREE.SphereGeometry(0.058, 14, 14);
    hamstringGeo.scale(0.85, 1.75, 0.90);
    const hamstrings = new THREE.Mesh(hamstringGeo, this.matSkin);
    hamstrings.position.set(0, -0.23, -0.034);
    thighSkinGroup.add(hamstrings);

    // Cybernetic conduit strip
    const thighConduit = new THREE.Mesh(new THREE.BoxGeometry(0.007, 0.30, 0.007), this.matAccent);
    thighConduit.position.set(isLeft ? -0.068 : 0.068, -0.23, 0.01);
    thighGroup.add(thighConduit);
    if (this.cyberElements) this.cyberElements.push(thighConduit);

    // 3. KNEE JOINT ASSEMBLY (HUMAN PATELLA & CONDYLES)
    const kneeGroup = new THREE.Group();
    kneeGroup.position.set(0, -0.48, 0);
    thighGroup.add(kneeGroup);

    // Knee Hinge Core
    const kneeHinge = new THREE.Mesh(new THREE.SphereGeometry(0.054, 14, 14), this.matSkin);
    thighSkinGroup.add(kneeHinge);

    // Sculpted Human Patella (Kneecap)
    const patellaGeo = new THREE.SphereGeometry(0.044, 14, 14);
    patellaGeo.scale(1.0, 1.15, 0.65);
    const patella = new THREE.Mesh(patellaGeo, this.matSkin);
    patella.position.set(0, -0.48, 0.034);
    thighSkinGroup.add(patella);

    // Patellar Ligament
    const patellarTendon = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.070, 0.012), this.matSkinShadow);
    patellarTendon.position.set(0, -0.53, 0.036);
    thighSkinGroup.add(patellarTendon);

    // Medial & Lateral Femoral Condyles
    [-0.040, 0.040].forEach((cx) => {
      const condyle = new THREE.Mesh(new THREE.SphereGeometry(0.026, 10, 10), this.matSkin);
      condyle.position.set(cx, -0.48, 0.012);
      thighSkinGroup.add(condyle);
    });

    // 4. SHIN & CALF GROUP
    const calfGroup = new THREE.Group();
    kneeGroup.add(calfGroup);

    // Bare Calf Skin Group (culled when wearing covered outfit)
    const calfSkinGroup = new THREE.Group();
    calfSkinGroup.name = "calfSkinGroup";
    calfGroup.add(calfSkinGroup);

    // Structural Tibia core cylinder
    const tibia = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.042, 0.45, 18), this.matSkin);
    tibia.position.set(0, -0.25, 0);
    calfSkinGroup.add(tibia);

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

    // 5. ANKLE JOINT
    const ankleGroup = new THREE.Group();
    ankleGroup.position.set(0, -0.50, 0);
    calfGroup.add(ankleGroup);

    const ankleJoint = new THREE.Mesh(new THREE.SphereGeometry(0.042, 14, 14), this.matSkin);
    calfSkinGroup.add(ankleJoint);

    const innerAnkle = new THREE.Mesh(new THREE.SphereGeometry(0.015, 10, 10), this.matSkin);
    innerAnkle.position.set(isLeft ? 0.034 : -0.034, 0.005, 0);
    calfSkinGroup.add(innerAnkle);

    const outerAnkle = new THREE.Mesh(new THREE.SphereGeometry(0.016, 10, 10), this.matSkin);
    outerAnkle.position.set(isLeft ? -0.036 : 0.036, -0.010, 0);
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

    // ==========================================
    // 0. DISCIPLINED BESPOKE TAILORED SUIT (ORDER-WISE PHYSICAL LAYERING)
    // ==========================================
    const suitTorso = new THREE.Group();
    suitTorso.position.set(0, 0, 0);

    // --- LAYER 2: Crisp White Poplin Dress Shirt (Foundational Inner Layer) ---
    // Shirt base body nestled against chest
    const shirtBody = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.44, 0.16), this.matShirtWhite);
    shirtBody.position.set(0, 0.06, 0.015);
    suitTorso.add(shirtBody);

    // Central crisp dress shirt placket (visible through blazer V-opening)
    const shirtPlacket = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.34, 0.025), this.matShirtWhite);
    shirtPlacket.position.set(0, 0.09, 0.096);
    suitTorso.add(shirtPlacket);

    // Stiff Spread Shirt Collar wrapping the neck
    const collarLeft = new THREE.Mesh(new THREE.BoxGeometry(0.068, 0.055, 0.016), this.matShirtCollar);
    collarLeft.position.set(-0.046, 0.265, 0.098);
    collarLeft.rotation.z = -0.42;
    collarLeft.rotation.y = 0.22;
    suitTorso.add(collarLeft);

    const collarRight = new THREE.Mesh(new THREE.BoxGeometry(0.068, 0.055, 0.016), this.matShirtCollar);
    collarRight.position.set(0.046, 0.265, 0.098);
    collarRight.rotation.z = 0.42;
    collarRight.rotation.y = -0.22;
    suitTorso.add(collarRight);

    // Mother-of-pearl shirt buttons down placket
    [0.17, 0.11, 0.05].forEach((btnY) => {
      const shirtBtn = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.005, 0.006, 10), this.matShirtCollar);
      shirtBtn.rotation.x = Math.PI / 2;
      shirtBtn.position.set(0, btnY, 0.110);
      suitTorso.add(shirtBtn);
    });

    // --- LAYER 3: Disciplined Imperial Crimson Silk Necktie & Full Windsor Knot ---
    const suitTieKnot = new THREE.Mesh(new THREE.BoxGeometry(0.042, 0.036, 0.024), this.matTieRed);
    suitTieKnot.position.set(0, 0.218, 0.112);
    suitTorso.add(suitTieKnot);

    const suitTieBlade = new THREE.Mesh(new THREE.ConeGeometry(0.032, 0.26, 4), this.matTieRed);
    suitTieBlade.position.set(0, 0.075, 0.114);
    suitTieBlade.rotation.x = Math.PI;
    suitTorso.add(suitTieBlade);

    // Polished 18k Gold Tie Bar / Clip pinned horizontally at mid-chest
    const suitTieClip = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.007, 0.010), this.matTieClip);
    suitTieClip.position.set(0.002, 0.095, 0.122);
    suitTorso.add(suitTieClip);

    // --- LAYER 4: Disciplined Tailored Waistband & Polished Buckle (Seamless Trouser Match) ---
    const suitBelt = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.042, 0.18), this.matTrousers);
    suitBelt.position.set(0, -0.185, 0.025);
    suitTorso.add(suitBelt);

    const suitBuckle = new THREE.Mesh(new THREE.BoxGeometry(0.054, 0.044, 0.016), this.matBeltBuckle);
    suitBuckle.position.set(0, -0.185, 0.120);
    suitTorso.add(suitBuckle);

    const suitBuckleFrame = new THREE.Mesh(new THREE.TorusGeometry(0.024, 0.005, 10, 20), this.matBeltBuckle);
    suitBuckleFrame.position.set(0, -0.185, 0.123);
    suitTorso.add(suitBuckleFrame);

    // --- LAYER 5: Bespoke Tailored Wool Blazer (Left & Right Front Panels + Back/Flanks) ---
    // Back and shoulders jacket shell
    const blazerBack = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.46, 0.12), this.matSuitNavy);
    blazerBack.position.set(0, 0.05, -0.035);
    suitTorso.add(blazerBack);

    // Left and Right Torso Flanks (Sides)
    [-0.17, 0.17].forEach((fx) => {
      const flank = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.46, 0.17), this.matSuitNavy);
      flank.position.set(fx, 0.05, 0.035);
      suitTorso.add(flank);
    });

    // Left Front Blazer Panel (from x = -0.05 to -0.18)
    const blazerFrontLeft = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.44, 0.035), this.matSuitNavy);
    blazerFrontLeft.position.set(-0.115, 0.04, 0.116);
    blazerFrontLeft.rotation.y = 0.06;
    suitTorso.add(blazerFrontLeft);

    // Right Front Blazer Panel (from x = +0.05 to +0.18)
    const blazerFrontRight = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.44, 0.035), this.matSuitNavy);
    blazerFrontRight.position.set(0.115, 0.04, 0.116);
    blazerFrontRight.rotation.y = -0.06;
    suitTorso.add(blazerFrontRight);

    // Lower Jacket Overlap Closure (below V-break at y <= 0.0)
    const blazerClosure = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.18, 0.032), this.matSuitNavy);
    blazerClosure.position.set(0, -0.08, 0.120);
    suitTorso.add(blazerClosure);

    // --- LAYER 5b: Tailored Wool Trouser Waistband & Pelvic Saddle (100% gapless continuous coverage under blazer) ---
    const suitTrouserSeat = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.16, 0.20), this.matTrousers);
    suitTrouserSeat.position.set(0, -0.22, 0.02);
    suitTorso.add(suitTrouserSeat);

    [-0.13, 0.13].forEach((sx) => {
      const hipCuff = new THREE.Mesh(new THREE.CylinderGeometry(0.086, 0.080, 0.14, 18), this.matTrousers);
      hipCuff.position.set(sx, -0.23, 0.02);
      suitTorso.add(hipCuff);
    });

    // --- LAYER 6: Disciplined Peak Lapels (Mounted on Outer Jacket V-Edges) ---
    [-0.078, 0.078].forEach((lx) => {
      const isLeft = lx < 0;
      const lapelGeo = new THREE.BoxGeometry(0.065, 0.28, 0.016);
      const lapel = new THREE.Mesh(lapelGeo, this.matSuitLapel);
      lapel.position.set(lx, 0.12, 0.128);
      lapel.rotation.z = isLeft ? 0.26 : -0.26;
      lapel.rotation.y = isLeft ? -0.14 : 0.14;
      suitTorso.add(lapel);
    });

    // --- LAYER 7: Exterior Blazer Detailing (Welt Pocket, Pocket Square, Honors & Crest Buttons) ---
    const breastPocket = new THREE.Mesh(new THREE.BoxGeometry(0.072, 0.016, 0.014), this.matSuitLapel);
    breastPocket.position.set(-0.12, 0.125, 0.134);
    suitTorso.add(breastPocket);

    const pocketSquare = new THREE.Mesh(new THREE.BoxGeometry(0.052, 0.024, 0.010), this.matPocketSquare);
    pocketSquare.position.set(-0.12, 0.145, 0.136);
    pocketSquare.rotation.z = -0.08;
    suitTorso.add(pocketSquare);

    const pocketGoldTrim = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.004, 0.012), this.matTieClip);
    pocketGoldTrim.position.set(-0.12, 0.158, 0.138);
    suitTorso.add(pocketGoldTrim);

    const ribbonGroup = new THREE.Group();
    ribbonGroup.position.set(-0.12, 0.09, 0.136);
    const ribbonBar1 = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.008, 0.008), this.matRibbonRed);
    ribbonBar1.position.set(-0.018, 0, 0);
    ribbonGroup.add(ribbonBar1);
    const ribbonBar2 = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.008, 0.008), this.matRibbonBlue);
    ribbonBar2.position.set(0, 0, 0);
    ribbonGroup.add(ribbonBar2);
    const ribbonBar3 = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.008, 0.008), this.matRibbonGold);
    ribbonBar3.position.set(0.018, 0, 0);
    ribbonGroup.add(ribbonBar3);
    suitTorso.add(ribbonGroup);

    // Disciplined Gold Crested Buttons on the blazer closure
    [-0.01, -0.07, -0.13].forEach((by) => {
      const btn = new THREE.Mesh(new THREE.CylinderGeometry(0.010, 0.010, 0.012, 12), this.matTieClip);
      btn.rotation.x = Math.PI / 2;
      btn.position.set(0.012, by, 0.138);
      suitTorso.add(btn);
    });

    register("suit", suitTorso, this.torsoGroup);

    // Disciplined Epaulettes on Shoulders & Blazer Sleeves with French Cuffs
    [-1, 1].forEach((dir) => {
      const isLeft = dir === -1;
      const armGroup = isLeft ? this.leftArm.group : this.rightArm.group;
      const upperArm = isLeft ? this.leftArm.upperArm : this.rightArm.upperArm;
      const forearm = isLeft ? this.leftArm.forearm : this.rightArm.forearm;

      // Disciplined Shoulder Epaulette (Formal Officer Strap with Gold Piping)
      const epauletteGroup = new THREE.Group();
      epauletteGroup.position.set(isLeft ? -0.012 : 0.012, 0.025, 0);

      const epauletteBase = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.018, 0.08), this.matSuitNavy);
      epauletteGroup.add(epauletteBase);

      const epauletteGoldCord = new THREE.Mesh(new THREE.TorusGeometry(0.042, 0.005, 8, 18), this.matTieClip);
      epauletteGoldCord.rotation.x = Math.PI / 2;
      epauletteGroup.add(epauletteGoldCord);

      const epauletteBtn = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.007, 0.008, 8), this.matTieClip);
      epauletteBtn.position.set(isLeft ? 0.032 : -0.032, 0.012, 0);
      epauletteGroup.add(epauletteBtn);

      register("suit", epauletteGroup, armGroup);

      // Upper Arm Blazer Sleeve (Slim tailored fit)
      const upperSleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.054, 0.30, 16), this.matSuitNavy);
      upperSleeve.position.set(0, -0.14, 0);
      register("suit", upperSleeve, upperArm);

      // Forearm Blazer Sleeve
      const lowerSleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.046, 0.25, 16), this.matSuitNavy);
      lowerSleeve.position.set(0, -0.12, 0);
      register("suit", lowerSleeve, forearm);

      // Crisp White French Shirt Cuff extending from sleeve
      const frenchCuff = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.040, 0.040, 16), this.matShirtWhite);
      frenchCuff.position.set(0, -0.23, 0);
      register("suit", frenchCuff, forearm);

      // Polished 18k Gold Cufflink
      const cufflink = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.007, 0.010, 8), this.matTieClip);
      cufflink.rotation.x = Math.PI / 2;
      cufflink.position.set(isLeft ? 0.042 : -0.042, -0.23, 0);
      register("suit", cufflink, forearm);

      // Executive Disciplined Chronometer / Wristwatch on Left Wrist
      if (isLeft) {
        const watchGroup = new THREE.Group();
        watchGroup.position.set(0, -0.22, 0);

        const watchBand = new THREE.Mesh(new THREE.TorusGeometry(0.042, 0.008, 8, 20), this.matBelt);
        watchBand.rotation.x = Math.PI / 2;
        watchGroup.add(watchBand);

        const watchBezel = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.010, 14), this.matTieClip);
        watchBezel.rotation.z = Math.PI / 2;
        watchBezel.position.set(0.042, 0, 0);
        watchGroup.add(watchBezel);

        const watchFace = new THREE.Mesh(new THREE.CircleGeometry(0.013, 14), this.matSuitNavy);
        watchFace.rotation.y = Math.PI / 2;
        watchFace.position.set(0.048, 0, 0);
        watchGroup.add(watchFace);

        register("suit", watchGroup, forearm);
      }
    });

    // Disciplined Tailored Wool Trousers & Mirror-Polished Oxford Shoes
    if (this.leftLeg && this.rightLeg) {
      [-1, 1].forEach((dir) => {
        const isLeft = dir === -1;
        const leg = isLeft ? this.leftLeg : this.rightLeg;

        // Tailored Wool Trouser Thigh with Razor Crease (Slim tailored fit)
        const suitTrouserThigh = new THREE.Mesh(new THREE.CylinderGeometry(0.076, 0.066, 0.44, 18), this.matTrousers);
        suitTrouserThigh.position.set(0, -0.24, 0);
        register("suit", suitTrouserThigh, leg.thigh);

        // Pressed Front Crease on Thigh
        const suitCreaseThigh = new THREE.Mesh(new THREE.BoxGeometry(0.005, 0.42, 0.012), this.matTrouserCrease);
        suitCreaseThigh.position.set(0, -0.24, 0.072);
        register("suit", suitCreaseThigh, leg.thigh);

        // Tailored Wool Trouser Calf with Razor Crease
        const suitTrouserCalf = new THREE.Mesh(new THREE.CylinderGeometry(0.064, 0.052, 0.44, 18), this.matTrousers);
        suitTrouserCalf.position.set(0, -0.25, 0);
        register("suit", suitTrouserCalf, leg.calf);

        // Pressed Front Crease on Calf
        const suitCreaseCalf = new THREE.Mesh(new THREE.BoxGeometry(0.005, 0.42, 0.012), this.matTrouserCrease);
        suitCreaseCalf.position.set(0, -0.25, 0.060);
        register("suit", suitCreaseCalf, leg.calf);

        // Hand-Burnished Mahogany Espresso Oxford Dress Shoe
        const suitShoeGroup = new THREE.Group();
        suitShoeGroup.position.set(0, 0, 0.020);

        // Shoe Upper with Sleek Toe Taper
        const shoeUpper = new THREE.Mesh(new THREE.BoxGeometry(0.115, 0.056, 0.23), this.matShoes);
        shoeUpper.position.set(0, 0, 0);
        suitShoeGroup.add(shoeUpper);

        // Mirror-Polished Cap Toe
        const capToe = new THREE.Mesh(new THREE.CylinderGeometry(0.046, 0.050, 0.100, 14), this.matShoes);
        capToe.rotation.z = Math.PI / 2;
        capToe.position.set(0, 0.005, 0.110);
        suitShoeGroup.add(capToe);

        // Leather Welt & Stacked Heel Sole
        const shoeSole = new THREE.Mesh(new THREE.BoxGeometry(0.120, 0.015, 0.25), this.matSole);
        shoeSole.position.set(0, -0.030, 0.01);
        suitShoeGroup.add(shoeSole);

        const dressHeel = new THREE.Mesh(new THREE.BoxGeometry(0.115, 0.018, 0.08), this.matSole);
        dressHeel.position.set(0, -0.038, -0.07);
        suitShoeGroup.add(dressHeel);

        // Neat Dress Oxford Laces
        const shoeLaces = new THREE.Mesh(new THREE.BoxGeometry(0.038, 0.008, 0.065), this.matLaces);
        shoeLaces.position.set(0, 0.032, 0.035);
        suitShoeGroup.add(shoeLaces);

        register("suit", suitShoeGroup, leg.foot);
      });
    }

    // ==========================================
    // 1. NOVA-X GEN-2 CYBER ANDROID (AERODYNAMIC NANO-CERAMIC ARMOR & QUANTUM SINGULARITY)
    // ==========================================
    const cyberTorso = new THREE.Group();
    cyberTorso.position.set(0, 0, 0);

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

    // Ergonomic Cybernetic Pelvis & Hip Joint Shields
    const cyberBelt = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.17, 0.050, 24), this.matJoint);
    cyberBelt.position.set(0, -0.19, 0.02);
    cyberTorso.add(cyberBelt);

    [-0.15, 0.15].forEach((hx) => {
      const isLeft = hx < 0;
      const hipCowl = new THREE.Mesh(new THREE.SphereGeometry(0.065, 14, 14), this.matArmor);
      hipCowl.scale.set(0.75, 1.25, 1.15);
      hipCowl.position.set(hx, -0.22, 0.04);
      cyberTorso.add(hipCowl);

      const hipGlow = new THREE.Mesh(new THREE.BoxGeometry(0.010, 0.09, 0.010), this.matAccent);
      hipGlow.position.set(hx + (isLeft ? -0.015 : 0.015), -0.22, 0.065);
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

      // Forearm Tactical Gauntlet & Cybernetic Wrist Display
      const forearmGauntlet = new THREE.Mesh(new THREE.CylinderGeometry(0.064, 0.052, 0.22, 18), this.matArmor);
      forearmGauntlet.position.set(0, -0.12, 0);
      register("cyber", forearmGauntlet, forearm);

      const wristHudDisplay = new THREE.Mesh(new THREE.BoxGeometry(0.042, 0.028, 0.012), this.matAccent);
      wristHudDisplay.position.set(0, -0.18, 0.060);
      register("cyber", wristHudDisplay, forearm);
    });

    // 1e. Cybernetic Leg Exoskeleton & High-Tech Mag-Lev Combat Boots
    if (this.leftLeg && this.rightLeg) {
      [-1, 1].forEach((dir) => {
        const leg = (dir === -1) ? this.leftLeg : this.rightLeg;
        const isLeft = dir === -1;

        // Aerodynamic Thigh Armor Shield with Hydraulic Struts
        const thighGroup = new THREE.Group();
        thighGroup.position.set(0, -0.22, 0);

        const thighShieldGeo = new THREE.CylinderGeometry(0.088, 0.075, 0.34, 18);
        thighShieldGeo.scale(1.10, 1.0, 0.88);
        const thighShield = new THREE.Mesh(thighShieldGeo, this.matArmor);
        thighGroup.add(thighShield);

        const thighGlow = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.26, 0.014), this.matAccent);
        thighGlow.position.set(0, 0, 0.078);
        thighGroup.add(thighGlow);

        const hydraulicStrut = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.28, 10), this.matChrome);
        hydraulicStrut.position.set(isLeft ? -0.085 : 0.085, 0, 0);
        thighGroup.add(hydraulicStrut);

        register("cyber", thighGroup, leg.thigh);

        // Polished Titanium Knee Shield & Dual Blue Halo Rings
        const kneeGroup = new THREE.Group();
        kneeGroup.position.set(0, 0.01, 0.035);

        const kneeCap = new THREE.Mesh(new THREE.SphereGeometry(0.062, 18, 18), this.matChrome);
        kneeCap.scale.set(1.0, 1.15, 1.25);
        kneeGroup.add(kneeCap);

        const kneeHalo1 = new THREE.Mesh(new THREE.TorusGeometry(0.052, 0.007, 12, 24), this.matAccent);
        kneeHalo1.position.set(0, 0, 0.045);
        kneeGroup.add(kneeHalo1);

        const kneeHalo2 = new THREE.Mesh(new THREE.TorusGeometry(0.038, 0.006, 10, 20), this.matAccent);
        kneeHalo2.position.set(0, 0, 0.065);
        kneeGroup.add(kneeHalo2);

        register("cyber", kneeGroup, leg.knee);

        // Sculpted Shin Greaves with Air-Induction Ducts
        const calfGroup = new THREE.Group();
        calfGroup.position.set(0, -0.23, 0);

        const shinGreaveGeo = new THREE.CylinderGeometry(0.078, 0.066, 0.36, 18);
        shinGreaveGeo.scale(1.12, 1.0, 0.85);
        const shinGuard = new THREE.Mesh(shinGreaveGeo, this.matArmor);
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
    // 1. STUDENT SCHOOL UNIFORM (ORDER-WISE PHYSICAL LAYERING)
    // ==========================================
    const studentTorso = new THREE.Group();
    studentTorso.position.set(0, 0, 0);

    const studentShirt = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.44, 0.16), this.matShirtWhite);
    studentShirt.position.set(0, 0.06, 0.015);
    studentTorso.add(studentShirt);

    const studentPlacket = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.34, 0.025), this.matShirtWhite);
    studentPlacket.position.set(0, 0.09, 0.096);
    studentTorso.add(studentPlacket);

    const studentTie = new THREE.Mesh(new THREE.ConeGeometry(0.032, 0.26, 4), this.matTieRed);
    studentTie.position.set(0, 0.075, 0.114);
    studentTie.rotation.x = Math.PI;
    studentTorso.add(studentTie);

    const studentTieKnot = new THREE.Mesh(new THREE.BoxGeometry(0.042, 0.036, 0.024), this.matTieRed);
    studentTieKnot.position.set(0, 0.218, 0.112);
    studentTorso.add(studentTieKnot);

    const studentBack = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.46, 0.12), this.matSuitNavy);
    studentBack.position.set(0, 0.05, -0.035);
    studentTorso.add(studentBack);

    [-0.17, 0.17].forEach((fx) => {
      const flank = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.46, 0.17), this.matSuitNavy);
      flank.position.set(fx, 0.05, 0.035);
      studentTorso.add(flank);
    });

    const studentFrontLeft = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.44, 0.035), this.matSuitNavy);
    studentFrontLeft.position.set(-0.115, 0.04, 0.116);
    studentFrontLeft.rotation.y = 0.06;
    studentTorso.add(studentFrontLeft);

    const studentFrontRight = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.44, 0.035), this.matSuitNavy);
    studentFrontRight.position.set(0.115, 0.04, 0.116);
    studentFrontRight.rotation.y = -0.06;
    studentTorso.add(studentFrontRight);

    const studentClosure = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.18, 0.032), this.matSuitNavy);
    studentClosure.position.set(0, -0.08, 0.120);
    studentTorso.add(studentClosure);

    // Academic Crest Shield Symbol on Left Breast Pocket
    const crestGroup = new THREE.Group();
    crestGroup.position.set(-0.12, 0.12, 0.125);

    const shield = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.080, 0.012), this.matSpaceGold);
    crestGroup.add(shield);

    const bookSymbol = new THREE.Mesh(new THREE.BoxGeometry(0.042, 0.032, 0.010), this.matSuitNavy);
    bookSymbol.position.set(0, 0.008, 0.008);
    crestGroup.add(bookSymbol);

    const starSymbol = new THREE.Mesh(new THREE.CircleGeometry(0.011, 8), this.matSpaceGold);
    starSymbol.position.set(0, -0.020, 0.012);
    crestGroup.add(starSymbol);

    studentTorso.add(crestGroup);

    [-0.04, -0.12].forEach((by) => {
      const btn = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.012, 12), this.matSpaceGold);
      btn.rotation.x = Math.PI / 2;
      btn.position.set(0.015, by, 0.132);
      studentTorso.add(btn);
    });

    // Tailored Student Uniform Trouser Seat & Hip Saddle (Zero gaps between blazer and pants)
    const studentTrouserSeat = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.16, 0.20), this.matSuitNavy);
    studentTrouserSeat.position.set(0, -0.22, 0.02);
    studentTorso.add(studentTrouserSeat);

    [-0.13, 0.13].forEach((sx) => {
      const hipCuff = new THREE.Mesh(new THREE.CylinderGeometry(0.086, 0.080, 0.14, 18), this.matSuitNavy);
      hipCuff.position.set(sx, -0.23, 0.02);
      studentTorso.add(hipCuff);
    });

    register("student", studentTorso, this.torsoGroup);

    // Academic Graduation Mortarboard Cap
    const studentCap = new THREE.Group();
    studentCap.position.set(0, 0.38, 0);

    const capBase = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.26, 0.12, 24), this.matSuitNavy);
    capBase.position.set(0, 0.02, 0);
    studentCap.add(capBase);

    const capPlate = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.018, 0.52), this.matSuitNavy);
    capPlate.position.set(0, 0.08, 0);
    capPlate.rotation.x = 0.08;
    studentCap.add(capPlate);

    const tasselButton = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.016, 12), this.matSpaceGold);
    tasselButton.position.set(0, 0.10, 0);
    studentCap.add(tasselButton);

    const tasselCord = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.011, 0.20, 8), this.matSpaceGold);
    tasselCord.position.set(0.18, 0.02, 0.09);
    tasselCord.rotation.z = -0.3;
    studentCap.add(tasselCord);

    register("student", studentCap, this.headGroup);

    // Blazer Sleeves on Arms
    [-1, 1].forEach((dir) => {
      const upperArm = (dir === -1) ? this.leftArm.upperArm : this.rightArm.upperArm;
      const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.064, 0.056, 0.30, 16), this.matSuitNavy);
      sleeve.position.set(0, -0.14, 0);
      register("student", sleeve, upperArm);
    });

    if (this.leftLeg && this.rightLeg) {
      const leftPantsThigh = new THREE.Mesh(new THREE.CylinderGeometry(0.076, 0.066, 0.44, 18), this.matSuitNavy);
      leftPantsThigh.position.set(0, -0.24, 0);
      register("student", leftPantsThigh, this.leftLeg.thigh);

      const rightPantsThigh = new THREE.Mesh(new THREE.CylinderGeometry(0.076, 0.066, 0.44, 18), this.matSuitNavy);
      rightPantsThigh.position.set(0, -0.24, 0);
      register("student", rightPantsThigh, this.rightLeg.thigh);

      const leftPantsCalf = new THREE.Mesh(new THREE.CylinderGeometry(0.064, 0.052, 0.44, 18), this.matSuitNavy);
      leftPantsCalf.position.set(0, -0.25, 0);
      register("student", leftPantsCalf, this.leftLeg.calf);

      const rightPantsCalf = new THREE.Mesh(new THREE.CylinderGeometry(0.064, 0.052, 0.44, 18), this.matSuitNavy);
      rightPantsCalf.position.set(0, -0.25, 0);
      register("student", rightPantsCalf, this.rightLeg.calf);

      const leftDressShoe = new THREE.Mesh(new THREE.BoxGeometry(0.115, 0.056, 0.23), this.matChassis);
      leftDressShoe.position.set(0, 0, 0.02);
      register("student", leftDressShoe, this.leftLeg.foot);

      const rightDressShoe = new THREE.Mesh(new THREE.BoxGeometry(0.115, 0.056, 0.23), this.matChassis);
      rightDressShoe.position.set(0, 0, 0.02);
      register("student", rightDressShoe, this.rightLeg.foot);
    }

    // ==========================================
    // 2. SCIENTIST LAB COAT (ORDER-WISE PHYSICAL LAYERING)
    // ==========================================
    const scientistTorso = new THREE.Group();
    scientistTorso.position.set(0, 0, 0);

    // Inner White Shirt base
    const sciShirt = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.46, 0.16), this.matShirtWhite);
    sciShirt.position.set(0, 0.04, 0.015);
    scientistTorso.add(sciShirt);

    // Lab Coat Back & Flanks
    const labBack = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.54, 0.12), this.matLabCoat);
    labBack.position.set(0, 0.01, -0.035);
    scientistTorso.add(labBack);

    [-0.18, 0.18].forEach((fx) => {
      const flank = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.54, 0.17), this.matLabCoat);
      flank.position.set(fx, 0.01, 0.035);
      scientistTorso.add(flank);
    });

    // Lab Coat Left and Right Front Panels with open center V-gap
    const labFrontLeft = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.52, 0.035), this.matLabCoat);
    labFrontLeft.position.set(-0.12, 0.01, 0.118);
    labFrontLeft.rotation.y = 0.05;
    scientistTorso.add(labFrontLeft);

    const labFrontRight = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.52, 0.035), this.matLabCoat);
    labFrontRight.position.set(0.12, 0.01, 0.118);
    labFrontRight.rotation.y = -0.05;
    scientistTorso.add(labFrontRight);

    [-0.09, 0.09].forEach((lx) => {
      const lapel = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.28, 0.016), this.matLabCoat);
      lapel.position.set(lx, 0.11, 0.128);
      scientistTorso.add(lapel);
    });

    // Pinned Research ID Badge Symbol
    const badgeGroup = new THREE.Group();
    badgeGroup.position.set(0.13, 0.12, 0.128);

    const badgeBacking = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.10, 0.012), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.2 }));
    badgeGroup.add(badgeBacking);

    const badgePhoto = new THREE.Mesh(new THREE.BoxGeometry(0.052, 0.044, 0.008), this.matMissionBlue);
    badgePhoto.position.set(0, 0.020, 0.008);
    badgeGroup.add(badgePhoto);

    const badgeBarcode = new THREE.Mesh(new THREE.BoxGeometry(0.056, 0.014, 0.008), this.matJoint);
    badgeBarcode.position.set(0, -0.028, 0.008);
    badgeGroup.add(badgeBarcode);

    const badgeClip = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.020, 0.016), this.matChrome);
    badgeClip.position.set(0, 0.060, 0.008);
    badgeGroup.add(badgeClip);

    scientistTorso.add(badgeGroup);

    // Left Pocket with Dual Technical Pens
    const pocket = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.080, 0.016), this.matLabCoat);
    pocket.position.set(-0.13, 0.09, 0.128);
    scientistTorso.add(pocket);

    const silverPen = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.005, 0.095, 8), this.matChrome);
    silverPen.position.set(-0.12, 0.14, 0.135);
    scientistTorso.add(silverPen);

    const bluePen = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.005, 0.095, 8), this.matMissionBlue);
    bluePen.position.set(-0.14, 0.14, 0.135);
    scientistTorso.add(bluePen);

    // Scientific Stethoscope draped around neck
    const stethTubing = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.012, 12, 28), this.matStethoscope);
    stethTubing.position.set(0, 0.24, 0.05);
    stethTubing.rotation.x = Math.PI / 2.3;
    scientistTorso.add(stethTubing);

    const chestPiece = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.012, 16), this.matChrome);
    chestPiece.rotation.x = Math.PI / 2;
    chestPiece.position.set(0.06, -0.05, 0.135);
    scientistTorso.add(chestPiece);

    // Tailored Scientist Slacks Seat & Hip Saddle (Zero gaps between lab coat and slacks)
    const sciTrouserSeat = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.16, 0.20), this.matTrousers);
    sciTrouserSeat.position.set(0, -0.22, 0.02);
    scientistTorso.add(sciTrouserSeat);

    [-0.13, 0.13].forEach((sx) => {
      const hipCuff = new THREE.Mesh(new THREE.CylinderGeometry(0.086, 0.080, 0.14, 18), this.matTrousers);
      hipCuff.position.set(sx, -0.23, 0.02);
      scientistTorso.add(hipCuff);
    });

    register("scientist", scientistTorso, this.torsoGroup);

    // Smart Research Spectacles on Face
    const glassesGroup = new THREE.Group();
    glassesGroup.position.set(0, 0.06, 0.40);

    [-0.12, 0.12].forEach((gx) => {
      const frame = new THREE.Mesh(new THREE.TorusGeometry(0.065, 0.009, 12, 24), this.matSpaceGold);
      frame.position.set(gx, 0, 0);
      glassesGroup.add(frame);
    });

    const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.010, 0.015), this.matSpaceGold);
    bridge.position.set(0, 0, 0);
    glassesGroup.add(bridge);

    register("scientist", glassesGroup, this.headGroup);

    // Lab Coat Sleeves on Arms
    [-1, 1].forEach((dir) => {
      const upperArm = (dir === -1) ? this.leftArm.upperArm : this.rightArm.upperArm;
      const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.064, 0.056, 0.30, 16), this.matLabCoat);
      sleeve.position.set(0, -0.14, 0);
      register("scientist", sleeve, upperArm);
    });

    if (this.leftLeg && this.rightLeg) {
      const leftSlacksThigh = new THREE.Mesh(new THREE.CylinderGeometry(0.076, 0.066, 0.44, 18), this.matSlateTrousers);
      leftSlacksThigh.position.set(0, -0.24, 0);
      register("scientist", leftSlacksThigh, this.leftLeg.thigh);

      const rightSlacksThigh = new THREE.Mesh(new THREE.CylinderGeometry(0.076, 0.066, 0.44, 18), this.matSlateTrousers);
      rightSlacksThigh.position.set(0, -0.24, 0);
      register("scientist", rightSlacksThigh, this.rightLeg.thigh);

      const leftSlacksCalf = new THREE.Mesh(new THREE.CylinderGeometry(0.064, 0.052, 0.44, 18), this.matSlateTrousers);
      leftSlacksCalf.position.set(0, -0.25, 0);
      register("scientist", leftSlacksCalf, this.leftLeg.calf);

      const rightSlacksCalf = new THREE.Mesh(new THREE.CylinderGeometry(0.064, 0.052, 0.44, 18), this.matSlateTrousers);
      rightSlacksCalf.position.set(0, -0.25, 0);
      register("scientist", rightSlacksCalf, this.rightLeg.calf);

      const leftLabShoe = new THREE.Mesh(new THREE.BoxGeometry(0.115, 0.056, 0.23), this.matLabCoat);
      leftLabShoe.position.set(0, 0, 0.02);
      register("scientist", leftLabShoe, this.leftLeg.foot);

      const rightLabShoe = new THREE.Mesh(new THREE.BoxGeometry(0.115, 0.056, 0.23), this.matLabCoat);
      rightLabShoe.position.set(0, 0, 0.02);
      register("scientist", rightLabShoe, this.rightLeg.foot);
    }

    // ==========================================
    // 3. STREETWEAR HOODIE (GLOWING NEON CYBER SYMBOL & TECH DENIM)
    // ==========================================
    const hoodieTorso = new THREE.Group();
    hoodieTorso.position.set(0, 0, 0);

    const hoodieBody = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.48, 0.22), this.matHoodie);
    hoodieBody.position.set(0, 0.05, 0.02);
    hoodieTorso.add(hoodieBody);

    const kPouch = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.15, 0.035), new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.8 }));
    kPouch.position.set(0, -0.06, 0.13);
    hoodieTorso.add(kPouch);

    const hoodCollar = new THREE.Mesh(new THREE.TorusGeometry(0.20, 0.065, 12, 24), this.matHoodie);
    hoodCollar.position.set(0, 0.28, -0.03);
    hoodCollar.rotation.x = Math.PI / 2.6;
    hoodieTorso.add(hoodCollar);

    // Glowing Neon Cyber Tech Symbol on Center Chest
    const neonSymbolGeo = new THREE.ConeGeometry(0.045, 0.08, 3);
    const neonSymbol = new THREE.Mesh(neonSymbolGeo, this.matAccent);
    neonSymbol.rotation.z = Math.PI;
    neonSymbol.position.set(0, 0.12, 0.132);
    hoodieTorso.add(neonSymbol);

    [-0.06, 0.06].forEach((dx) => {
      const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.005, 0.16, 8), this.matShirtWhite);
      cord.position.set(dx, 0.12, 0.132);
      hoodieTorso.add(cord);
    });

    // Streetwear Tech Denim Jeans Seat & Hip Saddle (Zero gaps between hoodie and jeans)
    const hoodieJeansSeat = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.16, 0.20), this.matJeans);
    hoodieJeansSeat.position.set(0, -0.22, 0.02);
    hoodieTorso.add(hoodieJeansSeat);

    [-0.13, 0.13].forEach((sx) => {
      const hipCuff = new THREE.Mesh(new THREE.CylinderGeometry(0.086, 0.080, 0.14, 18), this.matJeans);
      hipCuff.position.set(sx, -0.23, 0.02);
      hoodieTorso.add(hipCuff);
    });

    register("hoodie", hoodieTorso, this.torsoGroup);

    // Hoodie Sleeves on Arms
    [-1, 1].forEach((dir) => {
      const upperArm = (dir === -1) ? this.leftArm.upperArm : this.rightArm.upperArm;
      const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.064, 0.056, 0.30, 16), this.matHoodie);
      sleeve.position.set(0, -0.14, 0);
      register("hoodie", sleeve, upperArm);
    });

    if (this.leftLeg && this.rightLeg) {
      const leftDenimThigh = new THREE.Mesh(new THREE.CylinderGeometry(0.076, 0.066, 0.44, 18), this.matJeans);
      leftDenimThigh.position.set(0, -0.24, 0);
      register("hoodie", leftDenimThigh, this.leftLeg.thigh);

      const rightDenimThigh = new THREE.Mesh(new THREE.CylinderGeometry(0.076, 0.066, 0.44, 18), this.matJeans);
      rightDenimThigh.position.set(0, -0.24, 0);
      register("hoodie", rightDenimThigh, this.rightLeg.thigh);

      const leftDenimCalf = new THREE.Mesh(new THREE.CylinderGeometry(0.064, 0.052, 0.44, 18), this.matJeans);
      leftDenimCalf.position.set(0, -0.25, 0);
      register("hoodie", leftDenimCalf, this.leftLeg.calf);

      const rightDenimCalf = new THREE.Mesh(new THREE.CylinderGeometry(0.064, 0.052, 0.44, 18), this.matJeans);
      rightDenimCalf.position.set(0, -0.25, 0);
      register("hoodie", rightDenimCalf, this.rightLeg.calf);

      [-1, 1].forEach((dir) => {
        const foot = (dir === -1) ? this.leftLeg.foot : this.rightLeg.foot;
        const sneaker = new THREE.Mesh(new THREE.BoxGeometry(0.115, 0.058, 0.24), this.matShirtWhite);
        sneaker.position.set(0, 0, 0.02);
        register("hoodie", sneaker, foot);

        const sneakerSole = new THREE.Mesh(new THREE.BoxGeometry(0.118, 0.015, 0.25), this.matAccent);
        sneakerSole.position.set(0, -0.035, 0.02);
        register("hoodie", sneakerSole, foot);
      });
    }

    // ==========================================
    // 4. ASTRONAUT SPACE SUIT (MISSION PATCH, O2 VALVES, TELEMETRY CONSOLE & BACKPACK)
    // ==========================================
    const astroTorso = new THREE.Group();
    astroTorso.position.set(0, 0, 0);

    const astroHarness = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.50, 0.23), this.matSpaceSuit);
    astroHarness.position.set(0, 0.05, 0.02);
    astroTorso.add(astroHarness);

    [-0.12, 0.12].forEach((vx) => {
      const valve = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.035, 16), this.matSpaceGold);
      valve.rotation.x = Math.PI / 2;
      valve.position.set(vx, 0.12, 0.135);
      astroTorso.add(valve);
    });

    // Spaceflight Mission Patch Symbol on Chest
    const patchGroup = new THREE.Group();
    patchGroup.position.set(-0.13, 0.14, 0.135);

    const patchBacking = new THREE.Mesh(new THREE.CircleGeometry(0.036, 20), this.matMissionBlue);
    patchGroup.add(patchBacking);

    const patchOrbit = new THREE.Mesh(new THREE.TorusGeometry(0.025, 0.005, 8, 16), this.matSpaceGold);
    patchOrbit.position.set(0, 0, 0.004);
    patchGroup.add(patchOrbit);

    const patchStar = new THREE.Mesh(new THREE.CircleGeometry(0.009, 8), this.matShirtWhite);
    patchStar.position.set(0, 0, 0.008);
    patchGroup.add(patchStar);

    astroTorso.add(patchGroup);

    // Chest Telemetry Status Box with Multi-Colored LEDs
    const telemetryBox = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.07, 0.025), this.matJoint);
    telemetryBox.position.set(0, 0.01, 0.135);
    astroTorso.add(telemetryBox);

    [
      { x: -0.05, color: 0x22c55e },
      { x: 0.0, color: 0xf59e0b },
      { x: 0.05, color: 0x38bdf8 }
    ].forEach((led) => {
      const dot = new THREE.Mesh(new THREE.SphereGeometry(0.009, 8, 8), new THREE.MeshStandardMaterial({
        color: led.color,
        emissive: led.color,
        emissiveIntensity: 0.9
      }));
      dot.position.set(led.x, 0.01, 0.30);
      astroTorso.add(dot);
    });

    const backpack = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.42, 0.17), this.matChassis);
    backpack.position.set(0, 0.06, -0.15);
    astroTorso.add(backpack);

    [-0.14, 0.14].forEach((tx) => {
      const thruster = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.038, 0.06, 16), this.matSpaceGold);
      thruster.position.set(tx, 0.28, -0.15);
      astroTorso.add(thruster);
    });

    // Pressurized Cosmic EVA Space Suit Pelvic Girdle & Hip Conduits (Zero gaps)
    const astroPelvisSeat = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.18, 0.22), this.matSpaceSuit);
    astroPelvisSeat.position.set(0, -0.22, 0.02);
    astroTorso.add(astroPelvisSeat);

    [-0.13, 0.13].forEach((sx) => {
      const hipCuff = new THREE.Mesh(new THREE.CylinderGeometry(0.090, 0.084, 0.15, 18), this.matSpaceSuit);
      hipCuff.position.set(sx, -0.23, 0.02);
      astroTorso.add(hipCuff);
    });

    register("astronaut", astroTorso, this.torsoGroup);

    const commsGroup = new THREE.Group();
    commsGroup.position.set(0, 0, 0);

    const commsBase = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.03, 16), this.matChassis);
    commsBase.rotation.z = Math.PI / 2;
    commsBase.position.set(0.42, 0.02, 0.05);
    commsGroup.add(commsBase);

    const micBoom = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.22, 8), this.matSpaceGold);
    micBoom.rotation.x = Math.PI / 2.8;
    micBoom.rotation.z = -Math.PI / 3.5;
    micBoom.position.set(0.32, -0.05, 0.20);
    commsGroup.add(micBoom);

    register("astronaut", commsGroup, this.headGroup);

    // Space Suit Sleeves on Arms
    [-1, 1].forEach((dir) => {
      const upperArm = (dir === -1) ? this.leftArm.upperArm : this.rightArm.upperArm;
      const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.066, 0.058, 0.30, 16), this.matSpaceSuit);
      sleeve.position.set(0, -0.14, 0);
      register("astronaut", sleeve, upperArm);
    });

    if (this.leftLeg && this.rightLeg) {
      const leftAstroThigh = new THREE.Mesh(new THREE.CylinderGeometry(0.078, 0.068, 0.44, 18), this.matSpaceSuit);
      leftAstroThigh.position.set(0, -0.24, 0);
      register("astronaut", leftAstroThigh, this.leftLeg.thigh);

      const rightAstroThigh = new THREE.Mesh(new THREE.CylinderGeometry(0.078, 0.068, 0.44, 18), this.matSpaceSuit);
      rightAstroThigh.position.set(0, -0.24, 0);
      register("astronaut", rightAstroThigh, this.rightLeg.thigh);

      const leftAstroCalf = new THREE.Mesh(new THREE.CylinderGeometry(0.066, 0.054, 0.44, 18), this.matSpaceSuit);
      leftAstroCalf.position.set(0, -0.25, 0);
      register("astronaut", leftAstroCalf, this.leftLeg.calf);

      const rightAstroCalf = new THREE.Mesh(new THREE.CylinderGeometry(0.066, 0.054, 0.44, 18), this.matSpaceSuit);
      rightAstroCalf.position.set(0, -0.25, 0);
      register("astronaut", rightAstroCalf, this.rightLeg.calf);

      const leftMoonBoot = new THREE.Mesh(new THREE.BoxGeometry(0.120, 0.060, 0.24), new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.25 }));
      leftMoonBoot.position.set(0, 0, 0.02);
      register("astronaut", leftMoonBoot, this.leftLeg.foot);

      const rightMoonBoot = new THREE.Mesh(new THREE.BoxGeometry(0.120, 0.060, 0.24), new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.25 }));
      rightMoonBoot.position.set(0, 0, 0.02);
      register("astronaut", rightMoonBoot, this.rightLeg.foot);
    }
  }

  setOutfit(outfitKey, playSound = false) {
    if (!outfitKey) return this.currentOutfit;
    let cleanKey = outfitKey.toLowerCase().trim();
    if (cleanKey === "v2" || cleanKey === "v2_cyber" || cleanKey === "android" || cleanKey === "robot" || cleanKey === "new") {
      cleanKey = "cyber";
    }
    const validOutfits = ["suit", "cyber", "student", "scientist", "hoodie", "astronaut", "physique", "none"];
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

    // Dynamic Skin Culling: Hide bare muscle meshes when wearing covered clothing to permanently eliminate outfit overlaps
    const coveredOutfits = ["suit", "student", "scientist", "hoodie", "astronaut"];
    const isCovered = coveredOutfits.includes(cleanKey);

    // Guaranteed visibility of core character root nodes
    if (this.robotGroup) this.robotGroup.visible = true;
    if (this.headGroup) this.headGroup.visible = true;
    if (this.torsoGroup) this.torsoGroup.visible = true;
    if (this.legsGroup) this.legsGroup.visible = true;

    if (this.torsoSkinGroup) {
      this.torsoSkinGroup.visible = !isCovered;
    }
    // Arms and hands guaranteed 100% visible across all outfits
    [this.leftArm, this.rightArm].forEach((arm) => {
      if (!arm) return;
      if (arm.group) arm.group.visible = true;
      if (arm.deltoidGroup) arm.deltoidGroup.visible = true;
      if (arm.upperSkinGroup) arm.upperSkinGroup.visible = true;
      if (arm.foreSkinGroup) arm.foreSkinGroup.visible = true;
      if (arm.hand) arm.hand.visible = true;
    });
    [this.leftLeg, this.rightLeg].forEach((leg) => {
      if (!leg) return;
      if (leg.hipSkinGroup) leg.hipSkinGroup.visible = !isCovered;
      if (leg.thighSkinGroup) leg.thighSkinGroup.visible = !isCovered;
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
    // If this action is already actively and smoothly executing, do not stutter or re-trigger
    if (this.currentAction === actionName && this.actionTimer < 1.2) {
      return Promise.resolve();
    }
    this.currentAction = actionName;
    this.actionTimer = 0;
    this.actionDuration = duration || (actionName === "dance" ? 12.0 : null);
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
        if (!isSilent && window.AudioEngine) {
          window.AudioEngine.playRobotChirp();
          window.AudioEngine.speak("Hello there!");
        }
      } else if (actionName === "bye") {
        this.setExpression("happy");
        if (!isSilent && window.AudioEngine) {
          window.AudioEngine.playRobotChirp();
          window.AudioEngine.speak("Goodbye!");
        }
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
    return this.doAction("hello", onComplete, 3.2, options);
  }

  bye(onComplete) {
    return this.doAction("bye", onComplete);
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
      window.AudioEngine.speak("Awesome high-five! Let's conquer our study goals!");
    }
    this.setExpression("happy");
  }

  onHifiHit() {
    this.triggerHighFiveClap();
  }

  resetCameraView() {
    this.targetCameraDistance = 5.20;
    this.targetRotationX = 0.06;
    this.targetRotationY = 0;
    this.cameraLookTarget.set(0, -0.05, 0);
  }

  setCameraView(mode) {
    if (mode === "command" || mode === "full") {
      this.targetCameraDistance = 5.20;
      this.targetRotationX = 0.06;
      this.targetRotationY = 0;
      this.cameraLookTarget.set(0, -0.05, 0);
    } else if (mode === "legs") {
      this.targetCameraDistance = 3.2;
      this.targetRotationX = -0.05;
      this.targetRotationY = 0;
      this.cameraLookTarget.set(0, -0.65, 0);
    } else if (mode === "eyes") {
      this.targetCameraDistance = 1.35;
      this.targetRotationX = 0.02;
      this.targetRotationY = 0;
      this.cameraLookTarget.set(0, 0.82, 0.10);
    } else if (mode === "hands") {
      this.targetCameraDistance = 2.4;
      this.targetRotationX = 0.15;
      this.targetRotationY = 0;
      this.cameraLookTarget.set(0, 0.05, 0);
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
      this.leftBrow.rotation.z = -0.16;
      this.rightBrow.rotation.z = 0.16;
      this.leftBrow.position.y = 0.165;
      this.rightBrow.position.y = 0.165;
      if (this.faceLips) this.faceLips.scale.set(1.12, 0.96, 1.0);
      if (this.leftEye) this.leftEye.scale.set(1.0, 0.90, 1.0);
      if (this.rightEye) this.rightEye.scale.set(1.0, 0.90, 1.0);
    } else if (expr === "surprised") {
      this.leftBrow.rotation.z = 0.0;
      this.rightBrow.rotation.z = 0.0;
      this.leftBrow.position.y = 0.180;
      this.rightBrow.position.y = 0.180;
      if (this.faceLips) this.faceLips.scale.set(0.92, 1.10, 1.0);
      if (this.leftEye) this.leftEye.scale.set(1.10, 1.15, 1.0);
      if (this.rightEye) this.rightEye.scale.set(1.10, 1.15, 1.0);
    } else if (expr === "thinking") {
      this.leftBrow.rotation.z = -0.22;
      this.rightBrow.rotation.z = 0.05;
      this.leftBrow.position.y = 0.138;
      this.rightBrow.position.y = 0.155;
      if (this.faceLips) this.faceLips.scale.set(0.96, 0.96, 1.0);
      if (this.leftEye) this.leftEye.scale.set(1.0, 1.0, 1.0);
      if (this.rightEye) this.rightEye.scale.set(1.0, 1.0, 1.0);
    } else {
      // Idle
      this.leftBrow.rotation.z = -0.06;
      this.rightBrow.rotation.z = 0.06;
      this.leftBrow.position.y = 0.145;
      this.rightBrow.position.y = 0.145;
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

    const delta = this.clock.getDelta();
    const time = this.clock.getElapsedTime();

    // 1. Camera Orbit & Zoom Update
    if (this.isOrbiting) {
      this.targetRotationY += delta * 0.45;
    }
    this.updateCameraPosition();

    // 2. Mouse Damping for head IK
    this.mouse.x += (this.mouse.targetX - this.mouse.x) * 0.08;
    this.mouse.y += (this.mouse.targetY - this.mouse.y) * 0.08;

    // 3. Head & Eyes Cursor Tracking with Expressive Kinematics
    if (this.headGroup && !this.isDragging) {
      if (this.expression === "thinking") {
        // Inquisitive head tilt up and to the side with subtle cognitive oscillation
        this.headGroup.rotation.y = this.mouse.x * 0.25 + 0.16;
        this.headGroup.rotation.x = -0.15 + Math.sin(time * 3.0) * 0.03;
        this.headGroup.rotation.z = 0.14;
      } else if (this.expression === "speaking") {
        // Subtle rhythmic conversational head nods synchronized with speech cadence
        this.headGroup.rotation.y = this.mouse.x * 0.45;
        this.headGroup.rotation.x = -this.mouse.y * 0.30 + Math.sin(time * 6.0) * 0.035;
        this.headGroup.rotation.z = Math.sin(time * 3.0) * 0.02;
      } else if (this.expression === "happy") {
        // Cheerful affirmative encouraging head nod
        this.headGroup.rotation.y = this.mouse.x * 0.40;
        this.headGroup.rotation.x = -this.mouse.y * 0.25 + Math.sin(time * 5.0) * 0.04;
        this.headGroup.rotation.z = 0.04;
      } else {
        this.headGroup.rotation.y = this.mouse.x * 0.45;
        this.headGroup.rotation.x = -this.mouse.y * 0.30;
        this.headGroup.rotation.z = 0;
      }

      // Natural human hair micro-dynamics (subtle organic response of front hair locks to movement & breathing)
      if (this.hairQuiff) {
        const hairSway = Math.sin(time * 3.2) * 0.010 + (this.expression === "speaking" ? Math.sin(time * 6.5) * 0.015 : 0);
        this.hairQuiff.rotation.x = hairSway;
        this.hairQuiff.rotation.z = Math.cos(time * 2.8) * 0.006;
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

      // Smooth Natural Eyelid Blinking & Expressive Squinting
      const blinkCycle = (time % 3.8);
      let lidOpen = 0.88; // Natural resting human eyelid drape covering top 15% of iris
      if (blinkCycle < 0.14) {
        const t = blinkCycle / 0.14;
        lidOpen = 0.88 * (1.0 - Math.sin(t * Math.PI));
      }
      if (this.expression === "happy") {
        lidOpen = 0.62; // Warm smiling squint
      } else if (this.expression === "surprised") {
        lidOpen = 1.05; // Wide focused gaze
      }

      const lidAngle = -Math.PI * 0.5 * Math.max(0, Math.min(1.2, lidOpen));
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
      if (this.leftEyeLight) this.leftEyeLight.intensity = 0.35;
      if (this.rightEyeLight) this.rightEyeLight.intensity = 0.35;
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
        // 5a. Active Speech Articulation & Viseme Modulation:
        // Fluid conversational phoneme sequences (open vowels, labials, dentals, lingual consonants)
        const speechFreq = 13.5;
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
      const targetHead = { x: 0.0, y: 0.0, z: 0.0 };
      let leftFingersTarget = Math.sin(time * 2.2) * 0.12 + 0.18;
      let rightFingersTarget = Math.sin(time * 2.2) * 0.12 + 0.18;

      // Inquisitive Contemplative Arm Gestures during Thinking (arms naturally outside body)
      if (this.expression === "thinking" && !this.currentAction) {
        targetLeft.upper = { x: 0.48 + breathe, y: 0.24, z: -0.28 };
        targetLeft.fore = { x: -1.82, y: 0.18, z: 0.08 };
        targetLeft.hand = { x: -0.10, y: 0.38, z: 0.14 };
        leftFingersTarget = 0.32; // gently curled fingers near chin
      } else if (this.expression === "speaking" && !this.currentAction) {
        // Conversational Explaining Gesture during Speech Streaming (gesturing outward from body)
        const talkWave = Math.sin(time * 5.0) * 0.14;
        targetRight.upper = { x: 0.32 + talkWave * 0.4, y: -0.12, z: 0.28 };
        targetRight.fore = { x: -1.45 + talkWave, y: 0.15, z: -0.10 };
        targetRight.hand = { x: 0.12, y: -0.20 + talkWave * 0.8, z: 0.0 };
        rightFingersTarget = 0.08 + Math.abs(talkWave) * 0.25;
      }

      if (this.currentAction === "hello") {
        this.actionTimer += delta;
        // Step-by-Step Smooth Humanoid Welcome (OUTSIDE the body):
        // Phase 1 (0.0s - 0.7s): Right hand raises gracefully up outside the body with smooth ease-in-out
        // Phase 2 (0.7s - 2.5s): Raised hand waves naturally side-to-side outside the body
        // Phase 3 (2.5s - 3.2s): Smooth ease-out descent back to idle posture
        const tTotal = 3.2;
        if (this.actionTimer < 0.7) {
          // Phase 1: Smooth Hermite ease-in-out arm elevation outside the body
          const p = Math.min(1.0, this.actionTimer / 0.7);
          const ease = p * p * (3.0 - 2.0 * p);
          targetRight.upper = {
            x: 0.25 + (0.41 - 0.25) * ease,
            y: -0.22 * ease,
            z: 0.14 + (1.89 - 0.14) * ease
          };
          targetRight.fore = {
            x: -1.05 + (-0.37 - -1.05) * ease,
            y: 0.09 * ease,
            z: 1.79 * ease
          };
          targetRight.hand = {
            x: -0.25 + (0.15 - -0.25) * ease,
            y: -0.40 + (-0.72 - -0.40) * ease,
            z: -0.34 * ease
          };
          rightFingersTarget = -0.02 * ease + 0.18 * (1.0 - ease);
          targetHead.z = 0.08 * ease;
          targetHead.x = -0.04 * ease;
        } else if (this.actionTimer < 2.5) {
          // Phase 2: Open hand waving side-to-side outside right shoulder
          const wavePhase = (this.actionTimer - 0.7) * 6.5;
          const wave = Math.sin(wavePhase) * 0.35;
          targetRight.upper = { x: 0.41, y: -0.22, z: 1.89 };
          targetRight.fore = { x: -0.37, y: 0.09, z: 1.79 + wave * 0.12 };
          targetRight.hand = { x: 0.15, y: -0.72, z: -0.34 + wave };
          rightFingersTarget = -0.02; // Open welcoming hand
          targetHead.z = 0.08 + wave * 0.04;
          targetHead.x = -0.04;
        } else if (this.actionTimer < tTotal) {
          // Phase 3: Smooth Hermite descent back to resting idle stance
          const p = Math.min(1.0, (this.actionTimer - 2.5) / 0.7);
          const ease = p * p * (3.0 - 2.0 * p);
          targetRight.upper = {
            x: 0.41 + (0.25 - 0.41) * ease,
            y: -0.22 + 0.22 * ease,
            z: 1.89 + (0.14 - 1.89) * ease
          };
          targetRight.fore = {
            x: -0.37 + (-1.05 - -0.37) * ease,
            y: 0.09 - 0.09 * ease,
            z: 1.79 * (1.0 - ease)
          };
          targetRight.hand = {
            x: 0.15 + (-0.25 - 0.15) * ease,
            y: -0.72 + (-0.40 - -0.72) * ease,
            z: -0.34 * (1.0 - ease)
          };
          rightFingersTarget = -0.02 * (1.0 - ease) + 0.18 * ease;
          targetHead.z = 0.08 * (1.0 - ease);
          targetHead.x = -0.04 * (1.0 - ease);
        } else {
          this.endAction();
        }

        // Left arm relaxed supportive posture outside body
        targetLeft.upper = { x: 0.15, y: 0.0, z: -0.16 };
        targetLeft.fore = { x: -0.90, y: -0.35, z: 0.0 };
        targetLeft.hand = { x: -0.15, y: -0.25, z: 0.0 };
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
        // Step-by-Step Salute:
        // Step 1 (0.0s - 0.5s): Right arm raises, elbow flaring naturally outward, hand moving to outer right ear
        // Step 2 (0.5s - 2.4s): Holds crisp rigid salute with fingertips touching the right ear on the outside of the cranium
        // Step 3 (2.4s - 3.0s): Snaps hand cleanly down to attention at the side
        if (this.actionTimer < 2.4) {
          // Right arm kinematics: fingertips touch outer right ear helix without clipping into the skull
          targetRight.upper = { x: -0.30, y: -0.05, z: 2.14 };
          targetRight.fore = { x: -2.20, y: -0.15, z: 1.10 };
          targetRight.hand = { x: 0.00, y: 0.15, z: 0.40 }; // fingertips touch right ear directly outside cranium
          rightFingersTarget = 0.0; // Pinned straight fingers touching outer ear

          targetLeft.upper = { x: 0.0, y: 0.0, z: -0.05 }; // Left arm pinned flush to side
          targetLeft.fore = { x: 0.0, y: 0.0, z: 0.0 };
          targetLeft.hand = { x: 0.0, y: 0.0, z: 0.0 };
          leftFingersTarget = 0.0;

          targetHead.x = 0.02;
          targetHead.y = 0.0;
          targetHead.z = 0.0;
        } else {
          // Step 3: Snap cleanly down to attention
          targetRight.upper = { x: 0.0, y: 0.0, z: 0.05 };
          targetRight.fore = { x: 0.0, y: 0.0, z: 0.0 };
          targetRight.hand = { x: 0.0, y: 0.0, z: 0.0 };
          rightFingersTarget = 0.0;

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

      // Smooth Kinematic Rotation Interpolation (Lerp)
      const lerpSpeed = 12.0;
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
