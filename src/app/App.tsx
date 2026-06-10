import { useState, useCallback } from "react";
import { AnimatePresence, motion } from "motion/react";
import { MobileFrame } from "./components/MobileFrame";
import { SplashScreen } from "./components/SplashScreen";
import { OnboardingScreen } from "./components/OnboardingScreen";
import { LoginScreen } from "./components/LoginScreen";
import { HomeScreen } from "./components/HomeScreen";
import { NFCScreen } from "./components/NFCScreen";
import { WalletScreen } from "./components/WalletScreen";
import { TripHistoryScreen } from "./components/TripHistoryScreen";
import { ReceiptScreen } from "./components/ReceiptScreen";
import { ProfileScreen } from "./components/ProfileScreen";
import { SettingsScreen } from "./components/SettingsScreen";
import { BottomNav } from "./components/BottomNav";

type Screen =
  | "splash"
  | "onboarding"
  | "login"
  | "home"
  | "nfc"
  | "wallet"
  | "history"
  | "receipt"
  | "profile"
  | "settings";

const mainScreens = ["home", "wallet", "history", "profile"];

function ScreenWrapper({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 24 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -24 }}
      transition={{ duration: 0.22, ease: "easeInOut" }}
      style={{ position: "absolute", inset: 0 }}
    >
      {children}
    </motion.div>
  );
}

export default function App() {
  const [screen, setScreen] = useState<Screen>("splash");

  const navigate = useCallback((s: string) => setScreen(s as Screen), []);

  const isMain = mainScreens.includes(screen);

  return (
    <div
      className="min-h-screen flex items-center justify-center"
      style={{
        background: "linear-gradient(135deg, #0d1f15 0%, #1a3a28 40%, #0f1a14 100%)",
        fontFamily: "'DM Sans', sans-serif",
        padding: "24px 0",
      }}
    >
      {/* Decorative background pattern */}
      <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none" }}>
        <div
          style={{
            position: "absolute",
            top: "10%",
            left: "5%",
            width: 300,
            height: 300,
            borderRadius: 150,
            background: "radial-gradient(circle, rgba(0,166,81,0.12) 0%, transparent 70%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "15%",
            right: "5%",
            width: 250,
            height: 250,
            borderRadius: 125,
            background: "radial-gradient(circle, rgba(227,6,19,0.08) 0%, transparent 70%)",
          }}
        />
      </div>

      {/* Screen selector tabs */}
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          background: "rgba(0,0,0,0.8)",
          backdropFilter: "blur(12px)",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
          padding: "8px 16px",
          display: "flex",
          gap: 6,
          overflowX: "auto",
          scrollbarWidth: "none",
        }}
      >
        {(["splash","onboarding","login","home","nfc","wallet","history","receipt","profile","settings"] as Screen[]).map((s) => (
          <button
            key={s}
            onClick={() => setScreen(s)}
            style={{
              padding: "5px 14px",
              borderRadius: 20,
              border: "none",
              background: screen === s ? "#00A651" : "rgba(255,255,255,0.1)",
              color: screen === s ? "white" : "rgba(255,255,255,0.6)",
              fontSize: 12,
              fontWeight: screen === s ? 700 : 500,
              cursor: "pointer",
              whiteSpace: "nowrap",
              fontFamily: "'DM Sans', sans-serif",
              transition: "all 0.2s",
            }}
          >
            {s.charAt(0).toUpperCase() + s.slice(1)}
          </button>
        ))}
      </div>

      {/* Phone frame */}
      <div style={{ marginTop: 52, position: "relative" }}>
        <MobileFrame>
          <AnimatePresence mode="wait">
            {screen === "splash" && (
              <ScreenWrapper key="splash">
                <SplashScreen onComplete={() => setScreen("onboarding")} />
              </ScreenWrapper>
            )}
            {screen === "onboarding" && (
              <ScreenWrapper key="onboarding">
                <OnboardingScreen onComplete={() => setScreen("login")} />
              </ScreenWrapper>
            )}
            {screen === "login" && (
              <ScreenWrapper key="login">
                <LoginScreen onLogin={() => setScreen("home")} />
              </ScreenWrapper>
            )}
            {screen === "home" && (
              <ScreenWrapper key="home">
                <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
                  <div style={{ position: "absolute", inset: 0, overflowY: "auto", paddingBottom: 76 }}>
                    <HomeScreen onNavigate={navigate} />
                  </div>
                  <BottomNav active="home" onNavigate={navigate} />
                </div>
              </ScreenWrapper>
            )}
            {screen === "nfc" && (
              <ScreenWrapper key="nfc">
                <NFCScreen onBack={() => setScreen("home")} onNavigate={navigate} />
              </ScreenWrapper>
            )}
            {screen === "wallet" && (
              <ScreenWrapper key="wallet">
                <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
                  <div style={{ position: "absolute", inset: 0, overflowY: "auto", paddingBottom: 76 }}>
                    <WalletScreen onBack={() => setScreen("home")} />
                  </div>
                  <BottomNav active="wallet" onNavigate={navigate} />
                </div>
              </ScreenWrapper>
            )}
            {screen === "history" && (
              <ScreenWrapper key="history">
                <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
                  <div style={{ position: "absolute", inset: 0, overflowY: "auto", paddingBottom: 76 }}>
                    <TripHistoryScreen onBack={() => setScreen("home")} onTripSelect={() => setScreen("receipt")} />
                  </div>
                  <BottomNav active="history" onNavigate={navigate} />
                </div>
              </ScreenWrapper>
            )}
            {screen === "receipt" && (
              <ScreenWrapper key="receipt">
                <ReceiptScreen onBack={() => setScreen("history")} onHome={() => setScreen("home")} />
              </ScreenWrapper>
            )}
            {screen === "profile" && (
              <ScreenWrapper key="profile">
                <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
                  <div style={{ position: "absolute", inset: 0, overflowY: "auto", paddingBottom: 76 }}>
                    <ProfileScreen onBack={() => setScreen("home")} onNavigate={navigate} />
                  </div>
                  <BottomNav active="profile" onNavigate={navigate} />
                </div>
              </ScreenWrapper>
            )}
            {screen === "settings" && (
              <ScreenWrapper key="settings">
                <SettingsScreen onBack={() => setScreen("profile")} />
              </ScreenWrapper>
            )}
          </AnimatePresence>
        </MobileFrame>

        {/* Label */}
        <div style={{ textAlign: "center", marginTop: 16 }}>
          <span
            style={{
              fontSize: 12,
              color: "rgba(255,255,255,0.35)",
              fontFamily: "'DM Sans', sans-serif",
              letterSpacing: 1,
            }}
          >
            M-PESA GOPAY • NFC Transport Payments
          </span>
        </div>
      </div>
    </div>
  );
}
