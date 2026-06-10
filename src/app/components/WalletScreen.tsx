import { useState } from "react";
import { motion } from "motion/react";
import { ArrowLeft, Eye, EyeOff, ArrowDownLeft, ArrowUpRight, Building2, CreditCard, Users } from "lucide-react";

interface WalletScreenProps {
  onBack: () => void;
}

const topUpOptions = [
  { icon: <svg width="22" height="22" viewBox="0 0 22 22" fill="none"><rect x="2" y="6" width="18" height="12" rx="3" fill="#00A651" opacity="0.15"/><rect x="2" y="9" width="18" height="3" fill="#00A651" opacity="0.4"/><circle cx="6" cy="15" r="2" fill="#00A651"/></svg>, label: "From M-PESA", color: "#00A651", bg: "#f0faf5" },
  { icon: <Building2 size={20} color="#2563eb" />, label: "Bank Transfer", color: "#2563eb", bg: "#eff6ff" },
  { icon: <Users size={20} color="#7c3aed" />, label: "Agent", color: "#7c3aed", bg: "#f5f3ff" },
  { icon: <CreditCard size={20} color="#E30613" />, label: "Card", color: "#E30613", bg: "#fff5f5" },
];

const transactions = [
  { id: 1, type: "in", label: "M-PESA Top Up", amount: "+ETB 500", time: "Today 10:22 AM", icon: "↓" },
  { id: 2, type: "out", label: "Bole → Piassa", amount: "-ETB 35", time: "Today 8:32 AM", icon: "🚌" },
  { id: 3, type: "out", label: "Megenagna → Arat Kilo", amount: "-ETB 28", time: "Yesterday 6:15 PM", icon: "🚌" },
  { id: 4, type: "in", label: "M-PESA Top Up", amount: "+ETB 200", time: "Yesterday 11:00 AM", icon: "↓" },
  { id: 5, type: "out", label: "Kaliti → Mexico", amount: "-ETB 42", time: "Mon 7:50 AM", icon: "🚌" },
];

export function WalletScreen({ onBack }: WalletScreenProps) {
  const [hidden, setHidden] = useState(false);
  const [topUpAmount, setTopUpAmount] = useState("");
  const [showTopUp, setShowTopUp] = useState(false);

  return (
    <div
      className="flex flex-col h-full overflow-y-auto"
      style={{ background: "#f6f8fa", fontFamily: "'DM Sans', sans-serif" }}
    >
      {/* Header */}
      <div
        style={{
          background: "linear-gradient(135deg, #00A651 0%, #007a3d 100%)",
          padding: "52px 20px 28px",
          position: "relative",
        }}
      >
        <div className="flex items-center gap-4 mb-5">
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
          <h1 style={{ fontSize: 18, fontWeight: 800, color: "white" }}>Transport Wallet</h1>
        </div>

        <div>
          <div style={{ fontSize: 12, color: "rgba(255,255,255,0.7)", marginBottom: 4 }}>Available Balance</div>
          <div className="flex items-center gap-3 mb-1">
            <span style={{ fontSize: 34, fontWeight: 800, color: "white", letterSpacing: -1 }}>
              {hidden ? "ETB ••••••" : "ETB 2,847.50"}
            </span>
            <button onClick={() => setHidden(!hidden)} style={{ background: "none", border: "none", cursor: "pointer" }}>
              {hidden ? <EyeOff size={18} color="rgba(255,255,255,0.7)" /> : <Eye size={18} color="rgba(255,255,255,0.7)" />}
            </button>
          </div>
          <div style={{ fontSize: 12, color: "rgba(255,255,255,0.6)" }}>
            🏅 245 Loyalty Points • Gold Member
          </div>
        </div>
      </div>

      {/* Top Up Options */}
      <div className="px-5 pt-5 mb-4">
        <div style={{ fontSize: 13, fontWeight: 700, color: "#374151", marginBottom: 12, textTransform: "uppercase", letterSpacing: 0.5 }}>
          Add Money
        </div>
        <div className="grid grid-cols-4 gap-2">
          {topUpOptions.map((opt, i) => (
            <motion.button
              key={i}
              whileTap={{ scale: 0.94 }}
              onClick={() => setShowTopUp(true)}
              className="flex flex-col items-center gap-2"
              style={{
                borderRadius: 14,
                padding: "14px 8px",
                background: opt.bg,
                border: "none",
                cursor: "pointer",
              }}
            >
              {opt.icon}
              <span style={{ fontSize: 10, fontWeight: 600, color: opt.color, textAlign: "center", lineHeight: 1.2 }}>
                {opt.label}
              </span>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Quick amounts */}
      {showTopUp && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          className="px-5 mb-4"
        >
          <div
            style={{
              background: "white",
              borderRadius: 16,
              padding: "16px",
              boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
            }}
          >
            <div style={{ fontSize: 13, fontWeight: 600, color: "#374151", marginBottom: 10 }}>Enter Amount (ETB)</div>
            <input
              value={topUpAmount}
              onChange={(e) => setTopUpAmount(e.target.value)}
              placeholder="0.00"
              style={{
                width: "100%",
                border: "1.5px solid #00A651",
                borderRadius: 10,
                padding: "10px 14px",
                fontSize: 20,
                fontWeight: 700,
                color: "#111827",
                outline: "none",
                marginBottom: 10,
              }}
            />
            <div className="flex gap-2 mb-10">
              {[50, 100, 200, 500].map((amt) => (
                <button
                  key={amt}
                  onClick={() => setTopUpAmount(String(amt))}
                  style={{
                    flex: 1, height: 34, borderRadius: 8,
                    border: "1.5px solid #00A651",
                    background: topUpAmount === String(amt) ? "#00A651" : "white",
                    color: topUpAmount === String(amt) ? "white" : "#00A651",
                    fontSize: 13, fontWeight: 700, cursor: "pointer",
                  }}
                >
                  {amt}
                </button>
              ))}
            </div>
            <button
              style={{
                width: "100%", height: 46, borderRadius: 12,
                background: "linear-gradient(135deg, #00A651, #007a3d)",
                color: "white", fontSize: 15, fontWeight: 700,
                border: "none", cursor: "pointer",
              }}
            >
              Top Up Now
            </button>
          </div>
        </motion.div>
      )}

      {/* Transaction history */}
      <div className="px-5 pb-24">
        <div style={{ fontSize: 13, fontWeight: 700, color: "#374151", marginBottom: 12, textTransform: "uppercase", letterSpacing: 0.5 }}>
          Recent Transactions
        </div>
        <div className="flex flex-col gap-2">
          {transactions.map((tx) => (
            <div
              key={tx.id}
              style={{
                background: "white",
                borderRadius: 12,
                padding: "12px 14px",
                display: "flex",
                alignItems: "center",
                gap: 12,
                boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
              }}
            >
              <div
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 19,
                  background: tx.type === "in" ? "#f0faf5" : "#fff5f5",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {tx.type === "in" ? (
                  <ArrowDownLeft size={16} color="#00A651" />
                ) : (
                  <ArrowUpRight size={16} color="#E30613" />
                )}
              </div>
              <div className="flex-1">
                <div style={{ fontSize: 13, fontWeight: 600, color: "#111827" }}>{tx.label}</div>
                <div style={{ fontSize: 11, color: "#9ca3af" }}>{tx.time}</div>
              </div>
              <div
                style={{
                  fontSize: 14,
                  fontWeight: 700,
                  color: tx.type === "in" ? "#00A651" : "#E30613",
                }}
              >
                {tx.amount}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
