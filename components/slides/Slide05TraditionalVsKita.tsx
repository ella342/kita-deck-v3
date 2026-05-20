"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

const traditionalSteps = [
  { num: "01", label: "Document Scan", endState: false },
  { num: "02", label: "Manual Entry",  endState: false },
  { num: "03", label: "Visual Review", endState: false },
  { num: "04", label: "Cross-Check",   endState: false },
  { num: "05", label: "Validate",      endState: false },
  { num: "06", label: "Final Review",  endState: false },
  { num: "07", label: "Decision",      endState: true  },
];

const kitaSteps = [
  { num: "01", tag: "Ingest",     title: "Read",                       body: "Any format. Any resolution. PDFs, photos, scans, screenshots." },
  { num: "02", tag: "Understand", title: "Classify, extract, validate", body: "One model. Cross-doc consistency. Fraud signals built in." },
  { num: "03", tag: "Output",     title: "Decision-ready insight",      body: "Fraud flags, credit insights, custom analysis. JSON, CSV, PDF." },
];

function StepCard({ step, index }: { step: typeof traditionalSteps[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22, delay: 0.18 + index * 0.06, ease: "easeOut" }}
      style={{
        backgroundColor: "#FFFFFF",
        border: "1.5px solid #DEDAD2",
        borderRadius: 10,
        padding: "14px 18px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        gap: 8,
        boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <span style={{ fontSize: 13, fontFamily: "JetBrains Mono, monospace", color: "#9A9690", letterSpacing: "0.08em" }}>
          {step.num}
        </span>
        {step.endState && (
          <span style={{
            fontSize: 10, fontFamily: "JetBrains Mono, monospace",
            letterSpacing: "0.10em", color: "#C0392B",
            border: "1px solid #C0392B", borderRadius: 20,
            padding: "2px 9px", textTransform: "uppercase",
          }}>
            End State
          </span>
        )}
      </div>
      <span style={{
        fontSize: 17, fontFamily: "JetBrains Mono, monospace",
        letterSpacing: "0.06em", color: "#3A3530",
        textTransform: "uppercase", marginTop: 10, fontWeight: 500,
      }}>
        {step.label}
      </span>
    </motion.div>
  );
}

function KitaCard({ step, index }: { step: typeof kitaSteps[0]; index: number }) {
  const [hovered, setHovered] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.4 + index * 0.08, ease: "easeOut" }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      whileHover={{ y: -4 }}
      style={{
        flex: 1,
        border: `1px solid ${hovered ? "#4CAF72" : "#1C3A24"}`,
        borderRadius: 12,
        padding: "28px 24px",
        backgroundColor: hovered ? "#132E1A" : "#0D2414",
        transition: "background-color 0.2s, border-color 0.2s",
        boxShadow: hovered ? "0 8px 28px rgba(76,175,114,0.14)" : "none",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <motion.div
        animate={{ opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.25 }}
        style={{
          position: "absolute", inset: 0,
          background: "radial-gradient(ellipse at 20% 0%, rgba(76,175,114,0.07) 0%, transparent 65%)",
          pointerEvents: "none",
        }}
      />
      <p style={{
        fontSize: 14, fontFamily: "JetBrains Mono, monospace",
        letterSpacing: "0.12em", color: "#4CAF72", textTransform: "uppercase",
        marginBottom: 10,
      }}>
        {step.num} / {step.tag}
      </p>
      <h3 style={{
        fontSize: 30, fontWeight: 700, color: "#F5F2EB",
        letterSpacing: "-0.02em", marginBottom: 10,
      }}>
        {step.title}
      </h3>
      <p style={{ fontSize: 20, color: "#8A9E8F", lineHeight: 1.6, letterSpacing: "-0.005em" }}>
        {step.body}
      </p>
    </motion.div>
  );
}

export default function Slide05TraditionalVsKita() {
  return (
    <div className="w-full h-full flex">

      {/* ── LEFT: Cream — Traditional ── */}
      <div style={{
        flex: "0 0 50%",
        backgroundColor: "#F5F2EB",
        padding: "36px 48px 56px",
        display: "flex",
        flexDirection: "column",
      }}>
        {/* Logo */}
        <div style={{ flexShrink: 0, minHeight: 46, display: "flex", alignItems: "flex-start" }}>
          <Image src="/kita-logo.png" alt="Kita" width={138} height={46}
            className="object-contain object-left" style={{ maxHeight: 46 }} />
        </div>

        {/* Eyebrow */}
        <div style={{ marginTop: 20, display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}>
          <span style={{ width: 6, height: 6, borderRadius: "50%", backgroundColor: "#C0392B", display: "inline-block", flexShrink: 0 }} />
          <span style={{ fontSize: 14, fontFamily: "JetBrains Mono, monospace", letterSpacing: "0.14em", color: "#C0392B", textTransform: "uppercase" }}>
            Traditional Flow
          </span>
        </div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          style={{
            fontSize: 80, fontWeight: 900, color: "#0A1F0F",
            letterSpacing: "-0.03em", lineHeight: 1.05,
            marginTop: 10, marginBottom: 0, flexShrink: 0,
          }}
        >
          2–4h per file.
        </motion.h1>

        {/* Body */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.15 }}
          style={{
            fontSize: 22, color: "#6A6560", lineHeight: 1.65,
            letterSpacing: "-0.01em", marginTop: 14, flexShrink: 0,
          }}
        >
          Seven handoffs. Dozens of hours. Every file reviewed by<br />someone paid to read the same thing twice.
        </motion.p>

        {/* Step grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gridAutoRows: "1fr",
          gap: 12,
          marginTop: 24,
          flex: 1,
          minHeight: 0,
        }}>
          {traditionalSteps.map((step, i) => (
            <StepCard key={step.num} step={step} index={i} />
          ))}
        </div>
      </div>

      {/* ── RIGHT: Dark — Kita ── */}
      <div style={{
        flex: 1,
        backgroundColor: "#0A1F0F",
        padding: "36px 48px 56px",
        display: "flex",
        flexDirection: "column",
      }}>
        {/* Slide number — top right, matching other dark slides */}
        <div style={{ flexShrink: 0, minHeight: 46, display: "flex", justifyContent: "flex-end", alignItems: "flex-start" }}>
          <span style={{
            fontSize: 11, fontFamily: "JetBrains Mono, monospace",
            letterSpacing: "0.12em", color: "#4A5E4F", textTransform: "uppercase", paddingTop: 4,
          }}>
            05 — The Capture Difference
          </span>
        </div>

        {/* Eyebrow */}
        <div style={{ marginTop: 20, display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}>
          <span style={{ width: 6, height: 6, borderRadius: "50%", backgroundColor: "#4CAF72", display: "inline-block", flexShrink: 0 }} />
          <span style={{ fontSize: 14, fontFamily: "JetBrains Mono, monospace", letterSpacing: "0.14em", color: "#4CAF72", textTransform: "uppercase" }}>
            Kita Capture Flow
          </span>
        </div>

        {/* Kita cards — stacked, fill remaining height */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14, flex: 1, minHeight: 0, marginTop: 20 }}>
          {kitaSteps.map((step, i) => (
            <KitaCard key={step.num} step={step} index={i} />
          ))}
        </div>

        {/* <30s stat */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: 0.65 }}
          style={{ marginTop: 20, flexShrink: 0, display: "flex", alignItems: "baseline", gap: 14 }}
        >
          <span style={{
            fontSize: 90, fontWeight: 900,
            color: "#F5F2EB", letterSpacing: "-0.04em", lineHeight: 1.0,
          }}>
            &lt;30s
          </span>
          <span style={{
            fontSize: 14, fontFamily: "JetBrains Mono, monospace",
            letterSpacing: "0.16em", color: "#8A9E8F", textTransform: "uppercase",
          }}>
            Per File
          </span>
        </motion.div>
      </div>

    </div>
  );
}
