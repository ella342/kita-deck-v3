"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

const integrations = [
  {
    num: "I.",
    title: "Python SDK",
    desc: "Install, authenticate, and start processing in under 10 lines. Type hints and async support included.",
  },
  {
    num: "II.",
    title: "REST API",
    desc: "Language-agnostic HTTP endpoints with webhook callbacks. Output in JSON, CSV, Excel, or custom. OpenAPI spec included.",
  },
  {
    num: "III.",
    title: "Web Portal",
    desc: "No-code portal to upload documents, review extractions, and export results. No engineering required.",
  },
];

const specs = [
  { label: "Output formats", value: "JSON · CSV · Excel · Custom" },
  { label: "Auth",           value: "API key · OAuth 2.0" },
  { label: "Docs",           value: "OpenAPI spec included" },
];

function IntegrationCard({ item, index }: { item: typeof integrations[0]; index: number }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.28 + index * 0.08 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      whileHover={{ y: -5 }}
      style={{
        flex: 1,
        backgroundColor: "#FFFFFF",
        border: `1px solid ${hovered ? "#C8C4BE" : "#E8E5DE"}`,
        borderRadius: 14,
        padding: "28px 28px 32px",
        display: "flex",
        flexDirection: "column",
        boxShadow: hovered ? "0 8px 28px rgba(0,0,0,0.07)" : "none",
        transition: "border-color 0.2s, box-shadow 0.2s",
        cursor: "default",
      }}
    >
      <span style={{
        fontSize: 13, fontFamily: "JetBrains Mono, monospace",
        letterSpacing: "0.10em", color: "#C8C4BE",
        marginBottom: 20, flexShrink: 0,
      }}>
        {item.num}
      </span>

      <h3 style={{
        fontSize: 28, fontWeight: 700, color: "#0A1F0F",
        letterSpacing: "-0.02em", marginBottom: 16, flexShrink: 0,
      }}>
        {item.title}
      </h3>

      <p style={{
        fontSize: 20, color: "#6A6560",
        lineHeight: 1.6, letterSpacing: "-0.01em", flex: 1,
      }}>
        {item.desc}
      </p>
    </motion.div>
  );
}

export default function Slide16Integration() {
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
          16 — Integration
        </span>
      </div>

      {/* Eyebrow */}
      <div style={{ marginTop: 20, display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}>
        <span style={{ width: 6, height: 6, borderRadius: "50%", backgroundColor: "#4CAF72", display: "inline-block", flexShrink: 0 }} />
        <span style={{
          fontSize: 14, fontFamily: "JetBrains Mono, monospace",
          letterSpacing: "0.14em", color: "#4CAF72", textTransform: "uppercase",
        }}>
          Three Ways to Connect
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
          Deploy in minutes,<br />not months.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.45, delay: 0.15 }}
          style={{
            fontSize: 22, color: "#6A6560", lineHeight: 1.65,
            letterSpacing: "-0.01em", maxWidth: 420,
            marginLeft: "auto", textAlign: "right", paddingTop: 6,
          }}
        >
          No rip-and-replace. Capture fits into your<br />
          existing workflow via the integration method<br />
          that works for your team.
        </motion.p>
      </div>

      {/* Integration cards */}
      <div style={{ display: "flex", gap: 16, marginTop: 52, maxHeight: 340, flex: 1, minHeight: 0 }}>
        {integrations.map((item, i) => (
          <IntegrationCard key={item.title} item={item} index={i} />
        ))}
      </div>

      {/* Specs bar */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.5 }}
        style={{
          display: "flex",
          backgroundColor: "#EDEAE2",
          border: "1px solid #E0DDD6",
          borderRadius: 10,
          marginTop: 32,
          flexShrink: 0,
          overflow: "hidden",
        }}
      >
        {specs.map((spec, i) => (
          <div
            key={spec.label}
            style={{
              flex: 1,
              padding: "16px 24px",
              borderRight: i < specs.length - 1 ? "1px solid #DEDAD2" : "none",
            }}
          >
            <p style={{ fontSize: 17, fontWeight: 700, color: "#0A1F0F", marginBottom: 4 }}>
              {spec.label}
            </p>
            <p style={{
              fontSize: 14, fontFamily: "JetBrains Mono, monospace",
              color: "#9A9690", letterSpacing: "0.04em",
            }}>
              {spec.value}
            </p>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
