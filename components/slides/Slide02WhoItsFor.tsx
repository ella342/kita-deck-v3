"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

const regions = [
  {
    id: "sea",
    name: "Southeast Asia",
    status: "LIVE",
    description:
      "GCash, BDO, BIR, e-KTP, BPJS — every Filipino and Indonesian borrower document, parsed and verified in seconds.",
  },
  {
    id: "us",
    name: "United States",
    status: "LIVE",
    description:
      "W-2s, 1099s, 4506-T transcripts, bank statements, business filings — reading the long tail of CDFI and SMB lending docs.",
  },
  {
    id: "latam",
    name: "Latin America",
    status: "LIVE",
    description:
      "CURP, RFC, OXXO receipts, Nubank and Mercado Pago statements — the documents Mexican, Brazilian, and Colombian lenders actually see.",
  },
  {
    id: "africa",
    name: "Africa",
    status: "LIVE",
    description:
      "M-Pesa, BVN, KRA, SARS — mobile-money statements and regional government IDs from Nigeria, Kenya, and South Africa.",
  },
];

function RegionCard({ region, index }: { region: typeof regions[0]; index: number }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.1 + index * 0.08 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      whileHover={{ y: -5 }}
      style={{
        backgroundColor: hovered ? "#132E1A" : "#0D2414",
        border: `1px solid ${hovered ? "#4CAF72" : "#1C3A24"}`,
        borderRadius: 12,
        padding: "28px 32px 28px",
        cursor: "pointer",
        transition: "background-color 0.2s, border-color 0.2s",
        boxShadow: hovered
          ? "0 0 0 1px rgba(76,175,114,0.15), 0 16px 40px rgba(76,175,114,0.12)"
          : "none",
        position: "relative",
        overflow: "hidden",
        height: "100%",
        boxSizing: "border-box",
      }}
    >
      {/* Hover glow sweep */}
      <motion.div
        animate={{ opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at 20% 0%, rgba(76,175,114,0.07) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      {/* LIVE tag */}
      <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 8 }}>
        <motion.span
          animate={{ opacity: hovered ? [1, 0.3, 1] : 1 }}
          transition={hovered ? { duration: 1.2, repeat: Infinity } : {}}
          style={{
            width: 6,
            height: 6,
            borderRadius: "50%",
            backgroundColor: "#4CAF72",
            display: "inline-block",
            flexShrink: 0,
          }}
        />
        <span
          style={{
            fontSize: 14,
            fontFamily: "JetBrains Mono, monospace",
            letterSpacing: "0.14em",
            color: "#4CAF72",
            textTransform: "uppercase",
          }}
        >
          {region.status}
        </span>
      </div>

      {/* Region name */}
      <h3
        style={{
          fontSize: 30,
          fontWeight: 700,
          color: hovered ? "#FFFFFF" : "#F5F2EB",
          letterSpacing: "-0.02em",
          marginBottom: 8,
          transition: "color 0.2s",
        }}
      >
        {region.name}
      </h3>

      {/* Description */}
      <p
        style={{
          fontSize: 20,
          color: hovered ? "#A8BEA8" : "#8A9E8F",
          lineHeight: 1.6,
          letterSpacing: "-0.005em",
          transition: "color 0.2s",
        }}
      >
        {region.description}
      </p>
    </motion.div>
  );
}

export default function Slide02WhoItsFor() {
  return (
    <div
      className="relative w-full h-full flex flex-col"
      style={{ backgroundColor: "#0A1F0F", padding: "36px 48px 40px" }}
    >
      {/* Header row */}
      <div className="flex items-start justify-between">
        <Image src="/kita-logo.png" alt="Kita" width={138} height={46} className="object-contain object-left" style={{ maxHeight: 46 }} />
        <span
          style={{
            fontSize: 11,
            fontFamily: "JetBrains Mono, monospace",
            letterSpacing: "0.12em",
            color: "#4A5E4F",
            textTransform: "uppercase",
            paddingTop: 4,
          }}
        >
          02 — Who It&apos;s For
        </span>
      </div>

      {/* Label */}
      <div style={{ marginTop: 20, display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{ width: 6, height: 6, borderRadius: "50%", backgroundColor: "#4CAF72", display: "inline-block", flexShrink: 0 }} />
        <span
          style={{
            fontSize: 14,
            fontFamily: "JetBrains Mono, monospace",
            letterSpacing: "0.14em",
            color: "#4CAF72",
            textTransform: "uppercase",
          }}
        >
          Built for lenders anywhere in the world.
        </span>
      </div>

      {/* Headline */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        style={{ marginTop: 10 }}
      >
        <h1
          style={{
            fontSize: 80,
            fontWeight: 900,
            color: "#F5F2EB",
            lineHeight: 1.05,
            letterSpacing: "-0.03em",
            margin: 0,
          }}
        >
          Pick the region.
          <br />
          See what we&apos;ve built for it.
        </h1>
      </motion.div>

      {/* Cards grid — flex: 1 fills remaining height, paddingBottom clears counter */}
      <div style={{ flex: 1, minHeight: 0, paddingBottom: 48, marginTop: 24 }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gridTemplateRows: "1fr 1fr",
            gap: 16,
            height: "100%",
          }}
        >
          {regions.map((region, i) => (
            <RegionCard key={region.id} region={region} index={i} />
          ))}
        </div>
      </div>
    </div>
  );
}
