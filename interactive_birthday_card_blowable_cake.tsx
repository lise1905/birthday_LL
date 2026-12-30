import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  RotateCcw,
  Heart,
  Sparkles,
  Camera,
  PartyPopper,
} from 'lucide-react';

// Replace these with your GitHub username, repo name, and exact root filenames
const GITHUB_USER = 'lise1905';
const GITHUB_REPO = 'birthday_LL';
const GITHUB_BRANCH = 'main';
const repoRootUrl = (file) =>
  `https://raw.githubusercontent.com/${GITHUB_USER}/${GITHUB_REPO}/${GITHUB_BRANCH}/${encodeURIComponent(file)}`;

const DEFAULT_VIDEO_FILE = 'vc.mp4';
const DEFAULT_VIDEO_URL = repoRootUrl(DEFAULT_VIDEO_FILE);

// Responsive Confetti / Popper Canvas
function ConfettiCanvas({ burstKey }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!burstKey) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const colors = [
      '#fb7185', '#f43f5e', '#fbbf24', '#fcd34d',
      '#a78bfa', '#38bdf8', '#34d399', '#f9a8d4', '#ffffff',
    ];

    const particles = Array.from({ length: 320 }, () => {
      const fromLeft = Math.random() < 0.5;
      return {
        x: fromLeft ? 0 : canvas.width,
        y: canvas.height * (0.2 + Math.random() * 0.5),
        vx: (fromLeft ? 1 : -1) * (4 + Math.random() * 14),
        vy: -10 - Math.random() * 12,
        size: 5 + Math.random() * 8,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * 360,
        vRot: (Math.random() - 0.5) * 14,
        gravity: 0.24 + Math.random() * 0.14,
        alpha: 1,
      };
    });

    let rafId;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = 0;

      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.vx *= 0.99;
        p.rotation += p.vRot;
        p.alpha -= 0.0045;

        if (p.alpha > 0 && p.y < canvas.height + 40) {
          alive++;
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.alpha);
          ctx.translate(p.x, p.y);
          ctx.rotate((p.rotation * Math.PI) / 180);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
          ctx.restore();
        }
      });

      if (alive > 0) {
        rafId = requestAnimationFrame(animate);
      }
    };

    animate();

    return () => {
      window.removeEventListener('resize', resize);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [burstKey]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-50"
    />
  );
}

const INITIAL_PHOTOS = [
  { id: 1, title: 'Our First Selfie', src: repoRootUrl('1.jpeg'), fit: 'object-contain', rotate: '-rotate-2' },
  { id: 2, title: 'Forever and Always', src: repoRootUrl('2.jpeg'), fit: 'object-cover', rotate: '-rotate-1' },
  { id: 3, title: 'Happy Birthday Khureshi', src: repoRootUrl('3.jpeg'), fit: 'object-cover', rotate: 'rotate-1' },
];

// Helper for placing hanging garland flags cleanly along a curved string
const GARLAND_COLORS = [
  '#fb7185', '#fbbf24', '#38bdf8', '#34d399',
  '#f472b6', '#a78bfa', '#fcd34d', '#f97316',
];

function getQuadPoint(t, p0, p1, p2) {
  const mt = 1 - t;
  return {
    x: mt * mt * p0.x + 2 * mt * t * p1.x + t * t * p2.x,
    y: mt * mt * p0.y + 2 * mt * t * p1.y + t * t * p2.y,
  };
}

function buildFlags(p0, p1, p2, count, dropLen, colorOffset = 0) {
  const flags = [];
  for (let i = 1; i <= count; i++) {
    const t = i / (count + 1);
    const halfSpan = Math.min(0.032, 0.44 / (count + 1));
    const left = getQuadPoint(t - halfSpan, p0, p1, p2);
    const right = getQuadPoint(t + halfSpan, p0, p1, p2);
    const mid = getQuadPoint(t, p0, p1, p2);
    flags.push({
      key: `${colorOffset}-${i}`,
      points: `${left.x.toFixed(1)},${left.y.toFixed(1)} ${right.x.toFixed(1)},${right.y.toFixed(1)} ${mid.x.toFixed(1)},${(mid.y + dropLen).toFixed(1)}`,
      color: GARLAND_COLORS[(i + colorOffset) % GARLAND_COLORS.length],
      delay: `${((i * 0.22) % 2).toFixed(2)}s`,
      mid,
    });
  }
  return flags;
}

// Full-page draping garlands, fairy string lights, and cascading side ribbons
function FullPageGarlands() {
  const mainCurve = { p0: { x: -10, y: 8 }, p1: { x: 600, y: 175 }, p2: { x: 1210, y: 8 } };
  const leftSwag = { p0: { x: -20, y: 4 }, p1: { x: 245, y: 185 }, p2: { x: 560, y: 6 } };
  const rightSwag = { p0: { x: 640, y: 6 }, p1: { x: 955, y: 185 }, p2: { x: 1220, y: 4 } };
  const lightCurve = { p0: { x: -10, y: 36 }, p1: { x: 600, y: 215 }, p2: { x: 1210, y: 36 } };

  const mainFlags = buildFlags(mainCurve.p0, mainCurve.p1, mainCurve.p2, 15, 52, 0);
  const leftFlags = buildFlags(leftSwag.p0, leftSwag.p1, leftSwag.p2, 9, 46, 3);
  const rightFlags = buildFlags(rightSwag.p0, rightSwag.p1, rightSwag.p2, 9, 46, 5);
  const bulbs = Array.from({ length: 16 }, (_, i) => {
    const t = (i + 0.5) / 16;
    const pt = getQuadPoint(t, lightCurve.p0, lightCurve.p1, lightCurve.p2);
    return { ...pt, color: i % 3 === 0 ? '#fde68a' : i % 3 === 1 ? '#fbcfe8' : '#fef3c7', delay: `${(i * 0.2).toFixed(2)}s` };
  });

  const leftStrand = ['🌸', '✨', '💛', '🎀', '⭐', '🌸', '💖', '✨', '🌼', '💛'];
  const rightStrand = ['✨', '🎀', '💖', '🌼', '✨', '💛', '🌸', '⭐', '🎀', '💖'];

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
      <svg
        viewBox="0 0 1200 250"
        preserveAspectRatio="none"
        className="absolute top-0 left-0 w-full h-24 sm:h-28 overflow-visible"
      >
        <defs>
          <radialGradient id="garland-bulb-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fffbeb" stopOpacity="1" />
            <stop offset="45%" stopColor="#fcd34d" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
          </radialGradient>
        </defs>

        <g className="animate-garland-sway" style={{ transformOrigin: '600px 0px' }}>
          {mainFlags.map((f) => (
            <g key={`m-${f.key}`}>
              <polygon points={f.points} fill={f.color} opacity="0.92" />
              <polygon points={f.points} fill="#ffffff" opacity="0.16" />
            </g>
          ))}
          <path d="M -10 8 Q 600 175 1210 8" stroke="#fde68a" strokeWidth="3.5" fill="none" />
        </g>

        <g className="animate-garland-sway" style={{ transformOrigin: '260px 0px', animationDelay: '0.4s' }}>
          {leftFlags.map((f) => (
            <polygon key={`l-${f.key}`} points={f.points} fill={f.color} opacity="0.9" />
          ))}
          <path d="M -20 4 Q 245 185 560 6" stroke="#fde68a" strokeWidth="3" fill="none" />
        </g>
        <g className="animate-garland-sway" style={{ transformOrigin: '940px 0px', animationDelay: '0.8s' }}>
          {rightFlags.map((f) => (
            <polygon key={`r-${f.key}`} points={f.points} fill={f.color} opacity="0.9" />
          ))}
          <path d="M 640 6 Q 955 185 1220 4" stroke="#fde68a" strokeWidth="3" fill="none" />
        </g>

        <path d="M -10 36 Q 600 215 1210 36" stroke="#fef3c7" strokeWidth="2" fill="none" opacity="0.7" />
        {bulbs.map((b, i) => (
          <g key={`b-${i}`}>
            <circle cx={b.x} cy={b.y} r="14" fill="url(#garland-bulb-glow)" className="animate-glitter" style={{ animationDelay: b.delay }} />
            <circle cx={b.x} cy={b.y} r="4.5" fill={b.color} />
          </g>
        ))}
      </svg>

      <div className="absolute top-12 left-1.5 flex flex-col gap-3 text-base animate-streamer-wave">
        {leftStrand.map((icon, i) => (
          <span key={`ls-${i}`} className="drop-shadow-md opacity-90">{icon}</span>
        ))}
      </div>
      <div className="absolute top-12 right-1.5 flex flex-col gap-3 text-base animate-streamer-wave" style={{ animationDelay: '0.6s' }}>
        {rightStrand.map((icon, i) => (
          <span key={`rs-${i}`} className="drop-shadow-md opacity-90">{icon}</span>
        ))}
      </div>
    </div>
  );
}

// Ultra-decorative 3-tier birthday cake with 5 spiral candles, drips, pearl swags, rosettes & gold stand
function DecorativeCake({ candlesLit, smoking }) {
  const candles = [
    { x: 140, baseY: 90, topY: 56, stripe: '#fb7185', body: '#fff1f2', delay: '0s' },
    { x: 160, baseY: 88, topY: 49, stripe: '#f59e0b', body: '#fffbeb', delay: '0.15s' },
    { x: 180, baseY: 86, topY: 44, stripe: '#a855f7', body: '#faf5ff', delay: '0.3s' },
    { x: 200, baseY: 88, topY: 49, stripe: '#38bdf8', body: '#f0f9ff', delay: '0.2s' },
    { x: 220, baseY: 90, topY: 56, stripe: '#f43f5e', body: '#fff1f2', delay: '0.1s' },
  ];

  const sprinkles = [
    { x: 138, y: 122, c: '#fbbf24', r: 22 }, { x: 164, y: 128, c: '#38bdf8', r: -18 },
    { x: 196, y: 125, c: '#34d399', r: 35 }, { x: 220, y: 121, c: '#fb7185', r: -25 },
    { x: 112, y: 168, c: '#fde68a', r: 15 }, { x: 142, y: 162, c: '#f472b6', r: -40 },
    { x: 218, y: 164, c: '#38bdf8', r: 30 }, { x: 248, y: 170, c: '#fde68a', r: -12 },
    { x: 84, y: 232, c: '#fbbf24', r: 25 }, { x: 126, y: 226, c: '#f472b6', r: -20 },
    { x: 178, y: 228, c: '#38bdf8', r: 12 }, { x: 232, y: 224, c: '#34d399', r: -30 },
    { x: 274, y: 230, c: '#fbbf24', r: 42 },
  ];

  return (
    <div
      className="relative flex items-center justify-center select-none group"
      title={candlesLit ? 'Blow into your microphone to extinguish candles' : ''}
    >
      <div className="absolute w-72 h-72 sm:w-88 sm:h-88 rounded-full bg-gradient-to-tr from-rose-500/25 via-amber-300/25 to-pink-400/20 blur-3xl animate-pulse pointer-events-none" />

      <svg
        viewBox="0 0 360 325"
        className="w-[260px] max-w-[82vw] h-auto overflow-visible relative z-10 drop-shadow-[0_18px_35px_rgba(0,0,0,0.55)]"
      >
        <defs>
          <linearGradient id="cake-tier1" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#fda4af" />
            <stop offset="30%" stopColor="#ffe4e6" />
            <stop offset="70%" stopColor="#fecdd3" />
            <stop offset="100%" stopColor="#fb7185" />
          </linearGradient>
          <linearGradient id="cake-tier2" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#e11d48" />
            <stop offset="28%" stopColor="#fb7185" />
            <stop offset="68%" stopColor="#f43f5e" />
            <stop offset="100%" stopColor="#be123c" />
          </linearGradient>
          <linearGradient id="cake-tier3" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#fcd34d" />
            <stop offset="25%" stopColor="#fef3c7" />
            <stop offset="55%" stopColor="#fde68a" />
            <stop offset="85%" stopColor="#fbcfe8" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>
          <linearGradient id="cake-cream-drip" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#fef3c7" />
          </linearGradient>
          <linearGradient id="cake-gold-metal" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#b45309" />
            <stop offset="25%" stopColor="#fde68a" />
            <stop offset="50%" stopColor="#f59e0b" />
            <stop offset="78%" stopColor="#fef08a" />
            <stop offset="100%" stopColor="#92400e" />
          </linearGradient>
          <radialGradient id="cake-halo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fef08a" stopOpacity="0.95" />
            <stop offset="50%" stopColor="#f59e0b" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
          </radialGradient>
        </defs>

        <ellipse cx="180" cy="312" rx="118" ry="11" fill="rgba(0,0,0,0.45)" />

        <path d="M 148 282 Q 152 296 126 308 L 234 308 Q 208 296 212 282 Z" fill="url(#cake-gold-metal)" />
        <ellipse cx="180" cy="308" rx="54" ry="7" fill="#fef08a" opacity="0.7" />
        <ellipse cx="180" cy="278" rx="146" ry="13" fill="url(#cake-gold-metal)" />
        <ellipse cx="180" cy="272" rx="144" ry="12" fill="#fffbeb" opacity="0.9" />
        {Array.from({ length: 23 }).map((_, i) => (
          <circle
            key={`rim-${i}`}
            cx={44 + i * 12.3}
            cy={278 + Math.sin((i / 22) * Math.PI) * 9}
            r="3"
            fill="#fef08a"
            opacity="0.9"
          />
        ))}

        <path d="M 56 204 L 56 264 A 124 14 0 0 0 304 264 L 304 204 Z" fill="url(#cake-tier3)" />
        <ellipse cx="180" cy="204" rx="124" ry="14" fill="#fffbeb" />
        <path
          d="M 58 218 Q 88 242 118 218 Q 149 242 180 218 Q 211 242 242 218 Q 272 242 302 218"
          fill="none"
          stroke="#ffffff"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <path
          d="M 58 218 Q 88 242 118 218 Q 149 242 180 218 Q 211 242 242 218 Q 272 242 302 218"
          fill="none"
          stroke="#f59e0b"
          strokeWidth="1.5"
          strokeDasharray="3 4"
        />

        <path d="M 88 144 L 88 200 A 92 12 0 0 0 272 200 L 272 144 Z" fill="url(#cake-tier2)" />
        <ellipse cx="180" cy="144" rx="92" ry="12" fill="#ffe4e6" />
        <path
          d="M 88 144 Q 98 168 108 150 Q 118 176 128 152 Q 142 162 154 148 Q 168 172 180 150 Q 194 176 208 149 Q 222 168 234 150 Q 248 174 260 150 L 272 144 Z"
          fill="url(#cake-cream-drip)"
        />

        <path d="M 118 92 L 118 140 A 62 9 0 0 0 242 140 L 242 92 Z" fill="url(#cake-tier1)" />
        <ellipse cx="180" cy="92" rx="62" ry="9" fill="#fff1f2" />
        <path
          d="M 118 92 Q 128 114 138 98 Q 150 120 162 98 Q 174 112 186 96 Q 198 118 210 98 Q 224 116 234 98 L 242 92 Z"
          fill="url(#cake-cream-drip)"
        />

        {sprinkles.map((s, idx) => (
          <rect
            key={idx}
            x={s.x}
            y={s.y}
            width="6"
            height="2.6"
            rx="1.3"
            fill={s.c}
            transform={`rotate(${s.r} ${s.x + 3} ${s.y + 1.3})`}
          />
        ))}

        <g transform="translate(180 182)">
          <path d="M 0 0 Q -18 -14 -24 2 Q -16 14 0 0" fill="#fbbf24" stroke="#b45309" strokeWidth="1" />
          <path d="M 0 0 Q 18 -14 24 2 Q 16 14 0 0" fill="#fbbf24" stroke="#b45309" strokeWidth="1" />
          <path d="M -3 3 L -12 22 L -4 19 L 0 4" fill="#f59e0b" />
          <path d="M 3 3 L 12 22 L 4 19 L 0 4" fill="#f59e0b" />
          <circle cx="0" cy="0" r="4.5" fill="#fef08a" stroke="#b45309" strokeWidth="1" />
        </g>

        {[{ x: 126, y: 92 }, { x: 234, y: 92 }, { x: 150, y: 95 }, { x: 210, y: 95 }].map((st, idx) => (
          <g key={`st-${idx}`} transform={`translate(${st.x} ${st.y})`}>
            <path d="M -5 0 Q 0 11 5 0 Q 0 -6 -5 0" fill="#e11d48" />
            <path d="M -4 -3 Q 0 -7 4 -3" stroke="#16a34a" strokeWidth="2" fill="none" strokeLinecap="round" />
          </g>
        ))}

        {candles.map((c, idx) => (
          <g key={`candle-${idx}`}>
            <rect x={c.x - 4} y={c.topY} width="8" height={c.baseY - c.topY} rx="3" fill={c.body} stroke={c.stripe} strokeWidth="0.8" />
            <line x1={c.x - 3.5} y1={c.topY + 8} x2={c.x + 3.5} y2={c.topY + 4} stroke={c.stripe} strokeWidth="2" />
            <line x1={c.x - 3.5} y1={c.topY + 18} x2={c.x + 3.5} y2={c.topY + 14} stroke={c.stripe} strokeWidth="2" />
            <line x1={c.x - 3.5} y1={c.topY + 28} x2={c.x + 3.5} y2={c.topY + 24} stroke={c.stripe} strokeWidth="2" />
            <line x1={c.x} y1={c.topY} x2={c.x} y2={c.topY - 5} stroke="#4b5563" strokeWidth="1.4" />

            {candlesLit && (
              <g className="animate-flame-flicker" style={{ transformOrigin: `${c.x}px ${c.topY - 6}px`, animationDelay: c.delay }}>
                <circle cx={c.x} cy={c.topY - 13} r="15" fill="url(#cake-halo)" />
                <path d={`M ${c.x} ${c.topY - 22} Q ${c.x + 6} ${c.topY - 11} ${c.x} ${c.topY - 6} Q ${c.x - 6} ${c.topY - 11} ${c.x} ${c.topY - 22}`} fill="#f59e0b" />
                <path d={`M ${c.x} ${c.topY - 17} Q ${c.x + 3} ${c.topY - 10} ${c.x} ${c.topY - 7} Q ${c.x - 3} ${c.topY - 10} ${c.x} ${c.topY - 17}`} fill="#fef08a" />
              </g>
            )}

            {smoking && !candlesLit && (
              <circle
                cx={c.x}
                cy={c.topY - 8}
                r="5"
                fill="rgba(226,232,240,0.65)"
                className="animate-smoke-rise"
                style={{ animationDelay: c.delay }}
              />
            )}
          </g>
        ))}
      </svg>
    </div>
  );
}

export function App() {
  const [stage, setStage] = useState('cake');
  const [candlesLit, setCandlesLit] = useState(true);
  const [smoking, setSmoking] = useState(false);
  const [burstKey, setBurstKey] = useState(0);

  const [flapOpen, setFlapOpen] = useState(false);
  const [letterOut, setLetterOut] = useState(false);
  const [letterFading, setLetterFading] = useState(false);

  const [photos, setPhotos] = useState(INITIAL_PHOTOS);
  const [celebrityVideoSrc, setCelebrityVideoSrc] = useState(DEFAULT_VIDEO_URL);
  const [celebrityVideoName, setCelebrityVideoName] = useState(DEFAULT_VIDEO_FILE);

  const [micActive, setMicActive] = useState(false);
  const [micLevel, setMicLevel] = useState(0);
  const [musicOn, setMusicOn] = useState(false);
  const [listeningThanks, setListeningThanks] = useState(false);
  const [listeningFinale, setListeningFinale] = useState(false);

  const audioCtxRef = useRef(null);
  const streamRef = useRef(null);
  const rafMicRef = useRef(null);
  const recognitionRef = useRef(null);
  const celebrityVideoRef = useRef(null);
  const melodyCtxRef = useRef(null);
  const melodyTimerRef = useRef(null);
  const melodyStepRef = useRef(0);

  const triggerConfetti = useCallback(() => {
    setBurstKey((prev) => prev + 1);
  }, []);

  const blowCandles = useCallback(() => {
    if (!candlesLit) return;
    setCandlesLit(false);
    setSmoking(true);
    triggerConfetti();

    setTimeout(() => {
      setSmoking(false);
      setStage('envelope');
    }, 1800);
  }, [candlesLit, triggerConfetti]);

  const startMic = useCallback(async () => {
    try {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
      }
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        await audioCtxRef.current.close().catch(() => {});
      }

      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      const audioCtx = new AudioCtx();
      audioCtxRef.current = audioCtx;
      if (audioCtx.state === 'suspended') {
        await audioCtx.resume();
      }
      const analyser = audioCtx.createAnalyser();
      analyser.fftSize = 256;
      analyser.smoothingTimeConstant = 0.4;
      const source = audioCtx.createMediaStreamSource(stream);
      source.connect(analyser);

      setMicActive(true);
      const dataArray = new Uint8Array(analyser.frequencyBinCount);
      let sustainedBlowFrames = 0;

      const checkBlow = () => {
        analyser.getByteFrequencyData(dataArray);
        const lowBins = dataArray.slice(0, 24);
        const lowAvg = lowBins.reduce((a, b) => a + b, 0) / lowBins.length;
        const level = Math.min(100, Math.round((lowAvg / 75) * 100));
        setMicLevel(level);

        if (lowAvg > 45 && stage === 'cake' && candlesLit) {
          sustainedBlowFrames += 1;
          if (sustainedBlowFrames >= 6) {
            blowCandles();
            return;
          }
        } else {
          sustainedBlowFrames = 0;
        }
        rafMicRef.current = requestAnimationFrame(checkBlow);
      };
      checkBlow();
    } catch (e) {
      setMicActive(false);
    }
  }, [stage, candlesLit, blowCandles]);

  useEffect(() => {
    startMic();
    return () => {
      if (rafMicRef.current) cancelAnimationFrame(rafMicRef.current);
      if (streamRef.current) streamRef.current.getTracks().forEach((t) => t.stop());
      if (audioCtxRef.current) audioCtxRef.current.close().catch(() => {});
    };
  }, [startMic]);

  const toggleMusic = () => {
    setMusicOn((prev) => !prev);
  };

  useEffect(() => {
    const stopMelody = () => {
      if (melodyTimerRef.current) {
        clearTimeout(melodyTimerRef.current);
        melodyTimerRef.current = null;
      }
      if (melodyCtxRef.current && melodyCtxRef.current.state !== 'closed') {
        melodyCtxRef.current.close().catch(() => {});
        melodyCtxRef.current = null;
      }
    };

    if (!musicOn || stage === 'video') {
      stopMelody();
      return;
    }

    const notes = [
      { f: 261.63, d: 0.35 }, { f: 261.63, d: 0.2 }, { f: 293.66, d: 0.55 }, { f: 261.63, d: 0.55 }, { f: 349.23, d: 0.55 }, { f: 329.63, d: 1.0 },
      { f: 261.63, d: 0.35 }, { f: 261.63, d: 0.2 }, { f: 293.66, d: 0.55 }, { f: 261.63, d: 0.55 }, { f: 392.0, d: 0.55 }, { f: 349.23, d: 1.0 },
      { f: 261.63, d: 0.35 }, { f: 261.63, d: 0.2 }, { f: 523.25, d: 0.55 }, { f: 440.0, d: 0.55 }, { f: 349.23, d: 0.55 }, { f: 329.63, d: 0.55 }, { f: 293.66, d: 1.0 },
      { f: 466.16, d: 0.35 }, { f: 466.16, d: 0.2 }, { f: 440.0, d: 0.55 }, { f: 349.23, d: 0.55 }, { f: 392.0, d: 0.55 }, { f: 349.23, d: 1.2 },
    ];

    let cancelled = false;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    melodyCtxRef.current = ctx;

    const playNext = async () => {
      if (cancelled) return;
      try {
        if (ctx.state === 'suspended') {
          await ctx.resume();
        }
        const note = notes[melodyStepRef.current % notes.length];
        melodyStepRef.current += 1;

        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(note.f, now);

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(0.05, now + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + note.d);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + note.d + 0.02);

        melodyTimerRef.current = setTimeout(playNext, note.d * 1000);
      } catch (e) {
        // Ignore autoplay restrictions until user interacts
      }
    };

    playNext();

    return () => {
      cancelled = true;
      stopMelody();
    };
  }, [musicOn, stage]);

  useEffect(() => {
    if (stage !== 'envelope') return;
    setFlapOpen(false);
    setLetterOut(false);
    setLetterFading(false);

    const openTimer = setTimeout(() => {
      setFlapOpen(true);
      setLetterOut(true);
    }, 2000);

    const closeTimer = setTimeout(() => {
      setLetterOut(false);
      setFlapOpen(false);
      setLetterFading(true);
    }, 12000);

    const showPhotosTimer = setTimeout(() => {
      setStage('photos');
      triggerConfetti();
    }, 14000);

    return () => {
      clearTimeout(openTimer);
      clearTimeout(closeTimer);
      clearTimeout(showPhotosTimer);
    };
  }, [stage, triggerConfetti]);

  useEffect(() => {
    if (stage !== 'envelope') {
      if (recognitionRef.current) {
        try { recognitionRef.current.stop(); } catch (e) {}
      }
      setListeningThanks(false);
      return;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) return;

    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = 'en-US';
    recognitionRef.current = recognition;

    recognition.onresult = (event) => {
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript.toLowerCase();
        if (transcript.includes('thank you') || transcript.includes('thankyou') || transcript.includes('thanks')) {
          setLetterOut(false);
          setFlapOpen(false);
          setLetterFading(true);
          setTimeout(() => {
            setStage('photos');
            triggerConfetti();
          }, 500);
          break;
        }
      }
    };

    try {
      recognition.start();
      setListeningThanks(true);
    } catch (e) {
      setListeningThanks(false);
    }

    return () => {
      try { recognition.stop(); } catch (e) {}
    };
  }, [stage, triggerConfetti]);

  useEffect(() => {
    if (stage !== 'photos') {
      setListeningFinale(false);
      return;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) return;

    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = 'en-US';

    recognition.onresult = (event) => {
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript.toLowerCase();
        if (
          transcript.includes('what is that') ||
          transcript.includes('what is this') ||
          transcript.includes("what's that")
        ) {
          setStage('finale');
          triggerConfetti();
          break;
        }
      }
    };

    try {
      recognition.start();
      setListeningFinale(true);
    } catch (e) {
      setListeningFinale(false);
    }

    return () => {
      try { recognition.stop(); } catch (e) {}
    };
  }, [stage, triggerConfetti]);

  useEffect(() => {
    if (stage === 'finale') {
      triggerConfetti();
      const videoTimer = setTimeout(() => setStage('video'), 5000);
      return () => clearTimeout(videoTimer);
    }
  }, [stage, triggerConfetti]);

  const handleVideoTimeUpdate = useCallback(() => {
    const video = celebrityVideoRef.current;
    if (!video) return;
    const maxEndTime = Number.isFinite(video.duration) && video.duration > 2
      ? Math.min(56, video.duration - 2)
      : 56;
    if (video.currentTime >= maxEndTime) {
      video.pause();
      triggerConfetti();
    }
  }, [triggerConfetti]);

  const handlePhotoUpload = (id, file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      setPhotos((prev) =>
        prev.map((p) => (p.id === id ? { ...p, src: e.target.result } : p))
      );
    };
    reader.readAsDataURL(file);
  };

  const handleCelebrityVideoUpload = (file) => {
    if (!file) return;
    if (celebrityVideoSrc && celebrityVideoSrc.startsWith('blob:')) {
      URL.revokeObjectURL(celebrityVideoSrc);
    }
    const objectUrl = URL.createObjectURL(file);
    setCelebrityVideoSrc(objectUrl);
    setCelebrityVideoName(file.name);
  };

  useEffect(() => {
    return () => {
      if (celebrityVideoSrc && celebrityVideoSrc.startsWith('blob:')) {
        URL.revokeObjectURL(celebrityVideoSrc);
      }
    };
  }, [celebrityVideoSrc]);

  const resetAll = () => {
    setStage('cake');
    setCandlesLit(true);
    setSmoking(false);
    setFlapOpen(false);
    setLetterOut(false);
    setLetterFading(false);
  };

  return (
    <div className="min-h-screen w-full bg-slate-950 flex items-center justify-center sm:p-4">
      <div className="min-h-screen sm:min-h-[820px] sm:max-h-[92vh] w-full max-w-[430px] relative overflow-y-auto overflow-x-hidden bg-gradient-to-br from-rose-950 via-purple-950 to-slate-950 text-white flex flex-col items-center justify-center p-4 sm:rounded-[2.5rem] sm:border-[6px] sm:border-slate-800 sm:shadow-[0_25px_70px_rgba(0,0,0,0.75)]">
        <ConfettiCanvas burstKey={burstKey} />

        <div className="absolute top-3 right-3 z-40 flex items-center gap-2">
          <button
            onClick={toggleMusic}
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 transition"
            title={musicOn ? 'Mute Music' : 'Play Happy Birthday Music'}
          >
            {musicOn ? <Volume2 className="w-4 h-4 text-amber-300" /> : <VolumeX className="w-4 h-4 text-white/70" />}
          </button>
          {stage !== 'cake' && (
            <button
              onClick={resetAll}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 transition"
              title="Replay"
            >
              <RotateCcw className="w-4 h-4 text-rose-200" />
            </button>
          )}
        </div>

        {stage === 'cake' && (
          <div className="flex flex-col items-center text-center w-full z-10 relative pt-16 pb-6">
            <FullPageGarlands />

            <div className="relative flex flex-col items-center mb-4">
              <DecorativeCake
                candlesLit={candlesLit}
                smoking={smoking}
              />
            </div>

            {candlesLit && (
              <div className="w-full max-w-[260px] mb-4 flex flex-col items-center gap-1.5">
                <div className="px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-amber-200/30 text-amber-200 text-xs shadow-md">
                  {micActive
                    ? 'Blow into your mic to put out the candles!'
                    : 'Enable Mic & blow to put out the candles!'}
                </div>
                {micActive && (
                  <div className="w-44 h-2 rounded-full bg-white/15 overflow-hidden border border-white/10">
                    <div
                      className="h-full bg-gradient-to-r from-emerald-400 via-amber-300 to-rose-400 transition-all duration-75"
                      style={{ width: `${micLevel}%` }}
                    />
                  </div>
                )}
              </div>
            )}

            <div className="flex flex-col w-full max-w-[260px] items-center justify-center gap-2.5">
              <button
                onClick={startMic}
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 text-sm transition"
              >
                {micActive ? <Mic className="w-4 h-4 text-emerald-300 animate-pulse" /> : <MicOff className="w-4 h-4 text-rose-300" />}
                {micActive ? `Listening for Blow (${micLevel}%)` : 'Enable Mic to Blow'}
              </button>
            </div>
          </div>
        )}

        {stage === 'envelope' && (
          <div
            className={`flex flex-col items-center justify-center w-full z-10 transition-all duration-1000 ${
              letterFading ? 'opacity-0 scale-50 translate-x-20 translate-y-20' : 'opacity-100 scale-100'
            }`}
          >
            <div className="relative w-full h-[380px] bg-gradient-to-br from-rose-900 via-rose-800 to-pink-900 rounded-2xl shadow-[0_25px_60px_rgba(0,0,0,0.6)] border border-amber-300/40 overflow-hidden">
              <div
                className={`absolute top-0 inset-x-0 h-24 bg-gradient-to-b from-rose-950 to-rose-800 border-b border-amber-300/40 flex items-center justify-center transition-all duration-700 origin-top z-20 ${
                  flapOpen ? '-translate-y-16 opacity-30' : 'translate-y-0 opacity-100'
                }`}
              >
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-300 to-rose-500 flex items-center justify-center shadow-lg border-2 border-amber-100">
                  <Heart className="w-6 h-6 text-white fill-white" />
                </div>
              </div>

              <div
                className={`absolute inset-3 rounded-xl bg-gradient-to-b from-amber-50 to-rose-50 text-rose-950 p-4 shadow-inner overflow-y-auto transition-all duration-700 ${
                  letterOut ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
              >
                <h2 className="text-lg font-serif font-bold text-rose-800 mb-2.5">
                  Dear Ligin,
                </h2>
                <p className="text-sm leading-relaxed font-serif space-y-2 text-rose-900/90">
                  Wishing you the happiest of birthdays! May the year ahead bring you endless happiness, joy, and everything your heart desires.
                </p>
                <p className="text-sm leading-relaxed font-serif mt-2.5 text-rose-900/90">
                  I am forever grateful knowing that by your next birthday, we will be celebrating it together as husband and wife. Thank you so much, my love, for choosing me.
                </p>
                <p className="text-sm leading-relaxed font-serif mt-2.5 text-rose-900/90">
                  I won’t write too much here—just know how deeply you are loved. Once again, happy birthday!
                </p>
                <p className="text-sm font-serif font-semibold text-rose-800 mt-4 text-right">
                  With all my love,<br />Lis
                </p>
              </div>
            </div>

            {listeningThanks && (
              <div className="mt-4 flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs text-rose-100">
                <Mic className="w-3.5 h-3.5 text-emerald-300 animate-pulse" />
                Say &ldquo;Thank you&rdquo; to open your photos
              </div>
            )}

            <button
              onClick={() => {
                setStage('photos');
                triggerConfetti();
              }}
              className="mt-4 px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-xs transition"
            >
              View Photos &amp; Sparkles
            </button>
          </div>
        )}

        {stage === 'photos' && (
          <div className="flex flex-col items-center w-full z-10 py-6">
            <div className="flex items-center gap-2 mb-5">
              <Sparkles className="w-5 h-5 text-amber-300 animate-glitter" />
              <h2 className="text-xl font-bold bg-gradient-to-r from-amber-200 via-pink-200 to-rose-300 bg-clip-text text-transparent text-center">
                Our Cherished Memories
              </h2>
              <Sparkles className="w-5 h-5 text-amber-300 animate-glitter" />
            </div>

            <div className="flex flex-col gap-5 w-full px-3">
              {photos.map((photo) => (
                <label
                  key={photo.id}
                  className={`cursor-pointer group bg-white p-2.5 pb-4 rounded-xl shadow-2xl transform transition duration-300 hover:scale-[1.02] hover:rotate-0 ${photo.rotate}`}
                >
                  <div className="aspect-[3/4] w-full rounded-lg bg-rose-50 overflow-hidden flex items-center justify-center relative border border-rose-100">
                    {photo.src ? (
                      <img
                        src={photo.src}
                        alt={photo.title}
                        className={`w-full h-full ${photo.fit}`}
                      />
                    ) : (
                      <div className="flex flex-col items-center text-rose-400 p-4 text-center">
                        <Camera className="w-8 h-8 mb-2" />
                        <span className="text-xs font-medium">Tap to add photo</span>
                      </div>
                    )}
                  </div>
                  <p className="mt-2.5 text-center text-rose-900 font-serif font-semibold text-sm">
                    {photo.title}
                  </p>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => handlePhotoUpload(photo.id, e.target.files?.[0])}
                  />
                </label>
              ))}
            </div>

            <button
              onClick={() => setStage('finale')}
              className="mt-6 flex items-center gap-2 px-7 py-3 rounded-full bg-gradient-to-r from-amber-400 via-rose-500 to-pink-500 hover:opacity-90 font-bold text-white text-sm shadow-xl transition"
            >
              <PartyPopper className="w-4 h-4" />
              Grand Finale
            </button>

            {listeningFinale && (
              <div className="mt-3 flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs text-rose-100">
                <Mic className="w-3.5 h-3.5 text-emerald-300 animate-pulse" />
                Say &ldquo;what is that&rdquo; for the Grand Finale
              </div>
            )}
          </div>
        )}

        {stage === 'finale' && (
          <div className="relative flex flex-col items-center text-center z-10 w-full px-3 py-5 rounded-3xl bg-gradient-to-b from-purple-900/90 via-rose-950/90 to-slate-950/90 border border-amber-300/40 shadow-[0_0_60px_rgba(251,191,36,0.35)] overflow-hidden">
            <div className="w-full flex justify-around mb-2">
              {Array.from({ length: 8 }).map((_, i) => (
                <div
                  key={i}
                  className="w-2.5 h-2.5 rounded-full bg-amber-200 shadow-[0_0_16px_rgba(253,230,138,1)] animate-glitter"
                  style={{ animationDelay: `${i * 0.18}s` }}
                />
              ))}
            </div>

            <div className="flex items-center justify-center gap-1 mb-3">
              {['border-t-rose-400', 'border-t-amber-300', 'border-t-sky-400', 'border-t-emerald-400', 'border-t-pink-400', 'border-t-violet-400', 'border-t-amber-300', 'border-t-rose-400'].map((c, idx) => (
                <div
                  key={idx}
                  className={`w-0 h-0 border-l-[10px] border-r-[10px] border-t-[16px] border-l-transparent border-r-transparent ${c} drop-shadow-md`}
                />
              ))}
            </div>

            <div className="flex gap-4 text-3xl mb-2">
              <span className="animate-balloon">🎈</span>
              <span className="animate-balloon" style={{ animationDelay: '0.2s' }}>🎊</span>
            </div>

            <h2 className="text-xl font-extrabold bg-gradient-to-r from-amber-200 via-pink-200 to-rose-300 bg-clip-text text-transparent drop-shadow-lg mb-2">
              Happy Birthday, Ligin! 🎉
            </h2>

            <div className="relative flex flex-col items-center justify-center gap-3 px-4 py-6 border-b-2 border-amber-300/30 bg-gradient-to-t from-black/40 to-transparent rounded-2xl w-full">
              <div className="flex items-center justify-center gap-3 text-4xl">
                <span className="animate-balloon">🎈</span>
                <span className="animate-note-float text-amber-300 text-2xl">✨</span>
                <span className="animate-balloon" style={{ animationDelay: '0.3s' }}>🎁</span>
                <span className="animate-note-float text-pink-300 text-2xl" style={{ animationDelay: '0.5s' }}>♥</span>
                <span className="animate-balloon" style={{ animationDelay: '0.6s' }}>🎈</span>
              </div>
              <p className="text-sm font-serif text-rose-100/95 leading-relaxed max-w-[260px]">
                Cheers to another wonderful year ahead, filled with laughter, warmth, and unforgettable moments.
              </p>
            </div>

            <div className="mt-2 flex flex-col items-center">
              <div className="flex gap-2 mb-[-6px] z-10">
                <span className="text-base animate-pulse">🕯️</span>
                <span className="text-base animate-pulse" style={{ animationDelay: '0.2s' }}>🕯️</span>
                <span className="text-base animate-pulse" style={{ animationDelay: '0.4s' }}>🕯️</span>
              </div>
              <div className="w-36 h-9 rounded-t-xl bg-gradient-to-r from-pink-300 via-rose-200 to-pink-300 border-b-4 border-amber-300 shadow-[0_0_25px_rgba(251,191,36,0.5)] flex items-center justify-center text-xs">
                🍓 ✨ 🍓 ✨ 🍓
              </div>
            </div>

            <div className="mt-4 w-full flex flex-col gap-2">
              <label className="cursor-pointer w-full py-2.5 px-4 rounded-xl bg-white/10 hover:bg-white/20 border border-amber-200/30 text-xs font-medium text-amber-100 transition">
                {celebrityVideoSrc ? `Change Celebrity Video (${celebrityVideoName})` : 'Attach Celebrity Wishes Video'}
                <input
                  type="file"
                  accept="video/*"
                  className="hidden"
                  onChange={(e) => handleCelebrityVideoUpload(e.target.files?.[0])}
                />
              </label>
              <button
                onClick={() => setStage('video')}
                className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-amber-400 via-rose-500 to-pink-500 hover:opacity-95 text-xs font-bold text-white shadow-lg transition"
              >
                Play Celebrity Wishes Video
              </button>
            </div>
          </div>
        )}

        {stage === 'video' && (
          <div className="flex flex-col items-center text-center z-10 w-full px-2 py-4">
            <h2 className="text-lg font-bold bg-gradient-to-r from-amber-200 via-pink-200 to-rose-300 bg-clip-text text-transparent mb-3">
              Special Birthday Wishes for Ligin
            </h2>

            {celebrityVideoSrc ? (
              <div className="relative w-full rounded-2xl overflow-hidden bg-black border border-amber-300/40 shadow-2xl">
                <video
                  ref={celebrityVideoRef}
                  src={celebrityVideoSrc}
                  controls
                  autoPlay
                  playsInline
                  muted={false}
                  onTimeUpdate={handleVideoTimeUpdate}
                  onEnded={() => {
                    triggerConfetti();
                  }}
                  className="w-full max-h-[520px] object-contain bg-black"
                />
                {/* Mask out the bottom-left Instagram watermark/icon overlay during playback */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-10 left-2 w-28 h-9 rounded-md bg-black/95 backdrop-blur-sm flex items-center justify-center text-[10px] tracking-wider uppercase text-amber-200/80 font-medium"
                >
                  For Ligin
                </div>
              </div>
            ) : (
              <label className="cursor-pointer w-full aspect-[9/14] max-h-[460px] rounded-2xl bg-white/5 hover:bg-white/10 border-2 border-dashed border-amber-300/40 flex flex-col items-center justify-center p-6 gap-3 transition">
                <PartyPopper className="w-10 h-10 text-amber-300" />
                <p className="text-sm font-semibold text-amber-100">
                  Attach the Celebrity Wishes Video
                </p>
                <p className="text-xs text-rose-100/75 max-w-[240px]">
                  Select your MP4/MOV video file to play it right before the ending.
                </p>
                <input
                  type="file"
                  accept="video/*"
                  className="hidden"
                  onChange={(e) => handleCelebrityVideoUpload(e.target.files?.[0])}
                />
              </label>
            )}

            <div className="mt-4 flex items-center gap-2.5 w-full">
              <label className="cursor-pointer flex-1 py-2.5 px-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-xs transition">
                Replace Video
                <input
                  type="file"
                  accept="video/*"
                  className="hidden"
                  onChange={(e) => handleCelebrityVideoUpload(e.target.files?.[0])}
                />
              </label>
              <button
                onClick={resetAll}
                className="flex-1 py-2.5 px-3 rounded-full bg-gradient-to-r from-amber-400 to-rose-500 text-xs font-semibold text-white transition"
              >
                Watch Again
              </button>
            </div>
          </div>
        )}

        <style>{`
        @keyframes glitterTwinkle {
          0%, 100% { opacity: 0.15; transform: scale(0.6) rotate(0deg); }
          50% { opacity: 1; transform: scale(1.3) rotate(45deg); }
        }
        .animate-glitter {
          animation: glitterTwinkle 2.4s ease-in-out infinite;
        }
        @keyframes animalSway {
          0%, 100% { transform: rotate(-6deg) translateX(-3px); }
          50% { transform: rotate(6deg) translateX(3px); }
        }
        .animate-animal-sway {
          animation: animalSway 0.85s ease-in-out infinite;
        }
        @keyframes armWave {
          0%, 100% { transform: rotate(-18deg); }
          50% { transform: rotate(18deg); }
        }
        .animate-arm-wave {
          animation: armWave 0.65s ease-in-out infinite;
        }
        @keyframes singMouth {
          0%, 100% { transform: scaleY(0.55); }
          40% { transform: scaleY(1.25); }
          70% { transform: scaleY(0.85); }
        }
        .animate-sing-mouth {
          animation: singMouth 0.45s ease-in-out infinite;
        }
        @keyframes noteFloat {
          0% { opacity: 0; transform: translateY(6px) scale(0.8) rotate(-10deg); }
          30% { opacity: 1; }
          100% { opacity: 0; transform: translateY(-22px) scale(1.2) rotate(12deg); }
        }
        .animate-note-float {
          animation: noteFloat 1.8s ease-out infinite;
        }
        @keyframes floatBalloon {
          0%, 100% { transform: translateY(0) rotate(-3deg); }
          50% { transform: translateY(-10px) rotate(3deg); }
        }
        .animate-balloon {
          animation: floatBalloon 2.4s ease-in-out infinite;
        }
        @keyframes garlandSway {
          0%, 100% { transform: rotate(-0.8deg); }
          50% { transform: rotate(0.8deg); }
        }
        .animate-garland-sway {
          animation: garlandSway 4.2s ease-in-out infinite;
        }
        @keyframes streamerWave {
          0%, 100% { transform: translateX(-3px) rotate(-0.6deg); }
          50% { transform: translateX(3px) rotate(0.6deg); }
        }
        .animate-streamer-wave {
          animation: streamerWave 3.6s ease-in-out infinite;
        }
        @keyframes flameFlicker {
          0%, 100% { transform: scaleY(1) scaleX(1) rotate(-1.5deg); }
          25% { transform: scaleY(1.08) scaleX(0.94) rotate(2deg); }
          50% { transform: scaleY(0.95) scaleX(1.05) rotate(-2deg); }
          75% { transform: scaleY(1.1) scaleX(0.95) rotate(1.2deg); }
        }
        .animate-flame-flicker {
          animation: flameFlicker 0.65s ease-in-out infinite;
        }
        @keyframes smokeRise {
          0% { opacity: 0.85; transform: translateY(0) scale(0.85); }
          100% { opacity: 0; transform: translateY(-48px) scale(1.65); }
        }
        .animate-smoke-rise {
          animation: smokeRise 1.7s ease-out forwards;
        }
        @keyframes popIn {
          0% { opacity: 0; transform: scale(0.82) translateY(14px); }
          100% { opacity: 1; transform: scale(1) translateY(0); }
        }
        .animate-pop-in {
          animation: popIn 0.7s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
      `}</style>
      </div>
    </div>
  );
}

export default App;