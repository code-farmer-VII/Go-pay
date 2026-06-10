import { useState } from "react";
import { ArrowLeft, Bell, Globe, Wifi, Fingerprint, Moon, Shield, Info, Phone, ChevronRight } from "lucide-react";

interface SettingsScreenProps {
  onBack: () => void;
}

function Toggle({ checked, onChange }: { checked: boolean; onChange: () => void }) {
  return (
    <button
      onClick={onChange}
      style={{
        width: 44,
        height: 24,
        borderRadius: 12,
        background: checked ? "#00A651" : "#d1d5db",
        border: "none",
        cursor: "pointer",
        position: "relative",
        transition: "background 0.2s",
        flexShrink: 0,
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 2,
          left: checked ? 22 : 2,
          width: 20,
          height: 20,
          borderRadius: 10,
          background: "white",
          boxShadow: "0 1px 4px rgba(0,0,0,0.2)",
          transition: "left 0.2s",
        }}
      />
    </button>
  );
}

export function SettingsScreen({ onBack }: SettingsScreenProps) {
  const [settings, setSettings] = useState({
    notifications: true,
    biometric: true,
    darkMode: false,
    nfc: true,
  });

  const toggle = (key: keyof typeof settings) =>
    setSettings((s) => ({ ...s, [key]: !s[key] }));

  const sections = [
    {
      title: "Preferences",
      items: [
        {
          icon: <Bell size={18} color="#00A651" />,
          bg: "#f0faf5",
          label: "Notifications",
          sub: "Trip alerts, promotions",
          right: <Toggle checked={settings.notifications} onChange={() => toggle("notifications")} />,
        },
        {
          icon: <Globe size={18} color="#2563eb" />,
          bg: "#eff6ff",
          label: "Language",
          sub: settings.darkMode ? "አማርኛ" : "English",
          right: (
            <div className="flex items-center gap-1">
              <span style={{ fontSize: 13, color: "#9ca3af" }}>English</span>
              <ChevronRight size={14} color="#d1d5db" />
            </div>
          ),
        },
        {
          icon: <Moon size={18} color="#7c3aed" />,
          bg: "#f5f3ff",
          label: "Dark Mode",
          sub: "Switch app theme",
          right: <Toggle checked={settings.darkMode} onChange={() => toggle("darkMode")} />,
        },
      ],
    },
    {
      title: "Security",
      items: [
        {
          icon: <Wifi size={18} color="#0891b2" />,
          bg: "#ecfeff",
          label: "NFC Settings",
          sub: "Configure NFC payments",
          right: <Toggle checked={settings.nfc} onChange={() => toggle("nfc")} />,
        },
        {
          icon: <Fingerprint size={18} color="#059669" />,
          bg: "#ecfdf5",
          label: "Biometric Login",
          sub: "Fingerprint & Face ID",
          right: <Toggle checked={settings.biometric} onChange={() => toggle("biometric")} />,
        },
        {
          icon: <Shield size={18} color="#E30613" />,
          bg: "#fff5f5",
          label: "Privacy & Security",
          sub: "Manage data & permissions",
          right: <ChevronRight size={16} color="#d1d5db" />,
        },
      ],
    },
    {
      title: "About",
      items: [
        {
          icon: <Info size={18} color="#374151" />,
          bg: "#f6f8fa",
          label: "About GoPay",
          sub: "Version 2.4.1",
          right: <ChevronRight size={16} color="#d1d5db" />,
        },
        {
          icon: <Phone size={18} color="#00A651" />,
          bg: "#f0faf5",
          label: "Contact Support",
          sub: "24/7 customer service",
          right: <ChevronRight size={16} color="#d1d5db" />,
        },
      ],
    },
  ];

  return (
    <div
      className="flex flex-col h-full overflow-y-auto"
      style={{ background: "#f6f8fa", fontFamily: "'DM Sans', sans-serif" }}
    >
      {/* Header */}
      <div className="flex items-center gap-4 px-5 pt-14 pb-4" style={{ background: "white", borderBottom: "1px solid #f3f4f6" }}>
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
        <h1 style={{ fontSize: 18, fontWeight: 800, color: "#111827" }}>Settings</h1>
      </div>

      {/* Sections */}
      <div className="px-5 pt-4 pb-24 flex flex-col gap-5">
        {sections.map((section) => (
          <div key={section.title}>
            <div style={{ fontSize: 11, fontWeight: 700, color: "#9ca3af", textTransform: "uppercase", letterSpacing: 1, marginBottom: 8 }}>
              {section.title}
            </div>
            <div style={{ background: "white", borderRadius: 16, overflow: "hidden", boxShadow: "0 1px 4px rgba(0,0,0,0.05)" }}>
              {section.items.map((item, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 14,
                    padding: "13px 16px",
                    borderBottom: i < section.items.length - 1 ? "1px solid #f3f4f6" : "none",
                    cursor: "pointer",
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
                  <div className="flex-1">
                    <div style={{ fontSize: 14, fontWeight: 600, color: "#111827" }}>{item.label}</div>
                    <div style={{ fontSize: 11, color: "#9ca3af" }}>{item.sub}</div>
                  </div>
                  {item.right}
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Version */}
        <div style={{ textAlign: "center", paddingBottom: 8 }}>
          <div style={{ fontSize: 11, color: "#d1d5db" }}>M-PESA GoPay v2.4.1</div>
          <div style={{ fontSize: 10, color: "#e5e7eb" }}>© 2026 Safaricom Ethiopia</div>
        </div>
      </div>
    </div>
  );
}
