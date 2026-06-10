import { useEffect, useRef } from "react";
import { motion } from "motion/react";
import { ArrowLeft, Share2, Download, CheckCircle2 } from "lucide-react";
import confetti from "canvas-confetti";

interface ReceiptScreenProps {
  onBack: () => void;
  onHome: () => void;
}

export function ReceiptScreen({ onBack, onHome }: ReceiptScreenProps) {
  const fired = useRef(false);

  useEffect(() => {
    if (!fired.current) {
      fired.current = true;
      setTimeout(() => {
        confetti({
          particleCount: 80,
          spread: 60,
          origin: { y: 0.4 },
          colors: ["#00A651", "#E30613", "#ffffff", "#ffd700"],
        });
      }, 400);
    }
  }, []);

  return (
    <div
      className="flex flex-col h-full overflow-y-auto"
      style={{ background: "#f6f8fa", fontFamily: "'DM Sans', sans-serif" }}
    >
      {/* Header */}
      <div className="flex items-center gap-4 px-5 pt-14 pb-4">
        <button
          onClick={onBack}
          style={{
            width: 36, height: 36, borderRadius: 18,
            background: "white", border: "1px solid #e5e7eb", cursor: "pointer",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}
        >
          <ArrowLeft size={18} color="#374151" />
        </button>
        <h1 style={{ fontSize: 18, fontWeight: 800, color: "#111827" }}>Receipt</h1>
      </div>

      {/* Success circle */}
      <div className="flex flex-col items-center py-6">
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
        >
          <div
            style={{
              width: 88,
              height: 88,
              borderRadius: 44,
              background: "linear-gradient(135deg, #00A651, #007a3d)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 12px 32px rgba(0,166,81,0.4)",
              marginBottom: 14,
            }}
          >
            <CheckCircle2 size={44} color="white" />
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="text-center"
        >
          <h2 style={{ fontSize: 22, fontWeight: 800, color: "#111827", marginBottom: 4 }}>Payment Successful!</h2>
          <p style={{ fontSize: 14, color: "#6b7280" }}>Your trip has been completed</p>
        </motion.div>
      </div>

      {/* Amount card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35 }}
        className="mx-5 mb-4"
        style={{
          background: "linear-gradient(135deg, #00A651, #007a3d)",
          borderRadius: 20,
          padding: "20px",
          textAlign: "center",
        }}
      >
        <div style={{ fontSize: 12, color: "rgba(255,255,255,0.7)", marginBottom: 4 }}>Amount Deducted</div>
        <div style={{ fontSize: 40, fontWeight: 800, color: "white", letterSpacing: -1, marginBottom: 8 }}>
          ETB 35.00
        </div>
        <div
          style={{
            background: "rgba(255,255,255,0.15)",
            borderRadius: 10,
            padding: "8px 16px",
            display: "inline-block",
          }}
        >
          <span style={{ fontSize: 13, color: "rgba(255,255,255,0.85)" }}>Remaining Balance: </span>
          <span style={{ fontSize: 14, fontWeight: 700, color: "white" }}>ETB 2,812.50</span>
        </div>
      </motion.div>

      {/* Receipt card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45 }}
        className="mx-5 mb-4"
        style={{
          background: "white",
          borderRadius: 20,
          padding: "20px",
          boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
          position: "relative",
        }}
      >
        {/* Dashed separator */}
        <div style={{ position: "absolute", left: 0, right: 0, top: "50%", height: 1, borderTop: "2px dashed #e5e7eb" }} />
        {/* Cutout circles */}
        <div style={{ position: "absolute", left: -10, top: "calc(50% - 10px)", width: 20, height: 20, borderRadius: 10, background: "#f6f8fa" }} />
        <div style={{ position: "absolute", right: -10, top: "calc(50% - 10px)", width: 20, height: 20, borderRadius: 10, background: "#f6f8fa" }} />

        <div style={{ fontSize: 13, fontWeight: 700, color: "#374151", marginBottom: 14, textTransform: "uppercase", letterSpacing: 0.5 }}>
          Trip Details
        </div>
        {[
          ["Date", "Tue, Jun 10, 2026"],
          ["Time", "8:32 AM"],
          ["Route", "Bole → Piassa"],
          ["Bus Number", "Route 45 • Bus #B-2247"],
          ["Duration", "28 minutes"],
          ["Fare Type", "Standard Fare"],
          ["Transaction ID", "#TXN-20260610-0832"],
        ].map(([label, value]) => (
          <div key={label} style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
            <span style={{ fontSize: 13, color: "#9ca3af" }}>{label}</span>
            <span style={{ fontSize: 13, fontWeight: 600, color: "#111827", textAlign: "right", maxWidth: "55%" }}>
              {value}
            </span>
          </div>
        ))}

        {/* QR code */}
        <div className="flex flex-col items-center pt-4">
          <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
            <rect width="80" height="80" rx="8" fill="#f9fafb" />
            {/* Simplified QR pattern */}
            {[0,1,2,3,4,5,6].map((row) =>
              [0,1,2,3,4,5,6].map((col) => {
                const isCorner = (row < 3 && col < 3) || (row < 3 && col > 3) || (row > 3 && col < 3);
                const rand = ((row * 7 + col) * 17 + 5) % 3;
                return (
                  <rect
                    key={`${row}-${col}`}
                    x={8 + col * 9}
                    y={8 + row * 9}
                    width={7}
                    height={7}
                    rx={1}
                    fill={isCorner || rand === 0 ? "#111827" : "#e5e7eb"}
                  />
                );
              })
            )}
          </svg>
          <div style={{ fontSize: 10, color: "#9ca3af", marginTop: 6 }}>Scan to verify</div>
        </div>
      </motion.div>

      {/* Actions */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.55 }}
        className="flex gap-3 mx-5 mb-6"
      >
        <button
          className="flex-1 flex items-center justify-center gap-2"
          style={{
            height: 48, borderRadius: 12,
            border: "1.5px solid #00A651",
            background: "white", color: "#00A651",
            fontSize: 14, fontWeight: 700, cursor: "pointer",
          }}
        >
          <Share2 size={16} />
          Share
        </button>
        <button
          className="flex-1 flex items-center justify-center gap-2"
          style={{
            height: 48, borderRadius: 12,
            border: "1.5px solid #e5e7eb",
            background: "white", color: "#374151",
            fontSize: 14, fontWeight: 700, cursor: "pointer",
          }}
        >
          <Download size={16} />
          Save PDF
        </button>
      </motion.div>

      <div className="px-5 pb-10">
        <button
          onClick={onHome}
          style={{
            width: "100%", height: 48, borderRadius: 12,
            background: "linear-gradient(135deg, #00A651, #007a3d)",
            color: "white", fontSize: 15, fontWeight: 700,
            border: "none", cursor: "pointer",
          }}
        >
          Back to Home
        </button>
      </div>
    </div>
  );
}
