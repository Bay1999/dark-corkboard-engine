import React from "react";
import { AbsoluteFill, Series, interpolate, useCurrentFrame } from "remotion";
import {
  AlertPortalLinks,
  FccReportCover,
  GenericConfirmPopup,
  OneWayDashboard,
  PhoneWeaAlert,
  RedesignedDualPortal,
  ShiftScriptDoc,
  SocialMediaPost,
  ViralDropdownMyth,
} from "../components/ui-docs";
import {
  CognitiveThreatFilter,
  FiveDominoCascade,
  HawaiiIslandsRipple,
  HollywoodVsRealityGate,
  HydrantOneWayFlow,
  ThirtyEightMinuteTimeline,
  WeaBroadcastArchitecture,
} from "../components/vectors";

interface ShowcaseItem {
  id: string;
  title: string;
  category: "UI / DOCUMENT" | "CUSTOM VECTOR";
  render: () => React.ReactNode;
}

const SLIDE_DURATION = 150;

const SHOWCASE_ITEMS: ShowcaseItem[] = [
  {
    id: "UI_01",
    title: "AlertPortalLinks",
    category: "UI / DOCUMENT",
    render: () => <AlertPortalLinks width={920} />,
  },
  {
    id: "UI_02",
    title: "GenericConfirmPopup",
    category: "UI / DOCUMENT",
    render: () => <GenericConfirmPopup width={620} />,
  },
  {
    id: "UI_03",
    title: "PhoneWeaAlert",
    category: "UI / DOCUMENT",
    render: () => (
      <div style={{ display: "flex", gap: 64, alignItems: "center" }}>
        <PhoneWeaAlert mode="missile" width={360} />
        <PhoneWeaAlert mode="retract" width={360} />
      </div>
    ),
  },
  {
    id: "DOC_01",
    title: "ShiftScriptDoc",
    category: "UI / DOCUMENT",
    render: () => <ShiftScriptDoc width={820} />,
  },
  {
    id: "UI_04",
    title: "OneWayDashboard",
    category: "UI / DOCUMENT",
    render: () => <OneWayDashboard width={920} />,
  },
  {
    id: "UI_05",
    title: "SocialMediaPost",
    category: "UI / DOCUMENT",
    render: () => <SocialMediaPost width={760} />,
  },
  {
    id: "UI_06",
    title: "ViralDropdownMyth",
    category: "UI / DOCUMENT",
    render: () => <ViralDropdownMyth width={680} />,
  },
  {
    id: "DOC_02",
    title: "FccReportCover",
    category: "UI / DOCUMENT",
    render: () => <FccReportCover view="findings" width={760} />,
  },
  {
    id: "UI_07",
    title: "RedesignedDualPortal",
    category: "UI / DOCUMENT",
    render: () => <RedesignedDualPortal width={1040} />,
  },
  {
    id: "VEC_01",
    title: "WeaBroadcastArchitecture",
    category: "CUSTOM VECTOR",
    render: () => <WeaBroadcastArchitecture width={1080} />,
  },
  {
    id: "VEC_02",
    title: "HollywoodVsRealityGate",
    category: "CUSTOM VECTOR",
    render: () => <HollywoodVsRealityGate width={1080} />,
  },
  {
    id: "VEC_03",
    title: "CognitiveThreatFilter",
    category: "CUSTOM VECTOR",
    render: () => <CognitiveThreatFilter width={1080} />,
  },
  {
    id: "VEC_04",
    title: "HawaiiIslandsRipple",
    category: "CUSTOM VECTOR",
    render: () => <HawaiiIslandsRipple mode="full-map" width={1080} />,
  },
  {
    id: "VEC_05",
    title: "HydrantOneWayFlow",
    category: "CUSTOM VECTOR",
    render: () => <HydrantOneWayFlow width={1080} />,
  },
  {
    id: "VEC_06",
    title: "ThirtyEightMinuteTimeline",
    category: "CUSTOM VECTOR",
    render: () => <ThirtyEightMinuteTimeline mode="full" width={1140} />,
  },
  {
    id: "VEC_07",
    title: "FiveDominoCascade",
    category: "CUSTOM VECTOR",
    render: () => (
      <div style={{ display: "flex", gap: 40, alignItems: "center" }}>
        <FiveDominoCascade mode="cascade" width={820} />
        <FiveDominoCascade mode="locked-circuit" width={820} />
      </div>
    ),
  },
];

const ShowcaseFrame: React.FC<{
  item: ShowcaseItem;
  index: number;
  total: number;
}> = ({ item, index, total }) => {
  const frame = useCurrentFrame();

  const fadeIn = interpolate(frame, [0, 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(
    frame,
    [SLIDE_DURATION - 8, SLIDE_DURATION],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );
  const opacity = Math.min(fadeIn, fadeOut);

  return (
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(circle at 50% 48%, #221E1A 0%, #181512 52%, #141210 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        opacity,
      }}
    >
      {/* Top-Left ID & Title Badge */}
      <div
        style={{
          position: "absolute",
          top: 34,
          left: 40,
          display: "flex",
          alignItems: "center",
          gap: 14,
          backgroundColor: "rgba(15, 23, 42, 0.9)",
          border: "1.5px solid #334155",
          borderRadius: 8,
          padding: "10px 18px",
          boxShadow: "0 10px 26px rgba(0, 0, 0, 0.45)",
          fontFamily: "monospace",
          zIndex: 50,
        }}
      >
        <span
          style={{
            backgroundColor:
              item.category === "CUSTOM VECTOR" ? "#E11D48" : "#F59E0B",
            color: item.category === "CUSTOM VECTOR" ? "#FFFFFF" : "#0F172A",
            fontSize: 12,
            fontWeight: 900,
            padding: "3px 8px",
            borderRadius: 4,
            letterSpacing: "0.08em",
          }}
        >
          {item.category}
        </span>
        <span
          style={{
            color: "#F8FAFC",
            fontSize: 17,
            fontWeight: 800,
            letterSpacing: "0.04em",
          }}
        >
          {item.id} — {item.title}
        </span>
        <span
          style={{
            color: "#94A3B8",
            fontSize: 13,
            marginLeft: 6,
          }}
        >
          ({index + 1}/{total})
        </span>
      </div>

      {/* Bottom-Right Local Frame Readout */}
      <div
        style={{
          position: "absolute",
          bottom: 28,
          right: 40,
          fontFamily: "monospace",
          fontSize: 13,
          color: "#94A3B8",
          backgroundColor: "rgba(15, 23, 42, 0.72)",
          border: "1px solid #334155",
          borderRadius: 6,
          padding: "5px 12px",
        }}
      >
        LOCAL FRAME: {String(frame).padStart(3, "0")} / {SLIDE_DURATION}
      </div>

      {/* Centered Module Stage */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {item.render()}
      </div>
    </AbsoluteFill>
  );
};

/**
 * Preview composition rendering all 16 UI/Doc and Custom Vector modules sequentially (150 frames each = 2400 frames).
 */
export const ModuleShowcase: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#141210" }}>
      <Series>
        {SHOWCASE_ITEMS.map((item, idx) => (
          <Series.Sequence key={item.id} durationInFrames={SLIDE_DURATION}>
            <ShowcaseFrame
              item={item}
              index={idx}
              total={SHOWCASE_ITEMS.length}
            />
          </Series.Sequence>
        ))}
      </Series>
    </AbsoluteFill>
  );
};
