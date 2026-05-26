// app.js - Playground Physics, Keyboard interceptors, Theme routers, and State Managers

// Curated toddler-friendly alphabetical mapping arrays (Non-predictive A-Z cycling)
const ALPHABET_POOL = {
  A: [{ word: "Apple", emoji: "🍎" }, { word: "Airplane", emoji: "✈️" }, { word: "Ant", emoji: "🐜" }, { word: "Astronaut", emoji: "🧑‍🚀" }],
  B: [{ word: "Balloon", emoji: "🎈" }, { word: "Bubble", emoji: "🫧" }, { word: "Bird", emoji: "🐦" }, { word: "Bear", emoji: "🧸" }],
  C: [{ word: "Cat", emoji: "🐱" }, { word: "Cloud", emoji: "☁️" }, { word: "Cookie", emoji: "🍪" }, { word: "Carrot", emoji: "🥕" }],
  D: [{ word: "Dino", emoji: "🦖" }, { word: "Duck", emoji: "🦆" }, { word: "Drum", emoji: "🥁" }, { word: "Dog", emoji: "🐶" }],
  E: [{ word: "Elephant", emoji: "🐘" }, { word: "Earth", emoji: "🌍" }, { word: "Egg", emoji: "🥚" }, { word: "Elf", emoji: "🧝" }],
  F: [{ word: "Fish", emoji: "🐟" }, { word: "Flower", emoji: "🌸" }, { word: "Fox", emoji: "🦊" }, { word: "Frog", emoji: "🐸" }],
  G: [{ word: "Grapes", emoji: "🍇" }, { word: "Guitar", emoji: "🎸" }, { word: "Ghost", emoji: "👻" }, { word: "Gift", emoji: "🎁" }],
  H: [{ word: "House", emoji: "🏠" }, { word: "Heart", emoji: "💖" }, { word: "Hat", emoji: "🎩" }, { word: "Hippo", emoji: "🦛" }],
  I: [{ word: "Ice Cream", emoji: "🍦" }, { word: "Igloo", emoji: "🛖" }, { word: "Insect", emoji: "🐞" }, { word: "Island", emoji: "🏝️" }],
  J: [{ word: "Jellyfish", emoji: "🪼" }, { word: "Juice", emoji: "🧃" }, { word: "Jet", emoji: "🛩️" }, { word: "Jaguar", emoji: "🐆" }],
  K: [{ word: "Kite", emoji: "🪁" }, { word: "Koala", emoji: "🐨" }, { word: "Key", emoji: "🔑" }, { word: "Kangaroo", emoji: "🦘" }],
  L: [{ word: "Lion", emoji: "🦁" }, { word: "Lemon", emoji: "🍋" }, { word: "Leaf", emoji: "🍃" }, { word: "Lollipop", emoji: "🍭" }],
  M: [{ word: "Monkey", emoji: "🐵" }, { word: "Melon", emoji: "🍉" }, { word: "Moon", emoji: "🌙" }, { word: "Mountain", emoji: "🏔️" }],
  N: [{ word: "Nest", emoji: "🪹" }, { word: "Noodle", emoji: "🍜" }, { word: "Nut", emoji: "🥜" }, { word: "Night", emoji: "🌃" }],
  O: [{ word: "Owl", emoji: "🦉" }, { word: "Octopus", emoji: "🐙" }, { word: "Orange", emoji: "🍊" }, { word: "Onion", emoji: "🧅" }],
  P: [{ word: "Penguin", emoji: "🐧" }, { word: "Pig", emoji: "🐷" }, { word: "Pizza", emoji: "🍕" }, { word: "Pandas", emoji: "🐼" }],
  Q: [{ word: "Queen", emoji: "👑" }, { word: "Quilt", emoji: "🧵" }, { word: "Quail", emoji: "🐦" }, { word: "Question", emoji: "❓" }],
  R: [{ word: "Rainbow", emoji: "🌈" }, { word: "Rabbit", emoji: "🐇" }, { word: "Robot", emoji: "🤖" }, { word: "Rocket", emoji: "🚀" }],
  S: [{ word: "Sun", emoji: "☀️" }, { word: "Star", emoji: "⭐" }, { word: "Strawberry", emoji: "🍓" }, { word: "Snake", emoji: "🐍" }],
  T: [{ word: "Train", emoji: "🚂" }, { word: "Tiger", emoji: "🐯" }, { word: "Tree", emoji: "🌳" }, { word: "Turtle", emoji: "🐢" }],
  U: [{ word: "Umbrella", emoji: "☂️" }, { word: "Unicorn", emoji: "🦄" }, { word: "UFO", emoji: "🛸" }, { word: "Ukulele", emoji: "🪕" }],
  V: [{ word: "Violin", emoji: "🎻" }, { word: "Volcano", emoji: "🌋" }, { word: "Van", emoji: "🚐" }, { word: "Veggie", emoji: "🥦" }],
  W: [{ word: "Watermelon", emoji: "🍉" }, { word: "Whale", emoji: "🐳" }, { word: "Wind", emoji: "💨" }, { word: "Worm", emoji: "🪱" }],
  X: [{ word: "Xylophone", emoji: "🪘" }, { word: "X-ray", emoji: "🩻" }, { word: "Xmas Tree", emoji: "🎄" }, { word: "Xenon", emoji: "🧪" }],
  Y: [{ word: "Yacht", emoji: "⛵" }, { word: "Yoyo", emoji: "🪀" }, { word: "Yak", emoji: "🐂" }, { word: "Yam", emoji: "🍠" }],
  Z: [{ word: "Zebra", emoji: "🦓" }, { word: "Zipper", emoji: "🤐" }, { word: "Zoo", emoji: "🦁" }, { word: "Zucchini", emoji: "🥒" }]
};

// Curated lists of multiple bright toddler-friendly toys linked to each number (0-9)
const NUMBERS_POOL = {
  0: ["🎈", "🍩", "🪐", "🌀", "🍪"], // Round objects
  1: ["🦄", "🚀", "🦒", "🌴", "🦖"],
  2: ["🦆", "🍒", "🪿", "🦢", "🍒"], // Pairs
  3: ["⭐", "🍓", "☘️", "🐝", "🔺"],
  4: ["🍀", "🐸", "🐢", "🧩", "🐞"],
  5: ["🖐️", "⭐", "🍎", "🦀", "🐙"],
  6: ["🐜", "🐌", "🍄", "🥑", "🎸"],
  7: ["🌈", "🍦", "⛵", "🎺", "🪄"],
  8: ["🐙", "🎱", "🧸", "🍿", "🍔"],
  9: ["🎈", "🍭", "🍉", "🚁", "👽"]
};
const MYSTERY_POOL = ["🐠", "🦁", "🦖", "🦄", "🌈", "🍦", "🍭", "🍩", "🎨", "👾", "🤖", "🚀", "🪐", "🍿", "🍕"];

// World environment presets
const THEMES = ['underwater', 'jungle', 'space', 'candy', 'disco'];
const PALETTES = {
  underwater: ["#4fc3f7", "#00bcd4", "#00e5ff", "#18ffff", "#e0f7fa"],
  jungle: ["#81c784", "#4caf50", "#2e7d32", "#a18cd1", "#f0fdf4"],
  space: ["#ba68c8", "#ab47bc", "#e040fb", "#3f51b5", "#fae8ff"],
  candy: ["#ff80ab", "#ff4081", "#f50057", "#ffb74d", "#fff5f7"],
  disco: ["#ff007f", "#00f0ff", "#ffbc00", "#9b51e0", "#ffffff"]
};

// Application State
const state = {
  isIdle: true,
  currentTheme: 'underwater',
  inactivityTimer: null,
  activeKeys: new Set(),
  capsLockChaos: false,
  shiftSizeBoost: false,
  continuousSpacebar: false,
  vacuuming: false,
  vacuumCenter: { x: 0, y: 0 },
  
  // Delight features state extensions
  totalPresses: 0,
  slowMoFactor: 1.0,
  cameraZoom: 1.0,
  cameraShakeIntensity: 0,
  lastTapTime: 0,
  tapIntervals: [],
  lastKeyTapped: null,
  keyRepeatCount: 0,
  alternatingArrowState: 0
};

// Strict Entity caps for lag-free performance
const MAX_BALLS = 25;
const MAX_PARTICLES = 180;
const EMOJI_FONT = '"Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji", sans-serif';

let balls = [];
let particles = [];
let ripples = [];
let avatar = null;
let companion = null;
let giantEvent = null;

const canvas = document.getElementById("playground-canvas");
const ctx = canvas.getContext("2d");

function resizeCanvas() {
  const dpr = window.devicePixelRatio || 1;
  canvas.width = window.innerWidth * dpr;
  canvas.height = window.innerHeight * dpr;
  canvas.style.width = `${window.innerWidth}px`;
  canvas.style.height = `${window.innerHeight}px`;
  ctx.scale(dpr, dpr);
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

// ==========================================
// ENTITY HELPERS & CAPS
// ==========================================

function addBall(ball) {
  balls.push(ball);
  if (balls.length > MAX_BALLS) {
    const oldest = balls.shift();
    if (oldest) {
      for (let i = 0; i < 4; i++) {
        addParticle(new Particle(oldest.x, oldest.y, oldest.color));
      }
    }
  }
}

function addParticle(p) {
  particles.push(p);
  if (particles.length > MAX_PARTICLES) {
    particles.shift();
  }
}

function getRandomColor() {
  const pal = PALETTES[state.currentTheme];
  return pal[Math.floor(Math.random() * pal.length)];
}

// ==========================================
// DELIGHT-BASED ENHANCED ENGINE FEATURES
// ==========================================

class TinyCompanion {
  constructor() {
    this.x = window.innerWidth - 120;
    this.y = window.innerHeight - 120;
    this.targetX = this.x;
    this.targetY = this.y;
    this.mood = 'sleep';
    this.size = 75; // Singular, oversized emoji for cute presence
    this.angle = 0;
    this.pulse = 1.0;
    this.emoji = "😴";
    this.zSleepParticles = [];
  }

  update() {
    this.targetX = window.innerWidth - 120;
    this.targetY = window.innerHeight - 120;
    this.x += (this.targetX - this.x) * 0.1;
    this.y += (this.targetY - this.y) * 0.1;

    if (state.isIdle) {
      this.mood = 'sleep';
      this.emoji = "😴";
      this.pulse = 1.0 + Math.sin(Date.now() / 1000) * 0.05;
      this.angle = Math.sin(Date.now() / 2000) * 0.05;

      if (Math.random() < 0.015) {
        this.zSleepParticles.push({
          x: this.x + 10,
          y: this.y - 20,
          size: 12 + Math.random() * 8,
          opacity: 1.0,
          vx: 0.2 + Math.random() * 0.5,
          vy: -0.5 - Math.random() * 0.8
        });
      }
    } else {
      this.zSleepParticles = [];
      const timeSinceLast = Date.now() - state.lastTapTime;
      
      if (timeSinceLast > 5000) {
        this.mood = 'happy';
        this.emoji = "😊";
        this.angle = Math.sin(Date.now() / 400) * 0.1;
        this.pulse = 1.0;
      } else if (state.cameraShakeIntensity > 0 || state.slowMoFactor < 1.0) {
        this.mood = 'gasping';
        this.emoji = "😱"; // Shocked / Gasping in WOW moments!
        this.pulse = 1.35 + Math.sin(Date.now() / 80) * 0.15;
        this.angle = (Math.random() - 0.5) * 0.3;
      } else if (timeSinceLast < 250) {
        this.mood = 'excited';
        this.emoji = "🤩"; // Star-eyed excited on rapid smash!
        this.pulse = 1.25 + Math.sin(Date.now() / 80) * 0.15;
        this.angle = (Math.random() - 0.5) * 0.25;
      } else if (timeSinceLast < 600) {
        this.mood = 'dancing';
        this.emoji = "💃"; // Dancing on medium rhythm
        this.pulse = 1.1 + Math.sin(Date.now() / 150) * 0.1;
        this.angle = Math.sin(Date.now() / 80) * 0.25;
        this.y += Math.sin(Date.now() / 100) * 4;
      } else {
        this.mood = 'happy';
        this.emoji = "😊";
        this.angle = Math.sin(Date.now() / 300) * 0.15;
        this.pulse = 1.0 + Math.sin(Date.now() / 200) * 0.05;
      }
    }

    this.zSleepParticles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.opacity -= 0.01;
    });
    this.zSleepParticles = this.zSleepParticles.filter(p => p.opacity > 0);
  }

  draw() {
    this.zSleepParticles.forEach(p => {
      ctx.save();
      ctx.globalAlpha = p.opacity;
      ctx.fillStyle = "#a5f3fc";
      ctx.font = `${p.size}px ${EMOJI_FONT}`;
      ctx.fillText("💤", p.x, p.y);
      ctx.restore();
    });

    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(this.angle);
    ctx.scale(this.pulse, this.pulse);

    ctx.font = `${this.size}px ${EMOJI_FONT}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(this.emoji, 0, 0);
    ctx.restore();
  }

  triggerTapReaction() {
    this.pulse = 1.5;
    this.angle = (Math.random() - 0.5) * 0.6;
    if (window.Sound) {
      if (this.mood === 'sleep') {
        window.Sound.playCompanionSleep();
      } else {
        window.Sound.playCompanionHappy();
      }
    }
  }
}

companion = new TinyCompanion();

class GiantRainbowWhale {
  constructor() {
    this.x = -350;
    this.y = window.innerHeight * 0.35;
    this.scale = 6.0; // Massive scale (6x size) for radical cinematic impact!
    this.vx = 22; // High velocity to swim across in 1.8 seconds!
    this.vy = 0;
    this.emoji = "🐋";
    this.opacity = 1.0;
  }

  update() {
    this.x += this.vx * state.slowMoFactor;
    this.y += Math.sin(this.x / 120) * 2.5 * state.slowMoFactor;
    
    // High-density sparkling bubble & confetti trails
    if (Math.random() < 0.6) {
      addParticle(new Confetti(this.x, this.y + (Math.random() - 0.5) * 150));
      addParticle(new Particle(this.x, this.y + (Math.random() - 0.5) * 80, getRandomColor()));
    }
  }

  draw() {
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.scale(this.scale, this.scale);
    ctx.globalAlpha = this.opacity;
    ctx.font = `80px ${EMOJI_FONT}`; // Scaled up!
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(this.emoji, 0, 0);
    ctx.restore();
  }
}

// Cinematic controllers
function triggerSlowMo(duration, factor) {
  state.slowMoFactor = factor;
  setTimeout(() => {
    state.slowMoFactor = 1.0;
  }, duration);
}

function triggerCameraZoom(zoom, duration) {
  state.cameraZoom = zoom;
}

function triggerCameraShake(intensity, duration) {
  state.cameraShakeIntensity = intensity;
}

function triggerWhaleFlight() {
  state.giantEventActive = true;
  giantEvent = new GiantRainbowWhale();
  
  // Radically dramatic overlay actions (over in 2 seconds!)
  window.Sound.playFireworksBoom();
  window.Sound.playLaserSweep();
  triggerCameraShake(18, 2000); // Cinematic 2s shake!
  triggerSlowMo(2000, 0.4); // Bullet-time arpeggio crawl!
  ripples.push(new Shockwave(window.innerWidth / 2, window.innerHeight / 2));
  
  // Spawn 20 giant bouncy star emojis falling all over the sky
  for (let i = 0; i < 20; i++) {
    const x = Math.random() * window.innerWidth;
    const y = Math.random() * -300 - 50;
    addBall(new BouncingBall(x, y, "⭐", true));
  }

  setTimeout(() => {
    giantEvent = null;
    state.giantEventActive = false;
  }, 2000);
}

function triggerChaosOrchestra() {
  triggerCameraShake(12, 1000);
  triggerSlowMo(1500, 0.45);
  cycleTheme();
  for (let i = 0; i < 15; i++) {
    addParticle(new Particle(Math.random() * window.innerWidth, window.innerHeight * 0.4, getRandomColor()));
  }
}

// Milestones
function checkMilestones() {
  const count = state.totalPresses;
  
  // Exact deterministic milestones must ALWAYS trigger, bypassing giant event block!
  if (count === 50) {
    state.giantEventActive = true;
    spawnGiantPop("🌟", "🌟 50 PRESSES!!! 🌟");
    window.Sound.playFireworksBoom();
    window.Sound.playLaserSweep();
    for (let i = 0; i < 40; i++) {
      addParticle(new Particle(window.innerWidth / 2, window.innerHeight / 2, getRandomColor()));
    }
    triggerSlowMo(2500, 0.2); // Slower, longer slow-motion arpeggio (highly observable!)
    triggerCameraZoom(1.45, 1200); // Giant 1.45x zoom (highly observable!)
    setTimeout(() => {
      state.giantEventActive = false;
    }, 1800);
    return true;
  } else if (count === 100) {
    state.giantEventActive = true;
    spawnGiantPop("🎈", "🎈 100 PRESSES!!! 🎈");
    window.Sound.playFireworksBoom();
    for (let i = 0; i < 80; i++) {
      addParticle(new Confetti(Math.random() * window.innerWidth, window.innerHeight * 0.3));
    }
    triggerCameraShake(15, 1500); // Highly visible camera shake!
    triggerCameraZoom(1.35, 1000);
    setTimeout(() => {
      state.giantEventActive = false;
    }, 1800);
    return true;
  } else if (count === 250) {
    state.giantEventActive = true;
    spawnGiantPop("🌈", "🌈 250 PRESSES!!! 🌈");
    window.Sound.playLaserSweep();
    window.Sound.playFireworksBoom();
    ripples.push(new Shockwave(window.innerWidth / 2, window.innerHeight / 2));
    triggerCameraZoom(1.5, 2000); // Massive 1.5x zoom!
    triggerSlowMo(3500, 0.1); // Ultra-slow-mo crawl!
    triggerCameraShake(18, 2000);
    setTimeout(() => {
      state.giantEventActive = false;
    }, 2000);
    return true;
  }

  // If a giant event is already active, we don't trigger new random ones
  if (state.giantEventActive) return false;

  // Trigger Whale Flight every 150 presses (Highly observable!)
  if (count > 0 && count % 150 === 0) {
    spawnGiantPop("🐋", `🌟 ${count} PRESSES!!! 🌟`);
    triggerWhaleFlight();
    return true;
  }

  // Also random 1-in-80 chance to trigger the massive Whale Flight for high observability!
  if (count > 0 && Math.random() < 0.012) {
    spawnGiantPop("🐋", ""); // Removed "SURPRISE CELEBRATION" - whale is surprise enough!
    triggerWhaleFlight();
    return true;
  }

  return false;
}

// Combos
function detectCombos(key, e) {
  const now = Date.now();
  const timeSinceLast = state.lastTapTime ? now - state.lastTapTime : 300;
  
  if (state.lastKeyTapped === key) {
    if (timeSinceLast < 350) {
      state.keyRepeatCount++;
      if (state.keyRepeatCount === 5) {
        spawnGiantPop("🦖", "DINO INVASION!");
        window.Sound.playLaserSweep();
        for (let i = 0; i < 6; i++) {
          const x = (i + 1) * (window.innerWidth / 7);
          addBall(new BouncingBall(x, window.innerHeight * 0.4, "🦖", true));
        }
        state.keyRepeatCount = 0;
      }
    } else {
      state.keyRepeatCount = 1;
    }
  } else {
    state.lastKeyTapped = key;
    state.keyRepeatCount = 1;
  }

  if (["ARROWLEFT", "ARROWRIGHT", "ARROWUP", "ARROWDOWN"].includes(key)) {
    state.alternatingArrowState++;
    if (state.alternatingArrowState >= 6) {
      spawnGiantPop("🚀", "JET STREAM!");
      window.Sound.playLaserSweep();
      for (let i = 0; i < 5; i++) {
        const b = new BouncingBall(0, window.innerHeight * (0.2 + i * 0.15), "⭐", true);
        b.vx = 22;
        b.vy = -3;
        addBall(b);
      }
      state.alternatingArrowState = 0;
    }
  } else {
    state.alternatingArrowState = 0;
  }

  state.tapIntervals.push(timeSinceLast);
  if (state.tapIntervals.length > 8) state.tapIntervals.shift();
  if (state.tapIntervals.length === 8) {
    const avgInterval = state.tapIntervals.reduce((a, b) => a + b, 0) / 8;
    if (avgInterval < 180) {
      triggerChaosOrchestra();
      state.tapIntervals = [];
    }
  }
}

// ==========================================
// PHYSICS ENGINE ENTITIES
// ==========================================

class BouncingBall {
  constructor(x, y, char, isEmoji = false) {
    this.x = x;
    this.y = y;
    this.char = char;
    this.isEmoji = isEmoji;
    
    // Physics
    this.radius = isEmoji ? 42 : 32 + Math.random() * 15;
    this.vx = (Math.random() - 0.5) * 14;
    this.vy = -6 - Math.random() * 12;
    this.bounce = 0.82;
    this.friction = 0.99;
    this.color = getRandomColor();
    this.rotation = Math.random() * Math.PI * 2;
    this.rotationSpeed = (Math.random() - 0.5) * 0.08;
    this.opacity = 1;
    this.life = 1.0;
    this.decay = 0.0012 + Math.random() * 0.001;
    this.scale = state.shiftSizeBoost ? 2.5 : 1.0;
  }

  update() {
    if (state.vacuuming) {
      // Pull to vacuum monster coordinates
      const dx = state.vacuumCenter.x - this.x;
      const dy = state.vacuumCenter.y - this.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist > 15) {
        this.vx += (dx / dist) * 1.8;
        this.vy += (dy / dist) * 1.8;
        this.vx *= 0.82;
        this.vy *= 0.82;
      } else {
        this.opacity -= 0.15;
        this.scale *= 0.8;
      }
    } else {
      const g = (state.capsLockChaos ? 0.95 : 0.42);
      this.vy += g * state.slowMoFactor;
      this.vx *= this.friction;
      this.vy *= this.friction;
    }

    this.x += this.vx * state.slowMoFactor;
    this.y += this.vy * state.slowMoFactor;
    this.rotation += this.rotationSpeed * state.slowMoFactor;

    // Boundary Collisions with dampening rest thresholds to prevent micro-bounce jitter
    const rEff = this.radius * this.scale;
    const floor = window.innerHeight - rEff;
    if (this.y >= floor) {
      this.y = floor;
      if (Math.abs(this.vy) < 1.8) {
        this.vy = 0; // Settled rolling state
        this.rotationSpeed *= 0.9;
        this.vx *= 0.92; // Dynamic ground friction
      } else {
        this.vy = -this.vy * this.bounce;
        this.vx *= 0.96;
        if (!state.vacuuming) {
          window.Sound.playBubblePop();
        }
      }
    }

    if (this.y < rEff) {
      this.y = rEff;
      this.vy = -this.vy * this.bounce;
    }

    const right = window.innerWidth - rEff;
    if (this.x >= right) {
      this.x = right;
      this.vx = -this.vx * this.bounce;
    }
    if (this.x <= rEff) {
      this.x = rEff;
      this.vx = -this.vx * this.bounce;
    }

    if (!state.vacuuming) {
      this.life -= this.decay * state.slowMoFactor;
      if (this.life < 0.25) {
        this.opacity = this.life / 0.25;
      }
    }
  }

  draw() {
    ctx.save();
    ctx.translate(Math.round(this.x), Math.round(this.y));
    ctx.rotate(this.rotation);
    ctx.globalAlpha = this.opacity;

    const r = this.radius * this.scale;

    if (this.isEmoji) {
      ctx.font = `${r * 1.4}px ${EMOJI_FONT}`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(this.char, 0, 0);
      
      // Draw googly eyes on emojis in chaos mode!
      if (state.capsLockChaos) {
        drawGooglyEyes(r * 0.7, this.vx, this.vy);
      }
    } else {
      // 3D Toddler Ball Gradient
      const grad = ctx.createRadialGradient(-r/3, -r/3, r/8, 0, 0, r);
      grad.addColorStop(0, '#ffffff');
      grad.addColorStop(0.2, this.color);
      grad.addColorStop(1, adjustColorBrightness(this.color, -55));

      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();

      // Soft glaze accent
      ctx.beginPath();
      ctx.arc(-r/2.2, -r/2.2, r/5, 0, Math.PI*2);
      ctx.fillStyle = "rgba(255, 255, 255, 0.4)";
      ctx.fill();

      // Googly Eyes
      drawGooglyEyes(r, this.vx, this.vy);
    }

    ctx.restore();
  }
}

// Googly eyes renderer
function drawGooglyEyes(r, vx, vy) {
  const spacing = r * 0.35;
  const eyeRadius = r * 0.24;
  const pupilRadius = r * 0.1;

  ctx.lineWidth = 2.0;

  // Left Eye
  ctx.beginPath();
  ctx.arc(-spacing, -r*0.1, eyeRadius, 0, Math.PI*2);
  ctx.fillStyle = "#ffffff";
  ctx.fill();
  ctx.strokeStyle = "#000";
  ctx.stroke();

  // Right Eye
  ctx.beginPath();
  ctx.arc(spacing, -r*0.1, eyeRadius, 0, Math.PI*2);
  ctx.fillStyle = "#ffffff";
  ctx.fill();
  ctx.stroke();

  // Pupil float
  const px = Math.max(-eyeRadius+pupilRadius, Math.min(eyeRadius-pupilRadius, vx * 0.7));
  const py = Math.max(-eyeRadius+pupilRadius, Math.min(eyeRadius-pupilRadius, vy * 0.7));

  ctx.beginPath();
  ctx.arc(-spacing + px, -r*0.1 + py, pupilRadius, 0, Math.PI*2);
  ctx.arc(spacing + px, -r*0.1 + py, pupilRadius, 0, Math.PI*2);
  ctx.fillStyle = "#000";
  ctx.fill();
}

// Sparkle Particle
class Particle {
  constructor(x, y, color) {
    this.x = x;
    this.y = y;
    this.color = color;
    this.radius = 3 + Math.random() * 5;
    const ang = Math.random() * Math.PI * 2;
    const speed = 2 + Math.random() * 9;
    this.vx = Math.cos(ang) * speed;
    this.vy = Math.sin(ang) * speed;
    this.opacity = 1.0;
    this.decay = 0.015 + Math.random() * 0.018;
    this.gravity = 0.12;
  }

  update() {
    this.vy += this.gravity * state.slowMoFactor;
    this.x += this.vx * state.slowMoFactor;
    this.y += this.vy * state.slowMoFactor;
    this.opacity -= this.decay * state.slowMoFactor;
  }

  draw() {
    ctx.save();
    ctx.globalAlpha = Math.max(0, this.opacity);
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.arc(Math.round(this.x), Math.round(this.y), this.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

// Confetti particle
class Confetti {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.radius = 4 + Math.random() * 5;
    this.vx = (Math.random() - 0.5) * 10;
    this.vy = -3 - Math.random() * 10;
    this.color = getRandomColor();
    this.opacity = 1;
    this.rot = Math.random() * 360;
    this.rotSpeed = (Math.random() - 0.5) * 10;
    this.decay = 0.01 + Math.random() * 0.015;
  }

  update() {
    this.vy += 0.22 * state.slowMoFactor;
    this.x += this.vx * state.slowMoFactor;
    this.y += this.vy * state.slowMoFactor;
    this.rot += this.rotSpeed * state.slowMoFactor;
    this.opacity -= this.decay * state.slowMoFactor;
  }

  draw() {
    ctx.save();
    ctx.translate(Math.round(this.x), Math.round(this.y));
    ctx.rotate(this.rot * Math.PI / 180);
    ctx.globalAlpha = Math.max(0, this.opacity);
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.rect(-this.radius, -this.radius, this.radius*2, this.radius);
    ctx.fill();
    ctx.restore();
  }
}

// Ripples and shockwaves
class Shockwave {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.radius = 0;
    this.maxRadius = Math.max(window.innerWidth, window.innerHeight) * 0.65;
    this.opacity = 0.8;
    this.color = getRandomColor();
  }

  update() {
    this.radius += 16;
    this.opacity -= 0.024;
  }

  draw() {
    ctx.save();
    ctx.globalAlpha = Math.max(0, this.opacity);
    ctx.strokeStyle = this.color;
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }
}

// Drifting Idle creatures
class DriftingCreature {
  constructor() {
    this.x = -80;
    this.y = Math.random() * window.innerHeight;
    this.emoji = ["🐳", "🐠", "🦀", "🐬", "🐢", "🎈", "☁️", "🦖", "🦄", "⭐"][Math.floor(Math.random() * 10)];
    this.vx = 0.8 + Math.random() * 1.5;
    this.vy = (Math.random() - 0.5) * 0.5;
    this.rot = Math.random() * Math.PI;
    this.rotSpeed = (Math.random() - 0.5) * 0.01;
    this.scale = 0.8 + Math.random() * 0.5;
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;
    this.rot += this.rotSpeed;
  }

  draw() {
    ctx.save();
    ctx.translate(Math.round(this.x), Math.round(this.y));
    ctx.rotate(this.rot);
    ctx.scale(this.scale, this.scale);
    ctx.globalAlpha = 0.28;
    ctx.font = `80px ${EMOJI_FONT}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(this.emoji, 0, 0);
    ctx.restore();
  }
}

// Arrow Avatar (spaceship / animal)
class ArrowAvatar {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.emoji = "🛸";
    this.vx = 0;
    this.vy = 0;
    this.scale = 0;
    this.targetScale = 1.0;
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;
    this.vx *= 0.9;
    this.vy *= 0.9;

    this.x = Math.max(60, Math.min(window.innerWidth - 60, this.x));
    this.y = Math.max(60, Math.min(window.innerHeight - 60, this.y));

    if (this.scale < this.targetScale) {
      this.scale += 0.08;
    }

    // Leave colorful particle tracks
    if (Math.abs(this.vx) > 1 || Math.abs(this.vy) > 1) {
      addParticle(new Particle(this.x, this.y, getRandomColor()));
    }
  }

  draw() {
    ctx.save();
    ctx.translate(Math.round(this.x), Math.round(this.y));
    ctx.scale(this.scale, this.scale);
    ctx.font = `80px ${EMOJI_FONT}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(this.emoji, 0, 0);
    ctx.restore();
  }
}

// ==========================================
// 3D BRIGHTNESS ADJ HELPER
// ==========================================

function adjustColorBrightness(hex, percent) {
  let R = parseInt(hex.substring(1, 3), 16);
  let G = parseInt(hex.substring(3, 5), 16);
  let B = parseInt(hex.substring(5, 7), 16);

  R = parseInt(R * (100 + percent) / 100);
  G = parseInt(G * (100 + percent) / 100);
  B = parseInt(B * (100 + percent) / 100);

  R = Math.max(0, Math.min(255, R));
  G = Math.max(0, Math.min(255, G));
  B = Math.max(0, Math.min(255, B));

  const rHex = R.toString(16).padStart(2, '0');
  const gHex = G.toString(16).padStart(2, '0');
  const bHex = B.toString(16).padStart(2, '0');

  return `#${rHex}${gHex}${bHex}`;
}

// ==========================================
// PLAYGROUND LOGIC & THEMES
// ==========================================

function cycleTheme(specificTheme = null) {
  if (specificTheme) {
    state.currentTheme = specificTheme;
  } else {
    const nextIdx = (THEMES.indexOf(state.currentTheme) + 1) % THEMES.length;
    state.currentTheme = THEMES[nextIdx];
  }

  // Update DOM roots
  const root = document.documentElement;
  root.style.setProperty('--bg-current', `var(--${state.currentTheme}-bg)`);
  root.style.setProperty('--glow-current', `var(--${state.currentTheme}-glow)`);
  root.style.setProperty('--text-current', `var(--${state.currentTheme}-text)`);
  root.style.setProperty('--card-current', `var(--${state.currentTheme}-card)`);

  // Environmental shockwave ripple
  ripples.push(new Shockwave(window.innerWidth / 2, window.innerHeight / 2));
  window.Sound.playLaserSweep();
  window.Sound.startAmbientLoop(state.currentTheme);

  // Throw existing balls in chaotic directions
  balls.forEach(b => {
    b.vx = (Math.random() - 0.5) * 35;
    b.vy = -18 - Math.random() * 15;
  });
}

// Spawns wiggling giant elements
function spawnGiantPop(emoji, word) {
  const container = document.getElementById("chaos-layer");
  container.innerHTML = ""; // Single active giant pop card

  const card = document.createElement("div");
  card.className = "pop-card";

  const emojiSpan = document.createElement("span");
  emojiSpan.className = "pop-emoji";
  emojiSpan.innerText = emoji;
  card.appendChild(emojiSpan);

  if (word) {
    const wordSpan = document.createElement("span");
    wordSpan.className = "pop-text";
    
    // Random color gradient class
    const colIdx = Math.floor(Math.random() * 8);
    wordSpan.classList.add(`text-color-${colIdx}`);
    wordSpan.innerText = word;
    card.appendChild(wordSpan);
  }

  container.appendChild(card);

  setTimeout(() => {
    if (card.parentNode === container) {
      card.style.opacity = 0;
      setTimeout(() => card.remove(), 250);
    }
  }, 1600);
}

// Start Idle Mode
function enterIdleMode() {
  state.isIdle = true;
  document.getElementById("idle-overlay").classList.remove("fade-out");
  balls = [];
  particles = [];
  avatar = null;
  state.capsLockChaos = false;
  state.shiftSizeBoost = false;
  state.continuousSpacebar = false;
  state.vacuuming = false;
  state.activeKeys.clear();
  
  // Reset delight features state
  state.totalPresses = 0;
  state.slowMoFactor = 1.0;
  state.cameraZoom = 1.0;
  state.cameraShakeIntensity = 0;
  state.lastKeyTapped = null;
  state.keyRepeatCount = 0;
  state.alternatingArrowState = 0;
  state.tapIntervals = [];
  giantEvent = null;
  
  if (companion) {
    companion.mood = 'sleep';
  }

  window.Sound.stopVacuumHum();
  document.body.classList.remove("chaos-screen-shake");
  
  // Start chimes
  window.Sound.startAmbientLoop(state.currentTheme);
}

// Exit Idle Mode
function exitIdleMode() {
  if (!state.isIdle) return;
  state.isIdle = false;
  document.getElementById("idle-overlay").classList.add("fade-out");
  window.Sound.init(); // Bypasses browser audio lock
  window.Sound.playLaserSweep();
  
  if (companion) {
    companion.triggerTapReaction();
  }

  // Spawn friendly balloon
  addBall(new BouncingBall(window.innerWidth / 2, window.innerHeight * 0.4, "🎈", true));
}

// Safe recovery countdown
function resetInactivityTimer() {
  clearTimeout(state.inactivityTimer);
  if (!state.isIdle) {
    state.inactivityTimer = setTimeout(() => {
      enterIdleMode();
    }, 20000); // 20 seconds of zero taps returns to Idle Mode
  }
}

// ==========================================
// KEYBOARD & GESTURE EVENT HANDLERS
// ==========================================

// Click or Touch triggers Exit Idle Mode immediately
window.addEventListener("click", () => {
  if (state.isIdle) {
    exitIdleMode();
  }
  resetInactivityTimer();
});

window.addEventListener("keydown", (e) => {
  // Safe lockup preventer
  if (!e.key) return;

  // Overriding repeats ensures toddler gets discrete tap visuals per physical hit
  if (e.repeat && e.key !== " ") return; 

  const key = e.key.toUpperCase();

  // Auto exit Idle Attractor on any keypress
  if (state.isIdle) {
    exitIdleMode();
    resetInactivityTimer();
    // Continue processing the key tap immediately so it is 100% responsive
  } else {
    resetInactivityTimer();
  }

  state.activeKeys.add(e.key);

  // Delight triggers
  state.totalPresses++;
  if (companion) {
    companion.triggerTapReaction();
  }
  detectCombos(key, e);
  const isMilestone = checkMilestones();
  state.lastTapTime = Date.now();

  // Safe navigation/scrolling blocks
  if (["BACKSPACE", " ", "ARROWUP", "ARROWDOWN", "ARROWLEFT", "ARROWRIGHT", "TAB"].includes(key)) {
    e.preventDefault();
  }

  // Freeze typing temporarily during active Giant Events or Milestones to let the toddler enjoy the cinema!
  if (state.giantEventActive || isMilestone) {
    return;
  }

  // Escape - Force Exit to Idle immediately
  if (e.key === "Escape") {
    enterIdleMode();
    return;
  }

  // Shift - Giant Boost Mode
  if (e.key === "Shift") {
    state.shiftSizeBoost = true;
    window.Sound.playLaserSweep();
    balls.forEach(b => {
      b.scale = 2.5;
    });
    // Particle burst
    for (let i = 0; i < 20; i++) {
      addParticle(new Particle(window.innerWidth/2, window.innerHeight/2, getRandomColor()));
    }
    return;
  }

  // Caps Lock - Extreme Chaos Mode (Increases gravity and spawns sparkles)
  if (e.key === "CapsLock") {
    state.capsLockChaos = !state.capsLockChaos;
    window.Sound.playLaserSweep();
    if (state.capsLockChaos) {
      // Cycle theme fast & spawn sparkles
      cycleTheme();
      for (let i = 0; i < 15; i++) {
        addParticle(new Particle(window.innerWidth / 2, window.innerHeight / 2, getRandomColor()));
      }
    }
    return;
  }

  // Spacebar confetti holds / tap shockwaves
  if (e.key === " ") {
    state.continuousSpacebar = true;
    triggerSpacebarConfetti();
    return;
  }

  // Enter Celebration Mode
  if (e.key === "Enter") {
    triggerCelebration();
    return;
  }

  // Backspace - Instant Vapo-Blast Dissolve
  if (e.key === "Backspace" || e.key === "Delete") {
    window.Sound.playFireworksBoom();
    
    // Dissolve every ball into an explosion of matching color particles
    balls.forEach(b => {
      for (let i = 0; i < 15; i++) {
        addParticle(new Particle(b.x, b.y, b.color || getRandomColor()));
      }
    });
    
    // Trigger a spectacular central visual "Boom" fireworks particle explosion
    for (let i = 0; i < 40; i++) {
      addParticle(new Particle(window.innerWidth / 2, window.innerHeight / 2, getRandomColor()));
    }
    
    // Clear active balls and avatars instantly
    balls = [];
    avatar = null;
    
    // Trigger screen-wide visual shockwave blast
    ripples.push(new Shockwave(window.innerWidth / 2, window.innerHeight / 2));
    
    // On tapping backspace, remove all words, just the animation remains
    document.getElementById("chaos-layer").innerHTML = "";
    return;
  }

  // Tab - Environment Cycle
  if (e.key === "Tab") {
    cycleTheme();
    return;
  }

  // Controllable Avatar moves (Arrow Keys)
  if (["ARROWUP", "ARROWDOWN", "ARROWLEFT", "ARROWRIGHT"].includes(key)) {
    if (!avatar) {
      avatar = new ArrowAvatar(window.innerWidth / 2, window.innerHeight / 2);
    }
    
    // Slide sound sweep
    window.Sound.playSlideWhistle();

    let dx = 0; let dy = 0;
    if (key === "ARROWUP") dy = -30;
    if (key === "ARROWDOWN") dy = 30;
    if (key === "ARROWLEFT") dx = -30;
    if (key === "ARROWRIGHT") dx = 30;
    
    avatar.vx = dx;
    avatar.vy = dy;
    return;
  }

  // Standard Alphabet (A-Z) spawner
  if (/^[A-Z]$/.test(key)) {
    const pool = ALPHABET_POOL[key];
    // Dynamic non-predictive choice (never same visual twice)
    let lastChoiceIdx = e.key.charCodeAt(0) % pool.length;
    let index = (lastChoiceIdx + Math.floor(Math.random() * (pool.length - 1) + 1)) % pool.length;
    const item = pool[index];

    // Trigger toy musical notes
    const synthIndex = key.charCodeAt(0) - 65;
    window.Sound.playXylophone(synthIndex);
    
    spawnGiantPop(item.emoji, item.word);

    // Spawn 6 high-performance general colorful confetti particles instead of wiggling background emojis!
    for (let i = 0; i < 6; i++) {
      const x = Math.random() * window.innerWidth;
      const y = window.innerHeight * 0.35 + (Math.random() - 0.5) * 40;
      addParticle(new Confetti(x, y));
    }
    return;
  }

  // Standard Numbers (0-9) quantity spawner
  if (/^[0-9]$/.test(key)) {
    const num = parseInt(key);
    window.Sound.playBubblePop();
    const spawnCount = num === 0 ? 10 : num;

    // Pick a completely random object linked to this specific number from the pool
    const pool = NUMBERS_POOL[num];
    const toy = pool[Math.floor(Math.random() * pool.length)];
    
    spawnGiantPop(toy, ""); // Empty string avoids visual text popup labels

    for (let i = 0; i < spawnCount; i++) {
      const x = Math.random() * (window.innerWidth - 120) + 60;
      const y = Math.random() * (window.innerHeight * 0.3) + 60;
      addBall(new BouncingBall(x, y, toy, true));
    }
    return;
  }

  // Fallback for symbols/other keys - MYSTERY spawner
  if (e.key.length === 1) {
    const synthIndex = Math.floor(Math.random() * 12);
    window.Sound.playXylophone(synthIndex);

    const itemEmoji = MYSTERY_POOL[Math.floor(Math.random() * MYSTERY_POOL.length)];
    spawnGiantPop(itemEmoji, "Surprise! ✨");

    // Spawn 2 balls
    for (let i = 0; i < 2; i++) {
      const x = Math.random() * (window.innerWidth - 120) + 60;
      const y = window.innerHeight * 0.4;
      addBall(new BouncingBall(x, y, itemEmoji, true));
    }
  }
});

window.addEventListener("keyup", (e) => {
  state.activeKeys.delete(e.key);

  if (e.key === "Shift") {
    state.shiftSizeBoost = false;
    balls.forEach(b => {
      b.scale = 1.0;
    });
  }
  if (e.key === " ") {
    state.continuousSpacebar = false;
  }
});

// Spacebar confetti particle logic
let lastShockwaveTime = 0;
function triggerSpacebarConfetti() {
  if (!state.continuousSpacebar) return;
  
  window.Sound.playBubblePop();
  
  const now = Date.now();
  if (now - lastShockwaveTime > 300) {
    ripples.push(new Shockwave(window.innerWidth / 2, window.innerHeight / 2));
    lastShockwaveTime = now;
  }
  
  const intensity = state.activeKeys.has(" ") ? 12 : 5;
  for (let i = 0; i < intensity; i++) {
    const x = Math.random() * window.innerWidth;
    addParticle(new Confetti(x, window.innerHeight * 0.4));
  }
}

// Enter Key Celebration mode
function triggerCelebration() {
  window.Sound.playFireworksBoom();
  
  // Full-screen confetti flash
  for (let i = 0; i < 35; i++) {
    const x = Math.random() * window.innerWidth;
    addParticle(new Confetti(x, window.innerHeight * 0.2));
  }

  // Dancing cartoon emojis spawner
  const dancers = ["🐼", "🦖", "🐙", "🦁", "🧸"];
  dancers.forEach((dancer, idx) => {
    const x = (idx + 1) * (window.innerWidth / 6);
    addBall(new BouncingBall(x, window.innerHeight * 0.5, dancer, true));
  });

  spawnGiantPop("🎉", "Yay");
}

// Auto recovery on fullscreen exits or window blur
window.addEventListener("blur", enterIdleMode);
document.addEventListener("fullscreenchange", () => {
  if (!document.fullscreenElement) {
    enterIdleMode();
  }
});

// ==========================================
// RENDER TICK & DRIFT ELEMENTS
// ==========================================

let idleCreatures = [];
// Spawn slow creatures for Attractor mode
setInterval(() => {
  if (state.isIdle && idleCreatures.length < 5) {
    idleCreatures.push(new DriftingCreature());
  }
}, 3500);

function gameLoop() {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

  // Apply Camera Shake & Camera Zoom
  ctx.save();
  if (state.cameraZoom !== 1.0) {
    ctx.translate(window.innerWidth / 2, window.innerHeight / 2);
    ctx.scale(state.cameraZoom, state.cameraZoom);
    ctx.translate(-window.innerWidth / 2, -window.innerHeight / 2);
    
    // Smoothly zoom back to 1.0
    state.cameraZoom += (1.0 - state.cameraZoom) * 0.08;
  }
  if (state.cameraShakeIntensity > 0) {
    const dx = (Math.random() - 0.5) * state.cameraShakeIntensity;
    const dy = (Math.random() - 0.5) * state.cameraShakeIntensity;
    ctx.translate(dx, dy);
    
    // Decay shake
    state.cameraShakeIntensity *= 0.92;
    if (state.cameraShakeIntensity < 0.1) state.cameraShakeIntensity = 0;
  }

  if (state.isIdle) {
    // Render slow attractor drifting creatures
    idleCreatures.forEach(c => c.update());
    idleCreatures = idleCreatures.filter(c => c.x < window.innerWidth + 90);
    idleCreatures.forEach(c => c.draw());
  } else {
    // Render Playground elements
    
    // Ripples
    ripples.forEach(r => r.update());
    ripples = ripples.filter(r => r.opacity > 0);
    ripples.forEach(r => r.draw());

    // Bouncing Balls
    balls.forEach(b => b.update());
    balls = balls.filter(b => b.opacity > 0 && b.life > 0);
    balls.forEach(b => b.draw());

    // Interactive particles
    particles.forEach(p => p.update());
    particles = particles.filter(p => p.opacity > 0);
    particles.forEach(p => p.draw());

    // Spacebar confetti continuous spawn
    if (state.continuousSpacebar && Math.random() < 0.25) {
      triggerSpacebarConfetti();
    }

    // Avatar arrow
    if (avatar) {
      avatar.update();
      avatar.draw();
    }

    // Rare Giant Event (Whale Flight)
    if (giantEvent) {
      giantEvent.update();
      giantEvent.draw();
    }
  }

  // Draw Companion always (so it can float/sleep/react smoothly)
  if (companion) {
    companion.update();
    companion.draw();
  }

  ctx.restore();

  requestAnimationFrame(gameLoop);
}

// Attractor screen click triggers
document.getElementById("attractor-trigger").addEventListener("click", (e) => {
  e.stopPropagation();
  exitIdleMode();
  resetInactivityTimer();
});

// Launch loop
enterIdleMode();
gameLoop();
