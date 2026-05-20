"use client";
import { motion } from "framer-motion";
import Image from "next/image";

export default function Slide01Hero() {
  return (
    <div className="relative w-full h-full overflow-hidden" style={{ backgroundColor: "#0A1F0F" }}>

      {/* Orb — large glowing sphere, right side, partially off-screen top */}
      <motion.div
        animate={{
          scale: [1, 1.04, 1],
          opacity: [0.9, 1, 0.9],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{
          position: "absolute",
          right: "-5%",
          top: "-20%",
          width: "70vw",
          height: "70vw",
          maxWidth: 900,
          maxHeight: 900,
          borderRadius: "50%",
          background: "radial-gradient(circle at 35% 35%, rgba(220,255,220,0.25) 0%, #3A7A52 25%, #2D6A4F 50%, #1A4A2A 75%, transparent 100%)",
          filter: "blur(0px)",
          pointerEvents: "none",
        }}
      />

      {/* Subtle grid texture overlay on orb area */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)
          `,
          backgroundSize: "32px 32px",
          pointerEvents: "none",
        }}
      />

      {/* Content layer */}
      <div
        className="relative z-10 flex flex-col h-full"
        style={{ padding: "36px 48px 40px" }}
      >
        {/* Logo top-left */}
        <div>
          <Image
            src="/kita-logo.png"
            alt="Kita"
            width={138}
            height={46}
            className="object-contain object-left"
            style={{ maxHeight: 46 }}
          />
        </div>

        {/* Label row */}
        <div style={{ marginTop: 120 }}>
          <span
            style={{
              fontSize: 14,
              fontFamily: "JetBrains Mono, monospace",
              letterSpacing: "0.14em",
              color: "#8A9E8F",
              textTransform: "uppercase",
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <span style={{ color: "#4CAF72", fontSize: 8 }}>●</span>
            Kita Capture · Document AI
          </span>
        </div>

        {/* Hero headline */}
        <div style={{ marginTop: 20, flex: 1 }}>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            style={{
              fontSize: "clamp(64px, 9vw, 120px)",
              fontWeight: 900,
              color: "#F5F2EB",
              lineHeight: 1.0,
              letterSpacing: "-0.03em",
              margin: 0,
            }}
          >
            Read anything.
          </motion.h1>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.22 }}
            style={{
              fontSize: "clamp(64px, 9vw, 120px)",
              fontWeight: 900,
              color: "#4CAF72",
              lineHeight: 1.0,
              letterSpacing: "-0.03em",
              margin: 0,
            }}
          >
            Extract everything.
          </motion.h1>
        </div>

        {/* Bottom row */}
        <div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            style={{
              fontSize: 20,
              color: "#8A9E8F",
              lineHeight: 1.6,
              maxWidth: 800,
              letterSpacing: "-0.01em",
            }}
          >
            Fraud signals, credit insights, custom analysis —
            <br />pulled straight from any document, regardless of resolution or format.
          </motion.p>
        </div>
      </div>
    </div>
  );
}
