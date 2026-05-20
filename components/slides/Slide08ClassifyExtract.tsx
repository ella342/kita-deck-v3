"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

const classifyRows = [
  { label: "Bank statement", pct: "99.4%", selected: true },
  { label: "Government ID",  pct: "0.4%",  selected: false },
  { label: "Payslip",        pct: "0.2%",  selected: false },
];

const extractRows = [
  { key: "Account holder",   value: "Danilo Dela Cruz",  green: false },
  { key: "Account no.",      value: "1234 56789 1234",   green: false },
  { key: "Currency",         value: "PHP",               green: false },
  { key: "Period",           value: "Nov '23 – Feb '24", green: false },
  { key: "Opening balance",  value: "₱111,336.49",       green: false },
  { key: "Closing balance",  value: "₱3,485.72",         green: false },
  { key: "Avg daily balance",value: "₱62,799.36",        green: true  },
];

// Classify card — no whole-card hover; rows handle their own interaction
function ClassifyCard({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      style={{
        backgroundColor: "#FFFFFF",
        border: "1px solid #E8E5DE",
        borderRadius: 12,
        overflow: "hidden",
        flex: 1,
        position: "relative",
        cursor: "default",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {children}
    </motion.div>
  );
}

// Extract card — lifts on hover with a neutral shadow (no green tint)
function ExtractCard({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const [hovered, setHovered] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      whileHover={{ y: -4 }}
      style={{
        backgroundColor: "#FFFFFF",
        border: `1px solid ${hovered ? "#C8C4BE" : "#E8E5DE"}`,
        borderRadius: 12,
        overflow: "hidden",
        flex: 1,
        boxShadow: hovered ? "0 8px 32px rgba(0,0,0,0.09)" : "none",
        transition: "border-color 0.2s, box-shadow 0.2s",
        cursor: "default",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {children}
    </motion.div>
  );
}

// Individual classify row with its own hover interaction
function ClassifyRow({ row }: { row: typeof classifyRows[0] }) {
  const [hovered, setHovered] = useState(false);
  return (
    <motion.div
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      whileHover={{ x: 3 }}
      style={{
        display: "flex", justifyContent: "space-between", alignItems: "center",
        padding: "13px 12px", borderRadius: 8, marginBottom: 8,
        backgroundColor: row.selected
          ? hovered ? "#E2EFEA" : "#EEF5F1"
          : hovered ? "#F5F2EB" : "transparent",
        cursor: "pointer",
        transition: "background-color 0.15s",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <div style={{
          width: 8, height: 8, borderRadius: "50%", flexShrink: 0,
          backgroundColor: row.selected ? "#4CAF72" : "transparent",
          border: row.selected ? "none" : `1.5px solid ${hovered ? "#9A9690" : "#C8C4BE"}`,
          transition: "border-color 0.15s",
        }} />
        <span style={{
          fontSize: 17,
          color: row.selected ? "#0A1F0F" : hovered ? "#3A3530" : "#6A6560",
          transition: "color 0.15s",
        }}>
          {row.label}
        </span>
      </div>
      <span style={{
        fontSize: 14, fontFamily: "JetBrains Mono, monospace",
        color: row.selected ? "#0A1F0F" : hovered ? "#6A6560" : "#B0ABA5",
        transition: "color 0.15s",
      }}>
        {row.pct}
      </span>
    </motion.div>
  );
}

function DocImg({ src, alt, w, h, top, left, defaultZ, delay }: {
  src: string; alt: string; w: number; h: number;
  top: number; left: number; defaultZ: number; delay: number;
}) {
  const [hovered, setHovered] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay }}
      whileHover={{ y: -6 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      style={{ position: "absolute", top, left, width: w, height: h, zIndex: hovered ? 10 : defaultZ, cursor: "pointer" }}
    >
      <Image src={src} alt={alt} width={w * 2} height={h * 2} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
    </motion.div>
  );
}

export default function Slide08ClassifyExtract() {
  return (
    <div
      className="relative w-full h-full flex flex-col"
      style={{ backgroundColor: "#F5F2EB", padding: "36px 48px 40px" }}
    >
      {/* Header */}
      <div className="flex items-start justify-between" style={{ flexShrink: 0 }}>
        <Image src="/kita-logo.png" alt="Kita" width={138} height={46}
          className="object-contain object-left" style={{ maxHeight: 46 }} />
        <span style={{ fontSize: 11, fontFamily: "JetBrains Mono, monospace", letterSpacing: "0.12em", color: "#9A9690", textTransform: "uppercase", paddingTop: 4 }}>
          08 — Classify &amp; Extract
        </span>
      </div>

      {/* Eyebrow */}
      <div style={{ marginTop: 20, display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}>
        <span style={{ width: 6, height: 6, borderRadius: "50%", backgroundColor: "#4CAF72", display: "inline-block", flexShrink: 0 }} />
        <span style={{ fontSize: 14, fontFamily: "JetBrains Mono, monospace", letterSpacing: "0.14em", color: "#4CAF72", textTransform: "uppercase" }}>
          Capability 02 — Classify &amp; Extract
        </span>
      </div>

      {/* Headline + descriptor */}
      <div style={{ display: "flex", alignItems: "flex-start", gap: 32, marginTop: 10, flexShrink: 0 }}>
        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          style={{ fontSize: 80, fontWeight: 900, color: "#0A1F0F", letterSpacing: "-0.03em", lineHeight: 1.05, margin: 0, flex: "0 0 auto" }}
        >
          One model. Every template.<br />No retraining.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.45, delay: 0.15 }}
          style={{ fontSize: 22, color: "#6A6560", lineHeight: 1.65, letterSpacing: "-0.01em", maxWidth: 380, marginLeft: "auto", textAlign: "right", paddingTop: 6 }}
        >
          Drop in any document. Capture identifies the type, locates fields, and outputs them as structured data — no template engineering, no model fine-tuning.
        </motion.p>
      </div>

      {/* ── Pipeline ── */}
      <div style={{ display: "flex", flexShrink: 0, marginTop: 28, gap: 0, alignItems: "stretch" }}>

        {/* Col 1: INPUT */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
          <p style={{ fontSize: 14, fontFamily: "JetBrains Mono, monospace", letterSpacing: "0.12em", color: "#9A9690", textTransform: "uppercase", marginBottom: 16 }}>
            01 / Input
          </p>
          <div style={{ height: 480, position: "relative" }}>
            <DocImg src="/doc-input-back.png"  alt="Input document back"  w={300} h={379} top={0}  left={0}   defaultZ={1} delay={0.3} />
            <DocImg src="/doc-input-front.png" alt="Input document front" w={300} h={378} top={66} left={180} defaultZ={2} delay={0.4} />
          </div>
        </div>

        {/* Arrow 1 */}
        <div style={{ flex: "0 0 72px", display: "flex", alignItems: "center", justifyContent: "center", paddingTop: 32 }}>
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3, delay: 0.5 }}
            style={{ fontSize: 24, color: "#BEBAB4" }}
          >
            →
          </motion.span>
        </div>

        {/* Col 2: CLASSIFY */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
          <p style={{ fontSize: 14, fontFamily: "JetBrains Mono, monospace", letterSpacing: "0.12em", color: "#9A9690", textTransform: "uppercase", marginBottom: 16 }}>
            02 / Classify
          </p>
          <ClassifyCard delay={0.35}>
            {/* Classification rows */}
            <div style={{ padding: "18px 16px 0" }}>
              {classifyRows.map((row) => (
                <ClassifyRow key={row.label} row={row} />
              ))}
            </div>
            {/* Spacer */}
            <div style={{ flex: 1 }} />
            {/* Footer */}
            <div style={{ borderTop: "1px solid #EDE9E2", padding: "14px 24px 20px", display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
              <span style={{ fontSize: 11, fontFamily: "JetBrains Mono, monospace", letterSpacing: "0.10em", color: "#9A9690", textTransform: "uppercase" }}>
                Detected Layout
              </span>
              <span style={{ fontSize: 17, color: "#3A3530" }}>Metrobank · PH · Retail</span>
            </div>
          </ClassifyCard>
        </div>

        {/* Arrow 2 */}
        <div style={{ flex: "0 0 72px", display: "flex", alignItems: "center", justifyContent: "center", paddingTop: 32 }}>
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3, delay: 0.6 }}
            style={{ fontSize: 24, color: "#BEBAB4" }}
          >
            →
          </motion.span>
        </div>

        {/* Col 3: EXTRACT */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
          <p style={{ fontSize: 14, fontFamily: "JetBrains Mono, monospace", letterSpacing: "0.12em", color: "#9A9690", textTransform: "uppercase", marginBottom: 16 }}>
            03 / Extract
          </p>
          <ExtractCard delay={0.45}>
            {/* Header */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "18px 20px 12px" }}>
              <span style={{ fontSize: 11, fontFamily: "JetBrains Mono, monospace", letterSpacing: "0.10em", color: "#9A9690", textTransform: "uppercase" }}>
                Extracted Fields
              </span>
              <span style={{ fontSize: 13, fontFamily: "JetBrains Mono, monospace", color: "#4CAF72", display: "flex", alignItems: "center", gap: 5 }}>
                <span style={{ fontSize: 8 }}>●</span> 23 of 23
              </span>
            </div>
            <div style={{ height: 1, backgroundColor: "#EDE9E2" }} />
            {/* Rows */}
            <div style={{ padding: "0 20px" }}>
              {extractRows.map((row, i) => (
                <div key={row.key}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", padding: "11px 0" }}>
                    <span style={{ fontSize: 17, color: "#9A9690" }}>{row.key}</span>
                    <span style={{ fontSize: 17, color: row.green ? "#4CAF72" : "#2A2A2A", fontFamily: "JetBrains Mono, monospace", letterSpacing: "0.01em" }}>
                      {row.value}
                    </span>
                  </div>
                  {i < extractRows.length - 1 && (
                    <div style={{ height: 1, backgroundColor: "#F0EDE6" }} />
                  )}
                </div>
              ))}
            </div>
          </ExtractCard>
        </div>

      </div>
    </div>
  );
}
