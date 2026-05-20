"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

const outcomes = [
  {
    category: "Automation",
    value: "82",
    suffix: "%",
    desc: "of files clear without manual review. Up from ~25% on legacy stack.",
    footerLabel: "Prior",
    footerValue: "25%",
  },
  {
    category: "Decision Time",
    value: "4.6",
    suffix: "×",
    desc: "faster time-to-decision. Median file: 3.2 hours → 42 seconds.",
    footerLabel: "Prior",
    footerValue: "3.2h",
  },
  {
    category: "Fraud Caught",
    value: "3.1",
    suffix: "×",
    desc: "more first-party fraud caught upstream of decisioning, before disbursement.",
    footerLabel: "Prior Detect Rate",
    footerValue: "~32%",
  },
  {
    category: "Cost Per File",
    value: "−68",
    suffix: "%",
    desc: "cost per processed application — fewer reviewers, fewer escalations, fewer corrections.",
    footerLabel: "Payback",
    footerValue: "< 90 Days",
  },
];

function OutcomeCard({ outcome, index }: { outcome: typeof outcomes[0]; index: number }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.3 + index * 0.08 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      whileHover={{ y: -6 }}
      style={{
        backgroundColor: "#0D1A10",
        borderRadius: 16,
        padding: "28px 28px 24px",
        display: "flex",
        flexDirection: "column",
        boxShadow: hovered ? "0 24px 56px rgba(0,0,0,0.35)" : "0 4px 20px rgba(0,0,0,0.15)",
        transition: "box-shadow 0.2s",
        cursor: "default",
      }}
    >
      {/* Category label */}
      <span style={{
        fontSize: 11, fontFamily: "JetBrains Mono, monospace",
        letterSpacing: "0.14em", color: "#3A5A42",
        textTransform: "uppercase", marginBottom: 20, flexShrink: 0,
      }}>
        {outcome.category}
      </span>

      {/* Number + suffix */}
      <div style={{ display: "flex", alignItems: "flex-end", marginBottom: 20, flexShrink: 0 }}>
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.55 + index * 0.08 }}
          style={{
            fontSize: 92, fontWeight: 900, color: "#F5F2EB",
            lineHeight: 1, letterSpacing: "-0.04em",
          }}
        >
          {outcome.value}
        </motion.span>
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.65 + index * 0.08 }}
          style={{
            fontSize: 40, fontWeight: 700, color: "#4CAF72",
            lineHeight: 1, marginBottom: 10, letterSpacing: "-0.02em",
          }}
        >
          {outcome.suffix}
        </motion.span>
      </div>

      {/* Description */}
      <p style={{
        fontSize: 20, color: "#6A8070",
        lineHeight: 1.6, flex: 1,
        letterSpacing: "-0.005em",
      }}>
        {outcome.desc}
      </p>

      {/* Footer */}
      <div style={{
        borderTop: "1px solid #1C3A24",
        paddingTop: 14, marginTop: 20,
        display: "flex", justifyContent: "space-between", alignItems: "baseline",
        flexShrink: 0,
      }}>
        <span style={{
          fontSize: 11, fontFamily: "JetBrains Mono, monospace",
          letterSpacing: "0.12em", color: "#2D5A38", textTransform: "uppercase",
        }}>
          {outcome.footerLabel}
        </span>
        <span style={{
          fontSize: 13, fontFamily: "JetBrains Mono, monospace",
          color: "#4A6050", letterSpacing: "0.04em",
        }}>
          {outcome.footerValue}
        </span>
      </div>
    </motion.div>
  );
}

export default function Slide15InProduction() {
  return (
    <div
      className="relative w-full h-full flex flex-col"
      style={{ backgroundColor: "#F5F2EB", padding: "36px 48px 56px" }}
    >
      {/* Header */}
      <div className="flex items-start justify-between" style={{ flexShrink: 0 }}>
        <Image src="/kita-logo.png" alt="Kita" width={138} height={46}
          className="object-contain object-left" style={{ maxHeight: 46 }} />
        <span style={{
          fontSize: 11, fontFamily: "JetBrains Mono, monospace",
          letterSpacing: "0.12em", color: "#9A9690", textTransform: "uppercase", paddingTop: 4,
        }}>
          15 — In Production
        </span>
      </div>

      {/* Eyebrow */}
      <div style={{ marginTop: 20, display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}>
        <span style={{ width: 6, height: 6, borderRadius: "50%", backgroundColor: "#4CAF72", display: "inline-block", flexShrink: 0 }} />
        <span style={{
          fontSize: 14, fontFamily: "JetBrains Mono, monospace",
          letterSpacing: "0.14em", color: "#4CAF72", textTransform: "uppercase",
        }}>
          In Production
        </span>
      </div>

      {/* Headline + descriptor */}
      <div style={{ display: "flex", alignItems: "flex-start", gap: 32, marginTop: 10, flexShrink: 0 }}>
        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          style={{
            fontSize: 80, fontWeight: 900, color: "#0A1F0F",
            letterSpacing: "-0.03em", lineHeight: 1.05, margin: 0, flex: "0 0 auto",
          }}
        >
          What changes when you<br />deploy Capture.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.45, delay: 0.15 }}
          style={{
            fontSize: 22, color: "#6A6560", lineHeight: 1.65,
            letterSpacing: "-0.01em", maxWidth: 460,
            marginLeft: "auto", textAlign: "right", paddingTop: 6,
          }}
        >
          Composite results across pilot deployments.<br />
          Measured in the first 90 days against<br />
          the customer's prior baseline.
        </motion.p>
      </div>

      {/* Outcome cards */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)",
        gap: 16,
        marginTop: 32,
        height: 460,
      }}>
        {outcomes.map((o, i) => (
          <OutcomeCard key={o.category} outcome={o} index={i} />
        ))}
      </div>
    </div>
  );
}
