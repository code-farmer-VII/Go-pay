import { useState } from "react";
import { motion } from "motion/react";
import { Plus, Clock, MapPin, Bell, ChevronRight } from "lucide-react";

interface HomeScreenProps {
  onNavigate: (screen: string) => void;
}

const recentTrips = [
  { id: 1, route: "Bole → Piassa", fare: "ETB 35", time: "8:32 AM", date: "Today", bus: "Route 45" },
  { id: 2, route: "Megenagna → Arat Kilo", fare: "ETB 28", time: "6:15 PM", date: "Yesterday", bus: "Route 12" },
  { id: 3, route: "Kaliti → Mexico", fare: "ETB 42", time: "7:50 AM", date: "Mon", bus: "Route 78" },
];

export function HomeScreen({ onNavigate }: HomeScreenProps) {
  const [balanceHidden, setBalanceHidden] = useState(false);
  const [tapPulsing, setTapPulsing] = useState(false);

  return (
    <div
      className="flex flex-col h-full overflow-y-auto"
      style={{ background: "#f6f8fa", fontFamily: "'DM Sans', sans-serif" }}
    >
      {/* Status bar */}
      <div className="flex justify-between px-6 pt-14 pb-0">
        <span style={{ fontSize: 13, fontWeight: 600, color: "#111827" }}>9:41</span>
        <div className="flex gap-1 items-center">
          <div style={{ width: 16, height: 8, border: "1.5px solid #374151", borderRadius: 2, position: "relative" }}>
            <div style={{ width: "70%", height: "100%", background: "#00A651", borderRadius: 1 }} />
          </div>
        </div>
      </div>

      {/* Header */}
      <div className="flex items-center justify-between px-6 py-3">
        <div className="flex items-center gap-2">
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: 18,
              background: "linear-gradient(135deg, #00A651, #007a3d)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span style={{ color: "white", fontSize: 13, fontWeight: 700 }}>TG</span>
          </div>
          <div>
            <div style={{ fontSize: 11, color: "#6b7280" }}>Good morning,</div>
            <div style={{ fontSize: 14, fontWeight: 700, color: "#111827" }}>Temesgen G.</div>
          </div>
        </div>
        <button
          style={{
            width: 36,
            height: 36,
            borderRadius: 18,
            background: "white",
            border: "1px solid #e5e7eb",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
            cursor: "pointer",
          }}
        >
          <Bell size={16} color="#374151" />
          <div
            style={{
              width: 8,
              height: 8,
              background: "#E30613",
              borderRadius: 4,
              position: "absolute",
              top: 6,
              right: 6,
              border: "1.5px solid white",
            }}
          />
        </button>
      </div>

      {/* Balance card */}
      <div className="px-5 mb-4">
        <div
          style={{
            borderRadius: 20,
            padding: "20px 22px",
            background: "linear-gradient(135deg, #00A651 0%, #007a3d 60%, #005c2e 100%)",
            boxShadow: "0 8px 32px rgba(0,166,81,0.35)",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* bg circles */}
          <div
            style={{
              position: "absolute",
              top: -30,
              right: -30,
              width: 120,
              height: 120,
              borderRadius: 60,
              background: "rgba(255,255,255,0.06)",
            }}
          />
          <div
            style={{
              position: "absolute",
              bottom: -20,
              left: -20,
              width: 80,
              height: 80,
              borderRadius: 40,
              background: "rgba(255,255,255,0.04)",
            }}
          />
          <div style={{ fontSize: 12, color: "rgba(255,255,255,0.75)", marginBottom: 4 }}>Available Balance</div>
          <div className="flex items-center justify-between">
            <div
              style={{ fontSize: 32, fontWeight: 800, color: "white", letterSpacing: -1 }}
              onClick={() => setBalanceHidden(!balanceHidden)}
            >
              {balanceHidden ? "ETB ••••••" : "ETB 2,847.50"}
            </div>
            <div
              style={{
                background: "rgba(255,255,255,0.15)",
                borderRadius: 8,
                padding: "4px 10px",
                fontSize: 11,
                color: "white",
                fontWeight: 600,
              }}
            >
              M-PESA
            </div>
          </div>
          <div style={{ fontSize: 12, color: "rgba(255,255,255,0.6)", marginTop: 6 }}>
            ✓ Verified • 0911 234 567
          </div>
        </div>
      </div>

      {/* Quick actions */}
      <div className="grid grid-cols-2 gap-3 px-5 mb-5">
        <motion.button
          whileTap={{ scale: 0.96 }}
          onClick={() => onNavigate("wallet")}
          className="flex items-center gap-3"
          style={{
            borderRadius: 14,
            padding: "14px 16px",
            background: "linear-gradient(135deg, #00A651, #007a3d)",
            border: "none",
            cursor: "pointer",
            boxShadow: "0 4px 16px rgba(0,166,81,0.3)",
          }}
        >
          <div style={{ background: "rgba(255,255,255,0.2)", borderRadius: 8, padding: 6 }}>
            <Plus size={16} color="white" />
          </div>
          <span style={{ fontSize: 14, fontWeight: 700, color: "white" }}>Top Up</span>
        </motion.button>
        <motion.button
          whileTap={{ scale: 0.96 }}
          onClick={() => onNavigate("history")}
          className="flex items-center gap-3"
          style={{
            borderRadius: 14,
            padding: "14px 16px",
            background: "white",
            border: "1.5px solid #e5e7eb",
            cursor: "pointer",
          }}
        >
          <div style={{ background: "#fff5f5", borderRadius: 8, padding: 6 }}>
            <Clock size={16} color="#E30613" />
          </div>
          <span style={{ fontSize: 14, fontWeight: 700, color: "#111827" }}>History</span>
        </motion.button>
      </div>

      {/* NFC tap area */}
      <div className="px-5 mb-5">
        <div
          style={{
            borderRadius: 20,
            background: "white",
            padding: "20px",
            boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
            textAlign: "center",
          }}
        >
          <div style={{ fontSize: 11, color: "#6b7280", marginBottom: 12, textTransform: "uppercase", letterSpacing: 1 }}>
            Ready to Travel
          </div>

          <motion.button
            onClick={() => {
              setTapPulsing(true);
              setTimeout(() => {
                setTapPulsing(false);
                onNavigate("nfc");
              }, 600);
            }}
            whileTap={{ scale: 0.94 }}
            className="relative mx-auto flex items-center justify-center"
            style={{
              width: 130,
              height: 130,
              borderRadius: 65,
              background: "linear-gradient(135deg, #f0faf5 0%, #dcf5ea 100%)",
              border: "3px solid #00A651",
              cursor: "pointer",
              marginBottom: 12,
            }}
          >
            {tapPulsing &&
              [1, 2, 3].map((i) => (
                <motion.div
                  key={i}
                  className="absolute inset-0 rounded-full"
                  style={{ border: "2px solid #00A651" }}
                  animate={{ scale: 1 + i * 0.25, opacity: [0.5, 0] }}
                  transition={{ duration: 1, delay: i * 0.15, repeat: Infinity }}
                />
              ))}
            <div className="flex flex-col items-center gap-2">
              {/* Phone + bus NFC illustration */}
              <svg width="60" height="50" viewBox="0 0 60 50" fill="none">
                <rect x="2" y="8" width="28" height="36" rx="5" fill="#1a1a1a" />
                <rect x="5" y="12" width="22" height="28" rx="3" fill="#f0faf5" />
                <rect x="8" y="16" width="16" height="10" rx="2" fill="#00A651" opacity="0.4" />
                <rect x="12" y="30" width="8" height="4" rx="1" fill="#00A651" opacity="0.3" />
                <path d="M35 20 Q40 15 35 10" stroke="#00A651" strokeWidth="1.5" fill="none" strokeLinecap="round" />
                <path d="M38 23 Q46 15 38 7" stroke="#00A651" strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.7" />
                <path d="M41 26 Q52 15 41 4" stroke="#00A651" strokeWidth="1" fill="none" strokeLinecap="round" opacity="0.4" />
                <rect x="44" y="14" width="14" height="22" rx="3" fill="#00A651" opacity="0.15" />
                <rect x="46" y="18" width="10" height="14" rx="2" fill="#00A651" opacity="0.3" />
              </svg>
              <span style={{ fontSize: 12, fontWeight: 700, color: "#00A651" }}>TAP TO PAY</span>
            </div>
          </motion.button>

          <p style={{ fontSize: 13, color: "#9ca3af" }}>Hold phone near bus reader</p>
        </div>
      </div>

      {/* Recent trips */}
      <div className="px-5 pb-24">
        <div className="flex items-center justify-between mb-3">
          <span style={{ fontSize: 15, fontWeight: 700, color: "#111827" }}>Recent Trips</span>
          <button
            onClick={() => onNavigate("history")}
            style={{ fontSize: 13, color: "#00A651", fontWeight: 600 }}
          >
            See all
          </button>
        </div>
        <div className="flex flex-col gap-2">
          {recentTrips.map((trip) => (
            <motion.div
              key={trip.id}
              whileTap={{ scale: 0.98 }}
              onClick={() => onNavigate("receipt")}
              style={{
                background: "white",
                borderRadius: 14,
                padding: "12px 14px",
                display: "flex",
                alignItems: "center",
                gap: 12,
                cursor: "pointer",
                boxShadow: "0 1px 4px rgba(0,0,0,0.05)",
              }}
            >
              <div
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 20,
                  background: "#f0faf5",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <svg width="20" height="14" viewBox="0 0 20 14" fill="none">
                  <rect x="1" y="3" width="18" height="9" rx="2" fill="#00A651" />
                  <rect x="3" y="5" width="5" height="4" rx="1" fill="white" opacity="0.7" />
                  <rect x="10" y="5" width="5" height="4" rx="1" fill="white" opacity="0.7" />
                  <circle cx="5" cy="12" r="2" fill="#00A651" />
                  <circle cx="15" cy="12" r="2" fill="#00A651" />
                </svg>
              </div>
              <div className="flex-1">
                <div style={{ fontSize: 13, fontWeight: 700, color: "#111827" }}>{trip.route}</div>
                <div style={{ fontSize: 11, color: "#9ca3af", marginTop: 1 }}>
                  {trip.bus} • {trip.date} at {trip.time}
                </div>
              </div>
              <div className="flex items-center gap-1">
                <span style={{ fontSize: 13, fontWeight: 700, color: "#E30613" }}>{trip.fare}</span>
                <ChevronRight size={14} color="#9ca3af" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
