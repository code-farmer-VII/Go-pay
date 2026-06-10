import { useEffect, useState } from "react";
import { motion } from "motion/react";

interface SplashScreenProps {
  onComplete: () => void;
}

export function SplashScreen({ onComplete }: SplashScreenProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 300);
          return 100;
        }
        return p + 2;
      });
    }, 40);
    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <div
      className="relative flex flex-col items-center justify-center h-full overflow-hidden"
      style={{ background: "#fff" }}
    >
      {/* Background arcs */}
      <div className="absolute top-0 left-0 right-0 h-64 overflow-hidden">
        <svg viewBox="0 0 390 220" fill="none" className="w-full">
          <ellipse cx="195" cy="-20" rx="260" ry="160" fill="#E30613" opacity="0.12" />
          <ellipse cx="195" cy="-40" rx="200" ry="130" fill="#00A651" opacity="0.15" />
          <path d="M0 80 Q195 200 390 80" stroke="#00A651" strokeWidth="3" fill="none" opacity="0.3" />
          <path d="M0 100 Q195 220 390 100" stroke="#E30613" strokeWidth="2" fill="none" opacity="0.2" />
        </svg>
      </div>

      {/* NFC Card illustration */}
      <motion.div
        initial={{ scale: 0.7, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative mb-6"
      >
        {/* Glowing NFC waves */}
        {[1, 2, 3].map((i) => (
          <motion.div
            key={i}
            className="absolute inset-0 rounded-2xl"
            style={{ border: "2px solid #00A651", borderRadius: 20 }}
            animate={{ scale: 1 + i * 0.15, opacity: [0.4, 0] }}
            transition={{ duration: 2, delay: i * 0.4, repeat: Infinity }}
          />
        ))}
        {/* Card */}
        <div
          className="relative flex flex-col items-center justify-center"
          style={{
            width: 140,
            height: 88,
            background: "linear-gradient(135deg, #00A651 0%, #007a3d 100%)",
            borderRadius: 16,
            boxShadow: "0 8px 32px rgba(0,166,81,0.4)",
          }}
        >
          {/* M-PESA text on card */}
          <div className="text-white text-xs tracking-widest opacity-80 mb-1" style={{ fontFamily: "'DM Sans', sans-serif" }}>M-PESA</div>
          {/* Bus icon */}
          <svg width="40" height="28" viewBox="0 0 40 28" fill="none">
            <rect x="2" y="6" width="36" height="18" rx="4" fill="white" opacity="0.9" />
            <rect x="6" y="9" width="10" height="7" rx="1" fill="#00A651" />
            <rect x="19" y="9" width="10" height="7" rx="1" fill="#00A651" />
            <circle cx="10" cy="24" r="3" fill="white" />
            <circle cx="30" cy="24" r="3" fill="white" />
            <rect x="2" y="4" width="8" height="5" rx="1" fill="white" opacity="0.7" />
          </svg>
          {/* NFC symbol */}
          <div className="absolute top-2 right-3">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M8 4 Q12 8 8 12" stroke="white" strokeWidth="1.5" fill="none" opacity="0.8" />
              <path d="M10 2 Q15 8 10 14" stroke="white" strokeWidth="1.5" fill="none" opacity="0.5" />
              <circle cx="6" cy="8" r="1.5" fill="white" />
            </svg>
          </div>
        </div>
      </motion.div>

      {/* Logo text */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="flex items-baseline gap-0 mb-2"
      >
        <span
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 38,
            fontWeight: 800,
            color: "#00A651",
            letterSpacing: -1,
          }}
        >
          M-PESA{" "}
        </span>
        <span
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 38,
            fontWeight: 800,
            color: "#00A651",
            letterSpacing: -1,
          }}
        >
          GO
        </span>
        <span
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 38,
            fontWeight: 800,
            color: "#E30613",
            letterSpacing: -1,
          }}
        >
          Pay
        </span>
      </motion.div>

      <motion.div
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.5 }}
        className="flex flex-col items-center gap-1"
      >
        <span
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 18,
            fontWeight: 700,
            color: "#00A651",
            letterSpacing: 6,
          }}
        >
          TAP. PAY. GO.
        </span>
        <span
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 13,
            color: "#6b7280",
            letterSpacing: 1,
          }}
        >
          Smart NFC Transport Payments
        </span>
      </motion.div>

      {/* Loading bar */}
      <div className="absolute bottom-16 left-12 right-12">
        <div className="h-1 rounded-full bg-gray-100 overflow-hidden">
          <motion.div
            className="h-full rounded-full"
            style={{ background: "linear-gradient(90deg, #00A651, #E30613)", width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}
