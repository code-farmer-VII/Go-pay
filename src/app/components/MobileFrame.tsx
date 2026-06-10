import { ReactNode } from "react";

interface MobileFrameProps {
  children: ReactNode;
}

export function MobileFrame({ children }: MobileFrameProps) {
  return (
    <div
      className="relative mx-auto overflow-hidden"
      style={{
        width: 390,
        height: 844,
        borderRadius: 54,
        background: "#fff",
        boxShadow:
          "0 0 0 2px #1a1a1a, 0 0 0 6px #2d2d2d, 0 32px 80px rgba(0,0,0,0.45), inset 0 0 0 1px rgba(255,255,255,0.08)",
      }}
    >
      {/* Notch */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 z-50"
        style={{
          width: 126,
          height: 37,
          background: "#1a1a1a",
          borderRadius: "0 0 24px 24px",
        }}
      />
      {/* Screen content */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ borderRadius: 54 }}
      >
        {children}
      </div>
    </div>
  );
}
