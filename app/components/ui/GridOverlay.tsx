import React from "react";

interface GridOverlayProps {
  variant?: "fixed" | "watermark";
}

export default function GridOverlay({ variant = "fixed" }: GridOverlayProps) {
  if (variant === "fixed") {
    return (
      <>
        {/* Background Industrial Scanlines / Grids */}
        <div className="fixed inset-0 pointer-events-none opacity-5 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_4px,3px_100%] z-50" />
        <div className="fixed inset-0 pointer-events-none opacity-[0.02] bg-[size:40px_40px] bg-[linear-gradient(to_right,gray_1px,transparent_1px),linear-gradient(to_bottom,gray_1px,transparent_1px)]" />
      </>
    );
  }

  return (
    <div className="absolute inset-0 opacity-[0.02] pointer-events-none bg-[size:20px_20px] bg-[linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)]" />
  );
}
