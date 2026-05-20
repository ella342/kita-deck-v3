"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

const docTypes = [
  { title: "Bank statement",     desc: "Multi-bank, multi-currency. ADB, NSF, transactions.",              status: "Production", meta: "23 Fields", custom: false },
  { title: "Payslip",            desc: "Gross, net, deductions, employer, recurring confidence.",           status: "Production", meta: "14 Fields", custom: false },
  { title: "Tax return",         desc: "1040, W-2, 1099. Income, AGI, dependents, deductions.",            status: "Production", meta: "28 Fields", custom: false },
  { title: "Government ID",      desc: "Passport, driver's license, INE, residency cards.",                status: "Production", meta: "18 Fields", custom: false },
  { title: "Utility bill",       desc: "Address verification, account holder, billing period.",            status: "Production", meta: "9 Fields",  custom: false },
  { title: "Employment letter",  desc: "Employer, role, tenure, salary, signing officer.",                 status: "Production", meta: "11 Fields", custom: false },
  { title: "Property statement", desc: "Mortgage, deed, valuation, tax assessment.",                       status: "Production", meta: "16 Fields", custom: false },
  { title: "Custom doc type",    desc: "Trained from a handful of samples. Production-ready in days.",     status: "On-Demand",  meta: "BYO Schema", custom: true },
];

function DocIcon({ muted = false }: { muted?: boolean }) {
  const c = muted ? "#B0ABA5" : "#9A9690";
  return (
    <svg width="26" height="30" viewBox="0 0 26 30" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="1" y="1" width="24" height="28" rx="3" stroke={c} strokeWidth="1.4"/>
      <line x1="5.5" y1="9"  x2="20.5" y2="9"  stroke={c} strokeWidth="1.4" strokeLinecap="round"/>
      <line x1="5.5" y1="15" x2="20.5" y2="15" stroke={c} strokeWidth="1.4" strokeLinecap="round"/>
      <line x1="5.5" y1="21" x2="14.5" y2="21" stroke={c} strokeWidth="1.4" strokeLinecap="round"/>
    </svg>
  );
}

function DocCard({ doc, index }: { doc: typeof docTypes[0]; index: number }) {
  const [hovered, setHovered] = useState(false);

  const borderColor = doc.custom
    ? hovered ? "#4CAF72" : "#2D6B3A"
    : hovered ? "#C8C4BE" : "#E8E5DE";

  const shadow = doc.custom && hovered
    ? "0 8px 28px rgba(76,175,114,0.14)"
    : hovered ? "0 8px 24px rgba(0,0,0,0.08)" : "none";

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.28 + index * 0.05 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      whileHover={{ y: -4 }}
      style={{
        backgroundColor: doc.custom ? "#EDE9E2" : "#FFFFFF",
        border: `1px solid ${borderColor}`,
        borderRadius: 12,
        padding: "20px 20px",
        display: "flex",
        flexDirection: "column",
        boxShadow: shadow,
        transition: "border-color 0.2s, box-shadow 0.2s",
        cursor: "default",
      }}
    >
      <div style={{ marginBottom: 14 }}>
        <DocIcon muted={doc.custom} />
      </div>

      <h3 style={{ fontSize: 22, fontWeight: 700, color: "#0A1F0F", marginBottom: 6, letterSpacing: "-0.01em" }}>
        {doc.title}
      </h3>

      <p style={{ fontSize: 20, color: "#6A6560", lineHeight: 1.55, flex: 1, marginBottom: 16 }}>
        {doc.desc}
      </p>

      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
        <span style={{ width: 5, height: 5, borderRadius: "50%", backgroundColor: "#4CAF72", display: "inline-block", flexShrink: 0 }} />
        <span style={{ fontSize: 11, fontFamily: "JetBrains Mono, monospace", letterSpacing: "0.10em", color: "#9A9690", textTransform: "uppercase" }}>
          {doc.status} · {doc.meta}
        </span>
      </div>
    </motion.div>
  );
}

export default function Slide12DocumentCoverage() {
  return (
    <div
      className="relative w-full h-full flex flex-col"
      style={{ backgroundColor: "#F5F2EB", padding: "36px 48px 56px" }}
    >
      {/* Header */}
      <div className="flex items-start justify-between" style={{ flexShrink: 0 }}>
        <Image src="/kita-logo.png" alt="Kita" width={138} height={46}
          className="object-contain object-left" style={{ maxHeight: 46 }} />
        <span style={{ fontSize: 11, fontFamily: "JetBrains Mono, monospace", letterSpacing: "0.12em", color: "#9A9690", textTransform: "uppercase", paddingTop: 4 }}>
          12 — Document Coverage
        </span>
      </div>

      {/* Eyebrow */}
      <div style={{ marginTop: 20, display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}>
        <span style={{ width: 6, height: 6, borderRadius: "50%", backgroundColor: "#4CAF72", display: "inline-block", flexShrink: 0 }} />
        <span style={{ fontSize: 14, fontFamily: "JetBrains Mono, monospace", letterSpacing: "0.14em", color: "#4CAF72", textTransform: "uppercase" }}>
          Document Coverage
        </span>
      </div>

      {/* Headline + descriptor */}
      <div style={{ display: "flex", alignItems: "flex-start", gap: 32, marginTop: 10, flexShrink: 0 }}>
        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          style={{ fontSize: 80, fontWeight: 900, color: "#0A1F0F", letterSpacing: "-0.03em", lineHeight: 1.05, margin: 0, flex: "0 0 auto" }}
        >
          Every document a lender<br />touches.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.45, delay: 0.15 }}
          style={{ fontSize: 22, color: "#6A6560", lineHeight: 1.65, letterSpacing: "-0.01em", maxWidth: 520, marginLeft: "auto", textAlign: "right", paddingTop: 6 }}
        >
          8 production document types out of the box.<br />Custom types added in days, not quarters.
        </motion.p>
      </div>

      {/* Card grid */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)",
        gridTemplateRows: "1fr 1fr",
        gap: 14,
        marginTop: 24,
        flex: 1,
        minHeight: 0,
      }}>
        {docTypes.map((doc, i) => (
          <DocCard key={doc.title} doc={doc} index={i} />
        ))}
      </div>
    </div>
  );
}
