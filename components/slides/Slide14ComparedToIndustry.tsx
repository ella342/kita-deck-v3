"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

const metrics = [
  { label: "F1 score · Field-level extraction", kitaVal: "0.94", genericVal: "0.71", kitaPct: 94, genericPct: 71 },
  { label: "Recall · Edge-case formats",         kitaVal: "0.91", genericVal: "0.42", kitaPct: 91, genericPct: 42 },
  { label: "Cross-doc consistency",              kitaVal: "Built-in",     genericVal: "None",        kitaPct: 100, genericPct: 0  },
  { label: "Fraud signals",                      kitaVal: "5 systems",    genericVal: "None",        kitaPct: 100, genericPct: 0  },
  { label: "Custom analysis (no template)",      kitaVal: "Plain English", genericVal: "Engineering", kitaPct: 100, genericPct: 42 },
];

function MetricRow({ m, index }: { m: typeof metrics[0]; index: number }) {
  const [hovered, setHovered] = useState(false);
  const baseDelay = 0.38 + index * 0.16;

  return (
    <motion.div
      initial={{ opacity: 0, x: 14 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.35, delay: 0.2 + index * 0.08 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      style={{ cursor: "default" }}
    >
      {/* Label + values */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 9 }}>
        <span style={{
          fontSize: 20, color: hovered ? "#F5F2EB" : "#C0D0C8",
          letterSpacing: "-0.005em", transition: "color 0.15s",
        }}>
          {m.label}
        </span>
        <div style={{ display: "flex", gap: 16, flexShrink: 0, marginLeft: 20 }}>
          <span style={{ fontSize: 15, fontFamily: "JetBrains Mono, monospace", color: "#4CAF72", letterSpacing: "0.04em" }}>
            {m.kitaVal}
          </span>
          <span style={{ fontSize: 15, fontFamily: "JetBrains Mono, monospace", color: "#4A6050", letterSpacing: "0.04em" }}>
            {m.genericVal}
          </span>
        </div>
      </div>

      {/* Kita bar */}
      <div style={{ height: 10, marginBottom: 5, borderRadius: 2, overflow: "hidden" }}>
        <motion.div
          initial={{ width: "0%" }}
          animate={{ width: `${m.kitaPct}%` }}
          transition={{ duration: 0.8, delay: baseDelay, ease: [0.22, 0.61, 0.36, 1] }}
          style={{ height: "100%", backgroundColor: "#4CAF72", borderRadius: 2 }}
        />
      </div>

      {/* Generic bar */}
      <div style={{ height: 9, borderRadius: 2, overflow: m.genericPct > 0 ? "hidden" : "visible" }}>
        {m.genericPct > 0 ? (
          <motion.div
            initial={{ width: "0%" }}
            animate={{ width: `${m.genericPct}%` }}
            transition={{ duration: 0.8, delay: baseDelay + 0.1, ease: [0.22, 0.61, 0.36, 1] }}
            style={{ height: "100%", backgroundColor: "#2D4835", borderRadius: 2 }}
          />
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3, delay: baseDelay + 0.1 }}
            style={{ width: 2, height: "100%", backgroundColor: "#2D4835", borderRadius: 1 }}
          />
        )}
      </div>
    </motion.div>
  );
}

export default function Slide14ComparedToIndustry() {
  return (
    <div
      className="relative w-full h-full flex flex-col"
      style={{ backgroundColor: "#0A1F0F", padding: "36px 48px 56px" }}
    >
      {/* Header */}
      <div className="flex items-start justify-between" style={{ flexShrink: 0 }}>
        <Image src="/kita-logo.png" alt="Kita" width={138} height={46}
          className="object-contain object-left" style={{ maxHeight: 46 }} />
        <span style={{ fontSize: 11, fontFamily: "JetBrains Mono, monospace", letterSpacing: "0.12em", color: "#4A6050", textTransform: "uppercase", paddingTop: 4 }}>
          14 — Compared to Industry
        </span>
      </div>

      {/* Two-column body */}
      <div style={{ display: "flex", flex: 1, minHeight: 0, marginTop: 20, gap: 56 }}>

        {/* ── Left column ── */}
        <div style={{ flex: "0 0 44%", display: "flex", flexDirection: "column" }}>

          {/* Eyebrow */}
          <div style={{ display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", backgroundColor: "#4CAF72", display: "inline-block", flexShrink: 0 }} />
            <span style={{ fontSize: 14, fontFamily: "JetBrains Mono, monospace", letterSpacing: "0.14em", color: "#4CAF72", textTransform: "uppercase" }}>
              Compared to Industry
            </span>
          </div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            style={{ fontSize: 80, fontWeight: 900, color: "#F5F2EB", letterSpacing: "-0.03em", lineHeight: 1.05, marginTop: 14, marginBottom: 0 }}
          >
            Generic doc AI<br />wasn't built<br />for finance.
          </motion.h1>

          {/* Body */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45, delay: 0.15 }}
            style={{ fontSize: 20, color: "#6A8070", lineHeight: 1.65, letterSpacing: "-0.005em", marginTop: 20 }}
          >
            Capture is purpose-built for messy financial documents and regulated decisioning. The result is meaningful headroom on every metric that ends up in an underwriting committee meeting.
          </motion.p>

          {/* Divider */}
          <div style={{ height: 1, backgroundColor: "#162E1E", marginTop: 28, marginBottom: 20, flexShrink: 0 }} />

          {/* Legend */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.3 }}
            style={{ display: "flex", gap: 28, flexShrink: 0 }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{ width: 12, height: 12, borderRadius: 2, backgroundColor: "#4CAF72", flexShrink: 0 }} />
              <span style={{ fontSize: 11, fontFamily: "JetBrains Mono, monospace", letterSpacing: "0.12em", color: "#4CAF72", textTransform: "uppercase" }}>
                Kita Capture
              </span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{ width: 12, height: 12, borderRadius: 2, backgroundColor: "#2D4835", flexShrink: 0 }} />
              <span style={{ fontSize: 11, fontFamily: "JetBrains Mono, monospace", letterSpacing: "0.12em", color: "#4A6050", textTransform: "uppercase" }}>
                Generic Doc AI
              </span>
            </div>
          </motion.div>
        </div>

        {/* ── Right column: metrics ── */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 22 }}>
          {metrics.map((m, i) => (
            <MetricRow key={m.label} m={m} index={i} />
          ))}

          {/* Footnote */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 1.2 }}
            style={{ fontSize: 10, fontFamily: "JetBrains Mono, monospace", color: "#2D4835", letterSpacing: "0.04em", marginTop: 8 }}
          >
            F1 / Recall measured on internal benchmark · 4,800 multi-format financial documents · regulated lender corpus · Q1 2026
          </motion.p>
        </div>

      </div>
    </div>
  );
}
