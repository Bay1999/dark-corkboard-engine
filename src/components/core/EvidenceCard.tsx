import React from "react";
import {
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export type EvidenceVariant =
  | "polaroid"
  | "document"
  | "newspaper"
  | "blueprint";

export type EvidenceEntrance = "pin-drop" | "slide-in" | "none";

export interface TimedTextConfig {
  text: string;
  /** Frame at which the sweep/reveal begins. Defaults to appearFrame + 18 */
  startFrame?: number;
  /** Duration of the sweep/reveal in frames. Default: 28 */
  durationInFrames?: number;
}

export interface EvidenceCardAnchorInput {
  x: number;
  y: number;
  width: number;
  height?: number;
  rotation?: number;
}

export type EvidenceStampPosition = "bottom-right" | "top-right" | "center";

export interface EvidenceStampConfig {
  text: string;
  appearFrame: number;
  /** Ink color. Default: '#DC2626' */
  color?: string;
  /** Stamp rotation in degrees. Default: -14 */
  rotation?: number;
  /** Stamp placement on the card. Default: 'bottom-right' */
  position?: EvidenceStampPosition;
}

export interface EvidenceCardProps {
  /** Board X coordinate (top-left of card) */
  x: number;
  /** Board Y coordinate (top-left of card) */
  y: number;
  /** Card width in board px */
  width: number;
  /** Card height in board px */
  height: number;
  /** Rotation in degrees around the pushpin head. Default: 0 */
  rotation?: number;
  /** Visual editorial variant */
  variant: EvidenceVariant;
  /** Optional image path inside public/ (resolved via staticFile) or http(s)/data URL */
  assetSrc?: string;
  /** Card headline or caption */
  title?: string;
  /** Secondary metadata line (date, case ID, coordinates) */
  subtitle?: string;
  /** Body copy for document / newspaper / blueprint */
  body?: string;
  /** Optional rubber stamp label or animated slam config */
  stamp?: string | EvidenceStampConfig;
  /** Entrance animation preset. Default: 'none' */
  entrance?: EvidenceEntrance;
  /** Frame when the card appears. Default: 0 */
  appearFrame?: number;
  /** Animated amber marker sweep across a key text line */
  highlightText?: string | TimedTextConfig;
  /** Black censor bar sliding away to reveal text */
  redactedReveal?: string | TimedTextConfig;
}

export const PIN_OFFSET_Y = 16;

/**
 * Returns the exact board-space coordinates (x, y) of the pushpin head
 * so RedString connects directly to the pin even when the card is rotated.
 */
export const getEvidenceCardPinAnchor = ({
  x,
  y,
  width,
}: EvidenceCardAnchorInput): { x: number; y: number } => {
  return {
    x: x + width / 2,
    y: y + PIN_OFFSET_Y,
  };
};

const resolveAssetUrl = (assetSrc: string): string => {
  if (
    assetSrc.startsWith("http://") ||
    assetSrc.startsWith("https://") ||
    assetSrc.startsWith("data:") ||
    assetSrc.startsWith("/")
  ) {
    return assetSrc;
  }
  return staticFile(assetSrc);
};

const PushPin3D: React.FC<{ dropOffset?: number; scale?: number }> = ({
  dropOffset = 0,
  scale = 1,
}) => {
  return (
    <svg
      width={44}
      height={44}
      viewBox="0 0 44 44"
      style={{
        position: "absolute",
        left: "50%",
        top: PIN_OFFSET_Y - 18 + dropOffset,
        transform: `translateX(-50%) scale(${scale})`,
        overflow: "visible",
        pointerEvents: "none",
        zIndex: 20,
      }}
    >
      {/* Cast shadow on paper */}
      <ellipse
        cx={27}
        cy={26 - dropOffset * 0.4}
        rx={9}
        ry={5.5}
        fill="rgba(15, 23, 42, 0.48)"
        transform="rotate(24 27 26)"
      />
      {/* Metallic pin needle */}
      <line
        x1={22}
        y1={19}
        x2={23.5}
        y2={24}
        stroke="#94A3B8"
        strokeWidth={2}
        strokeLinecap="round"
      />
      {/* Pin base collar */}
      <ellipse cx={22} cy={19} rx={8.5} ry={6.5} fill="#9F1239" />
      <ellipse cx={21.5} cy={17.8} rx={7.8} ry={5.8} fill="#BE123C" />
      {/* Pin neck */}
      <rect x={18} y={10.5} width={8} height={7} rx={2} fill="#9F1239" />
      {/* Pin top cap */}
      <ellipse cx={22} cy={10} rx={9.5} ry={7.2} fill="#E11D48" />
      <ellipse cx={21.5} cy={9.2} rx={8.2} ry={5.8} fill="#F43F5E" />
      {/* Specular highlight */}
      <ellipse
        cx={19}
        cy={7.2}
        rx={3.4}
        ry={1.8}
        fill="rgba(255, 255, 255, 0.65)"
        transform="rotate(-18 19 7.2)"
      />
    </svg>
  );
};

const InvestigativePlaceholder: React.FC<{ variant: EvidenceVariant }> = ({
  variant,
}) => {
  const isBlueprint = variant === "blueprint";
  const stroke = isBlueprint ? "#38BDF8" : "#475569";
  const accent = isBlueprint ? "#7DD3FC" : "#E11D48";
  const bg = isBlueprint ? "#0B172A" : "#1E293B";

  return (
    <svg
      width="100%"
      height="100%"
      viewBox="0 0 320 200"
      preserveAspectRatio="xMidYMid slice"
      style={{ display: "block", backgroundColor: bg }}
    >
      {/* Subtle surveillance grid */}
      <g opacity={0.28} stroke={stroke} strokeWidth={0.8}>
        <line x1={0} y1={50} x2={320} y2={50} />
        <line x1={0} y1={100} x2={320} y2={100} />
        <line x1={0} y1={150} x2={320} y2={150} />
        <line x1={80} y1={0} x2={80} y2={200} />
        <line x1={160} y1={0} x2={160} y2={200} />
        <line x1={240} y1={0} x2={240} y2={200} />
      </g>
      {/* Target reticle */}
      <circle
        cx={160}
        cy={100}
        r={42}
        fill="none"
        stroke={accent}
        strokeWidth={1.6}
        strokeDasharray="6 4"
      />
      <circle cx={160} cy={100} r={14} fill="none" stroke={stroke} strokeWidth={1.4} />
      <line x1={105} y1={100} x2={140} y2={100} stroke={accent} strokeWidth={1.4} />
      <line x1={180} y1={100} x2={215} y2={100} stroke={accent} strokeWidth={1.4} />
      <line x1={160} y1={45} x2={160} y2={80} stroke={accent} strokeWidth={1.4} />
      <line x1={160} y1={120} x2={160} y2={155} stroke={accent} strokeWidth={1.4} />
      {/* Corner brackets */}
      <path
        d="M 18 34 L 18 18 L 34 18 M 286 18 L 302 18 L 302 34 M 18 166 L 18 182 L 34 182 M 286 182 L 302 182 L 302 166"
        fill="none"
        stroke={stroke}
        strokeWidth={2}
      />
      <text
        x={26}
        y={172}
        fill={stroke}
        fontSize={10}
        fontFamily="monospace"
        letterSpacing={1.5}
      >
        {isBlueprint ? "SCHEMATIC // REF-09" : "EXHIBIT // SURVEILLANCE"}
      </text>
    </svg>
  );
};

const HighlightSweep: React.FC<{
  text: string;
  startFrame: number;
  durationInFrames: number;
  isDarkBg?: boolean;
}> = ({ text, startFrame, durationInFrames, isDarkBg = false }) => {
  const frame = useCurrentFrame();
  const sweepProgress = interpolate(
    frame,
    [startFrame, startFrame + durationInFrames],
    [0, 100],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <span
      style={{
        position: "relative",
        display: "inline-block",
        padding: "2px 6px",
        fontWeight: 700,
        color: isDarkBg ? "#FEF3C7" : "#0F172A",
      }}
    >
      <span
        style={{
          position: "absolute",
          left: 0,
          top: 1,
          bottom: 1,
          width: `${sweepProgress}%`,
          backgroundColor: "#F59E0B",
          opacity: isDarkBg ? 0.35 : 0.62,
          borderRadius: 2,
          zIndex: 0,
        }}
      />
      <span style={{ position: "relative", zIndex: 1 }}>{text}</span>
    </span>
  );
};

const RedactedRevealBar: React.FC<{
  text: string;
  startFrame: number;
  durationInFrames: number;
  isDarkBg?: boolean;
}> = ({ text, startFrame, durationInFrames, isDarkBg = false }) => {
  const frame = useCurrentFrame();
  const revealProgress = interpolate(
    frame,
    [startFrame, startFrame + durationInFrames],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <div
      style={{
        position: "relative",
        display: "inline-block",
        padding: "3px 8px",
        backgroundColor: isDarkBg
          ? "rgba(56, 189, 248, 0.14)"
          : "rgba(225, 29, 72, 0.1)",
        borderLeft: `3px solid ${isDarkBg ? "#38BDF8" : "#E11D48"}`,
        overflow: "hidden",
      }}
    >
      <span
        style={{
          fontFamily: "monospace",
          fontWeight: 700,
          letterSpacing: "0.04em",
          color: isDarkBg ? "#E0F2FE" : "#0F172A",
        }}
      >
        {text}
      </span>
      {/* Black censor bar sliding away to the right */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: "#0F172A",
          transform: `translateX(${revealProgress * 105}%)`,
        }}
      />
    </div>
  );
};

const RubberStamp: React.FC<{
  stamp: string | EvidenceStampConfig;
  defaultColor: string;
}> = ({ stamp, defaultColor }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isString = typeof stamp === "string";
  const text = isString ? stamp : stamp.text;
  const appearFrame = isString ? 0 : stamp.appearFrame;
  const color = isString ? defaultColor : (stamp.color ?? "#DC2626");
  const baseRotation = isString ? -14 : (stamp.rotation ?? -14);
  const position = isString ? "bottom-right" : (stamp.position ?? "bottom-right");

  const localFrame = frame - appearFrame;
  if (!isString && localFrame < 0) {
    return null;
  }

  const slamSpring = isString
    ? 1
    : spring({
        frame: localFrame,
        fps,
        config: { damping: 12, stiffness: 280, mass: 0.7 },
      });

  const stampScale = isString
    ? 1
    : interpolate(slamSpring, [0, 1], [2.4, 1]);
  const stampOpacity = isString
    ? 0.8
    : interpolate(localFrame, [0, 3], [0, 0.86], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
  const stampRotation = isString
    ? baseRotation
    : interpolate(slamSpring, [0, 1], [baseRotation - 8, baseRotation]);

  const positionStyle: React.CSSProperties =
    position === "center"
      ? {
          left: "50%",
          top: "50%",
          transform: `translate(-50%, -50%) rotate(${stampRotation}deg) scale(${stampScale})`,
        }
      : position === "top-right"
        ? {
            right: 20,
            top: 42,
            transform: `rotate(${stampRotation}deg) scale(${stampScale})`,
          }
        : {
            right: 20,
            bottom: 20,
            transform: `rotate(${stampRotation}deg) scale(${stampScale})`,
          };

  return (
    <div
      style={{
        position: "absolute",
        ...positionStyle,
        padding: "5px 12px",
        border: `3px solid ${color}`,
        outline: `1px solid ${color}`,
        outlineOffset: "-5px",
        borderRadius: 3,
        color,
        fontFamily: "monospace",
        fontWeight: 900,
        fontSize: position === "center" ? 20 : 14,
        letterSpacing: "0.16em",
        textTransform: "uppercase",
        opacity: stampOpacity,
        pointerEvents: "none",
        zIndex: 18,
        backgroundColor: "rgba(15, 23, 42, 0.04)",
      }}
    >
      {text}
    </div>
  );
};

export const EvidenceCard: React.FC<EvidenceCardProps> = ({
  x,
  y,
  width,
  height,
  rotation = 0,
  variant,
  assetSrc,
  title,
  subtitle,
  body,
  stamp,
  entrance = "none",
  appearFrame = 0,
  highlightText,
  redactedReveal,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = frame - appearFrame;

  if (entrance !== "none" && localFrame < 0) {
    return null;
  }

  let entranceScale = 1;
  let entranceX = 0;
  let entranceY = 0;
  let entranceRotOffset = 0;
  let entranceOpacity = 1;
  let pinDropOffset = 0;
  let pinScale = 1;

  if (entrance === "pin-drop") {
    const cardSpring = spring({
      frame: localFrame,
      fps,
      config: { damping: 14, stiffness: 180, mass: 0.9 },
    });
    const pinSpring = spring({
      frame: Math.max(0, localFrame - 4),
      fps,
      config: { damping: 12, stiffness: 260, mass: 0.7 },
    });

    entranceScale = interpolate(cardSpring, [0, 1], [1.14, 1]);
    entranceY = interpolate(cardSpring, [0, 1], [-36, 0]);
    entranceRotOffset = interpolate(cardSpring, [0, 1], [-4, 0]);
    entranceOpacity = interpolate(localFrame, [0, 6], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    pinDropOffset = interpolate(pinSpring, [0, 1], [-28, 0]);
    pinScale = interpolate(pinSpring, [0, 1], [1.35, 1]);
  } else if (entrance === "slide-in") {
    const slideSpring = spring({
      frame: localFrame,
      fps,
      config: { damping: 16, stiffness: 150, mass: 0.95 },
    });
    entranceX = interpolate(slideSpring, [0, 1], [-120, 0]);
    entranceY = interpolate(slideSpring, [0, 1], [32, 0]);
    entranceRotOffset = interpolate(slideSpring, [0, 1], [-6, 0]);
    entranceOpacity = interpolate(localFrame, [0, 8], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  }

  const normalizeTimed = (
    cfg?: string | TimedTextConfig
  ): { text: string; startFrame: number; durationInFrames: number } | null => {
    if (!cfg) return null;
    if (typeof cfg === "string") {
      return {
        text: cfg,
        startFrame: appearFrame + 18,
        durationInFrames: 28,
      };
    }
    return {
      text: cfg.text,
      startFrame: cfg.startFrame ?? appearFrame + 18,
      durationInFrames: cfg.durationInFrames ?? 28,
    };
  };

  const hl = normalizeTimed(highlightText);
  const redacted = normalizeTimed(redactedReveal);

  const isBlueprint = variant === "blueprint";
  const isPolaroid = variant === "polaroid";
  const isNewspaper = variant === "newspaper";

  const paperBg = isBlueprint
    ? "#132238"
    : isNewspaper
      ? "#ECE5D7"
      : "#F4EFE6";

  const textColor = isBlueprint ? "#E0F2FE" : "#0F172A";
  const mutedColor = isBlueprint ? "#7DD3FC" : "#475569";

  const renderMedia = (mediaHeight: number | string) => (
    <div
      style={{
        width: "100%",
        height: mediaHeight,
        overflow: "hidden",
        border: isBlueprint
          ? "1px solid rgba(125, 211, 252, 0.35)"
          : "1px solid rgba(15, 23, 42, 0.22)",
        backgroundColor: isBlueprint ? "#0B172A" : "#1E293B",
        position: "relative",
      }}
    >
      {assetSrc ? (
        <Img
          src={resolveAssetUrl(assetSrc)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            filter: isNewspaper ? "grayscale(100%) contrast(1.15)" : undefined,
          }}
        />
      ) : (
        <InvestigativePlaceholder variant={variant} />
      )}
    </div>
  );

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width,
        height,
        transformOrigin: `${width / 2}px ${PIN_OFFSET_Y}px`,
        transform: `translate(${entranceX}px, ${entranceY}px) rotate(${rotation + entranceRotOffset}deg) scale(${entranceScale})`,
        opacity: entranceOpacity,
        backgroundColor: paperBg,
        color: textColor,
        boxShadow:
          "0 22px 44px rgba(0, 0, 0, 0.68), 0 6px 14px rgba(0, 0, 0, 0.45)",
        border: isBlueprint
          ? "1.5px solid rgba(125, 211, 252, 0.42)"
          : "1px solid rgba(15, 23, 42, 0.16)",
        borderRadius: isPolaroid ? 3 : 2,
        padding: isPolaroid ? "22px 18px 24px 18px" : "28px 24px 22px 24px",
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        overflow: "visible",
      }}
    >
      {/* 3D Pushpin at Top Center */}
      <PushPin3D dropOffset={pinDropOffset} scale={pinScale} />

      {/* Blueprint Technical Grid Overlay */}
      {isBlueprint && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            backgroundImage:
              "linear-gradient(to right, rgba(56, 189, 248, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(56, 189, 248, 0.08) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
      )}

      {/* Variant Layouts */}
      {isPolaroid && (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            height: "100%",
            gap: 14,
          }}
        >
          <div style={{ flex: 1, minHeight: 0 }}>{renderMedia("100%")}</div>
          <div
            style={{
              minHeight: 54,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              gap: 4,
            }}
          >
            {title && (
              <div
                style={{
                  fontFamily: "'Courier New', Courier, monospace",
                  fontSize: 18,
                  fontWeight: 700,
                  color: "#0F172A",
                  letterSpacing: "-0.01em",
                }}
              >
                {title}
              </div>
            )}
            {subtitle && (
              <div
                style={{
                  fontFamily: "monospace",
                  fontSize: 13,
                  color: "#475569",
                }}
              >
                {subtitle}
              </div>
            )}
            {hl && (
              <div style={{ fontSize: 14, fontFamily: "monospace" }}>
                <HighlightSweep {...hl} />
              </div>
            )}
            {redacted && (
              <div style={{ fontSize: 14 }}>
                <RedactedRevealBar {...redacted} />
              </div>
            )}
          </div>
        </div>
      )}

      {isNewspaper && (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            height: "100%",
            gap: 10,
          }}
        >
          <div
            style={{
              borderTop: "3px solid #0F172A",
              borderBottom: "1px solid #0F172A",
              padding: "4px 0",
              display: "flex",
              justifyContent: "space-between",
              fontFamily: "Georgia, serif",
              fontSize: 11,
              textTransform: "uppercase",
              letterSpacing: "0.1em",
              color: "#334155",
            }}
          >
            <span>THE METRO CHRONICLE</span>
            <span>{subtitle ?? "ARCHIVAL CLIPPING"}</span>
          </div>
          {title && (
            <div
              style={{
                fontFamily: "Georgia, 'Times New Roman', serif",
                fontSize: 24,
                fontWeight: 800,
                lineHeight: 1.12,
                color: "#0F172A",
              }}
            >
              {title}
            </div>
          )}
          <div style={{ display: "flex", gap: 12, flex: 1, minHeight: 0 }}>
            <div style={{ flex: 1, fontSize: 13.5, lineHeight: 1.45, fontFamily: "Georgia, serif" }}>
              {body && <p style={{ margin: "0 0 8px 0" }}>{body}</p>}
              {hl && <HighlightSweep {...hl} />}
              {redacted && (
                <div style={{ marginTop: 8 }}>
                  <RedactedRevealBar {...redacted} />
                </div>
              )}
            </div>
            <div style={{ width: "44%" }}>{renderMedia("100%")}</div>
          </div>
        </div>
      )}

      {(variant === "document" || isBlueprint) && (
        <div
          style={{
            position: "relative",
            zIndex: 1,
            display: "flex",
            flexDirection: "column",
            height: "100%",
            gap: 10,
          }}
        >
          {/* Header Bar */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              borderBottom: `1.5px solid ${isBlueprint ? "rgba(125, 211, 252, 0.35)" : "rgba(15, 23, 42, 0.2)"}`,
              paddingBottom: 6,
              fontFamily: "monospace",
              fontSize: 12,
              letterSpacing: "0.08em",
              color: mutedColor,
              textTransform: "uppercase",
            }}
          >
            <span>{subtitle ?? (isBlueprint ? "BLUEPRINT // SEC-04" : "DOSSIER // EXHIBIT")}</span>
            <span>{isBlueprint ? "SCALE 1:50" : "CASE FILE"}</span>
          </div>

          {title && (
            <div
              style={{
                fontFamily: isBlueprint
                  ? "monospace"
                  : "'Courier New', Courier, monospace",
                fontSize: 21,
                fontWeight: 800,
                lineHeight: 1.18,
                color: textColor,
              }}
            >
              {title}
            </div>
          )}

          {/* Optional media inset */}
          {(assetSrc || isBlueprint) && (
            <div style={{ height: Math.max(96, height * 0.34) }}>
              {renderMedia("100%")}
            </div>
          )}

          {body && (
            <div
              style={{
                fontFamily: isBlueprint
                  ? "monospace"
                  : "'Courier New', Courier, monospace",
                fontSize: 14,
                lineHeight: 1.48,
                color: isBlueprint ? "#BAE6FD" : "#1E293B",
              }}
            >
              {body}
            </div>
          )}

          {hl && (
            <div
              style={{
                fontFamily: "'Courier New', Courier, monospace",
                fontSize: 15,
                lineHeight: 1.4,
              }}
            >
              <HighlightSweep {...hl} isDarkBg={isBlueprint} />
            </div>
          )}

          {redacted && (
            <div style={{ marginTop: "auto", fontSize: 15 }}>
              <RedactedRevealBar {...redacted} isDarkBg={isBlueprint} />
            </div>
          )}
        </div>
      )}

      {/* Optional Rubber Stamp (static string or animated slam config) */}
      {stamp && (
        <RubberStamp
          stamp={stamp}
          defaultColor={isBlueprint ? "#38BDF8" : "#DC2626"}
        />
      )}
    </div>
  );
};
