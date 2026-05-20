"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

const eras = [
  {
    id: "manual",
    years: "1950 — 1990",
    title: "Manual",
    description: "Mail, paper, and pen. Underwriters read every page by hand.",
    tag: "Hours per file",
    image: "/era-manual.jpg",
    dark: false,
  },
  {
    id: "digital",
    years: "1991 — 2010",
    title: "Digital",
    description: "Fax, email, retype. Same manual review, just over a wire.",
    tag: "Same review, faster",
    image: "/era-digital.jpg",
    dark: false,
  },
  {
    id: "ocr",
    years: "2011 — 2023",
    title: "OCR & Templates",
    description: "One template per layout. Breaks the moment a doc shifts a font, format, or country.",
    tag: "Brittle, low coverage",
    image: "/era-ocr.jpg",
    dark: false,
  },
  {
    id: "ai",
    years: "2024 — Now",
    title: "AI-Native",
    description: "One model. Any document. Reads, classifies, validates, and outputs structured insight at scale.",
    tag: "Kita Capture",
    image: null,
    dark: true,
  },
];

function EraCard({ era, index }: { era: typeof eras[0]; index: number }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.05 * index, ease: "easeOut" }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      whileHover={{ y: -6 }}
      style={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        borderRadius: 12,
        overflow: "hidden",
        border: era.dark
          ? `1px solid ${hovered ? "#4CAF72" : "#2A3A2A"}`
          : `1px solid ${hovered ? "#9DB89D" : "#DEDAD2"}`,
        backgroundColor: era.dark ? "#141F14" : "#FFFFFF",
        transition: "border-color 0.2s, box-shadow 0.2s",
        boxShadow: hovered
          ? era.dark
            ? "0 12px 40px rgba(76,175,114,0.18)"
            : "0 12px 32px rgba(0,0,0,0.1)"
          : era.dark
            ? "none"
            : "0 2px 8px rgba(0,0,0,0.04)",
        cursor: "default",
        position: "relative",
      }}
    >
      {/* Image or logo area */}
      <div
        style={{
          width: "100%",
          aspectRatio: "16/10",
          position: "relative",
          overflow: "hidden",
          flexShrink: 0,
          backgroundColor: era.dark ? "#0A1F0F" : "#F0EDE6",
        }}
      >
        {era.image ? (
          <motion.div
            animate={{ scale: hovered ? 1.04 : 1 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            style={{ position: "absolute", inset: 0 }}
          >
            <Image
              src={era.image}
              alt={era.title}
              fill
              className="object-cover"
              style={{ filter: era.id === "manual" ? "grayscale(100%)" : "none" }}
            />
          </motion.div>
        ) : (
          <div className="flex items-center justify-center w-full h-full">
            <motion.div
              animate={{ scale: hovered ? 1.06 : 1 }}
              transition={{ duration: 0.3 }}
            >
              <Image
                src="/kita-logo.png"
                alt="Kita"
                width={160}
                height={54}
                className="object-contain"
              />
            </motion.div>
          </div>
        )}
      </div>

      {/* Card body */}
      <div style={{ padding: "18px 20px 16px", display: "flex", flexDirection: "column", flex: 1 }}>
        {/* Year range */}
        <p style={{
          fontSize: 14,
          fontFamily: "JetBrains Mono, monospace",
          letterSpacing: "0.08em",
          color: era.dark ? "#8A9E8F" : "#9A9690",
          marginBottom: 8,
        }}>
          {era.years}
        </p>

        {/* Title */}
        <h3 style={{
          fontSize: 30,
          fontWeight: 700,
          color: era.dark ? "#F5F2EB" : "#0A1F0F",
          letterSpacing: "-0.02em",
          marginBottom: 8,
          transition: "color 0.2s",
        }}>
          {era.title}
        </h3>

        {/* Description */}
        <p style={{
          fontSize: 20,
          color: era.dark ? "#8A9E8F" : "#6A6560",
          lineHeight: 1.6,
          flex: 1,
          letterSpacing: "-0.005em",
        }}>
          {era.description}
        </p>

        {/* Footer tag */}
        <p style={{
          marginTop: 16,
          fontSize: 14,
          fontFamily: "JetBrains Mono, monospace",
          letterSpacing: "0.08em",
          color: era.dark ? (hovered ? "#4CAF72" : "#4CAF72") : "#B0ABA5",
          transition: "color 0.2s",
        }}>
          {era.tag}
        </p>
      </div>

      {/* Hover shimmer on dark card */}
      {era.dark && (
        <motion.div
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          style={{
            position: "absolute",
            inset: 0,
            background: "radial-gradient(ellipse at 50% 0%, rgba(76,175,114,0.07) 0%, transparent 65%)",
            pointerEvents: "none",
          }}
        />
      )}
    </motion.div>
  );
}

export default function Slide04ThroughTheYears() {
  return (
    <div
      className="relative w-full h-full flex flex-col"
      style={{ backgroundColor: "#F5F2EB", padding: "36px 48px 40px" }}
    >
      {/* Header */}
      <div className="flex items-start justify-between">
        <Image src="/kita-logo.png" alt="Kita" width={138} height={46} className="object-contain object-left" style={{ maxHeight: 46 }} />
        <span style={{
          fontSize: 11,
          fontFamily: "JetBrains Mono, monospace",
          letterSpacing: "0.12em",
          color: "#9A9690",
          textTransform: "uppercase",
          paddingTop: 4,
        }}>
          04 — The State of Document AI
        </span>
      </div>

      {/* Label */}
      <div style={{ marginTop: 20, display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{ width: 6, height: 6, borderRadius: "50%", backgroundColor: "#4CAF72", display: "inline-block", flexShrink: 0 }} />
        <span style={{
          fontSize: 14,
          fontFamily: "JetBrains Mono, monospace",
          letterSpacing: "0.14em",
          color: "#4CAF72",
          textTransform: "uppercase",
        }}>
          Document Processing, Through the Years
        </span>
      </div>

      {/* Headline row */}
      <div style={{ marginTop: 12, display: "flex", alignItems: "flex-start", gap: 32 }}>
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          style={{
            fontSize: 80,
            fontWeight: 900,
            color: "#0A1F0F",
            lineHeight: 1.05,
            letterSpacing: "-0.03em",
            flex: "0 0 auto",
            maxWidth: "68%",
          }}
        >
          Most of finance still reads<br />documents like it&apos;s 2010.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.45, delay: 0.2 }}
          style={{
            fontSize: 22,
            color: "#6A6560",
            lineHeight: 1.65,
            letterSpacing: "-0.01em",
            paddingTop: 6,
            maxWidth: 400,
            marginLeft: "auto",
            textAlign: "right",
          }}
        >
          Document AI evolved in four eras. Capture is the first that&apos;s actually built for messy, real-world finance documents.
        </motion.p>
      </div>

      {/* Era cards */}
      <div style={{
        display: "flex",
        gap: 14,
        marginTop: 28,
        flex: 1,
        minHeight: 0,
        paddingBottom: 48,
      }}>
        {eras.map((era, i) => (
          <EraCard key={era.id} era={era} index={i} />
        ))}
      </div>
    </div>
  );
}
