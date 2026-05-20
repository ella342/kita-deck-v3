"use client";
import { motion } from "framer-motion";
import Image from "next/image";

const contacts = [
  { role: "CEO", name: "Carmel Limcaoco", detail: "carmel@usekita.com", green: true  },
  { role: "CTO", name: "Rhea Malhotra",   detail: "rhea@usekita.com",   green: true  },
  { role: "Web", name: "usekita.com",     detail: "YC W26 · San Francisco", green: false },
];

export default function Slide18CTA() {
  return (
    <div className="relative w-full h-full overflow-hidden" style={{ backgroundColor: "#0A1F0F" }}>

      {/* Orb */}
      <motion.div
        animate={{ scale: [1, 1.04, 1], opacity: [0.9, 1, 0.9] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        style={{
          position: "absolute",
          right: "-8%",
          top: "-35%",
          width: "65vw",
          height: "65vw",
          maxWidth: 860,
          maxHeight: 860,
          borderRadius: "50%",
          background: "radial-gradient(circle at 35% 35%, rgba(220,255,220,0.25) 0%, #3A7A52 25%, #2D6A4F 50%, #1A4A2A 75%, transparent 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Grid texture */}
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: `
          linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)
        `,
        backgroundSize: "32px 32px",
        pointerEvents: "none",
      }} />

      {/* Content */}
      <div className="relative z-10 flex flex-col h-full" style={{ padding: "36px 48px 0" }}>

        {/* Header */}
        <div className="flex items-start justify-between" style={{ flexShrink: 0 }}>
          <Image src="/kita-logo.png" alt="Kita" width={138} height={46}
            className="object-contain object-left" style={{ maxHeight: 46 }} />
          <span style={{
            fontSize: 11, fontFamily: "JetBrains Mono, monospace",
            letterSpacing: "0.12em", color: "#4A6050", textTransform: "uppercase", paddingTop: 4,
          }}>
            18 — Let's Talk
          </span>
        </div>

        {/* Eyebrow */}
        <div style={{ marginTop: 110, flexShrink: 0 }}>
          <span style={{
            fontSize: 14, fontFamily: "JetBrains Mono, monospace",
            letterSpacing: "0.14em", color: "#8A9E8F", textTransform: "uppercase",
            display: "flex", alignItems: "center", gap: 8,
          }}>
            <span style={{ color: "#4CAF72", fontSize: 8 }}>●</span>
            Kita Capture · Document AI
          </span>
        </div>

        {/* Headline */}
        <div style={{ marginTop: 24, flex: 1 }}>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            style={{
              fontSize: "clamp(64px, 9vw, 120px)",
              fontWeight: 900, color: "#F5F2EB",
              lineHeight: 1.0, letterSpacing: "-0.03em", margin: 0,
            }}
          >
            Let's read
          </motion.h1>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.22 }}
            style={{
              fontSize: "clamp(64px, 9vw, 120px)",
              fontWeight: 900, color: "#4CAF72",
              lineHeight: 1.0, letterSpacing: "-0.03em", margin: 0,
            }}
          >
            your documents<span style={{ color: "#F5F2EB" }}>.</span>
          </motion.h1>
        </div>

        {/* Contact section */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          style={{ flexShrink: 0, borderTop: "1px solid #1C3A24", paddingTop: 24, paddingBottom: 32 }}
        >
          {/* Three columns */}
          <div style={{ display: "flex" }}>
            {contacts.map((c, i) => (
              <div
                key={c.role}
                style={{
                  flex: 1,
                  paddingRight: i < contacts.length - 1 ? 40 : 0,
                  paddingLeft: i > 0 ? 40 : 0,
                  borderRight: i < contacts.length - 1 ? "1px solid #1C3A24" : "none",
                }}
              >
                <p style={{
                  fontSize: 11, fontFamily: "JetBrains Mono, monospace",
                  letterSpacing: "0.14em", color: "#4A6050",
                  textTransform: "uppercase", marginBottom: 8,
                }}>
                  {c.role}
                </p>
                <p style={{
                  fontSize: 20, fontWeight: 700, color: "#F5F2EB",
                  letterSpacing: "-0.01em", marginBottom: 5,
                }}>
                  {c.name}
                </p>
                <p style={{
                  fontSize: 17,
                  fontFamily: c.green ? undefined : "JetBrains Mono, monospace",
                  color: c.green ? "#4CAF72" : "#4A6050",
                  letterSpacing: c.green ? undefined : "0.02em",
                }}>
                  {c.detail}
                </p>
              </div>
            ))}
          </div>

          {/* Legal text */}
          <div style={{ borderTop: "1px solid #162E1E", marginTop: 24, paddingTop: 14 }}>
            <p style={{
              fontSize: 10, fontFamily: "JetBrains Mono, monospace",
              letterSpacing: "0.08em", color: "#2D5A38", textTransform: "uppercase",
            }}>
              Kita Technologies, Inc. · 2261 Market Street Ste 13426, San Francisco, CA 94114
            </p>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
