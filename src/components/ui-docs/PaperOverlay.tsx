import React from "react";
import { Img, staticFile } from "remotion";

export interface PaperOverlayProps {
  /** Multiply texture opacity (0.35 - 0.45). Default: 0.4 */
  opacity?: number;
}

/**
 * Physical paper fiber multiply overlay for documentary paper assets (DOC_01, DOC_02).
 */
export const PaperOverlay: React.FC<PaperOverlayProps> = ({ opacity = 0.4 }) => {
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        mixBlendMode: "multiply",
        opacity,
        zIndex: 10,
        overflow: "hidden",
      }}
    >
      <Img
        src={staticFile("assets/paper_fiber_texture.jpg")}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          filter: "contrast(1.05) brightness(0.96)",
          display: "block",
        }}
      />
    </div>
  );
};
