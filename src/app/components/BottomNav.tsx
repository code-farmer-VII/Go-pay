import { Home, Wallet, Clock, User } from "lucide-react";

interface BottomNavProps {
  active: string;
  onNavigate: (screen: string) => void;
}

const navItems = [
  { icon: Home, label: "Home", screen: "home" },
  { icon: Wallet, label: "Wallet", screen: "wallet" },
  { icon: Clock, label: "History", screen: "history" },
  { icon: User, label: "Profile", screen: "profile" },
];

export function BottomNav({ active, onNavigate }: BottomNavProps) {
  return (
    <div
      style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        height: 76,
        background: "white",
        borderTop: "1px solid #f0f0f0",
        display: "flex",
        alignItems: "center",
        paddingBottom: 10,
        boxShadow: "0 -4px 20px rgba(0,0,0,0.06)",
      }}
    >
      {navItems.map(({ icon: Icon, label, screen }) => {
        const isActive = active === screen;
        return (
          <button
            key={screen}
            onClick={() => onNavigate(screen)}
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 3,
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: "8px 0",
            }}
          >
            <div style={{ position: "relative" }}>
              <Icon size={22} color={isActive ? "#00A651" : "#9ca3af"} strokeWidth={isActive ? 2.5 : 1.8} />
              {isActive && (
                <div
                  style={{
                    position: "absolute",
                    bottom: -4,
                    left: "50%",
                    transform: "translateX(-50%)",
                    width: 4,
                    height: 4,
                    borderRadius: 2,
                    background: "#00A651",
                  }}
                />
              )}
            </div>
            <span
              style={{
                fontSize: 10,
                fontWeight: isActive ? 700 : 500,
                color: isActive ? "#00A651" : "#9ca3af",
                fontFamily: "'DM Sans', sans-serif",
              }}
            >
              {label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
