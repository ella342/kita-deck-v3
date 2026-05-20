"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

const features = [
  { key: "Formats",    value: "PDF · JPG · PNG · HEIC · TIFF · Fax · Screenshot · WhatsApp" },
  { key: "Resolution", value: "150 dpi to 4K. Auto-upscale on degraded inputs." },
  { key: "Condition",  value: "Skew · glare · folds · stamps · handwriting · marker scribbles" },
  { key: "Languages",  value: "English · Spanish · Portuguese · Tagalog · Mandarin · 30+ more" },
  { key: "Device",     value: "Phone camera · scanner · fax · email forward · upload" },
];

// Original dims (px): phone 676×804, fax 572×718, scan 578×624, screenshot 666×532
const docs = [
  { src: "/doc-phone.png",      alt: "Phone photo document",         w: 440, h: 523, top: 0,   left: 0,   z: 1, delay: 0.35 },
  { src: "/doc-fax.png",        alt: "Fax grayscale document",       w: 420, h: 527, top: 0,   left: 275, z: 2, delay: 0.45 },
  { src: "/doc-scan.png",       alt: "Skewed scan document",         w: 440, h: 475, top: 305, left: 0,   z: 3, delay: 0.55 },
  { src: "/doc-screenshot.png", alt: "Bank app screenshot document", w: 425, h: 340, top: 400, left: 265, z: 4, delay: 0.65 },
];

function DocImage({ src, alt, w, h, top, left, defaultZ, delay }: {
  src: string; alt: string; w: number; h: number;
  top: number; left: number; defaultZ: number; delay: number;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -8 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      style={{
        position: "absolute",
        top,
        left,
        width: w,
        height: h,
        zIndex: hovered ? 10 : defaultZ,
        cursor: "pointer",
        transition: "z-index 0s",
      }}
    >
      <Image
        src={src}
        alt={alt}
        width={w * 2}
        height={h * 2}
        style={{ width: "100%", height: "100%", objectFit: "contain" }}
      />
    </motion.div>
  );
}

export default function Slide07ReadAnything() {
  return (
    <div
      className="relative w-full h-full flex flex-col"
      style={{ backgroundColor: "#F5F2EB", padding: "36px 48px 40px" }}
    >
      {/* Header */}
      <div className="flex items-start justify-between" style={{ flexShrink: 0 }}>
        <Image src="/kita-logo.png" alt="Kita" width={138} height={46}
          className="object-contain object-left" style={{ maxHeight: 46 }} />
        <span style={{
          fontSize: 11, fontFamily: "JetBrains Mono, monospace",
          letterSpacing: "0.12em", color: "#9A9690", textTransform: "uppercase", paddingTop: 4,
        }}>
          07 — Robust Ingest
        </span>
      </div>

      {/* Two-column layout */}
      <div style={{ display: "flex", flex: 1, minHeight: 0, marginTop: 20 }}>

        {/* ── Left column ── */}
        <div style={{ flex: "0 0 50%", display: "flex", flexDirection: "column" }}>

          {/* Eyebrow */}
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", backgroundColor: "#4CAF72", display: "inline-block", flexShrink: 0 }} />
            <span style={{ fontSize: 14, fontFamily: "JetBrains Mono, monospace", letterSpacing: "0.14em", color: "#4CAF72", textTransform: "uppercase" }}>
              Capability 01 — Read
            </span>
          </div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            style={{
              fontSize: 80, fontWeight: 900, color: "#0A1F0F",
              letterSpacing: "-0.03em", lineHeight: 1.05,
              marginTop: 10, marginBottom: 0,
            }}
          >
            Real documents<br />are messy.
          </motion.h1>

          {/* Body */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45, delay: 0.15 }}
            style={{
              fontSize: 20, color: "#6A6560", lineHeight: 1.65,
              letterSpacing: "-0.01em", marginTop: 18, maxWidth: 520,
            }}
          >
            Phone photos at 200dpi, faxed scans rotated 7°, PDFs with
            embedded images of images. Capture reads them all.
          </motion.p>

          {/* Divider */}
          <div style={{ height: 1, backgroundColor: "#DEDAD2", marginTop: 28, marginBottom: 28, maxWidth: 560 }} />

          {/* Feature table */}
          <div style={{ display: "flex", flexDirection: "column", gap: 30 }}>
            {features.map(({ key, value }, i) => (
              <motion.div
                key={key}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.25 + i * 0.06 }}
                style={{ display: "flex", alignItems: "baseline" }}
              >
                <span style={{
                  flex: "0 0 185px",
                  fontSize: 20, fontFamily: "JetBrains Mono, monospace",
                  letterSpacing: "0.08em", color: "#9A9690", textTransform: "uppercase",
                }}>
                  {key}
                </span>
                <span style={{ fontSize: 20, color: "#3A3530", letterSpacing: "-0.01em", lineHeight: 1.5 }}>
                  {value}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ── Right column: document images ── */}
        <div style={{ flex: 1, position: "relative" }}>
          {docs.map((doc) => (
            <DocImage
              key={doc.src}
              src={doc.src}
              alt={doc.alt}
              w={doc.w}
              h={doc.h}
              top={doc.top}
              left={doc.left}
              defaultZ={doc.z}
              delay={doc.delay}
            />
          ))}
        </div>

      </div>
    </div>
  );
}
