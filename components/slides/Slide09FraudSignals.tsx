"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

const signals = [
  {
    num: "01",
    title: "Pixel forensics",
    sub: "Splice & rasterization detection",
    desc: "Account number region rasterized at 2.4× the surrounding text. Splice probability 0.94.",
    status: "FLAGGED" as const,
  },
  {
    num: "02",
    title: "Metadata forensics",
    sub: "EXIF, fonts, layers, edit history",
    desc: "PDF created in Adobe Illustrator, not bank's known templating engine. 3 hidden layers detected.",
    status: "FLAGGED" as const,
  },
  {
    num: "03",
    title: "Cross-doc consistency",
    sub: "Reconcile across the application file",
    desc: "Period on this statement (Jan–Mar) doesn't match payslip period (Feb–Apr) submitted in same file.",
    status: "FLAGGED" as const,
  },
  {
    num: "04",
    title: "Behavioral anomaly",
    sub: "Transaction pattern detection",
    desc: "Three deposits at ₱49,500 in one week — structuring pattern below regulatory reporting threshold.",
    status: "FLAGGED" as const,
  },
  {
    num: "05",
    title: "Watchlist enrichment",
    sub: "OFAC, PEP, sanctions, adverse media",
    desc: "No matches across 14 active lists. Identity cleared.",
    status: "CLEAR" as const,
  },
];

function DocumentCard() {
  const [hovered, setHovered] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.3 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      whileHover={{ y: -6 }}
      style={{
        backgroundColor: "#FFFFFF",
        borderRadius: 14,
        padding: "20px 20px 18px",
        flex: 1,
        display: "flex",
        flexDirection: "column",
        boxShadow: hovered
          ? "0 20px 48px rgba(0,0,0,0.4)"
          : "0 4px 16px rgba(0,0,0,0.18)",
        transition: "box-shadow 0.2s",
        cursor: "pointer",
      }}
    >
      {/* Redacted bar + page */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
        <div style={{ height: 26, width: "52%", backgroundColor: "#1A1A1A", borderRadius: 4 }} />
        <span style={{ fontSize: 11, fontFamily: "JetBrains Mono, monospace", color: "#C0BAB0", letterSpacing: "0.08em" }}>
          PAGE 1 / 4
        </span>
      </div>

      {/* Account Name */}
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
        <span style={{ fontSize: 12, color: "#9A9690" }}>Account Name</span>
        <span style={{ fontSize: 12, color: "#3A3530" }}>Maria S. Reyes</span>
      </div>

      {/* Account No — flagged */}
      <div style={{
        display: "flex", justifyContent: "space-between",
        border: "1.5px solid #E87456", borderRadius: 5,
        padding: "7px 10px", marginBottom: 10,
      }}>
        <span style={{ fontSize: 12, color: "#9A9690" }}>Account No.</span>
        <span style={{ fontSize: 12, fontFamily: "JetBrains Mono, monospace", color: "#3A3530" }}>3344 0019 9182</span>
      </div>

      {/* Currency */}
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
        <span style={{ fontSize: 12, color: "#9A9690" }}>Currency</span>
        <span style={{ fontSize: 12, color: "#3A3530" }}>PHP</span>
      </div>

      {/* Period — flagged */}
      <div style={{
        display: "flex", justifyContent: "space-between",
        border: "1.5px solid #E87456", borderRadius: 5,
        padding: "7px 10px", marginBottom: 18,
      }}>
        <span style={{ fontSize: 12, color: "#9A9690" }}>Period</span>
        <span style={{ fontSize: 12, fontFamily: "JetBrains Mono, monospace", color: "#3A3530" }}>Jan 2024 – Mar 2024</span>
      </div>

      {/* Placeholder lines */}
      <div style={{ display: "flex", flexDirection: "column", gap: 9, flex: 1 }}>
        <div style={{ height: 7, backgroundColor: "#EEEBE4", borderRadius: 3, width: "100%" }} />
        <div style={{ height: 7, backgroundColor: "#EEEBE4", borderRadius: 3, width: "88%" }} />
        <div style={{ height: 7, backgroundColor: "#E87456", borderRadius: 3, width: "70%", opacity: 0.4 }} />
        <div style={{ height: 7, backgroundColor: "#EEEBE4", borderRadius: 3, width: "94%" }} />
        <div style={{ height: 7, backgroundColor: "#E87456", borderRadius: 3, width: "55%", opacity: 0.4 }} />
        <div style={{ height: 7, backgroundColor: "#EEEBE4", borderRadius: 3, width: "80%" }} />
      </div>

      {/* Signals badge */}
      <div style={{ display: "flex", justifyContent: "center", marginTop: 20 }}>
        <div style={{
          backgroundColor: "#1A1A1A",
          borderRadius: 24,
          padding: "8px 18px",
          display: "inline-flex",
          alignItems: "center",
          gap: 7,
        }}>
          <span style={{ width: 6, height: 6, borderRadius: "50%", backgroundColor: "#E87456", display: "inline-block", flexShrink: 0 }} />
          <span style={{ fontSize: 12, fontFamily: "JetBrains Mono, monospace", color: "#F5F2EB", letterSpacing: "0.08em" }}>
            4 SIGNALS
          </span>
        </div>
      </div>
    </motion.div>
  );
}

function SignalRow({ signal, index, isLast }: { signal: typeof signals[0]; index: number; isLast: boolean }) {
  const [hovered, setHovered] = useState(false);
  const isFlagged = signal.status === "FLAGGED";

  return (
    <motion.div
      initial={{ opacity: 0, x: 10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3, delay: 0.35 + index * 0.07 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      style={{
        display: "flex",
        alignItems: "flex-start",
        padding: "12px 20px",
        borderBottom: isLast ? "none" : "1px solid #162E1E",
        backgroundColor: hovered ? "#0D2414" : "transparent",
        transition: "background-color 0.15s",
        flex: 1,
      }}
    >
      {/* Number */}
      <span style={{
        flex: "0 0 52px",
        fontSize: 13, fontFamily: "JetBrains Mono, monospace",
        color: "#2D5A38", paddingTop: 3, letterSpacing: "0.04em",
      }}>
        {signal.num}
      </span>

      {/* Title + sub */}
      <div style={{ flex: "0 0 210px", paddingRight: 24 }}>
        <div style={{ fontSize: 20, fontWeight: 600, color: "#F5F2EB", marginBottom: 2, letterSpacing: "-0.01em" }}>
          {signal.title}
        </div>
        <div style={{ fontSize: 12, fontFamily: "JetBrains Mono, monospace", color: "#4A6050", letterSpacing: "0.02em" }}>
          {signal.sub}
        </div>
      </div>

      {/* Description */}
      <div style={{ flex: 1, fontSize: 17, color: "#7A9080", lineHeight: 1.55, letterSpacing: "-0.005em" }}>
        {signal.desc}
      </div>

      {/* Status */}
      <div style={{ flex: "0 0 76px", textAlign: "right", paddingTop: 3 }}>
        <span style={{
          fontSize: 11, fontFamily: "JetBrains Mono, monospace",
          letterSpacing: "0.10em",
          color: isFlagged ? "#E87456" : "#4CAF72",
        }}>
          {signal.status}
        </span>
      </div>
    </motion.div>
  );
}

export default function Slide09FraudSignals() {
  return (
    <div
      className="relative w-full h-full flex flex-col"
      style={{ backgroundColor: "#0A1F0F", padding: "36px 48px 40px" }}
    >
      {/* Header */}
      <div className="flex items-start justify-between" style={{ flexShrink: 0 }}>
        <Image src="/kita-logo.png" alt="Kita" width={138} height={46}
          className="object-contain object-left" style={{ maxHeight: 46 }} />
        <span style={{ fontSize: 11, fontFamily: "JetBrains Mono, monospace", letterSpacing: "0.12em", color: "#4A5E4F", textTransform: "uppercase", paddingTop: 4 }}>
          09 — Fraud Signals
        </span>
      </div>

      {/* Eyebrow */}
      <div style={{ marginTop: 20, display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}>
        <span style={{ width: 6, height: 6, borderRadius: "50%", backgroundColor: "#E87456", display: "inline-block", flexShrink: 0 }} />
        <span style={{ fontSize: 14, fontFamily: "JetBrains Mono, monospace", letterSpacing: "0.14em", color: "#E87456", textTransform: "uppercase" }}>
          Capability 03 — Fraud Signals
        </span>
      </div>

      {/* Headline + descriptor */}
      <div style={{ display: "flex", alignItems: "flex-start", gap: 32, marginTop: 10, flexShrink: 0 }}>
        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          style={{ fontSize: 80, fontWeight: 900, color: "#F5F2EB", letterSpacing: "-0.03em", lineHeight: 1.05, margin: 0, flex: "0 0 auto" }}
        >
          Catch what reviewers miss.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.45, delay: 0.15 }}
          style={{ fontSize: 22, color: "#6A7A70", lineHeight: 1.65, letterSpacing: "-0.01em", maxWidth: 400, marginLeft: "auto", textAlign: "right", paddingTop: 6 }}
        >
          Five forensic systems run on every document. Output is a per-decision risk envelope with explainable evidence.
        </motion.p>
      </div>

      {/* ── Two-column content ── */}
      <div style={{ display: "flex", flex: 1, minHeight: 0, marginTop: 28, gap: 36, alignItems: "stretch", paddingBottom: 44 }}>

        {/* Left: document preview */}
        <div style={{ flex: "0 0 30%", display: "flex", flexDirection: "column" }}>
          <p style={{ fontSize: 14, fontFamily: "JetBrains Mono, monospace", letterSpacing: "0.12em", color: "#4A5E4F", textTransform: "uppercase", marginBottom: 16, flexShrink: 0 }}>
            Document Under Review
          </p>
          <DocumentCard />
        </div>

        {/* Right: signals table */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>

          {/* Table header row */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16, flexShrink: 0 }}>
            <span style={{ fontSize: 14, fontFamily: "JetBrains Mono, monospace", letterSpacing: "0.12em", color: "#4A5E4F", textTransform: "uppercase" }}>
              Signals Detected · 5 Forensic Systems
            </span>
            <div style={{
              border: "1.5px solid #E87456",
              borderRadius: 20,
              padding: "5px 14px",
              display: "flex",
              alignItems: "center",
              gap: 7,
            }}>
              <span style={{ width: 6, height: 6, borderRadius: "50%", backgroundColor: "#E87456", display: "inline-block", flexShrink: 0 }} />
              <span style={{ fontSize: 11, fontFamily: "JetBrains Mono, monospace", color: "#E87456", letterSpacing: "0.10em" }}>
                RISK · HIGH
              </span>
            </div>
          </div>

          {/* Signal rows */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3, delay: 0.25 }}
            style={{
              border: "1px solid #1C3A24",
              borderRadius: 12,
              overflow: "hidden",
              flex: 1,
              display: "flex",
              flexDirection: "column",
            }}
          >
            {signals.map((signal, i) => (
              <SignalRow
                key={signal.num}
                signal={signal}
                index={i}
                isLast={i === signals.length - 1}
              />
            ))}
          </motion.div>

        </div>
      </div>
    </div>
  );
}
