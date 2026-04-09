import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef } from "react";

interface SplashScreenProps {
  onComplete: () => void;
}

const WAVES = ["wave-0", "wave-1", "wave-2", "wave-3", "wave-4"];
const PARTICLES = ["p-0", "p-1", "p-2", "p-3", "p-4", "p-5", "p-6", "p-7"];

export function SplashScreen({ onComplete }: SplashScreenProps) {
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    timerRef.current = setTimeout(onComplete, 6000);
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      <motion.div
        key="splash"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.8, ease: "easeInOut" }}
        className="fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden"
        style={{
          background:
            "linear-gradient(160deg, oklch(0.10 0.035 220) 0%, oklch(0.14 0.04 210) 40%, oklch(0.10 0.030 195) 100%)",
        }}
        aria-label="Loading Aks-e-Bilkees"
      >
        {/* Animated ocean wave layers */}
        {WAVES.map((waveKey, i) => (
          <motion.div
            key={waveKey}
            className="absolute bottom-0 left-0 right-0 pointer-events-none"
            style={{
              height: `${28 + i * 10}%`,
              borderRadius: "60% 40% 30% 70% / 60% 30% 70% 40%",
              background: `oklch(${0.18 + i * 0.03} ${0.04 + i * 0.015} ${200 - i * 3} / ${0.12 + i * 0.06})`,
              transformOrigin: "center bottom",
            }}
            animate={{
              borderRadius: [
                "60% 40% 30% 70% / 60% 30% 70% 40%",
                "40% 60% 70% 30% / 40% 70% 30% 60%",
                "60% 40% 30% 70% / 60% 30% 70% 40%",
              ],
              y: [0, -8 - i * 3, 0],
            }}
            transition={{
              duration: 4 + i * 0.7,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
              delay: i * 0.4,
            }}
          />
        ))}

        {/* Deep glow orb */}
        <motion.div
          className="absolute pointer-events-none"
          style={{
            width: 600,
            height: 600,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, oklch(0.65 0.22 190 / 0.15) 0%, transparent 65%)",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
          }}
          animate={{ scale: [1, 1.15, 1] }}
          transition={{
            duration: 5,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />

        {/* Shimmer ring outer */}
        <motion.div
          className="absolute pointer-events-none"
          style={{
            width: 380,
            height: 380,
            borderRadius: "50%",
            border: "1px solid oklch(0.75 0.22 180 / 0.15)",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
          }}
          animate={{ scale: [0.92, 1.06, 0.92], opacity: [0.4, 0.8, 0.4] }}
          transition={{
            duration: 4,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />

        {/* Shimmer ring inner */}
        <motion.div
          className="absolute pointer-events-none"
          style={{
            width: 260,
            height: 260,
            borderRadius: "50%",
            border: "1px solid oklch(0.75 0.22 180 / 0.10)",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
          }}
          animate={{ scale: [1.06, 0.92, 1.06], opacity: [0.3, 0.6, 0.3] }}
          transition={{
            duration: 4,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
            delay: 0.5,
          }}
        />

        {/* Floating particles */}
        {PARTICLES.map((pKey, i) => (
          <motion.div
            key={pKey}
            className="absolute w-1 h-1 rounded-full pointer-events-none"
            style={{
              background: `oklch(0.75 0.22 ${175 + i * 4} / 0.6)`,
              left: `${15 + i * 10}%`,
              top: `${30 + (i % 3) * 15}%`,
            }}
            animate={{
              y: [0, -20 - i * 5, 0],
              opacity: [0.2, 0.8, 0.2],
            }}
            transition={{
              duration: 3 + i * 0.5,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
              delay: i * 0.3,
            }}
          />
        ))}

        {/* Main content */}
        <div className="relative z-10 flex flex-col items-center text-center px-8">
          {/* Top ornament */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ delay: 0.5, duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center gap-4 mb-8 w-72"
            aria-hidden
          >
            <div
              className="h-px flex-1"
              style={{
                background:
                  "linear-gradient(to right, transparent, oklch(0.75 0.22 180 / 0.6))",
              }}
            />
            <span style={{ color: "oklch(0.75 0.22 180 / 0.8)" }}>✦</span>
            <div
              className="h-px flex-1"
              style={{
                background:
                  "linear-gradient(to left, transparent, oklch(0.75 0.22 180 / 0.6))",
              }}
            />
          </motion.div>

          {/* App name */}
          <motion.h1
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.3, duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
            className="font-display italic leading-tight mb-4"
            style={{
              fontSize: "clamp(3rem, 8vw, 5.5rem)",
              letterSpacing: "-0.02em",
              background:
                "linear-gradient(135deg, oklch(0.90 0.12 195) 0%, oklch(0.75 0.22 180) 45%, oklch(0.85 0.16 200) 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              filter: "drop-shadow(0 0 30px oklch(0.65 0.22 190 / 0.5))",
            }}
          >
            Aks-e-Bilkees
          </motion.h1>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="font-body tracking-[0.25em] uppercase text-sm mb-10"
            style={{ color: "oklch(0.75 0.22 180 / 0.8)" }}
          >
            Poetry&nbsp;&nbsp;•&nbsp;&nbsp;Duas&nbsp;&nbsp;•&nbsp;&nbsp;Songs
          </motion.p>

          {/* Bottom ornament */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ delay: 1.0, duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center gap-4 mb-12 w-72"
            aria-hidden
          >
            <div
              className="h-px flex-1"
              style={{
                background:
                  "linear-gradient(to right, transparent, oklch(0.75 0.22 180 / 0.3))",
              }}
            />
            <span
              className="text-xs tracking-widest"
              style={{ color: "oklch(0.65 0.18 185 / 0.5)" }}
            >
              ◆ ◆ ◆
            </span>
            <div
              className="h-px flex-1"
              style={{
                background:
                  "linear-gradient(to left, transparent, oklch(0.75 0.22 180 / 0.3))",
              }}
            />
          </motion.div>

          {/* Loading progress bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.5 }}
            className="relative w-48 h-0.5 rounded-full overflow-hidden"
            style={{ background: "oklch(0.30 0.04 210 / 0.5)" }}
          >
            <motion.div
              className="absolute inset-y-0 left-0 rounded-full"
              style={{
                background:
                  "linear-gradient(to right, oklch(0.65 0.22 195), oklch(0.75 0.22 180))",
              }}
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ delay: 1.2, duration: 4.8, ease: "linear" }}
            />
          </motion.div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
