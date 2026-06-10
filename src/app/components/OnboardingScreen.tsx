import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronRight } from "lucide-react";

interface OnboardingScreenProps {
  onComplete: () => void;
}

const slides = [
  {
    title: "Tap & Go",
    subtitle: "Simply tap your phone to board and alight from any bus",
    color: "#00A651",
    illustration: (
      <svg viewBox="0 0 200 160" fill="none" className="w-full">
        <rect x="60" y="40" width="80" height="55" rx="8" fill="#00A651" />
        <rect x="68" y="48" width="64" height="39" rx="4" fill="#e8f8f0" />
        <rect x="72" y="52" width="25" height="16" rx="2" fill="#00A651" opacity="0.3" />
        <rect x="103" y="52" width="25" height="16" rx="2" fill="#00A651" opacity="0.3" />
        <circle cx="80" cy="95" r="6" fill="#00A651" opacity="0.5" />
        <circle cx="120" cy="95" r="6" fill="#00A651" opacity="0.5" />
        <rect x="85" y="60" width="30" height="8" rx="2" fill="#00A651" opacity="0.2" />
        {/* Phone */}
        <rect x="118" y="70" width="42" height="72" rx="8" fill="#1a1a1a" />
        <rect x="122" y="76" width="34" height="58" rx="4" fill="#f0faf5" />
        <rect x="130" y="82" width="18" height="12" rx="2" fill="#00A651" opacity="0.5" />
        {/* NFC waves */}
        <path d="M100 90 Q110 85 100 80" stroke="#00A651" strokeWidth="2" fill="none" strokeLinecap="round" />
        <path d="M100 95 Q115 85 100 75" stroke="#00A651" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.6" />
        <path d="M100 100 Q120 85 100 70" stroke="#00A651" strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.3" />
      </svg>
    ),
  },
  {
    title: "Secure Payments",
    subtitle: "Your M-PESA wallet protects every transaction with PIN & biometrics",
    color: "#E30613",
    illustration: (
      <svg viewBox="0 0 200 160" fill="none" className="w-full">
        <circle cx="100" cy="80" r="55" fill="#fff5f5" />
        <path d="M100 40 L130 55 L130 85 Q130 110 100 120 Q70 110 70 85 L70 55 Z" fill="#E30613" opacity="0.15" />
        <path d="M100 45 L128 58 L128 83 Q128 106 100 116 Q72 106 72 83 L72 58 Z" stroke="#E30613" strokeWidth="2" fill="none" />
        <circle cx="100" cy="78" r="14" fill="#E30613" />
        <rect x="94" y="76" width="12" height="10" rx="2" fill="white" />
        <path d="M96 76 Q96 70 104 70 Q108 70 108 76" stroke="white" strokeWidth="2" fill="none" />
        <circle cx="70" cy="50" r="6" fill="#00A651" opacity="0.4" />
        <circle cx="130" cy="50" r="6" fill="#00A651" opacity="0.4" />
        <circle cx="65" cy="110" r="4" fill="#E30613" opacity="0.3" />
        <circle cx="135" cy="110" r="4" fill="#E30613" opacity="0.3" />
      </svg>
    ),
  },
  {
    title: "Track Every Trip",
    subtitle: "Full history of all your journeys with receipts and fare breakdowns",
    color: "#00A651",
    illustration: (
      <svg viewBox="0 0 200 160" fill="none" className="w-full">
        <rect x="50" y="30" width="100" height="120" rx="12" fill="#f0faf5" />
        <rect x="60" y="48" width="80" height="10" rx="3" fill="#00A651" opacity="0.4" />
        <rect x="60" y="66" width="60" height="8" rx="3" fill="#00A651" opacity="0.2" />
        <rect x="128" y="66" width="12" height="8" rx="2" fill="#E30613" opacity="0.5" />
        <rect x="60" y="82" width="55" height="8" rx="3" fill="#00A651" opacity="0.2" />
        <rect x="128" y="82" width="12" height="8" rx="2" fill="#E30613" opacity="0.5" />
        <rect x="60" y="98" width="65" height="8" rx="3" fill="#00A651" opacity="0.2" />
        <rect x="128" y="98" width="12" height="8" rx="2" fill="#00A651" opacity="0.5" />
        <rect x="60" y="114" width="50" height="8" rx="3" fill="#00A651" opacity="0.2" />
        <rect x="128" y="114" width="12" height="8" rx="2" fill="#E30613" opacity="0.5" />
        <circle cx="165" cy="50" r="20" fill="#00A651" />
        <path d="M157 50 L162 55 L173 44" stroke="white" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

export function OnboardingScreen({ onComplete }: OnboardingScreenProps) {
  const [current, setCurrent] = useState(0);

  const next = () => {
    if (current < slides.length - 1) setCurrent(current + 1);
    else onComplete();
  };

  const slide = slides[current];

  return (
    <div className="flex flex-col h-full" style={{ background: "#fff", fontFamily: "'DM Sans', sans-serif" }}>
      {/* Skip */}
      <div className="flex justify-end px-6 pt-14 pb-2">
        <button onClick={onComplete} style={{ color: "#6b7280", fontSize: 14 }}>
          Skip
        </button>
      </div>

      {/* Illustration */}
      <div className="flex-1 flex items-center justify-center px-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.35 }}
            className="w-full"
          >
            <div
              className="mx-auto rounded-3xl flex items-center justify-center"
              style={{ width: 240, height: 200, background: current % 2 === 0 ? "#f0faf5" : "#fff5f5" }}
            >
              <div style={{ width: 180 }}>{slide.illustration}</div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Text */}
      <div className="px-8 pb-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35 }}
          >
            <h2
              style={{ fontSize: 28, fontWeight: 800, color: slide.color, marginBottom: 10 }}
            >
              {slide.title}
            </h2>
            <p style={{ fontSize: 15, color: "#6b7280", lineHeight: 1.6 }}>{slide.subtitle}</p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Dots + Button */}
      <div className="flex items-center justify-between px-8 pb-10">
        <div className="flex gap-2">
          {slides.map((_, i) => (
            <div
              key={i}
              onClick={() => setCurrent(i)}
              style={{
                width: i === current ? 24 : 8,
                height: 8,
                borderRadius: 4,
                background: i === current ? slide.color : "#e5e7eb",
                transition: "all 0.3s",
                cursor: "pointer",
              }}
            />
          ))}
        </div>
        <button
          onClick={next}
          className="flex items-center justify-center"
          style={{
            width: 56,
            height: 56,
            borderRadius: 28,
            background: slide.color,
            boxShadow: `0 8px 24px ${slide.color}40`,
          }}
        >
          <ChevronRight size={24} color="white" />
        </button>
      </div>
    </div>
  );
}
