"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

const rules = [
  "Statements show 3+ deposits between $9,000 and $9,999 within a 7-day window",
  "No recurring payroll source detected for the period",
  "Account age < 6 months",
];

const evidenceItems = [
  { text: "4 deposits at $9,500–$9,800 between Mar 12–18",                    checked: true  },
  { text: "No recurring payroll source identified across 3 statements",         checked: true  },
  { text: "Account opened Jan 8, 2024 — 71 days before submission",            checked: true  },
  { text: "No matching SAR filings on the linked SSN",                         checked: false },
];

function RuleChip({ rule, index }: { rule: string; index: number }) {
  const [hovered, setHovered] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, x: -8 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3, delay: 0.4 + index * 0.08 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      whileHover={{ x: 4 }}
      style={{
        display: "flex", alignItems: "center", gap: 10,
        padding: "12px 16px",
        backgroundColor: hovered ? "#E4E0D8" : "#EDEAE2",
        borderRadius: 8,
        transition: "background-color 0.15s",
        cursor: "default",
      }}
    >
      <span style={{ color: "#4CAF72", fontSize: 16, flexShrink: 0, lineHeight: 1 }}>→</span>
      <span style={{ fontSize: 17, color: hovered ? "#0A1F0F" : "#3A3530", transition: "color 0.15s", lineHeight: 1.4 }}>
        {rule}
      </span>
    </motion.div>
  );
}

function EvidenceRow({ item, index }: { item: typeof evidenceItems[0]; index: number }) {
  const [hovered, setHovered] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, x: 8 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3, delay: 0.5 + index * 0.07 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: "flex", alignItems: "flex-start", gap: 12,
        padding: "10px 10px", borderRadius: 8,
        backgroundColor: hovered ? "#F5F2EB" : "transparent",
        transition: "background-color 0.15s",
        cursor: "default",
      }}
    >
      <span style={{ fontSize: 13, color: item.checked ? "#4CAF72" : "#C8C4BE", flexShrink: 0, paddingTop: 2, fontWeight: 600 }}>
        {item.checked ? "✓" : "○"}
      </span>
      <span style={{
        fontSize: 17,
        color: item.checked ? (hovered ? "#0A1F0F" : "#3A3530") : "#9A9690",
        transition: "color 0.15s", lineHeight: 1.45,
      }}>
        {item.text}
      </span>
    </motion.div>
  );
}

export default function Slide11CustomAnalysis() {
  const [runHovered, setRunHovered] = useState(false);
  const [scoreHovered, setScoreHovered] = useState(false);
  const [evidenceHovered, setEvidenceHovered] = useState(false);

  return (
    <div
      className="relative w-full h-full flex flex-col"
      style={{ backgroundColor: "#F5F2EB", padding: "36px 48px 56px" }}
    >
      {/* Header */}
      <div className="flex items-start justify-between" style={{ flexShrink: 0 }}>
        <Image src="/kita-logo.png" alt="Kita" width={138} height={46}
          className="object-contain object-left" style={{ maxHeight: 46 }} />
        <span style={{ fontSize: 11, fontFamily: "JetBrains Mono, monospace", letterSpacing: "0.12em", color: "#9A9690", textTransform: "uppercase", paddingTop: 4 }}>
          11 — Custom Analysis
        </span>
      </div>

      {/* Eyebrow */}
      <div style={{ marginTop: 20, display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}>
        <span style={{ width: 6, height: 6, borderRadius: "50%", backgroundColor: "#4CAF72", display: "inline-block", flexShrink: 0 }} />
        <span style={{ fontSize: 14, fontFamily: "JetBrains Mono, monospace", letterSpacing: "0.14em", color: "#4CAF72", textTransform: "uppercase" }}>
          Capability 05 — Custom Analysis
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
          Describe the analysis.<br />Capture runs it.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.45, delay: 0.15 }}
          style={{ fontSize: 22, color: "#6A6560", lineHeight: 1.65, letterSpacing: "-0.01em", maxWidth: 420, marginLeft: "auto", textAlign: "right", paddingTop: 6 }}
        >
          No template engineering.<br />No model fine-tuning.<br />Define what you want in plain English.<br />Capture maps it to fields, rules, and scoring.
        </motion.p>
      </div>

      {/* Two-column content */}
      <div style={{ display: "flex", gap: 20, marginTop: 22, flex: 1, minHeight: 0 }}>

        {/* Left: Capture Studio panel */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.28 }}
          style={{
            flex: "0 0 54%",
            backgroundColor: "#FFFFFF",
            border: "1px solid #E8E5DE",
            borderRadius: 14,
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
          }}
        >
          {/* Title bar */}
          <div style={{
            display: "flex", alignItems: "center", justifyContent: "space-between",
            padding: "13px 20px",
            borderBottom: "1px solid #EDE9E2",
            flexShrink: 0,
            backgroundColor: "#FFFFFF",
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{ display: "flex", gap: 6 }}>
                <div style={{ width: 10, height: 10, borderRadius: "50%", backgroundColor: "#FF5F57" }} />
                <div style={{ width: 10, height: 10, borderRadius: "50%", backgroundColor: "#FFBD2E" }} />
                <div style={{ width: 10, height: 10, borderRadius: "50%", backgroundColor: "#28CA41" }} />
              </div>
              <span style={{ fontSize: 11, fontFamily: "JetBrains Mono, monospace", letterSpacing: "0.12em", color: "#9A9690", textTransform: "uppercase" }}>
                Capture Studio · New Analysis
              </span>
            </div>
            <motion.button
              onHoverStart={() => setRunHovered(true)}
              onHoverEnd={() => setRunHovered(false)}
              whileHover={{ scale: 1.05 }}
              style={{
                backgroundColor: runHovered ? "#3CAE68" : "#4CAF72",
                color: "#FFFFFF",
                fontSize: 11, fontFamily: "JetBrains Mono, monospace",
                letterSpacing: "0.16em", fontWeight: 700,
                padding: "7px 20px", borderRadius: 6,
                border: "none", cursor: "pointer",
                textTransform: "uppercase",
                transition: "background-color 0.15s",
              }}
            >
              Run
            </motion.button>
          </div>

          {/* Studio body */}
          <div style={{ flex: 1, padding: "18px 20px 0", backgroundColor: "#FAFAF8", display: "flex", flexDirection: "column", minHeight: 0 }}>
            <p style={{ fontSize: 11, fontFamily: "JetBrains Mono, monospace", letterSpacing: "0.12em", color: "#9A9690", textTransform: "uppercase", marginBottom: 12, flexShrink: 0 }}>
              Prompt · Describe the Analysis
            </p>
            <p style={{ fontSize: 17, color: "#3A3530", marginBottom: 10, flexShrink: 0 }}>
              Flag any application where:
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 8, flexShrink: 0 }}>
              {rules.map((rule, i) => (
                <RuleChip key={i} rule={rule} index={i} />
              ))}
            </div>
            <p style={{ fontSize: 17, color: "#6A6560", marginTop: 14, lineHeight: 1.55, flexShrink: 0 }}>
              And output a &ldquo;Structuring Risk&rdquo; score from 0 to 100 with evidence.
            </p>
          </div>

          {/* Footer */}
          <div style={{
            display: "flex", justifyContent: "space-between", alignItems: "center",
            padding: "11px 20px",
            borderTop: "1px solid #EDE9E2",
            flexShrink: 0,
            backgroundColor: "#FAFAF8",
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
              <span style={{ width: 6, height: 6, borderRadius: "50%", backgroundColor: "#4CAF72", display: "inline-block", flexShrink: 0 }} />
              <span style={{ fontSize: 11, fontFamily: "JetBrains Mono, monospace", letterSpacing: "0.10em", color: "#9A9690", textTransform: "uppercase" }}>
                Validated · 12 Fields Mapped · 3 Rules
              </span>
            </div>
            <span style={{ fontSize: 11, fontFamily: "JetBrains Mono, monospace", letterSpacing: "0.10em", color: "#C8C4BE" }}>
              v.04
            </span>
          </div>
        </motion.div>

        {/* Right column */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 14 }}>

          {/* Score card */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.33 }}
            onHoverStart={() => setScoreHovered(true)}
            onHoverEnd={() => setScoreHovered(false)}
            whileHover={{ y: -3 }}
            style={{
              backgroundColor: "#141414",
              borderRadius: 14,
              padding: "22px 26px 24px",
              flexShrink: 0,
              boxShadow: scoreHovered ? "0 14px 40px rgba(0,0,0,0.35)" : "none",
              transition: "box-shadow 0.2s",
              cursor: "default",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
              <span style={{ fontSize: 11, fontFamily: "JetBrains Mono, monospace", letterSpacing: "0.14em", color: "#4A5E4F", textTransform: "uppercase" }}>
                Structuring Risk
              </span>
              <div style={{ display: "flex", alignItems: "center", gap: 6, border: "1.5px solid #E87456", borderRadius: 20, padding: "4px 12px" }}>
                <span style={{ width: 6, height: 6, borderRadius: "50%", backgroundColor: "#E87456", display: "inline-block" }} />
                <span style={{ fontSize: 11, fontFamily: "JetBrains Mono, monospace", letterSpacing: "0.10em", color: "#E87456" }}>
                  High
                </span>
              </div>
            </div>

            <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginBottom: 20 }}>
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                style={{ fontSize: 88, fontWeight: 900, color: "#F5F2EB", letterSpacing: "-0.04em", lineHeight: 1 }}
              >
                87
              </motion.span>
              <span style={{ fontSize: 22, color: "#4A5E4F", fontWeight: 500, letterSpacing: "-0.01em" }}>/ 100</span>
            </div>

            {/* Two-tone progress bar */}
            <div style={{ height: 8, borderRadius: 4, overflow: "hidden", display: "flex", backgroundColor: "#E87456" }}>
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "87%" }}
                transition={{ duration: 0.75, delay: 0.62, ease: "easeOut" }}
                style={{ height: "100%", backgroundColor: "#4CAF72", borderRadius: "4px 0 0 4px", flexShrink: 0 }}
              />
            </div>
          </motion.div>

          {/* Evidence trail card */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.38 }}
            onHoverStart={() => setEvidenceHovered(true)}
            onHoverEnd={() => setEvidenceHovered(false)}
            whileHover={{ y: -3 }}
            style={{
              flex: 1,
              backgroundColor: "#FFFFFF",
              border: `1px solid ${evidenceHovered ? "#C8C4BE" : "#E8E5DE"}`,
              borderRadius: 14,
              padding: "18px 18px",
              display: "flex",
              flexDirection: "column",
              boxShadow: evidenceHovered ? "0 8px 28px rgba(0,0,0,0.07)" : "none",
              transition: "border-color 0.2s, box-shadow 0.2s",
              cursor: "default",
            }}
          >
            <p style={{ fontSize: 11, fontFamily: "JetBrains Mono, monospace", letterSpacing: "0.12em", color: "#9A9690", textTransform: "uppercase", marginBottom: 6, flexShrink: 0 }}>
              Evidence Trail
            </p>
            <div style={{ display: "flex", flexDirection: "column", flex: 1, justifyContent: "space-evenly" }}>
              {evidenceItems.map((item, i) => (
                <EvidenceRow key={i} item={item} index={i} />
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
}
