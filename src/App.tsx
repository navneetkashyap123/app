import React, { useState, useEffect, useRef, useCallback, useMemo } from "react";

/* =========================================================================
   CUSTOMIZABLE STORYBOOK CONFIGURATION
   Edit these messages, photos, and captions anytime to personalize Saakshi's world!
   ========================================================================= */

const DEFAULT_LOVE_LETTER = `Dear Saakshi,

I wanted to make you something that isn't just another message on your screen.
So I made you a little world.
A place where flowers bloom when you touch them, stars wait for you to discover them, and little surprises hide around every corner.
Because sometimes, the sweetest things deserve their own little universe.
And this one has your name written all over it.

With love,
Someone who thinks you're incredibly special.`;

const GARDEN_FLOWERS = [
  {
    id: "flower-tulip",
    name: "Strawberry Tulip",
    type: "tulip",
    color: "#F6A6B5",
    stemHeight: 92,
    x: "16%",
    y: "58%",
    note: "You make ordinary days feel like a sunlit meadow.",
  },
  {
    id: "flower-daisy",
    name: "Buttercup Daisy",
    type: "daisy",
    color: "#FFE6A1",
    stemHeight: 74,
    x: "36%",
    y: "66%",
    note: "Your laugh is the kind of sound that chases rainclouds away.",
  },
  {
    id: "flower-lavender",
    name: "Dreamy Lavender",
    type: "lavender",
    color: "#D9CCF2",
    stemHeight: 105,
    x: "56%",
    y: "56%",
    note: "Even in quiet moments, you bring the softest warmth.",
  },
  {
    id: "flower-blossom",
    name: "Peach Blossom",
    type: "blossom",
    color: "#F9B8C4",
    stemHeight: 82,
    x: "76%",
    y: "64%",
    note: "Every little corner of this world is brighter with you in it.",
  },
  {
    id: "flower-clover",
    name: "Lucky Clover",
    type: "clover",
    color: "#B9D0AE",
    stemHeight: 60,
    x: "88%",
    y: "76%",
    note: "Finding someone like you feels like discovering a four-leaf clover.",
  },
];

const CONSTELLATIONS = [
  {
    id: "const-crown",
    name: "Saakshi's Crown",
    starRewardId: "star-const-crown",
    message: "Because you carry a quiet magic everywhere you go.",
    stars: [
      { id: "c1", x: 14, y: 34 },
      { id: "c2", x: 22, y: 20 },
      { id: "c3", x: 30, y: 30 },
      { id: "c4", x: 38, y: 18 },
      { id: "c5", x: 44, y: 34 },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 0],
    ],
  },
  {
    id: "const-heart",
    name: "The Little Heart",
    starRewardId: "star-const-heart",
    message: "A tiny reminder that you are thought of warmly, always.",
    stars: [
      { id: "h1", x: 64, y: 28 },
      { id: "h2", x: 58, y: 20 },
      { id: "h3", x: 53, y: 27 },
      { id: "h4", x: 64, y: 40 },
      { id: "h5", x: 75, y: 27 },
      { id: "h6", x: 70, y: 20 },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 5],
      [5, 0],
    ],
  },
  {
    id: "const-cup",
    name: "Cozy Tea Cup",
    starRewardId: "star-const-cup",
    message: "For late-night talks, warm mugs, and cozy starry skies.",
    stars: [
      { id: "t1", x: 34, y: 58 },
      { id: "t2", x: 38, y: 70 },
      { id: "t3", x: 52, y: 70 },
      { id: "t4", x: 56, y: 58 },
      { id: "t5", x: 61, y: 61 },
      { id: "t6", x: 59, y: 66 },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 0],
      [3, 4],
      [4, 5],
      [5, 2],
    ],
  },
];

const DEFAULT_MEMORIES = [
  {
    id: "mem-1",
    title: "Golden Hour Daydream",
    date: "Chapter I",
    caption: "The kind of warm afternoon that feels like a soft song.",
    note: "Replace this illustrated frame with your favorite photo of Saakshi or a special moment!",
    tapeColor: "#F6A6B5",
    tilt: "-3deg",
    theme: "sunset",
    imageUrl: "",
  },
  {
    id: "mem-2",
    title: "Rainy Window Tea",
    date: "Chapter II",
    caption: "Cozy corners, warm mugs, and endless little stories.",
    note: "Some memories feel like holding a warm ceramic cup while it rains outside.",
    tapeColor: "#B9D0AE",
    tilt: "2.5deg",
    theme: "rain",
    imageUrl: "",
  },
  {
    id: "mem-3",
    title: "Starlight Picnic",
    date: "Chapter III",
    caption: "Looking up at the same sky, wishing on the brightest dots.",
    note: "You can click 'Edit Memory' below to add your own photo link and handwritten note.",
    tapeColor: "#D9CCF2",
    tilt: "-2deg",
    theme: "stars",
    imageUrl: "",
  },
  {
    id: "mem-4",
    title: "Wildflower Smile",
    date: "Chapter IV",
    caption: "Little moments that quietly become favorite memories.",
    note: "Here is to a hundred more sweet chapters yet to be written.",
    tapeColor: "#FFE6A1",
    tilt: "3deg",
    theme: "flowers",
    imageUrl: "",
  },
];

const ROOMS = [
  { id: "garden", label: "Garden", icon: "flower" },
  { id: "observatory", label: "Sky", icon: "moon" },
  { id: "memories", label: "Memories", icon: "polaroid" },
  { id: "cafe", label: "Café", icon: "cup" },
  { id: "secret", label: "Secret", icon: "key" },
  { id: "letter", label: "Letter", icon: "mail" },
];

const TOTAL_STARS = 12;

/* =========================================================================
   WEB AUDIO API CUTE SOUND ENGINE
   No external audio files needed — crisp, gentle synthesized chimes!
   ========================================================================= */

function createSoundEngine() {
  let ctx = null;
  const getCtx = () => {
    if (!ctx && typeof window !== "undefined") {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) ctx = new AudioCtx();
    }
    if (ctx && ctx.state === "suspended") ctx.resume().catch(() => {});
    return ctx;
  };

  const playTone = (freq, duration = 0.22, type = "sine", volume = 0.08, delay = 0) => {
    const c = getCtx();
    if (!c) return;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, c.currentTime + delay);
    gain.gain.setValueAtTime(0.0001, c.currentTime + delay);
    gain.gain.exponentialRampToValueAtTime(volume, c.currentTime + delay + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + delay + duration);
    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(c.currentTime + delay);
    osc.stop(c.currentTime + delay + duration + 0.02);
  };

  return {
    pop: () => {
      playTone(520, 0.14, "sine", 0.08, 0);
      playTone(760, 0.18, "triangle", 0.06, 0.05);
    },
    star: () => {
      playTone(784, 0.24, "sine", 0.07, 0);
      playTone(988, 0.26, "sine", 0.07, 0.08);
      playTone(1318, 0.4, "triangle", 0.06, 0.16);
    },
    open: () => {
      [523, 659, 784, 1046].forEach((f, i) => playTone(f, 0.35, "sine", 0.07, i * 0.09));
    },
    page: () => {
      playTone(340, 0.09, "triangle", 0.04, 0);
      playTone(460, 0.11, "sine", 0.04, 0.04);
    },
    coffee: () => {
      playTone(392, 0.2, "sine", 0.06, 0);
      playTone(523, 0.25, "sine", 0.06, 0.12);
    },
    knock: () => {
      playTone(170, 0.08, "triangle", 0.12, 0);
      playTone(140, 0.09, "triangle", 0.09, 0.12);
    },
    unlock: () => {
      [440, 554, 659, 880, 1108].forEach((f, i) => playTone(f, 0.35, "sine", 0.08, i * 0.08));
    },
  };
}

const sfx = createSoundEngine();

/* =========================================================================
   CUSTOM HAND-DRAWN SVG ASSETS
   ========================================================================= */

const CompanionBunny = ({ holdingEnvelope = false, mood = "happy", className = "" }) => (
  <svg viewBox="0 0 120 120" className={className} aria-label="Little bunny-cloud companion">
    {/* Shadow */}
    <ellipse cx="60" cy="108" rx="30" ry="6" fill="#60483D" opacity="0.14" />
    {/* Little Leaf on Head */}
    <g className="animate-leaf-sway" style={{ transformOrigin: "60px 26px" }}>
      <path d="M60 28 C60 18, 63 14, 68 10" stroke="#60483D" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <path
        d="M66 13 C74 4, 86 6, 84 16 C81 24, 70 22, 66 13 Z"
        fill="#B9D0AE"
        stroke="#60483D"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path d="M68 14 C74 13, 79 13, 81 14" stroke="#60483D" strokeWidth="1.2" strokeLinecap="round" opacity="0.5" />
    </g>
    {/* Ears */}
    <path
      d="M42 40 C36 20, 48 16, 52 36"
      fill="#FFF5E8"
      stroke="#60483D"
      strokeWidth="2.8"
      strokeLinecap="round"
    />
    <path d="M44 37 C41 25, 47 23, 49 34" fill="#F6A6B5" opacity="0.65" />
    <path
      d="M78 40 C84 20, 72 16, 68 36"
      fill="#FFF5E8"
      stroke="#60483D"
      strokeWidth="2.8"
      strokeLinecap="round"
    />
    <path d="M76 37 C79 25, 73 23, 71 34" fill="#F6A6B5" opacity="0.65" />
    {/* Cloud-like Round Body */}
    <path
      d="M27 72 C24 54, 38 36, 60 36 C82 36, 96 54, 93 72 C95 88, 82 102, 60 102 C38 102, 25 88, 27 72 Z"
      fill="#FFF5E8"
      stroke="#60483D"
      strokeWidth="2.8"
      strokeLinejoin="round"
    />
    {/* Little Feet */}
    <ellipse cx="47" cy="100" rx="8" ry="5" fill="#FFF5E8" stroke="#60483D" strokeWidth="2.4" />
    <ellipse cx="73" cy="100" rx="8" ry="5" fill="#FFF5E8" stroke="#60483D" strokeWidth="2.4" />
    {/* Rosy Cheeks */}
    <ellipse cx="41" cy="70" rx="6.5" ry="4" fill="#F6A6B5" opacity="0.7" />
    <ellipse cx="79" cy="70" rx="6.5" ry="4" fill="#F6A6B5" opacity="0.7" />
    {/* Blinking Eyes */}
    <g className="animate-blink" style={{ transformOrigin: "60px 62px" }}>
      {mood === "excited" ? (
        <>
          <path d="M44 63 Q48 58 52 63" stroke="#60483D" strokeWidth="2.8" fill="none" strokeLinecap="round" />
          <path d="M68 63 Q72 58 76 63" stroke="#60483D" strokeWidth="2.8" fill="none" strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx="48" cy="62" r="3.6" fill="#60483D" />
          <circle cx="49.2" cy="60.8" r="1.1" fill="#FFF5E8" />
          <circle cx="72" cy="62" r="3.6" fill="#60483D" />
          <circle cx="73.2" cy="60.8" r="1.1" fill="#FFF5E8" />
        </>
      )}
    </g>
    {/* Tiny Smile */}
    <path
      d="M55 70 Q60 75 65 70"
      stroke="#60483D"
      strokeWidth="2.4"
      strokeLinecap="round"
      fill="none"
    />
    {/* Arms / Holding Envelope */}
    {holdingEnvelope ? (
      <g>
        <g transform="translate(40, 74) rotate(-6)">
          <rect x="0" y="0" width="40" height="26" rx="4" fill="#FFE6A1" stroke="#60483D" strokeWidth="2.2" />
          <path d="M2 2 L20 15 L38 2" fill="none" stroke="#60483D" strokeWidth="2" strokeLinejoin="round" />
          <circle cx="20" cy="14" r="4.5" fill="#F6A6B5" stroke="#60483D" strokeWidth="1.5" />
        </g>
        <ellipse cx="40" cy="82" rx="6" ry="5" fill="#FFF5E8" stroke="#60483D" strokeWidth="2.3" />
        <ellipse cx="80" cy="80" rx="6" ry="5" fill="#FFF5E8" stroke="#60483D" strokeWidth="2.3" />
      </g>
    ) : (
      <>
        <path d="M29 73 Q22 80 28 85" stroke="#60483D" strokeWidth="2.5" strokeLinecap="round" fill="#FFF5E8" />
        <path d="M91 73 Q98 80 92 85" stroke="#60483D" strokeWidth="2.5" strokeLinecap="round" fill="#FFF5E8" />
      </>
    )}
  </svg>
);

const StarIcon = ({ filled = true, className = "w-5 h-5" }) => (
  <svg viewBox="0 0 24 24" className={className} fill={filled ? "#FFE6A1" : "none"} stroke="#60483D" strokeWidth="2" strokeLinejoin="round">
    <path d="M12 2.5l2.8 5.8 6.4.9-4.6 4.5 1.1 6.4-5.7-3-5.7 3 1.1-6.4-4.6-4.5 6.4-.9L12 2.5z" />
  </svg>
);

const NavIcon = ({ type, active }) => {
  const stroke = "#60483D";
  const fill = active ? "#FFE6A1" : "none";
  switch (type) {
    case "flower":
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="10" r="2.5" fill={active ? "#F6A6B5" : "#FFE6A1"} />
          <path d="M12 7.5a2.5 2.5 0 1 1 2.4-3.2M14.5 10a2.5 2.5 0 1 1 1.6 4.4M12 12.5a2.5 2.5 0 1 1-4.2 1.8M9.5 10a2.5 2.5 0 1 1-1.6-4.4" fill={fill} />
          <path d="M12 13v8" />
        </svg>
      );
    case "moon":
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill={fill}>
          <path d="M19 14.5A7.5 7.5 0 0 1 9.5 5a7.5 7.5 0 1 0 9.5 9.5z" />
        </svg>
      );
    case "polaroid":
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="4" y="3" width="16" height="18" rx="2" fill={active ? "#FFF5E8" : "none"} />
          <rect x="6.5" y="5.5" width="11" height="9" rx="1" fill={active ? "#F6A6B5" : "none"} />
        </svg>
      );
    case "cup":
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 10h11v6a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4v-6z" fill={fill} />
          <path d="M16 11h2a2.5 2.5 0 0 1 0 5h-2" />
          <path d="M8 6c0-1 1-2 1-2M12 6c0-1 1-2 1-2" />
        </svg>
      );
    case "key":
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill={fill}>
          <circle cx="8" cy="14" r="4" />
          <path d="M11 11l8-8M16 6l2 2M14 8l2 2" />
        </svg>
      );
    case "mail":
    default:
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="5" width="18" height="14" rx="2" fill={fill} />
          <path d="M3 7l9 6 9-6" />
        </svg>
      );
  }
};

const IllustratedFlower = ({ flower, bloomed, onClick }) => {
  const { type, color, stemHeight } = flower;
  return (
    <button
      onClick={onClick}
      className="group absolute focus:outline-none touch-manipulation"
      style={{ left: flower.x, top: flower.y, transform: "translate(-50%, -100%)" }}
      aria-label={`Tap ${flower.name}`}
    >
      <div className="relative flex flex-col items-center">
        {/* Sparkle hint if not bloomed yet */}
        {!bloomed && (
          <span className="absolute -top-6 text-xs font-handwritten px-2 py-0.5 rounded-full bg-[#FFE6A1] border border-[#60483D] text-[#60483D] animate-bounce whitespace-nowrap shadow-sm">
            tap me!
          </span>
        )}
        <svg
          width="76"
          height={stemHeight + 52}
          viewBox={`0 0 76 ${stemHeight + 52}`}
          className="overflow-visible transition-transform duration-500 ease-out group-active:scale-95"
        >
          {/* Stem */}
          <path
            d={`M38 ${stemHeight + 48} Q35 ${stemHeight / 2 + 30} 38 38`}
            stroke="#60483D"
            strokeWidth="3.2"
            fill="none"
            strokeLinecap="round"
          />
          {/* Leaves */}
          <path
            d={`M37 ${stemHeight + 18} C20 ${stemHeight + 10}, 16 ${stemHeight + 28}, 36 ${stemHeight + 26}`}
            fill="#B9D0AE"
            stroke="#60483D"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path
            d={`M39 ${stemHeight + 6} C56 ${stemHeight - 2}, 60 ${stemHeight + 16}, 40 ${stemHeight + 14}`}
            fill="#B9D0AE"
            stroke="#60483D"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          {/* Flower Head */}
          <g
            style={{
              transformOrigin: "38px 36px",
              transform: bloomed ? "scale(1.18)" : "scale(0.66)",
              transition: "transform 0.55s cubic-bezier(0.34, 1.56, 0.64, 1)",
            }}
          >
            {type === "tulip" && (
              <>
                <path d="M22 36 C20 14, 34 10, 38 22 C42 10, 56 14, 54 36 C52 46, 24 46, 22 36 Z" fill={color} stroke="#60483D" strokeWidth="2.5" />
                <path d="M29 38 C28 24, 35 16, 38 14 C41 16, 48 24, 47 38" fill="#FFF5E8" opacity="0.45" />
              </>
            )}
            {type === "daisy" && (
              <>
                {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
                  <ellipse
                    key={deg}
                    cx="38"
                    cy="18"
                    rx="7"
                    ry="13"
                    fill="#FFF5E8"
                    stroke="#60483D"
                    strokeWidth="2"
                    transform={`rotate(${deg} 38 36)`}
                  />
                ))}
                <circle cx="38" cy="36" r="10" fill={color} stroke="#60483D" strokeWidth="2.4" />
              </>
            )}
            {type === "lavender" && (
              <>
                {[
                  [38, 12], [31, 20], [45, 20], [32, 30], [44, 30], [38, 25], [38, 38],
                ].map(([cx, cy], idx) => (
                  <ellipse key={idx} cx={cx} cy={cy} rx="6" ry="8" fill={color} stroke="#60483D" strokeWidth="2" />
                ))}
              </>
            )}
            {type === "blossom" && (
              <>
                {[0, 72, 144, 216, 288].map((deg) => (
                  <circle
                    key={deg}
                    cx="38"
                    cy="22"
                    r="11"
                    fill={color}
                    stroke="#60483D"
                    strokeWidth="2.2"
                    transform={`rotate(${deg} 38 36)`}
                  />
                ))}
                <circle cx="38" cy="36" r="7" fill="#FFE6A1" stroke="#60483D" strokeWidth="2" />
              </>
            )}
            {type === "clover" && (
              <>
                {[0, 90, 180, 270].map((deg) => (
                  <path
                    key={deg}
                    d="M38 36 C28 24, 30 14, 38 18 C46 14, 48 24, 38 36 Z"
                    fill={color}
                    stroke="#60483D"
                    strokeWidth="2.2"
                    transform={`rotate(${deg} 38 36)`}
                  />
                ))}
              </>
            )}
          </g>
        </svg>
        {bloomed && (
          <span className="absolute -top-2 right-0 text-sm animate-pop-in">
            <StarIcon className="w-4 h-4" />
          </span>
        )}
      </div>
    </button>
  );
};

/* =========================================================================
   MAIN APPLICATION
   ========================================================================= */

export default function App() {
  const [hasEntered, setHasEntered] = useState(false);
  const [openingStep, setOpeningStep] = useState(0); // 0: intro, 1: unfolding, 2: blooming
  const [currentRoom, setCurrentRoom] = useState("garden");
  const [muted, setMuted] = useState(false);

  // Collected Stars (12 total possible across all rooms)
  const [collectedStars, setCollectedStars] = useState(() => {
    try {
      const saved = localStorage.getItem("saakshi-stars");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Visited rooms tracking
  const [visitedRooms, setVisitedRooms] = useState(["garden"]);

  // Companion speech bubble
  const [companionMsg, setCompanionMsg] = useState("Welcome to your little world, Saakshi!");
  const [companionMood, setCompanionMood] = useState("happy");
  const [showSpeech, setShowSpeech] = useState(true);

  // Garden state
  const [bloomedFlowers, setBloomedFlowers] = useState([]);
  const [activeFlowerNote, setActiveFlowerNote] = useState(null);

  // Observatory state
  const [clickedConstStars, setClickedConstStars] = useState({});
  const [completedConstellations, setCompletedConstellations] = useState([]);
  const [activeConstNote, setActiveConstNote] = useState(null);

  // Memories state (editable & persisted)
  const [memories, setMemories] = useState(() => {
    try {
      const saved = localStorage.getItem("saakshi-memories");
      return saved ? JSON.parse(saved) : DEFAULT_MEMORIES;
    } catch {
      return DEFAULT_MEMORIES;
    }
  });
  const [selectedMemory, setSelectedMemory] = useState(null);
  const [editingMemoryId, setEditingMemoryId] = useState(null);
  const [editMemoryDraft, setEditMemoryDraft] = useState({ title: "", caption: "", note: "", imageUrl: "" });

  // Cafe state
  const [cupSteamBurst, setCupSteamBurst] = useState(0);
  const [activeCafeNote, setActiveCafeNote] = useState(null);
  const [plantRustled, setPlantRustled] = useState(false);

  // Secret Room state
  const [hasGoldenKey, setHasGoldenKey] = useState(false);
  const [doorKnocks, setDoorKnocks] = useState(0);
  const [secretUnlocked, setSecretUnlocked] = useState(false);

  // Love Letter state (editable & persisted)
  const [letterText, setLetterText] = useState(() => {
    try {
      return localStorage.getItem("saakshi-letter") || DEFAULT_LOVE_LETTER;
    } catch {
      return DEFAULT_LOVE_LETTER;
    }
  });
  const [isEditingLetter, setIsEditingLetter] = useState(false);
  const [visibleLines, setVisibleLines] = useState(0);

  // Persist stars, memories, letter
  useEffect(() => {
    try {
      localStorage.setItem("saakshi-stars", JSON.stringify(collectedStars));
    } catch {}
  }, [collectedStars]);

  useEffect(() => {
    try {
      localStorage.setItem("saakshi-memories", JSON.stringify(memories));
    } catch {}
  }, [memories]);

  useEffect(() => {
    try {
      localStorage.setItem("saakshi-letter", letterText);
    } catch {}
  }, [letterText]);

  const playSound = useCallback(
    (name) => {
      if (!muted && sfx[name]) sfx[name]();
    },
    [muted]
  );

  const awardStar = useCallback(
    (starId, toastText) => {
      if (!collectedStars.includes(starId)) {
        setCollectedStars((prev) => [...prev, starId]);
        playSound("star");
        if (toastText) {
          setCompanionMsg(toastText);
          setCompanionMood("excited");
          setShowSpeech(true);
        }
      }
    },
    [collectedStars, playSound]
  );

  const switchRoom = (roomId) => {
    playSound("page");
    setCurrentRoom(roomId);
    if (!visitedRooms.includes(roomId)) {
      setVisitedRooms((prev) => [...prev, roomId]);
    }
    const greetings = {
      garden: "Tap every flower to see it bloom!",
      observatory: "Connect the twinkling stars to wake the constellations.",
      memories: "Tap a Polaroid frame to peek inside a memory!",
      cafe: "It's raining gently. Tap the steaming cup for a warm note.",
      secret: secretUnlocked ? "Welcome to the cozy secret nook!" : "Ooh, a mysterious door! Try finding the key or knocking.",
      letter: "Someone wrote this just for you, line by line.",
    };
    setCompanionMsg(greetings[roomId]);
    setCompanionMood("happy");
    setShowSpeech(true);
  };

  // Line-by-line letter reveal
  const letterLines = useMemo(() => letterText.split("\n"), [letterText]);
  useEffect(() => {
    if (currentRoom !== "letter" || isEditingLetter) return;
    if (visibleLines >= letterLines.length) return;
    const timer = setTimeout(() => {
      setVisibleLines((v) => v + 1);
    }, 620);
    return () => clearTimeout(timer);
  }, [currentRoom, visibleLines, letterLines.length, isEditingLetter]);

  // Exploration progress %
  const progressPct = Math.round(
    Math.min(100, (visitedRooms.length / ROOMS.length) * 45 + (Math.min(collectedStars.length, TOTAL_STARS) / TOTAL_STARS) * 55)
  );

  // Opening sequence handler
  const handleOpenSurprise = () => {
    playSound("open");
    setOpeningStep(1);
    setTimeout(() => setOpeningStep(2), 650);
    setTimeout(() => {
      setHasEntered(true);
      setCompanionMsg("Yay! Tap a flower to start exploring!");
      setShowSpeech(true);
    }, 1850);
  };

  // Flower click
  const handleFlowerClick = (flower) => {
    playSound("pop");
    if (!bloomedFlowers.includes(flower.id)) {
      setBloomedFlowers((prev) => [...prev, flower.id]);
    }
    setActiveFlowerNote(flower);
    awardStar(`star-${flower.id}`, `Found a star inside the ${flower.name}!`);
  };

  // Constellation star click
  const handleConstStarClick = (constellation, starId) => {
    playSound("pop");
    const prevList = clickedConstStars[constellation.id] || [];
    if (prevList.includes(starId)) return;
    const nextList = [...prevList, starId];
    setClickedConstStars((prev) => ({ ...prev, [constellation.id]: nextList }));

    if (nextList.length === constellation.stars.length && !completedConstellations.includes(constellation.id)) {
      setCompletedConstellations((prev) => [...prev, constellation.id]);
      setActiveConstNote(constellation);
      awardStar(constellation.starRewardId, `${constellation.name} lit up!`);
    }
  };

  // Memory click
  const handleMemoryOpen = (mem) => {
    playSound("page");
    setSelectedMemory(mem);
    if (mem.id === "mem-1") {
      awardStar("star-memory-1", "You uncovered a memory star!");
    }
  };

  // Save edited memory
  const handleSaveMemory = () => {
    setMemories((prev) =>
      prev.map((m) => (m.id === editingMemoryId ? { ...m, ...editMemoryDraft } : m))
    );
    if (selectedMemory && selectedMemory.id === editingMemoryId) {
      setSelectedMemory((prev) => ({ ...prev, ...editMemoryDraft }));
    }
    setEditingMemoryId(null);
    playSound("pop");
  };

  // Café interactions
  const handleCupClick = () => {
    playSound("coffee");
    setCupSteamBurst((n) => n + 1);
    setActiveCafeNote({
      title: "Warm Mug Note",
      text: "If we were here right now, I'd order you the warmest drink and listen to you talk for hours.",
    });
    awardStar("star-cafe-cup", "A cozy star rose from the steam!");
  };

  const handlePlantClick = () => {
    playSound("pop");
    setPlantRustled(true);
    setTimeout(() => setPlantRustled(false), 700);
    setActiveCafeNote({
      title: "Rainy Day Fern",
      text: "Even tiny potted plants love the sound of rain tapping on the glass.",
    });
    awardStar("star-cafe-plant", "Found a hidden leaf star!");
  };

  // Secret Room interactions
  const handleDoorInteract = () => {
    if (secretUnlocked) return;
    if (hasGoldenKey) {
      playSound("unlock");
      setSecretUnlocked(true);
      awardStar("star-secret-door", "You unlocked the secret room!");
      return;
    }
    playSound("knock");
    const nextKnocks = doorKnocks + 1;
    setDoorKnocks(nextKnocks);
    if (nextKnocks >= 3) {
      playSound("unlock");
      setSecretUnlocked(true);
      awardStar("star-secret-door", "The door opened with three gentle knocks!");
    } else {
      setCompanionMsg(`Knock knock! (${nextKnocks}/3) Or tap the golden key!`);
      setShowSpeech(true);
    }
  };

  return (
    <div className="min-h-screen w-full relative overflow-x-hidden select-none text-[#60483D] bg-[#FFF5E8] font-body">
      {/* Fonts & Custom Hand-Crafted Animations */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Caveat:wght@500;600;700&family=Fredoka:wght@400;500;600&family=Quicksand:wght@500;600;700&display=swap');

        .font-display { font-family: 'Fredoka', system-ui, sans-serif; }
        .font-handwritten { font-family: 'Caveat', cursive; }
        .font-body { font-family: 'Quicksand', system-ui, sans-serif; }

        /* Subtle warm paper grain texture */
        .paper-texture {
          background-image:
            radial-gradient(rgba(96,72,61,0.035) 1px, transparent 0),
            radial-gradient(rgba(96,72,61,0.025) 1px, transparent 0);
          background-size: 26px 26px;
          background-position: 0 0, 13px 13px;
        }

        /* Hand-drawn organic borders */
        .sketch-border {
          border: 2.5px solid #60483D;
          border-radius: 18px 22px 19px 21px / 20px 18px 22px 19px;
          box-shadow: 4px 4px 0px rgba(96, 72, 61, 0.16);
        }
        .sketch-btn {
          border: 2.5px solid #60483D;
          border-radius: 9999px;
          box-shadow: 0 4px 0 #60483D;
          transition: transform 0.12s ease, box-shadow 0.12s ease;
        }
        .sketch-btn:active {
          transform: translateY(3px);
          box-shadow: 0 1px 0 #60483D;
        }

        /* Animations */
        @keyframes floatSlow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-9px); }
        }
        @keyframes hopIn {
          0% { transform: translateX(-80px) translateY(0); opacity: 0; }
          30% { transform: translateX(-45px) translateY(-18px); opacity: 1; }
          55% { transform: translateX(-18px) translateY(0); }
          75% { transform: translateX(-6px) translateY(-12px); }
          100% { transform: translateX(0) translateY(0); opacity: 1; }
        }
        @keyframes leafSway {
          0%, 100% { transform: rotate(-5deg); }
          50% { transform: rotate(8deg); }
        }
        @keyframes blink {
          0%, 92%, 100% { transform: scaleY(1); }
          95% { transform: scaleY(0.1); }
        }
        @keyframes flutter {
          0% { transform: translate(0, 0) rotate(0deg); }
          25% { transform: translate(28px, -18px) rotate(12deg); }
          50% { transform: translate(58px, 4px) rotate(-6deg); }
          75% { transform: translate(24px, 18px) rotate(-14deg); }
          100% { transform: translate(0, 0) rotate(0deg); }
        }
        @keyframes wingFlap {
          0%, 100% { transform: scaleX(1); }
          50% { transform: scaleX(0.35); }
        }
        @keyframes twinkle {
          0%, 100% { opacity: 0.45; transform: scale(0.9); }
          50% { opacity: 1; transform: scale(1.2); }
        }
        @keyframes rainFall {
          0% { transform: translateY(-20px); opacity: 0; }
          20% { opacity: 0.7; }
          100% { transform: translateY(150px); opacity: 0; }
        }
        @keyframes steamRise {
          0% { transform: translateY(0) scale(0.7); opacity: 0.85; }
          100% { transform: translateY(-48px) scale(1.3); opacity: 0; }
        }
        @keyframes popIn {
          0% { transform: scale(0.75); opacity: 0; }
          70% { transform: scale(1.06); opacity: 1; }
          100% { transform: scale(1); opacity: 1; }
        }
        @keyframes fadeUp {
          0% { transform: translateY(14px); opacity: 0; }
          100% { transform: translateY(0); opacity: 1; }
        }
        @keyframes flapOpen {
          0% { transform: rotateX(0deg); }
          100% { transform: rotateX(170deg); }
        }
        @keyframes letterRise {
          0% { transform: translateY(18px); opacity: 0; }
          100% { transform: translateY(-38px); opacity: 1; }
        }
        @keyframes doorShake {
          0%, 100% { transform: rotate(0deg); }
          25% { transform: rotate(-2deg); }
          75% { transform: rotate(2deg); }
        }

        .animate-float { animation: floatSlow 4s ease-in-out infinite; }
        .animate-hop-in { animation: hopIn 1.4s cubic-bezier(0.34, 1.4, 0.64, 1) forwards; }
        .animate-leaf-sway { animation: leafSway 3.2s ease-in-out infinite; }
        .animate-blink { animation: blink 4.5s infinite; }
        .animate-flutter { animation: flutter 9s ease-in-out infinite; }
        .animate-wing { animation: wingFlap 0.35s ease-in-out infinite; }
        .animate-twinkle { animation: twinkle 2.8s ease-in-out infinite; }
        .animate-rain { animation: rainFall 1.3s linear infinite; }
        .animate-steam { animation: steamRise 2.2s ease-out infinite; }
        .animate-pop-in { animation: popIn 0.42s cubic-bezier(0.34, 1.56, 0.64, 1) forwards; }
        .animate-fade-up { animation: fadeUp 0.55s ease-out forwards; }
        .animate-shake { animation: doorShake 0.3s ease-in-out; }
      `}</style>

      {/* Subtle Paper Grain Layer */}
      <div className="pointer-events-none fixed inset-0 paper-texture z-0" />

      {/* =================================================================
          1. OPENING EXPERIENCE
          ================================================================= */}
      {!hasEntered && (
        <div
          className={`fixed inset-0 z-50 flex flex-col items-center justify-between px-4 py-8 overflow-hidden transition-opacity duration-700 paper-texture bg-[#FFF5E8] ${
            openingStep === 2 ? "opacity-0 pointer-events-none" : "opacity-100"
          }`}
        >
          {/* Floating storybook clouds */}
          <svg className="absolute top-8 left-4 w-28 sm:w-36 opacity-80 animate-float" viewBox="0 0 120 60">
            <path d="M20 45h80a16 16 0 0 0 0-32 22 22 0 0 0-42-6 18 18 0 0 0-30 14 14 14 0 0 0-8 24z" fill="#FFFFFF" stroke="#60483D" strokeWidth="2" />
          </svg>
          <svg className="absolute top-16 right-6 w-24 sm:w-32 opacity-75 animate-float" style={{ animationDelay: "1.2s" }} viewBox="0 0 120 60">
            <path d="M20 45h80a16 16 0 0 0 0-32 22 22 0 0 0-42-6 18 18 0 0 0-30 14 14 14 0 0 0-8 24z" fill="#FFFFFF" stroke="#60483D" strokeWidth="2" />
          </svg>

          {/* Blooming border flowers when opening */}
          {openingStep >= 1 && (
            <>
              <span className="absolute top-10 left-8 text-3xl animate-pop-in">🌸</span>
              <span className="absolute top-14 right-10 text-3xl animate-pop-in" style={{ animationDelay: "0.12s" }}>🌼</span>
              <span className="absolute bottom-24 left-6 text-3xl animate-pop-in" style={{ animationDelay: "0.2s" }}>🌷</span>
              <span className="absolute bottom-20 right-8 text-3xl animate-pop-in" style={{ animationDelay: "0.28s" }}>✨</span>
            </>
          )}

          {/* Header text */}
          <div className="relative z-10 text-center max-w-md mt-6 sm:mt-10 animate-fade-up">
            <p className="font-handwritten text-2xl sm:text-3xl text-[#60483D] opacity-90 mb-1">
              A Little World Called
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#60483D] tracking-tight">
              Saakshi
            </h1>
            <p className="mt-4 text-base sm:text-lg font-medium text-[#60483D] leading-relaxed">
              Hey, Saakshi! Someone made a little world for you.
            </p>
          </div>

          {/* Center Illustrated Stage: Companion + Envelope */}
          <div className="relative z-10 flex flex-col items-center justify-center my-4">
            <div className="relative flex items-end justify-center gap-2 sm:gap-4">
              {/* Companion hopping in */}
              <div className="w-36 h-36 sm:w-44 sm:h-44 animate-hop-in">
                <CompanionBunny holdingEnvelope={openingStep === 0} mood={openingStep >= 1 ? "excited" : "happy"} />
              </div>

              {/* Unfolding envelope on click */}
              {openingStep >= 1 && (
                <div className="relative w-36 h-24 mb-6 animate-pop-in">
                  <div className="absolute inset-0 bg-[#FFE6A1] border-[2.5px] border-[#60483D] rounded-lg shadow-md" />
                  {/* Rising letter */}
                  <div
                    className="absolute left-3 right-3 top-2 h-20 bg-[#FFF5E8] border-2 border-[#60483D] rounded p-2 text-center shadow-sm"
                    style={{ animation: "letterRise 0.9s ease-out forwards" }}
                  >
                    <p className="font-handwritten text-lg text-[#60483D] leading-tight">
                      For you, Saakshi ♡
                    </p>
                  </div>
                  {/* Envelope front flap */}
                  <div className="absolute inset-x-0 bottom-0 h-14 bg-[#F6A6B5] border-t-2 border-[#60483D] rounded-b-lg opacity-90" />
                </div>
              )}
            </div>
          </div>

          {/* CTA Button */}
          <div className="relative z-10 mb-8 flex flex-col items-center gap-3">
            <button
              onClick={handleOpenSurprise}
              disabled={openingStep >= 1}
              className="sketch-btn bg-[#F6A6B5] hover:bg-[#f295a7] text-[#60483D] font-display text-lg sm:text-xl font-medium px-8 py-3.5 cursor-pointer disabled:opacity-75"
            >
              Open my little surprise ♡
            </button>
            <p className="text-xs text-[#60483D]/70 font-medium">
              Tap to step inside (best with sound on)
            </p>
          </div>

          {/* Layered Sage Hills at Bottom */}
          <svg className="absolute bottom-0 left-0 w-full h-36 sm:h-44 pointer-events-none" viewBox="0 0 1440 200" preserveAspectRatio="none">
            <path d="M0,110 C320,40 600,160 960,80 C1200,30 1340,90 1440,70 L1440,200 L0,200 Z" fill="#D2E2C8" stroke="#60483D" strokeWidth="2.5" />
            <path d="M0,150 C360,90 740,190 1120,120 C1280,95 1380,130 1440,125 L1440,200 L0,200 Z" fill="#B9D0AE" stroke="#60483D" strokeWidth="2.5" />
          </svg>
        </div>
      )}

      {/* =================================================================
          2. MAIN STORYBOOK WORLD HUD (TOP BAR)
          ================================================================= */}
      {hasEntered && (
        <header className="sticky top-0 z-30 w-full px-3 pt-2.5 pb-1.5 max-w-4xl mx-auto">
          <div className="sketch-border bg-[#FFF5E8] px-3 py-2 flex items-center justify-between gap-2">
            {/* Brand / World Title */}
            <div className="flex flex-col min-w-0">
              <span className="font-display text-sm sm:text-base font-semibold leading-tight truncate">
                Saakshi&apos;s Little World
              </span>
              {/* Progress Bar */}
              <div className="flex items-center gap-1.5 mt-0.5">
                <div className="w-20 sm:w-28 h-2.5 rounded-full bg-[#FFE6A1]/60 border border-[#60483D] overflow-hidden">
                  <div
                    className="h-full bg-[#B9D0AE] transition-all duration-500"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
                <span className="text-[11px] font-bold">{progressPct}%</span>
              </div>
            </div>

            {/* Stars Counter + Sound Toggle */}
            <div className="flex items-center gap-2 shrink-0">
              <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FFE6A1] border-2 border-[#60483D] font-display text-sm font-semibold">
                <StarIcon className="w-4 h-4" />
                <span>
                  {collectedStars.length}/{TOTAL_STARS}
                </span>
              </div>

              <button
                onClick={() => setMuted((m) => !m)}
                aria-label={muted ? "Unmute sound" : "Mute sound"}
                className="w-9 h-9 rounded-full bg-[#D9CCF2] border-2 border-[#60483D] flex items-center justify-center active:scale-95 transition-transform"
              >
                {muted ? (
                  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="#60483D" strokeWidth="2.2" strokeLinecap="round">
                    <path d="M11 5L6 9H3v6h3l5 4V5z" />
                    <path d="M22 9l-6 6M16 9l6 6" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="#60483D" strokeWidth="2.2" strokeLinecap="round">
                    <path d="M11 5L6 9H3v6h3l5 4V5z" />
                    <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </header>
      )}

      {/* =================================================================
          3. MAIN INTERACTIVE LOCATIONS
          ================================================================= */}
      {hasEntered && (
        <main className="relative z-10 w-full max-w-4xl mx-auto px-3 pt-2 pb-32">
          {/* ---------------- A. THE FLOWER GARDEN ---------------- */}
          {currentRoom === "garden" && (
            <section className="sketch-border relative overflow-hidden bg-[#FFF5E8] min-h-[500px] sm:min-h-[540px] flex flex-col justify-between">
              {/* Top label */}
              <div className="relative z-20 p-4 flex items-start justify-between">
                <div>
                  <span className="font-handwritten text-xl text-[#60483D]/80">Location 01</span>
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold">The Flower Garden</h2>
                </div>
                <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-[#B9D0AE] border-2 border-[#60483D]">
                  {bloomedFlowers.length}/{GARDEN_FLOWERS.length} bloomed
                </span>
              </div>

              {/* Sun & Clouds */}
              <svg className="absolute top-12 right-10 w-16 h-16 pointer-events-none" viewBox="0 0 80 80">
                <circle cx="40" cy="40" r="22" fill="#FFE6A1" stroke="#60483D" strokeWidth="2.2" />
              </svg>
              <svg className="absolute top-20 left-8 w-24 opacity-85 animate-float pointer-events-none" viewBox="0 0 120 60">
                <path d="M20 45h80a16 16 0 0 0 0-32 22 22 0 0 0-42-6 18 18 0 0 0-30 14 14 14 0 0 0-8 24z" fill="#FFFFFF" stroke="#60483D" strokeWidth="2" />
              </svg>

              {/* Butterflies */}
              <div className="absolute top-28 left-16 pointer-events-none animate-flutter z-10">
                <svg width="28" height="22" viewBox="0 0 28 22">
                  <g className="animate-wing" style={{ transformOrigin: "14px 11px" }}>
                    <ellipse cx="8" cy="8" rx="6" ry="5" fill="#F6A6B5" stroke="#60483D" strokeWidth="1.6" />
                    <ellipse cx="20" cy="8" rx="6" ry="5" fill="#F6A6B5" stroke="#60483D" strokeWidth="1.6" />
                    <ellipse cx="9" cy="15" rx="4" ry="3.5" fill="#FFE6A1" stroke="#60483D" strokeWidth="1.4" />
                    <ellipse cx="19" cy="15" rx="4" ry="3.5" fill="#FFE6A1" stroke="#60483D" strokeWidth="1.4" />
                  </g>
                  <line x1="14" y1="6" x2="14" y2="17" stroke="#60483D" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>
              <div className="absolute top-36 right-20 pointer-events-none animate-flutter z-10" style={{ animationDelay: "2.4s" }}>
                <svg width="24" height="20" viewBox="0 0 28 22">
                  <g className="animate-wing" style={{ transformOrigin: "14px 11px" }}>
                    <ellipse cx="8" cy="8" rx="6" ry="5" fill="#D9CCF2" stroke="#60483D" strokeWidth="1.6" />
                    <ellipse cx="20" cy="8" rx="6" ry="5" fill="#D9CCF2" stroke="#60483D" strokeWidth="1.6" />
                  </g>
                  <line x1="14" y1="6" x2="14" y2="17" stroke="#60483D" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>

              {/* Rolling hills + picket fence */}
              <svg className="absolute bottom-0 left-0 w-full h-64 pointer-events-none" viewBox="0 0 800 260" preserveAspectRatio="none">
                <path d="M0,120 Q200,50 400,115 T800,100 L800,260 L0,260 Z" fill="#D2E2C8" stroke="#60483D" strokeWidth="2.5" />
                {/* Picket Fence */}
                {[60, 100, 140, 180, 220, 260, 560, 600, 640, 680, 720].map((x) => (
                  <rect key={x} x={x} y="102" width="16" height="44" rx="4" fill="#FFF5E8" stroke="#60483D" strokeWidth="2" />
                ))}
                <path d="M0,170 Q240,120 480,175 T800,145 L800,260 L0,260 Z" fill="#B9D0AE" stroke="#60483D" strokeWidth="2.5" />
                {/* Stepping stones */}
                <ellipse cx="320" cy="225" rx="34" ry="11" fill="#FFF5E8" stroke="#60483D" strokeWidth="2" />
                <ellipse cx="420" cy="238" rx="28" ry="9" fill="#FFF5E8" stroke="#60483D" strokeWidth="2" />
              </svg>

              {/* Interactive Flowers */}
              <div className="relative z-10 flex-1 w-full min-h-[340px]">
                {GARDEN_FLOWERS.map((flower) => (
                  <IllustratedFlower
                    key={flower.id}
                    flower={flower}
                    bloomed={bloomedFlowers.includes(flower.id)}
                    onClick={() => handleFlowerClick(flower)}
                  />
                ))}
              </div>

              {/* Pop-up handwritten flower note */}
              {activeFlowerNote && (
                <div className="relative z-30 mx-4 mb-4 p-4 sketch-border bg-[#FFF5E8] animate-pop-in flex items-start justify-between gap-3">
                  <div>
                    <p className="font-display text-sm font-semibold text-[#F6A6B5] uppercase tracking-wider">
                      {activeFlowerNote.name}
                    </p>
                    <p className="font-handwritten text-2xl leading-snug text-[#60483D] mt-0.5">
                      “{activeFlowerNote.note}”
                    </p>
                  </div>
                  <button
                    onClick={() => setActiveFlowerNote(null)}
                    className="w-8 h-8 rounded-full border-2 border-[#60483D] bg-[#FFE6A1] text-sm font-bold shrink-0"
                    aria-label="Close note"
                  >
                    ✕
                  </button>
                </div>
              )}
            </section>
          )}

          {/* ---------------- B. THE CLOUD OBSERVATORY ---------------- */}
          {currentRoom === "observatory" && (
            <section className="sketch-border relative overflow-hidden bg-[#2F2B4D] text-[#FFF5E8] min-h-[520px] flex flex-col justify-between">
              <div className="relative z-20 p-4 flex items-start justify-between">
                <div>
                  <span className="font-handwritten text-xl text-[#D9CCF2]">Location 02</span>
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#FFF5E8]">
                    The Cloud Observatory
                  </h2>
                  <p className="text-xs sm:text-sm text-[#D9CCF2] mt-0.5">
                    Tap the glowing butter-yellow stars to connect 3 constellations.
                  </p>
                </div>
                <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-[#FFE6A1] text-[#60483D] border-2 border-[#60483D]">
                  {completedConstellations.length}/3 lit
                </span>
              </div>

              {/* Crescent Moon */}
              <svg className="absolute top-6 right-16 w-14 h-14 pointer-events-none" viewBox="0 0 60 60">
                <path d="M40 38A18 18 0 0 1 22 12a18 18 0 1 0 18 26z" fill="#FFE6A1" stroke="#FFF5E8" strokeWidth="1.5" />
              </svg>

              {/* Night Sky SVG with clickable constellations */}
              <div className="relative flex-1 w-full min-h-[340px]">
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">
                  {/* Ambient twinkling dust */}
                  {[[8,12],[48,10],[82,16],[92,38],[10,55],[88,68],[22,74],[78,52]].map(([x,y],i)=>(
                    <circle key={i} cx={x} cy={y} r="0.5" fill="#FFF5E8" className="animate-twinkle" style={{animationDelay:`${i*0.35}s`}} />
                  ))}

                  {/* Constellation chalk lines */}
                  {CONSTELLATIONS.map((c) => {
                    const clicked = clickedConstStars[c.id] || [];
                    return c.edges.map(([aIdx, bIdx], idx) => {
                      const a = c.stars[aIdx];
                      const b = c.stars[bIdx];
                      const showLine = clicked.includes(a.id) && clicked.includes(b.id);
                      return (
                        <line
                          key={`${c.id}-e-${idx}`}
                          x1={a.x}
                          y1={a.y}
                          x2={b.x}
                          y2={b.y}
                          stroke={showLine ? "#FFE6A1" : "#D9CCF2"}
                          strokeWidth={showLine ? "0.7" : "0.35"}
                          strokeDasharray={showLine ? "none" : "1.2 1.2"}
                          opacity={showLine ? 0.95 : 0.35}
                        />
                      );
                    });
                  })}

                  {/* Interactive Stars */}
                  {CONSTELLATIONS.map((c) => {
                    const clicked = clickedConstStars[c.id] || [];
                    return c.stars.map((s) => {
                      const isLit = clicked.includes(s.id);
                      return (
                        <g
                          key={s.id}
                          onClick={() => handleConstStarClick(c, s.id)}
                          className="cursor-pointer"
                        >
                          <circle cx={s.x} cy={s.y} r="4.5" fill="transparent" />
                          <circle
                            cx={s.x}
                            cy={s.y}
                            r={isLit ? "2" : "1.45"}
                            fill={isLit ? "#FFE6A1" : "#FFF5E8"}
                            stroke="#60483D"
                            strokeWidth="0.3"
                          />
                        </g>
                      );
                    });
                  })}
                </svg>

                {/* Lavender Cloud Banks & Telescope Silhouette */}
                <svg className="absolute bottom-0 left-0 w-full h-32 pointer-events-none" viewBox="0 0 800 140" preserveAspectRatio="none">
                  <path d="M0,90 C120,40 240,110 380,75 C520,40 660,100 800,60 L800,140 L0,140 Z" fill="#D9CCF2" opacity="0.35" />
                  <path d="M0,115 C180,70 360,130 560,90 C680,70 760,100 800,95 L800,140 L0,140 Z" fill="#1E1B33" />
                  {/* Tiny Telescope Silhouette */}
                  <g transform="translate(650, 56)">
                    <line x1="15" y1="30" x2="5" y2="55" stroke="#FFF5E8" strokeWidth="2" />
                    <line x1="15" y1="30" x2="26" y2="55" stroke="#FFF5E8" strokeWidth="2" />
                    <rect x="6" y="16" width="26" height="8" rx="3" fill="#FFF5E8" transform="rotate(-28 19 20)" />
                  </g>
                </svg>
              </div>

              {/* Active Constellation Message */}
              {activeConstNote && (
                <div className="relative z-30 mx-4 mb-4 p-4 sketch-border bg-[#FFF5E8] text-[#60483D] animate-pop-in flex items-start justify-between gap-3">
                  <div>
                    <p className="font-display text-sm font-semibold text-[#60483D]">
                      ✨ {activeConstNote.name}
                    </p>
                    <p className="font-handwritten text-2xl leading-snug mt-0.5">
                      “{activeConstNote.message}”
                    </p>
                  </div>
                  <button
                    onClick={() => setActiveConstNote(null)}
                    className="w-8 h-8 rounded-full border-2 border-[#60483D] bg-[#FFE6A1] text-sm font-bold shrink-0"
                  >
                    ✕
                  </button>
                </div>
              )}
            </section>
          )}

          {/* ---------------- C. THE LITTLE MEMORY ROOM ---------------- */}
          {currentRoom === "memories" && (
            <section className="sketch-border bg-[#F2E2CC] p-4 sm:p-6 min-h-[500px]">
              <div className="mb-5">
                <span className="font-handwritten text-xl text-[#60483D]/80">Location 03</span>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold">The Little Memory Room</h2>
                <p className="text-xs sm:text-sm text-[#60483D]/80 mt-0.5">
                  Tap any Polaroid to look closer, or edit it to add your own photos &amp; captions.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {memories.map((mem) => (
                  <button
                    key={mem.id}
                    onClick={() => handleMemoryOpen(mem)}
                    style={{ transform: `rotate(${mem.tilt})` }}
                    className="group relative bg-[#FFF5E8] p-3 pb-5 border-[2.5px] border-[#60483D] shadow-[4px_6px_0_rgba(96,72,61,0.16)] hover:scale-[1.03] hover:rotate-0 transition-transform duration-300 text-left cursor-pointer"
                  >
                    {/* Washi Tape */}
                    <span
                      className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-6 border border-[#60483D]/60 opacity-90"
                      style={{ backgroundColor: mem.tapeColor, transform: "translateX(-50%) rotate(-2deg)" }}
                    />
                    {/* Photo frame */}
                    <div className="w-full h-44 border-2 border-[#60483D] overflow-hidden bg-[#FFE6A1]/40 flex items-center justify-center">
                      {mem.imageUrl ? (
                        <img src={mem.imageUrl} alt={mem.title} className="w-full h-full object-cover" />
                      ) : (
                        <div className="text-center p-4">
                          <div className="text-4xl mb-1">
                            {mem.theme === "sunset" && "🌅"}
                            {mem.theme === "rain" && "🌧️"}
                            {mem.theme === "stars" && "🌠"}
                            {mem.theme === "flowers" && "🌸"}
                          </div>
                          <span className="font-handwritten text-xl text-[#60483D]">
                            {mem.date}
                          </span>
                        </div>
                      )}
                    </div>
                    <h3 className="font-display text-base font-semibold mt-3">{mem.title}</h3>
                    <p className="font-handwritten text-xl leading-snug text-[#60483D]/90">{mem.caption}</p>
                  </button>
                ))}
              </div>
            </section>
          )}

          {/* ---------------- D. THE COZY CAFÉ ---------------- */}
          {currentRoom === "cafe" && (
            <section className="sketch-border relative overflow-hidden bg-[#FFF5E8] min-h-[500px] p-4 sm:p-6 flex flex-col justify-between">
              <div>
                <span className="font-handwritten text-xl text-[#60483D]/80">Location 04</span>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold">The Cozy Café</h2>
                <p className="text-xs sm:text-sm text-[#60483D]/80 mt-0.5">
                  A rainy-day corner just for two. Tap the steaming cup or the potted plant!
                </p>
              </div>

              {/* Café Window & Counter Illustration */}
              <div className="relative w-full h-72 sm:h-80 my-4 rounded-2xl border-[2.5px] border-[#60483D] bg-[#E8D8C3] overflow-hidden flex flex-col justify-end">
                {/* Rainy Window */}
                <div className="absolute top-4 left-1/2 -translate-x-1/2 w-56 sm:w-72 h-40 rounded-t-2xl border-[3px] border-[#60483D] bg-[#B7C9D6] overflow-hidden">
                  {/* Falling rain */}
                  {[12, 24, 38, 52, 66, 78, 88].map((left, i) => (
                    <span
                      key={i}
                      className="absolute top-0 w-0.5 h-6 bg-[#FFF5E8] rounded-full animate-rain"
                      style={{ left: `${left}%`, animationDelay: `${i * 0.22}s` }}
                    />
                  ))}
                  {/* Window mullions */}
                  <div className="absolute inset-y-0 left-1/2 w-1 bg-[#60483D]" />
                  <div className="absolute inset-x-0 top-1/2 h-1 bg-[#60483D]" />
                  {/* Soft Curtains */}
                  <div className="absolute top-0 left-0 w-10 h-full bg-[#F6A6B5] border-r-2 border-[#60483D] rounded-br-3xl opacity-90" />
                  <div className="absolute top-0 right-0 w-10 h-full bg-[#F6A6B5] border-l-2 border-[#60483D] rounded-bl-3xl opacity-90" />
                </div>

                {/* Wooden Counter */}
                <div className="relative z-10 w-full h-24 bg-[#C7A17E] border-t-[3px] border-[#60483D] flex items-end justify-around px-4 pb-5">
                  {/* Coffee Machine */}
                  <div className="flex flex-col items-center">
                    <div className="w-16 h-20 rounded-t-lg bg-[#D9CCF2] border-[2.5px] border-[#60483D] relative p-1.5 flex flex-col items-center">
                      <span className="w-3 h-3 rounded-full bg-[#FFE6A1] border border-[#60483D] mb-1" />
                      <div className="w-10 h-6 bg-[#60483D] rounded-sm mt-auto" />
                    </div>
                  </div>

                  {/* Interactive Steaming Cup */}
                  <button
                    onClick={handleCupClick}
                    className="relative flex flex-col items-center cursor-pointer active:scale-95 transition-transform focus:outline-none"
                    aria-label="Tap steaming coffee cup"
                  >
                    {/* Steam hearts */}
                    <div key={cupSteamBurst} className="absolute -top-10 flex gap-2 pointer-events-none">
                      <span className="text-lg text-[#F6A6B5] animate-steam">♡</span>
                      <span className="text-xl text-[#FFF5E8] animate-steam" style={{ animationDelay: "0.2s" }}>♡</span>
                    </div>
                    <div className="w-16 h-12 rounded-b-2xl rounded-t-md bg-[#FFF5E8] border-[2.5px] border-[#60483D] relative flex items-center justify-center">
                      <span className="font-handwritten text-lg text-[#F6A6B5]">♡</span>
                      {/* Handle */}
                      <span className="absolute -right-4 top-2 w-4 h-6 rounded-r-full border-[2.5px] border-l-0 border-[#60483D]" />
                    </div>
                    <span className="text-[11px] font-bold bg-[#FFE6A1] border border-[#60483D] px-2 py-0.5 rounded-full mt-1">
                      tap cup
                    </span>
                  </button>

                  {/* Interactive Potted Plant */}
                  <button
                    onClick={handlePlantClick}
                    className={`flex flex-col items-center cursor-pointer focus:outline-none transition-transform ${
                      plantRustled ? "animate-shake" : ""
                    }`}
                    aria-label="Tap café plant"
                  >
                    <svg width="48" height="62" viewBox="0 0 48 62">
                      <path d="M24 38 C10 26, 8 10, 24 18 C40 10, 38 26, 24 38 Z" fill="#B9D0AE" stroke="#60483D" strokeWidth="2.2" />
                      <polygon points="10,36 38,36 33,58 15,58" fill="#F6A6B5" stroke="#60483D" strokeWidth="2.2" />
                    </svg>
                  </button>
                </div>
              </div>

              {activeCafeNote && (
                <div className="p-4 sketch-border bg-[#FFE6A1]/60 animate-pop-in flex items-start justify-between gap-3">
                  <div>
                    <p className="font-display text-sm font-semibold">{activeCafeNote.title}</p>
                    <p className="font-handwritten text-2xl leading-snug mt-0.5">
                      “{activeCafeNote.text}”
                    </p>
                  </div>
                  <button
                    onClick={() => setActiveCafeNote(null)}
                    className="w-8 h-8 rounded-full border-2 border-[#60483D] bg-[#FFF5E8] text-sm font-bold shrink-0"
                  >
                    ✕
                  </button>
                </div>
              )}
            </section>
          )}

          {/* ---------------- E. THE SECRET ROOM ---------------- */}
          {currentRoom === "secret" && (
            <section className="sketch-border bg-[#FFF5E8] p-4 sm:p-6 min-h-[500px] flex flex-col items-center justify-between text-center">
              <div className="w-full text-left">
                <span className="font-handwritten text-xl text-[#60483D]/80">Location 05</span>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold">The Secret Room</h2>
              </div>

              {!secretUnlocked ? (
                <div className="relative my-6 flex flex-col sm:flex-row items-center justify-center gap-8">
                  {/* Mysterious Overgrown Door */}
                  <button
                    onClick={handleDoorInteract}
                    className="relative w-48 h-64 rounded-t-full bg-[#C7A17E] border-[3px] border-[#60483D] shadow-[6px_6px_0_rgba(96,72,61,0.18)] flex flex-col items-center justify-center cursor-pointer active:scale-95 transition-transform"
                  >
                    <div className="w-36 h-52 rounded-t-full border-2 border-dashed border-[#60483D]/50 flex flex-col items-center justify-center gap-2">
                      <span className="text-3xl">{hasGoldenKey ? "🔓" : "🔒"}</span>
                      <span className="font-handwritten text-2xl text-[#FFF5E8]">
                        {hasGoldenKey ? "Unlock me!" : `Knock (${doorKnocks}/3)`}
                      </span>
                    </div>
                    {/* Brass doorknob */}
                    <span className="absolute right-5 top-1/2 w-5 h-5 rounded-full bg-[#FFE6A1] border-2 border-[#60483D]" />
                  </button>

                  {/* Floating Golden Key beside Fern */}
                  {!hasGoldenKey && (
                    <button
                      onClick={() => {
                        playSound("star");
                        setHasGoldenKey(true);
                        setCompanionMsg("You found the golden key! Now tap the door!");
                        setShowSpeech(true);
                      }}
                      className="flex flex-col items-center gap-2 animate-float cursor-pointer"
                    >
                      <span className="text-5xl">🗝️</span>
                      <span className="font-handwritten text-xl px-3 py-1 rounded-full bg-[#FFE6A1] border-2 border-[#60483D]">
                        Golden Key
                      </span>
                    </button>
                  )}
                </div>
              ) : (
                <div className="my-6 p-6 sketch-border bg-[#FFE6A1]/45 max-w-md animate-pop-in">
                  <div className="text-4xl mb-2 animate-float">🕊️✨</div>
                  <h3 className="font-display text-2xl font-semibold mb-2">
                    You found the secret nook!
                  </h3>
                  <p className="font-handwritten text-2xl leading-relaxed text-[#60483D]">
                    “If you ever forget how lovely you are, come back to this little door. Inside, there&apos;s always a golden sky waiting just for you.”
                  </p>
                </div>
              )}

              <p className="text-xs text-[#60483D]/70">
                {secretUnlocked ? "Secret room unlocked ♡" : "Tip: Grab the golden key or knock gently three times."}
              </p>
            </section>
          )}

          {/* ---------------- F. THE LOVE LETTER ---------------- */}
          {currentRoom === "letter" && (
            <section className="sketch-border bg-[#FFF5E8] p-5 sm:p-8 min-h-[520px] relative">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                <div>
                  <span className="font-handwritten text-xl text-[#60483D]/80">Dedicated Page</span>
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold">The Love Letter</h2>
                </div>
                <div className="flex items-center gap-2">
                  {!isEditingLetter && (
                    <>
                      <button
                        onClick={() => setVisibleLines(0)}
                        className="text-xs font-bold px-3 py-1.5 rounded-full bg-[#D9CCF2] border-2 border-[#60483D]"
                      >
                        Replay
                      </button>
                      <button
                        onClick={() => setVisibleLines(letterLines.length)}
                        className="text-xs font-bold px-3 py-1.5 rounded-full bg-[#B9D0AE] border-2 border-[#60483D]"
                      >
                        Read All
                      </button>
                    </>
                  )}
                  <button
                    onClick={() => {
                      setIsEditingLetter((e) => !e);
                      if (isEditingLetter) setVisibleLines(letterLines.length);
                    }}
                    className="text-xs font-bold px-3 py-1.5 rounded-full bg-[#FFE6A1] border-2 border-[#60483D]"
                  >
                    {isEditingLetter ? "Done Editing" : "Edit Letter"}
                  </button>
                </div>
              </div>

              {/* Cream Lined Stationery */}
              <div className="relative p-5 sm:p-7 rounded-xl border-2 border-[#60483D] bg-[#FFFDF8] shadow-inner min-h-[340px]">
                {/* Wax seal doodle */}
                <div className="absolute -top-4 right-5 w-11 h-11 rounded-full bg-[#F6A6B5] border-2 border-[#60483D] flex items-center justify-center text-[#FFF5E8] font-bold shadow-sm">
                  ♡
                </div>

                {isEditingLetter ? (
                  <textarea
                    value={letterText}
                    onChange={(e) => setLetterText(e.target.value)}
                    rows={12}
                    className="w-full bg-transparent outline-none font-handwritten text-2xl leading-relaxed text-[#60483D] resize-y"
                    placeholder="Write your letter to Saakshi here..."
                  />
                ) : (
                  <div className="space-y-1.5">
                    {letterLines.slice(0, visibleLines).map((line, i) => (
                      <p
                        key={i}
                        className="font-handwritten text-2xl sm:text-3xl leading-relaxed text-[#60483D] animate-fade-up min-h-[1.2rem]"
                      >
                        {line}
                      </p>
                    ))}
                  </div>
                )}
              </div>
            </section>
          )}

          {/* Persistent Companion Floating Widget */}
          <div className="mt-5 flex items-end justify-end gap-2 px-1">
            {showSpeech && (
              <div className="max-w-[230px] p-3 rounded-2xl rounded-br-none bg-[#FFF5E8] border-2 border-[#60483D] shadow-sm animate-pop-in">
                <p className="font-handwritten text-xl leading-snug">{companionMsg}</p>
              </div>
            )}
            <button
              onClick={() => {
                playSound("pop");
                setShowSpeech(true);
                setCompanionMood((m) => (m === "happy" ? "excited" : "happy"));
              }}
              className="w-16 h-16 shrink-0 cursor-pointer hover:scale-105 active:scale-95 transition-transform"
              aria-label="Say hi to companion"
            >
              <CompanionBunny mood={companionMood} />
            </button>
          </div>
        </main>
      )}

      {/* =================================================================
          4. BOTTOM STEPPING-STONE NAV BAR (Mobile-First)
          ================================================================= */}
      {hasEntered && (
        <nav className="fixed bottom-0 inset-x-0 z-40 px-2 pb-2.5 pt-1 pointer-events-none">
          <div className="pointer-events-auto max-w-xl mx-auto sketch-border bg-[#FFF5E8] px-1.5 py-1.5 flex items-center justify-around gap-1">
            {ROOMS.map((room) => {
              const active = currentRoom === room.id;
              return (
                <button
                  key={room.id}
                  onClick={() => switchRoom(room.id)}
                  className={`flex flex-col items-center justify-center px-2 py-1.5 rounded-xl transition-all touch-manipulation cursor-pointer ${
                    active
                      ? "bg-[#FFE6A1] border-2 border-[#60483D] -translate-y-1 shadow-sm"
                      : "hover:bg-[#FFE6A1]/40 border-2 border-transparent"
                  }`}
                >
                  <NavIcon type={room.icon} active={active} />
                  <span className="text-[10px] sm:text-xs font-display font-medium mt-0.5 leading-none">
                    {room.label}
                  </span>
                </button>
              );
            })}
          </div>
        </nav>
      )}

      {/* =================================================================
          5. MEMORY POLAROID LIGHTBOX & EDITOR MODAL
          ================================================================= */}
      {selectedMemory && (
        <div
          className="fixed inset-0 z-50 bg-[#60483D]/55 flex items-center justify-center p-4"
          onClick={() => {
            setSelectedMemory(null);
            setEditingMemoryId(null);
          }}
        >
          <div
            className="w-full max-w-md sketch-border bg-[#FFF5E8] p-5 animate-pop-in"
            onClick={(e) => e.stopPropagation()}
          >
            {editingMemoryId === selectedMemory.id ? (
              <div className="space-y-3">
                <h3 className="font-display text-xl font-semibold">Edit Memory</h3>
                <input
                  value={editMemoryDraft.title}
                  onChange={(e) => setEditMemoryDraft({ ...editMemoryDraft, title: e.target.value })}
                  placeholder="Memory Title"
                  className="w-full px-3 py-2 rounded-lg border-2 border-[#60483D] bg-white text-sm"
                />
                <input
                  value={editMemoryDraft.imageUrl}
                  onChange={(e) => setEditMemoryDraft({ ...editMemoryDraft, imageUrl: e.target.value })}
                  placeholder="Photo URL (optional)"
                  className="w-full px-3 py-2 rounded-lg border-2 border-[#60483D] bg-white text-sm"
                />
                <input
                  value={editMemoryDraft.caption}
                  onChange={(e) => setEditMemoryDraft({ ...editMemoryDraft, caption: e.target.value })}
                  placeholder="Short handwritten caption"
                  className="w-full px-3 py-2 rounded-lg border-2 border-[#60483D] bg-white text-sm"
                />
                <textarea
                  value={editMemoryDraft.note}
                  onChange={(e) => setEditMemoryDraft({ ...editMemoryDraft, note: e.target.value })}
                  placeholder="Sweet memory note..."
                  rows={3}
                  className="w-full px-3 py-2 rounded-lg border-2 border-[#60483D] bg-white text-sm"
                />
                <div className="flex justify-end gap-2">
                  <button
                    onClick={() => setEditingMemoryId(null)}
                    className="px-4 py-1.5 rounded-full border-2 border-[#60483D] text-sm font-bold"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleSaveMemory}
                    className="px-4 py-1.5 rounded-full border-2 border-[#60483D] bg-[#B9D0AE] text-sm font-bold"
                  >
                    Save
                  </button>
                </div>
              </div>
            ) : (
              <div>
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div>
                    <span className="font-handwritten text-xl text-[#F6A6B5]">{selectedMemory.date}</span>
                    <h3 className="font-display text-2xl font-semibold">{selectedMemory.title}</h3>
                  </div>
                  <button
                    onClick={() => setSelectedMemory(null)}
                    className="w-8 h-8 rounded-full border-2 border-[#60483D] bg-[#FFE6A1] text-sm font-bold"
                  >
                    ✕
                  </button>
                </div>
                <div className="w-full h-48 border-2 border-[#60483D] rounded-lg overflow-hidden bg-[#FFE6A1]/30 flex items-center justify-center mb-3">
                  {selectedMemory.imageUrl ? (
                    <img src={selectedMemory.imageUrl} alt={selectedMemory.title} className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-5xl">
                      {selectedMemory.theme === "sunset" && "🌅"}
                      {selectedMemory.theme === "rain" && "🌧️"}
                      {selectedMemory.theme === "stars" && "🌠"}
                      {selectedMemory.theme === "flowers" && "🌸"}
                    </span>
                  )}
                </div>
                <p className="font-handwritten text-2xl text-[#60483D] leading-snug">
                  “{selectedMemory.caption}”
                </p>
                <p className="text-sm text-[#60483D]/85 mt-2">{selectedMemory.note}</p>
                <button
                  onClick={() => {
                    setEditingMemoryId(selectedMemory.id);
                    setEditMemoryDraft({
                      title: selectedMemory.title,
                      caption: selectedMemory.caption,
                      note: selectedMemory.note,
                      imageUrl: selectedMemory.imageUrl || "",
                    });
                  }}
                  className="mt-4 text-xs font-bold px-3.5 py-1.5 rounded-full bg-[#FFE6A1] border-2 border-[#60483D]"
                >
                  Edit Memory / Add Photo URL
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
