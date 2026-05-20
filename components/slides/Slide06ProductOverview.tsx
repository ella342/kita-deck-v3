"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

function ShieldIcon({ color }: { color: string }) {
  return (
    <svg width="18" height="18" viewBox="0 0 17 17" fill="none">
      <path d="M8.5 1.5L2 4.25V9c0 3.75 2.75 7.25 6.5 8.5C12.25 16.25 15 12.75 15 9V4.25L8.5 1.5z"
        stroke={color} strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M5.5 8.5L7.5 10.5L11.5 6.5"
        stroke={color} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function TrendIcon({ color }: { color: string }) {
  return (
    <svg width="18" height="18" viewBox="0 0 17 17" fill="none">
      <polyline points="2,13 6,8 9.5,11 15,4"
        stroke={color} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <polyline points="11,4 15,4 15,8"
        stroke={color} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  );
}

function CirclesIcon({ color }: { color: string }) {
  return (
    <svg width="18" height="18" viewBox="0 0 17 17" fill="none">
      <circle cx="6.5" cy="8.5" r="4" stroke={color} strokeWidth="1.4" />
      <circle cx="11" cy="8.5" r="4" stroke={color} strokeWidth="1.4" />
    </svg>
  );
}

const cards = [
  {
    num: "01",
    tag: "Fraud Signals",
    color: "#E87456",
    Icon: ShieldIcon,
    title: "Detect tampered, forged, or synthetic documents.",
    body: "Pixel-level forensics, metadata mismatch, font drift, cross-doc consistency, and watchlist enrichment.",
    rows: [
      { key: "Tampering", value: "22 checks" },
      { key: "Metadata", value: "EXIF, fonts, layers" },
      { key: "Cross-doc", value: "consistency" },
      { key: "Watchlist", value: "OFAC, PEP, sanctions" },
    ],
  },
  {
    num: "02",
    tag: "Credit Insights",
    color: "#4CAF72",
    Icon: TrendIcon,
    title: "Decision-grade insight from raw financials.",
    body: "Cash flow, average daily balance, income verification, debt-to-income, recurring deposits, expense categorization.",
    rows: [
      { key: "Cash flow", value: "ADB, NSF, vol." },
      { key: "Income", value: "Verified, banded" },
      { key: "DTI", value: "Computed, audited" },
      { key: "Categories", value: "Spend, transfers" },
    ],
  },
  {
    num: "03",
    tag: "Custom Analysis",
    color: "#8A9E8F",
    Icon: CirclesIcon,
    title: "Any analysis you can describe.",
    body: "Define your own fields, scoring rules, and red flags. Capture's model adapts — no template engineering required.",
    rows: [
      { key: "Custom fields", value: "Plain-English" },
      { key: "Rules", value: "Cross-doc logic" },
      { key: "Scoring", value: "Custom risk models" },
      { key: "Outputs", value: "JSON, CSV, API" },
    ],
  },
];

function OutputCard({ card, index }: { card: typeof cards[0]; index: number }) {
  const [hovered, setHovered] = useState(false);
  const { Icon } = card;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: 0.3 + index * 0.08, ease: "easeOut" }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      whileHover={{ y: -4 }}
      style={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        backgroundColor: hovered ? "#132E1A" : "#0D2414",
        border: `1px solid ${hovered ? card.color : "#1C3A24"}`,
        borderRadius: 14,
        padding: "26px 26px 24px",
        transition: "background-color 0.2s, border-color 0.2s",
        boxShadow: hovered ? `0 12px 40px rgba(0,0,0,0.25)` : "none",
        position: "relative",
        overflow: "hidden",
        cursor: "default",
      }}
    >
      {/* Hover glow */}
      <motion.div
        animate={{ opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        style={{
          position: "absolute", inset: 0,
          background: `radial-gradient(ellipse at 15% 0%, ${card.color}12 0%, transparent 60%)`,
          pointerEvents: "none",
        }}
      />

      {/* Tag row */}
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
        <Icon color={card.color} />
        <span style={{
          fontSize: 14, fontFamily: "JetBrains Mono, monospace",
          letterSpacing: "0.12em", color: card.color, textTransform: "uppercase",
        }}>
          {card.num} / {card.tag}
        </span>
      </div>

      {/* Title */}
      <h3 style={{
        fontSize: 30, fontWeight: 700, color: "#F5F2EB",
        letterSpacing: "-0.025em", lineHeight: 1.2, marginBottom: 14,
      }}>
        {card.title}
      </h3>

      {/* Body */}
      <p style={{
        fontSize: 20, color: "#8A9E8F", lineHeight: 1.6,
        letterSpacing: "-0.005em",
      }}>
        {card.body}
      </p>

      {/* Push table to bottom */}
      <div style={{ flex: 1 }} />

      {/* Separator */}
      <div style={{ height: 1, backgroundColor: "#1C3A24", margin: "18px 0 16px" }} />

      {/* Key-value table */}
      <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
        {card.rows.map((row) => (
          <div key={row.key} style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 8 }}>
            <span style={{
              fontSize: 13, fontFamily: "JetBrains Mono, monospace",
              color: "#4A6050", letterSpacing: "0.02em", flexShrink: 0,
            }}>
              {row.key}
            </span>
            <span style={{
              fontSize: 13, fontFamily: "JetBrains Mono, monospace",
              color: "#B8CCBC", letterSpacing: "0.02em", textAlign: "right",
            }}>
              {row.value}
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

export default function Slide06ProductOverview() {
  return (
    <div
      className="relative w-full h-full flex flex-col"
      style={{ backgroundColor: "#0A1F0F", padding: "36px 48px 44px" }}
    >
      {/* Header */}
      <div className="flex items-start justify-between" style={{ flexShrink: 0 }}>
        <Image src="/kita-logo.png" alt="Kita" width={138} height={46}
          className="object-contain object-left" style={{ maxHeight: 46 }} />
        <span style={{
          fontSize: 11, fontFamily: "JetBrains Mono, monospace",
          letterSpacing: "0.12em", color: "#4A5E4F", textTransform: "uppercase", paddingTop: 4,
        }}>
          06 — What Capture Outputs
        </span>
      </div>

      {/* Eyebrow */}
      <div style={{ display: "flex", alignItems: "center", gap: 7, marginTop: 20, flexShrink: 0 }}>
        <span style={{ width: 6, height: 6, borderRadius: "50%", backgroundColor: "#4CAF72", display: "inline-block", flexShrink: 0 }} />
        <span style={{
          fontSize: 14, fontFamily: "JetBrains Mono, monospace",
          letterSpacing: "0.14em", color: "#4CAF72", textTransform: "uppercase",
        }}>
          Documents In. Insights Out.
        </span>
      </div>

      {/* Headline + descriptor */}
      <div style={{ display: "flex", alignItems: "flex-start", gap: 32, marginTop: 12, flexShrink: 0 }}>
        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          style={{
            fontSize: 80, fontWeight: 900,
            color: "#F5F2EB", letterSpacing: "-0.03em", lineHeight: 1.05,
            margin: 0, flex: "0 0 auto", maxWidth: "68%",
          }}
        >
          One platform.<br />Three kinds of insight.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.45, delay: 0.18 }}
          style={{
            fontSize: 22, color: "#6A7A70", lineHeight: 1.7,
            letterSpacing: "-0.01em", maxWidth: 400,
            marginLeft: "auto", textAlign: "right", paddingTop: 6,
          }}
        >
          Capture turns any borrower document into<br />the analysis you actually need:<br />pre-built or custom.
        </motion.p>
      </div>

      {/* Cards — fill remaining height */}
      <div style={{ display: "flex", gap: 16, flex: 1, minHeight: 0, marginTop: 28 }}>
        {cards.map((card, i) => (
          <OutputCard key={card.num} card={card} index={i} />
        ))}
      </div>
    </div>
  );
}
