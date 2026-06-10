import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowLeft, MapPin, Clock, Zap } from "lucide-react";

interface NFCScreenProps {
  onBack: () => void;
  onNavigate: (screen: string) => void;
}

export function NFCScreen({ onBack, onNavigate }: NFCScreenProps) {
  const [phase, setPhase] = useState<"ready" | "connecting" | "active">("ready");
  const [elapsed, setElapsed] = useState(0);
  const [balance, setBalance] = useState(2847.5);

  useEffect(() => {
    if (phase === "active") {
      const t = setInterval(() => setElapsed((e) => e + 1), 1000);
      return () => clearInterval(t);
    }
  }, [phase]);

  const handleTap = () => {
    if (phase === "ready") {
      setPhase("connecting");
      setTimeout(() => setPhase("active"), 1500);
    } else if (phase === "active") {
      setBalance((b) => b - 35);
      onNavigate("receipt");
    }
  };

  const formatTime = (s: number) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

  return (
    <div
      className="flex flex-col h-full"
      style={{
        background: phase === "active" ? "linear-gradient(180deg, #00A651 0%, #005c2e 100%)" : "#fff",
        fontFamily: "'DM Sans', sans-serif",
        transition: "background 0.5s",
      }}
    >
      {/* Header */}
      <div className="flex items-center gap-4 px-6 pt-14 pb-4">
        <button
          onClick={onBack}
          style={{
            width: 36,
            height: 36,
            borderRadius: 18,
            background: phase === "active" ? "rgba(255,255,255,0.2)" : "#f6f8fa",
            border: "none",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
          }}
        >
          <ArrowLeft size={18} color={phase === "active" ? "white" : "#374151"} />
        </button>
        <div>
          <h1 style={{ fontSize: 18, fontWeight: 800, color: phase === "active" ? "white" : "#111827" }}>
            {phase === "ready" ? "Tap to Pay" : phase === "connecting" ? "Connecting..." : "Trip Started!"}
          </h1>
          {phase === "active" && (
            <p style={{ fontSize: 12, color: "rgba(255,255,255,0.7)" }}>Tap again to end trip</p>
          )}
        </div>
      </div>

      {/* Main NFC area */}
      <div className="flex-1 flex flex-col items-center justify-center px-6">
        {/* NFC animation */}
        <motion.button
          onClick={handleTap}
          whileTap={{ scale: 0.95 }}
          className="relative flex items-center justify-center mb-8"
          style={{
            width: 180,
            height: 180,
            borderRadius: 90,
            background: phase === "active" ? "rgba(255,255,255,0.15)" : "#f0faf5",
            border: `3px solid ${phase === "active" ? "rgba(255,255,255,0.5)" : "#00A651"}`,
            cursor: "pointer",
          }}
        >
          {/* Pulse rings */}
          {(phase === "connecting" || phase === "active") &&
            [1, 2, 3].map((i) => (
              <motion.div
                key={i}
                className="absolute inset-0 rounded-full"
                style={{ border: `2px solid ${phase === "active" ? "rgba(255,255,255,0.4)" : "#00A651"}` }}
                animate={{ scale: 1 + i * 0.2, opacity: [0.6, 0] }}
                transition={{ duration: 1.5, delay: i * 0.3, repeat: Infinity }}
              />
            ))}

          {/* Phone + reader illustration */}
          <svg width="100" height="90" viewBox="0 0 100 90" fill="none">
            {/* Bus reader */}
            <rect x="55" y="20" width="38" height="50" rx="6" fill={phase === "active" ? "rgba(255,255,255,0.3)" : "#00A651"} opacity="0.8" />
            <rect x="60" y="26" width="28" height="20" rx="3" fill={phase === "active" ? "rgba(255,255,255,0.5)" : "#e8f8f0"} />
            <rect x="64" y="50" width="20" height="4" rx="2" fill={phase === "active" ? "rgba(255,255,255,0.4)" : "#00A651"} opacity="0.5" />
            <rect x="64" y="58" width="12" height="4" rx="2" fill={phase === "active" ? "rgba(255,255,255,0.4)" : "#00A651"} opacity="0.5" />

            {/* Phone */}
            <rect x="8" y="15" width="36" height="60" rx="7" fill={phase === "active" ? "rgba(255,255,255,0.9)" : "#1a1a1a"} />
            <rect x="12" y="21" width="28" height="46" rx="4" fill={phase === "active" ? "#e8f8f0" : "#f0faf5"} />
            <rect x="16" y="26" width="20" height="14" rx="2" fill={phase === "active" ? "#00A651" : "#00A651"} opacity="0.3" />
            <rect x="18" y="44" width="14" height="4" rx="2" fill={phase === "active" ? "#00A651" : "#00A651"} opacity="0.2" />

            {/* NFC waves */}
            {phase !== "ready" && (
              <>
                <path d="M46 40 Q50 35 46 30" stroke={phase === "active" ? "white" : "#00A651"} strokeWidth="2" fill="none" strokeLinecap="round" />
                <path d="M49 43 Q55 35 49 27" stroke={phase === "active" ? "white" : "#00A651"} strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.7" />
                <path d="M52 46 Q60 35 52 24" stroke={phase === "active" ? "white" : "#00A651"} strokeWidth="1" fill="none" strokeLinecap="round" opacity="0.4" />
              </>
            )}
          </svg>
        </motion.button>

        {/* Phase message */}
        <AnimatePresence mode="wait">
          <motion.div
            key={phase}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="text-center mb-6"
          >
            {phase === "ready" && (
              <>
                <p style={{ fontSize: 20, fontWeight: 800, color: "#111827", marginBottom: 6 }}>
                  Hold Near Reader
                </p>
                <p style={{ fontSize: 14, color: "#6b7280" }}>Tap the button to simulate NFC payment</p>
              </>
            )}
            {phase === "connecting" && (
              <>
                <p style={{ fontSize: 20, fontWeight: 800, color: "#00A651", marginBottom: 6 }}>
                  Connecting...
                </p>
                <p style={{ fontSize: 14, color: "#6b7280" }}>Reading NFC reader</p>
              </>
            )}
            {phase === "active" && (
              <>
                <p style={{ fontSize: 20, fontWeight: 800, color: "white", marginBottom: 6 }}>
                  Bole → Piassa
                </p>
                <div className="flex items-center justify-center gap-4">
                  <div className="flex items-center gap-1">
                    <MapPin size={13} color="rgba(255,255,255,0.7)" />
                    <span style={{ fontSize: 12, color: "rgba(255,255,255,0.7)" }}>Bus #45</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock size={13} color="rgba(255,255,255,0.7)" />
                    <span style={{ fontSize: 12, color: "rgba(255,255,255,0.7)" }}>{formatTime(elapsed)}</span>
                  </div>
                </div>
              </>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Fare card */}
        {phase !== "ready" && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            style={{
              background: phase === "active" ? "rgba(255,255,255,0.15)" : "white",
              borderRadius: 16,
              padding: "16px 24px",
              width: "100%",
              textAlign: "center",
              border: phase === "active" ? "1px solid rgba(255,255,255,0.2)" : "1px solid #e5e7eb",
            }}
          >
            <div style={{ fontSize: 12, color: phase === "active" ? "rgba(255,255,255,0.7)" : "#6b7280", marginBottom: 4 }}>
              Estimated Fare
            </div>
            <div
              style={{
                fontSize: 32,
                fontWeight: 800,
                color: phase === "active" ? "white" : "#00A651",
              }}
            >
              ETB 35
            </div>
            <div style={{ fontSize: 12, color: phase === "active" ? "rgba(255,255,255,0.6)" : "#9ca3af", marginTop: 4 }}>
              Balance: ETB {balance.toFixed(2)}
            </div>
          </motion.div>
        )}
      </div>

      {/* Bottom action */}
      {phase === "active" && (
        <div className="px-6 pb-10">
          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={handleTap}
            className="w-full flex items-center justify-center gap-2"
            style={{
              height: 54,
              borderRadius: 14,
              background: "rgba(255,255,255,0.2)",
              border: "2px solid rgba(255,255,255,0.5)",
              color: "white",
              fontSize: 16,
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            <Zap size={18} />
            Tap Again to End Trip
          </motion.button>
        </div>
      )}
    </div>
  );
}
