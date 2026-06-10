import { motion } from "motion/react";
import {
  ArrowLeft, ChevronRight, Route, Bookmark, Star, CreditCard,
  Settings, HelpCircle, LogOut, Shield
} from "lucide-react";

interface ProfileScreenProps {
  onBack: () => void;
  onNavigate: (screen: string) => void;
}

const menuItems = [
  { icon: <Route size={18} color="#00A651" />, label: "My Trips", bg: "#f0faf5", screen: "history" },
  { icon: <Bookmark size={18} color="#2563eb" />, label: "Saved Routes", bg: "#eff6ff", screen: "" },
  { icon: <Star size={18} color="#f59e0b" />, label: "Loyalty & Rewards", bg: "#fffbeb", screen: "", badge: "245 pts" },
  { icon: <CreditCard size={18} color="#7c3aed" />, label: "Payment Methods", bg: "#f5f3ff", screen: "wallet" },
  { icon: <Shield size={18} color="#0891b2" />, label: "Privacy & Security", bg: "#ecfeff", screen: "" },
  { icon: <Settings size={18} color="#374151" />, label: "Settings", bg: "#f6f8fa", screen: "settings" },
  { icon: <HelpCircle size={18} color="#059669" />, label: "Help & Support", bg: "#ecfdf5", screen: "" },
];

export function ProfileScreen({ onBack, onNavigate }: ProfileScreenProps) {
  return (
    <div
      className="flex flex-col h-full overflow-y-auto"
      style={{ background: "#f6f8fa", fontFamily: "'DM Sans', sans-serif" }}
    >
      {/* Header */}
      <div
        style={{
          background: "linear-gradient(135deg, #00A651 0%, #005c2e 100%)",
          padding: "52px 20px 32px",
          position: "relative",
        }}
      >
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={onBack}
            style={{
              width: 36, height: 36, borderRadius: 18,
              background: "rgba(255,255,255,0.2)", border: "none", cursor: "pointer",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}
          >
            <ArrowLeft size={18} color="white" />
          </button>
          <h1 style={{ fontSize: 18, fontWeight: 800, color: "white" }}>My Profile</h1>
        </div>

        {/* Avatar + info */}
        <div className="flex items-center gap-4">
          <div
            style={{
              width: 68,
              height: 68,
              borderRadius: 34,
              background: "rgba(255,255,255,0.25)",
              border: "3px solid rgba(255,255,255,0.5)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 26,
              fontWeight: 800,
              color: "white",
            }}
          >
            TG
          </div>
          <div>
            <div style={{ fontSize: 20, fontWeight: 800, color: "white", marginBottom: 2 }}>
              Temesgen Gonfa
            </div>
            <div style={{ fontSize: 13, color: "rgba(255,255,255,0.75)", marginBottom: 4 }}>
              +251 911 234 567
            </div>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 4,
                background: "rgba(255,255,255,0.2)",
                borderRadius: 10,
                padding: "3px 10px",
              }}
            >
              <div style={{ width: 6, height: 6, borderRadius: 3, background: "#4ade80" }} />
              <span style={{ fontSize: 11, fontWeight: 600, color: "white" }}>M-PESA Verified</span>
            </div>
          </div>
        </div>
      </div>

      {/* Stats row */}
      <div className="mx-5 -mt-4 mb-4">
        <div
          style={{
            background: "white",
            borderRadius: 16,
            padding: "16px",
            display: "flex",
            boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
          }}
        >
          {[
            { label: "Total Trips", value: "47" },
            { label: "This Month", value: "12" },
            { label: "Loyalty Pts", value: "245" },
          ].map((stat, i) => (
            <div
              key={i}
              className="flex-1 text-center"
              style={{ borderRight: i < 2 ? "1px solid #e5e7eb" : "none" }}
            >
              <div style={{ fontSize: 22, fontWeight: 800, color: "#00A651" }}>{stat.value}</div>
              <div style={{ fontSize: 11, color: "#9ca3af" }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Menu */}
      <div className="px-5 flex-1">
        <div style={{ background: "white", borderRadius: 16, overflow: "hidden", boxShadow: "0 1px 4px rgba(0,0,0,0.05)" }}>
          {menuItems.map((item, i) => (
            <motion.button
              key={i}
              whileTap={{ scale: 0.98 }}
              onClick={() => item.screen && onNavigate(item.screen)}
              style={{
                width: "100%",
                display: "flex",
                alignItems: "center",
                gap: 14,
                padding: "14px 16px",
                background: "none",
                border: "none",
                borderBottom: i < menuItems.length - 1 ? "1px solid #f3f4f6" : "none",
                cursor: "pointer",
                textAlign: "left",
              }}
            >
              <div
                style={{
                  width: 36, height: 36, borderRadius: 10,
                  background: item.bg,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                {item.icon}
              </div>
              <span style={{ flex: 1, fontSize: 14, fontWeight: 600, color: "#111827" }}>
                {item.label}
              </span>
              {item.badge && (
                <span
                  style={{
                    fontSize: 11, fontWeight: 700,
                    background: "#fef3c7", color: "#d97706",
                    padding: "2px 8px", borderRadius: 8,
                  }}
                >
                  {item.badge}
                </span>
              )}
              <ChevronRight size={16} color="#d1d5db" />
            </motion.button>
          ))}
        </div>
      </div>

      {/* Logout */}
      <div className="px-5 py-5 pb-28">
        <button
          style={{
            width: "100%", height: 48, borderRadius: 12,
            border: "1.5px solid #fecaca",
            background: "#fff5f5",
            color: "#E30613", fontSize: 14, fontWeight: 700,
            cursor: "pointer",
            display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
          }}
        >
          <LogOut size={16} />
          Logout
        </button>
      </div>
    </div>
  );
}
