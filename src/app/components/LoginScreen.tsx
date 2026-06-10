import { useState } from "react";
import { motion } from "motion/react";
import { Fingerprint, Eye, EyeOff } from "lucide-react";

interface LoginScreenProps {
  onLogin: () => void;
}

export function LoginScreen({ onLogin }: LoginScreenProps) {
  const [phone, setPhone] = useState("0911 234 567");
  const [pin, setPin] = useState(["", "", "", ""]);
  const [showPin, setShowPin] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onLogin();
    }, 1200);
  };

  const handlePinInput = (val: string, idx: number) => {
    const next = [...pin];
    next[idx] = val.slice(-1);
    setPin(next);
    if (val && idx < 3) {
      const inputs = document.querySelectorAll(".pin-input");
      (inputs[idx + 1] as HTMLInputElement)?.focus();
    }
  };

  return (
    <div
      className="flex flex-col h-full overflow-y-auto"
      style={{ background: "#fff", fontFamily: "'DM Sans', sans-serif" }}
    >
      {/* Header wave */}
      <div className="relative" style={{ height: 180 }}>
        <svg viewBox="0 0 390 180" fill="none" className="absolute inset-0 w-full h-full">
          <path d="M0 0 L390 0 L390 120 Q195 180 0 120 Z" fill="#00A651" />
        </svg>
        <div className="relative z-10 flex flex-col items-center pt-14">
          <div className="flex items-baseline gap-0">
            <span style={{ fontSize: 22, fontWeight: 800, color: "white", letterSpacing: -0.5 }}>M-PESA </span>
            <span style={{ fontSize: 22, fontWeight: 800, color: "white", letterSpacing: -0.5 }}>GO</span>
            <span style={{ fontSize: 22, fontWeight: 800, color: "#ffd6d8", letterSpacing: -0.5 }}>Pay</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 px-7 pt-2">
        <h1 style={{ fontSize: 26, fontWeight: 800, color: "#111827", marginBottom: 4 }}>
          Welcome Back
        </h1>
        <p style={{ fontSize: 14, color: "#6b7280", marginBottom: 28 }}>Sign in to your GoPay account</p>

        {/* Phone field */}
        <label style={{ fontSize: 13, fontWeight: 600, color: "#374151", display: "block", marginBottom: 6 }}>
          Phone Number
        </label>
        <div
          className="flex items-center gap-3 mb-6"
          style={{ border: "1.5px solid #e5e7eb", borderRadius: 12, padding: "12px 14px", background: "#f9fafb" }}
        >
          <span style={{ fontSize: 18 }}>🇪🇹</span>
          <span style={{ fontSize: 14, color: "#9ca3af", borderRight: "1px solid #e5e7eb", paddingRight: 8 }}>+251</span>
          <input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            style={{ flex: 1, background: "transparent", border: "none", outline: "none", fontSize: 15, color: "#111827" }}
            placeholder="09XX XXX XXX"
          />
        </div>

        {/* PIN field */}
        <div className="flex items-center justify-between mb-3">
          <label style={{ fontSize: 13, fontWeight: 600, color: "#374151" }}>PIN Code</label>
          <button onClick={() => setShowPin(!showPin)} style={{ color: "#6b7280" }}>
            {showPin ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        </div>
        <div className="flex gap-4 mb-3">
          {pin.map((p, i) => (
            <input
              key={i}
              type={showPin ? "text" : "password"}
              value={p}
              onChange={(e) => handlePinInput(e.target.value, i)}
              maxLength={1}
              className="pin-input text-center"
              style={{
                flex: 1,
                height: 56,
                border: p ? "2px solid #00A651" : "2px solid #e5e7eb",
                borderRadius: 12,
                fontSize: 22,
                fontWeight: 700,
                background: p ? "#f0faf5" : "#f9fafb",
                outline: "none",
                color: "#111827",
                transition: "all 0.2s",
              }}
            />
          ))}
        </div>
        <div className="flex justify-end mb-6">
          <button style={{ fontSize: 13, color: "#E30613", fontWeight: 600 }}>Forgot PIN?</button>
        </div>

        {/* Login button */}
        <motion.button
          whileTap={{ scale: 0.97 }}
          onClick={handleLogin}
          disabled={loading}
          className="w-full flex items-center justify-center"
          style={{
            height: 54,
            borderRadius: 14,
            background: loading ? "#9ca3af" : "linear-gradient(135deg, #00A651 0%, #007a3d 100%)",
            color: "white",
            fontSize: 16,
            fontWeight: 700,
            border: "none",
            cursor: "pointer",
            boxShadow: loading ? "none" : "0 8px 24px rgba(0,166,81,0.35)",
            marginBottom: 14,
            transition: "all 0.2s",
          }}
        >
          {loading ? (
            <div
              style={{
                width: 22,
                height: 22,
                border: "3px solid rgba(255,255,255,0.3)",
                borderTopColor: "white",
                borderRadius: "50%",
                animation: "spin 0.7s linear infinite",
              }}
            />
          ) : (
            "Login with M-PESA"
          )}
        </motion.button>

        {/* Biometric */}
        <button
          className="w-full flex items-center justify-center gap-2"
          style={{
            height: 54,
            borderRadius: 14,
            border: "1.5px solid #e5e7eb",
            background: "white",
            color: "#374151",
            fontSize: 15,
            fontWeight: 600,
            cursor: "pointer",
            marginBottom: 28,
          }}
        >
          <Fingerprint size={20} color="#00A651" />
          Use Biometric Login
        </button>

        <p className="text-center" style={{ fontSize: 14, color: "#6b7280" }}>
          Don't have an account?{" "}
          <span style={{ color: "#E30613", fontWeight: 700, cursor: "pointer" }}>Register</span>
        </p>
      </div>
    </div>
  );
}
