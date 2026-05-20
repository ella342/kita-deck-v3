"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

const founders = [
  {
    name: "Carmel Limcaoco",
    role: "Co-Founder · CEO",
    photo: "/carmel.jpg",
    bio: "Stanford Symbolic Systems & Music, MS Computer Science. Shipped features at Apple in computational audio. UN awardee at 16, launched the first Product Fellowship in the Philippines.",
    linkedin: "https://www.linkedin.com/in/carmellimcaoco/",
    linkedinLabel: "linkedin.com/in/carmellimcaoco/",
  },
  {
    name: "Rhea Malhotra",
    role: "Co-Founder · CTO",
    photo: "/rhea.jpg",
    bio: "Stanford BS & MS in Computer Science, incoming PhD in CV & Robotics. Firestone Medal recipient — sole highest honor of the Stanford CS Department. 7 internationally recognized papers.",
    linkedin: "https://www.linkedin.com/in/rhea-malhotra-198744142/",
    linkedinLabel: "linkedin.com/in/rhea-malhotra-198744142/",
  },
];

const stats = [
  { label: "YC W26", labelAccent: "W26", labelBase: "YC", sub: "Y Combinator Winter 2026" },
  { label: "Stanford AI", sub: "Research & engineering roots" },
  { label: "SOC 2", sub: "Type II in active engagement" },
];

function FounderCard({ founder, index }: { founder: typeof founders[0]; index: number }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.a
      href={founder.linkedin}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.1 + index * 0.1 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      whileHover={{ y: -5 }}
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textDecoration: "none",
        backgroundColor: hovered ? "#132E1A" : "#0D2414",
        border: `1px solid ${hovered ? "#4CAF72" : "#1C3A24"}`,
        borderRadius: 12,
        padding: "20px 28px 20px",
        cursor: "pointer",
        transition: "background-color 0.2s, border-color 0.2s",
        boxShadow: hovered
          ? "0 0 0 1px rgba(76,175,114,0.15), 0 16px 48px rgba(76,175,114,0.12)"
          : "none",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Hover glow */}
      <motion.div
        animate={{ opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        style={{
          position: "absolute",
          inset: 0,
          background: "radial-gradient(ellipse at 50% 0%, rgba(76,175,114,0.08) 0%, transparent 65%)",
          pointerEvents: "none",
        }}
      />

      {/* Circular headshot */}
      <motion.div
        animate={{ scale: hovered ? 1.04 : 1 }}
        transition={{ duration: 0.3 }}
        style={{
          width: 200,
          height: 200,
          borderRadius: "50%",
          overflow: "hidden",
          border: `3px solid ${hovered ? "#4CAF72" : "#1C3A24"}`,
          transition: "border-color 0.2s",
          flexShrink: 0,
          position: "relative",
        }}
      >
        <Image
          src={founder.photo}
          alt={founder.name}
          fill
          className="object-cover object-top"
        />
      </motion.div>

      {/* Role */}
      <p
        style={{
          fontSize: 14,
          fontFamily: "JetBrains Mono, monospace",
          letterSpacing: "0.14em",
          color: "#4CAF72",
          textTransform: "uppercase",
          marginTop: 16,
          marginBottom: 6,
          textAlign: "center",
        }}
      >
        {founder.role}
      </p>

      {/* Name */}
      <h3
        style={{
          fontSize: 30,
          fontWeight: 700,
          color: "#F5F2EB",
          letterSpacing: "-0.02em",
          marginBottom: 10,
          textAlign: "center",
        }}
      >
        {founder.name}
      </h3>

      {/* Bio */}
      <p
        style={{
          fontSize: 20,
          color: "#8A9E8F",
          lineHeight: 1.6,
          textAlign: "center",
          letterSpacing: "-0.005em",
        }}
      >
        {founder.bio}
      </p>

      {/* LinkedIn label */}
      <p
        style={{
          marginTop: 8,
          fontSize: 14,
          fontFamily: "JetBrains Mono, monospace",
          color: hovered ? "#4CAF72" : "#2A4A2F",
          letterSpacing: "0.04em",
          textAlign: "center",
          transition: "color 0.2s",
        }}
      >
        {founder.linkedinLabel}
      </p>
    </motion.a>
  );
}

export default function Slide03AboutKita() {
  return (
    <div
      className="relative w-full h-full flex flex-col"
      style={{ backgroundColor: "#0A1F0F", padding: "36px 48px 32px" }}
    >
      {/* Header */}
      <div className="flex items-start justify-between">
        <Image src="/kita-logo.png" alt="Kita" width={138} height={46} className="object-contain object-left" style={{ maxHeight: 46 }} />
        <span style={{ fontSize: 11, fontFamily: "JetBrains Mono, monospace", letterSpacing: "0.12em", color: "#4A5E4F", textTransform: "uppercase", paddingTop: 4 }}>
          03 — About Kita
        </span>
      </div>

      {/* Label */}
      <div style={{ marginTop: 20, display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{ width: 6, height: 6, borderRadius: "50%", backgroundColor: "#4CAF72", display: "inline-block", flexShrink: 0 }} />
        <span style={{ fontSize: 14, fontFamily: "JetBrains Mono, monospace", letterSpacing: "0.14em", color: "#4CAF72", textTransform: "uppercase" }}>
          The team behind Kita Capture
        </span>
      </div>

      {/* Headline */}
      <motion.h1
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        style={{ fontSize: 80, fontWeight: 900, color: "#F5F2EB", letterSpacing: "-0.03em", lineHeight: 1.05, marginTop: 10, marginBottom: 0 }}
      >
        About Kita.
      </motion.h1>

      {/* Founder cards */}
      <div style={{ display: "flex", gap: 16, marginTop: 14 }}>
        {founders.map((f, i) => (
          <FounderCard key={f.name} founder={f} index={i} />
        ))}
      </div>

      {/* Bottom stats bar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.35 }}
        style={{
          marginTop: 28,
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          borderTop: "1px solid #1C3A24",
          paddingTop: 30,
          paddingBottom: 20,
        }}
      >
        {stats.map((stat, i) => (
          <div
            key={stat.label}
            style={{
              paddingLeft: i === 0 ? 0 : 32,
              borderLeft: i > 0 ? "1px solid #1C3A24" : "none",
            }}
          >
            <p style={{ fontSize: 22, fontWeight: 700, color: "#F5F2EB", letterSpacing: "-0.02em", marginBottom: 2 }}>
              {stat.label === "YC W26" ? (
                <>
                  <span style={{ color: "#F5F2EB" }}>YC </span>
                  <span style={{ color: "#4CAF72" }}>W26</span>
                </>
              ) : stat.label}
            </p>
            <p style={{ fontSize: 16, color: "#8A9E8F", letterSpacing: "-0.005em" }}>{stat.sub}</p>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
