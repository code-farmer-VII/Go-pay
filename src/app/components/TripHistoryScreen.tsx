import { useState } from "react";
import { motion } from "motion/react";
import { ArrowLeft, Search, ChevronRight } from "lucide-react";

interface TripHistoryScreenProps {
  onBack: () => void;
  onTripSelect: () => void;
}

const tabs = ["All", "Today", "This Week", "Routes"];

const allTrips = [
  { id: 1, route: "Bole → Piassa", bus: "Route 45", time: "8:32 AM", date: "Today", fare: "ETB 35", duration: "28 min", status: "Completed" },
  { id: 2, route: "Megenagna → Arat Kilo", bus: "Route 12", time: "6:15 PM", date: "Yesterday", fare: "ETB 28", duration: "22 min", status: "Completed" },
  { id: 3, route: "Kaliti → Mexico", bus: "Route 78", time: "7:50 AM", date: "Mon, Jun 8", fare: "ETB 42", duration: "35 min", status: "Completed" },
  { id: 4, route: "Piassa → CMC", bus: "Route 23", time: "5:10 PM", date: "Mon, Jun 8", fare: "ETB 30", duration: "20 min", status: "Completed" },
  { id: 5, route: "Saris → Megenagna", bus: "Route 55", time: "7:15 AM", date: "Sun, Jun 7", fare: "ETB 38", duration: "31 min", status: "Completed" },
  { id: 6, route: "4 Kilo → Lebu", bus: "Route 91", time: "4:45 PM", date: "Sat, Jun 6", fare: "ETB 25", duration: "18 min", status: "Completed" },
  { id: 7, route: "Bole → CMC", bus: "Route 14", time: "9:05 AM", date: "Fri, Jun 5", fare: "ETB 32", duration: "24 min", status: "Completed" },
];

export function TripHistoryScreen({ onBack, onTripSelect }: TripHistoryScreenProps) {
  const [activeTab, setActiveTab] = useState("All");
  const [search, setSearch] = useState("");

  const filtered = allTrips.filter((t) =>
    t.route.toLowerCase().includes(search.toLowerCase()) ||
    t.bus.toLowerCase().includes(search.toLowerCase())
  );

  const totalFare = filtered.reduce((sum, t) => sum + parseInt(t.fare.replace("ETB ", "")), 0);

  return (
    <div
      className="flex flex-col h-full"
      style={{ background: "#f6f8fa", fontFamily: "'DM Sans', sans-serif" }}
    >
      {/* Header */}
      <div style={{ background: "white", paddingBottom: 0 }}>
        <div className="flex items-center gap-4 px-5 pt-14 pb-4">
          <button
            onClick={onBack}
            style={{
              width: 36, height: 36, borderRadius: 18,
              background: "#f6f8fa", border: "none", cursor: "pointer",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}
          >
            <ArrowLeft size={18} color="#374151" />
          </button>
          <h1 style={{ fontSize: 18, fontWeight: 800, color: "#111827" }}>Trip History</h1>
        </div>

        {/* Search */}
        <div className="px-5 pb-3">
          <div
            style={{
              display: "flex", alignItems: "center", gap: 8,
              background: "#f6f8fa", borderRadius: 12,
              padding: "10px 14px", border: "1px solid #e5e7eb",
            }}
          >
            <Search size={15} color="#9ca3af" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search routes or buses..."
              style={{ flex: 1, background: "transparent", border: "none", outline: "none", fontSize: 14, color: "#374151" }}
            />
          </div>
        </div>

        {/* Tabs */}
        <div className="flex px-5 gap-1 pb-0 overflow-x-auto" style={{ scrollbarWidth: "none" }}>
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                padding: "8px 16px",
                borderRadius: "10px 10px 0 0",
                border: "none",
                background: activeTab === tab ? "#f6f8fa" : "transparent",
                color: activeTab === tab ? "#00A651" : "#6b7280",
                fontSize: 13,
                fontWeight: activeTab === tab ? 700 : 500,
                cursor: "pointer",
                whiteSpace: "nowrap",
                borderBottom: activeTab === tab ? "2px solid #00A651" : "2px solid transparent",
              }}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Summary banner */}
      <div
        style={{
          margin: "12px 16px 8px",
          background: "linear-gradient(135deg, #f0faf5, #dcf5ea)",
          borderRadius: 12,
          padding: "10px 16px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          border: "1px solid rgba(0,166,81,0.15)",
        }}
      >
        <div>
          <div style={{ fontSize: 11, color: "#6b7280" }}>Total trips shown</div>
          <div style={{ fontSize: 16, fontWeight: 800, color: "#00A651" }}>{filtered.length} trips</div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontSize: 11, color: "#6b7280" }}>Total fare spent</div>
          <div style={{ fontSize: 16, fontWeight: 800, color: "#E30613" }}>ETB {totalFare}</div>
        </div>
      </div>

      {/* Trips list */}
      <div className="flex-1 overflow-y-auto px-4 pb-24">
        {filtered.map((trip) => (
          <motion.div
            key={trip.id}
            whileTap={{ scale: 0.98 }}
            onClick={onTripSelect}
            style={{
              background: "white",
              borderRadius: 14,
              padding: "13px 14px",
              marginBottom: 8,
              display: "flex",
              alignItems: "center",
              gap: 12,
              cursor: "pointer",
              boxShadow: "0 1px 4px rgba(0,0,0,0.05)",
            }}
          >
            {/* Bus icon */}
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 22,
                background: "#f0faf5",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <svg width="22" height="16" viewBox="0 0 22 16" fill="none">
                <rect x="1" y="3" width="20" height="11" rx="3" fill="#00A651" />
                <rect x="3" y="5" width="6" height="5" rx="1" fill="white" opacity="0.7" />
                <rect x="12" y="5" width="6" height="5" rx="1" fill="white" opacity="0.7" />
                <circle cx="5" cy="14" r="2.5" fill="#00A651" />
                <circle cx="17" cy="14" r="2.5" fill="#00A651" />
              </svg>
            </div>

            <div className="flex-1 min-w-0">
              <div style={{ fontSize: 14, fontWeight: 700, color: "#111827", marginBottom: 2 }}>
                {trip.route}
              </div>
              <div style={{ fontSize: 11, color: "#9ca3af" }}>
                {trip.bus} • {trip.date} at {trip.time} • {trip.duration}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: "#E30613" }}>{trip.fare}</div>
                <div
                  style={{
                    fontSize: 10,
                    fontWeight: 600,
                    color: "#00A651",
                    background: "#f0faf5",
                    padding: "1px 6px",
                    borderRadius: 6,
                  }}
                >
                  {trip.status}
                </div>
              </div>
              <ChevronRight size={14} color="#d1d5db" />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
