import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Headphones, Heart, Music2, Sparkles, Star, WandSparkles } from "lucide-react";

const PARTICLES = [
  { x: 8, y: 18, size: 2, delay: 0.2 },
  { x: 17, y: 72, size: 3, delay: 1.8 },
  { x: 25, y: 36, size: 1.5, delay: 0.9 },
  { x: 34, y: 84, size: 2, delay: 2.6 },
  { x: 43, y: 14, size: 1.5, delay: 1.4 },
  { x: 54, y: 78, size: 2.5, delay: 0.6 },
  { x: 63, y: 24, size: 2, delay: 2.2 },
  { x: 72, y: 65, size: 1.5, delay: 1.1 },
  { x: 81, y: 16, size: 2.5, delay: 2.9 },
  { x: 91, y: 49, size: 2, delay: 0.4 },
  { x: 12, y: 91, size: 1.5, delay: 2.1 },
  { x: 88, y: 87, size: 3, delay: 1.6 },
];

const DOODLES = [
  { type: "headphones", className: "welcome-doodle-headphones" },
  { type: "music", className: "welcome-doodle-music" },
  { type: "heart", className: "welcome-doodle-heart" },
  { type: "star", className: "welcome-doodle-star" },
  { type: "wand", className: "welcome-doodle-wand" },
  { type: "sparkle", className: "welcome-doodle-sparkle" },
  { type: "note", className: "welcome-doodle-note" },
  { type: "tiny-heart", className: "welcome-doodle-tiny-heart" },
];

function Doodle({ type }) {
  if (type === "headphones") return <Headphones size={34} strokeWidth={1.25} />;
  if (type === "music") return <Music2 size={24} strokeWidth={1.25} />;
  if (type === "heart" || type === "tiny-heart") return <Heart size={type === "tiny-heart" ? 16 : 22} strokeWidth={1.25} />;
  if (type === "wand") return <WandSparkles size={23} strokeWidth={1.25} />;
  if (type === "sparkle") return <Sparkles size={22} strokeWidth={1.25} />;
  if (type === "note") return <Music2 size={18} strokeWidth={1.25} />;
  return <Star size={20} strokeWidth={1.25} />;
}

export default function WelcomeScreen({ onReady }) {
  const reduceMotion = useReducedMotion();
  const [leaving, setLeaving] = useState(false);
  const [pressed, setPressed] = useState(false);
  const leavingRef = useRef(false);
  const motionEnabled = !reduceMotion;

  const handleReady = () => {
    if (leavingRef.current) return;
    leavingRef.current = true;
    setPressed(true);
    window.setTimeout(() => setLeaving(true), 180);
    window.setTimeout(onReady, 1050);
  };

  return (
    <AnimatePresence>
      {!leaving && (
        <motion.section
          key="welcome"
          className="welcome-screen"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.025, filter: "blur(16px)" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          aria-label="Headphone welcome screen"
        >
          <div className="welcome-universe" aria-hidden="true">
            <motion.div
              className="welcome-orb welcome-orb-one"
              animate={motionEnabled ? { x: [0, 80, -20, 0], y: [0, -45, 35, 0], scale: [1, 1.18, 0.92, 1] } : undefined}
              transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="welcome-orb welcome-orb-two"
              animate={motionEnabled ? { x: [0, -70, 35, 0], y: [0, 30, -50, 0], scale: [1, 0.88, 1.16, 1] } : undefined}
              transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="welcome-orb welcome-orb-three"
              animate={motionEnabled ? { x: [0, 30, -55, 0], y: [0, 55, 18, 0], rotate: [0, 90, 180, 360] } : undefined}
              transition={{ duration: 28, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="welcome-liquid-sheen"
              animate={motionEnabled ? { rotate: [0, 7, -5, 0], scale: [1, 1.08, 0.98, 1] } : undefined}
              transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
            />
            <div className="welcome-grid" />
            <div className="welcome-stars">
              {PARTICLES.map((particle, index) => (
                <motion.span
                  key={index}
                  className="welcome-particle"
                  style={{ left: `${particle.x}%`, top: `${particle.y}%`, width: particle.size, height: particle.size }}
                  animate={motionEnabled ? { opacity: [0.18, 0.95, 0.18], y: [0, -12, 0], scale: [0.8, 1.25, 0.8] } : { opacity: 0.6 }}
                  transition={{ duration: 4 + (index % 4), delay: particle.delay, repeat: Infinity, ease: "easeInOut" }}
                />
              ))}
            </div>
            <div className="welcome-vignette" />
          </div>

          {DOODLES.map((doodle) => (
            <motion.div
              key={doodle.type}
              className={`welcome-doodle ${doodle.className}`}
              animate={motionEnabled ? { y: [0, -12, 0], rotate: [-4, 4, -4], opacity: [0.38, 0.8, 0.38] } : { opacity: 0.55 }}
              transition={{ duration: doodle.type === "headphones" ? 7 : 5 + doodle.type.length, repeat: Infinity, ease: "easeInOut" }}
              aria-hidden="true"
            >
              <Doodle type={doodle.type} />
            </motion.div>
          ))}

          <svg className="welcome-swirl welcome-swirl-left" viewBox="0 0 240 240" fill="none" aria-hidden="true">
            <path d="M8 188C72 226 163 192 146 128C132 76 53 84 62 132C69 170 128 160 126 119" stroke="url(#welcomeSwirlLeft)" strokeWidth="1.2" strokeLinecap="round" />
            <defs>
              <linearGradient id="welcomeSwirlLeft" x1="0" y1="0" x2="1" y2="1">
                <stop stopColor="#a78bfa" stopOpacity="0" />
                <stop offset="0.5" stopColor="#67e8f9" stopOpacity="0.8" />
                <stop offset="1" stopColor="#f9a8d4" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>
          <svg className="welcome-swirl welcome-swirl-right" viewBox="0 0 240 240" fill="none" aria-hidden="true">
            <path d="M230 54C164 14 78 48 95 112C109 164 188 156 179 108C172 70 113 80 115 121" stroke="url(#welcomeSwirlRight)" strokeWidth="1.2" strokeLinecap="round" />
            <defs>
              <linearGradient id="welcomeSwirlRight" x1="0" y1="0" x2="1" y2="1">
                <stop stopColor="#f5c451" stopOpacity="0" />
                <stop offset="0.5" stopColor="#f0abfc" stopOpacity="0.75" />
                <stop offset="1" stopColor="#60a5fa" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>

          <div className="welcome-content">
            <motion.div
              className="welcome-eyebrow"
              initial={{ opacity: 0, y: 12, letterSpacing: "0.7em" }}
              animate={{ opacity: 1, y: 0, letterSpacing: "0.42em" }}
              transition={{ duration: 1.1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <span /> Before you move ahead <span />
            </motion.div>

            <div className="welcome-title-wrap">
              <motion.div
                className="welcome-title-halo"
                animate={motionEnabled ? { opacity: [0.42, 0.72, 0.42], scale: [0.92, 1.08, 0.92] } : { opacity: 0.5 }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                aria-hidden="true"
              />
              <motion.h1
                className="welcome-title font-serif-display"
                initial={{ opacity: 0, y: 24, filter: "blur(14px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 1.4, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
              >
                This will sound immersive
                <span className="welcome-title-gradient">with headphones.</span>
                <span className="welcome-title-sweep" aria-hidden="true" />
              </motion.h1>
            </div>

            <motion.p
              className="welcome-message font-body"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 2.25, ease: [0.22, 1, 0.36, 1] }}
            >
              Please, it&apos;s a request to connect your <strong>headphones</strong> or <strong>earbuds</strong> before moving ahead. <span className="welcome-message-heart">🥹</span>
            </motion.p>

            <motion.div
              className="welcome-action-wrap"
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 1, delay: 2.9, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.button
                type="button"
                className="welcome-button font-body"
                onClick={handleReady}
                whileHover={motionEnabled ? { scale: 1.045, y: -3 } : undefined}
                whileTap={motionEnabled ? { scale: 0.97 } : undefined}
                animate={motionEnabled && !pressed ? { y: [0, -4, 0] } : undefined}
                transition={motionEnabled && !pressed ? { duration: 3.2, repeat: Infinity, ease: "easeInOut" } : { duration: 0.2 }}
              >
                <span className="welcome-button-shine" aria-hidden="true" />
                <span className="welcome-button-rim" aria-hidden="true" />
                {pressed && <motion.span className="welcome-button-ripple" initial={{ scale: 0, opacity: 0.7 }} animate={{ scale: 2.8, opacity: 0 }} transition={{ duration: 0.85, ease: "easeOut" }} aria-hidden="true" />}
                <span className="welcome-button-label">I&apos;m Ready <span>✨</span></span>
              </motion.button>
              <span className="welcome-button-note font-body"><Sparkles size={12} /> enter gently</span>
            </motion.div>
          </div>
        </motion.section>
      )}
    </AnimatePresence>
  );
}
