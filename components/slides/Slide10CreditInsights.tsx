"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

const metrics = [
  { label: "Verified Income",   value: "$8,420 / mo", sub: "+ 4.2% vs declared",  subGreen: true  },
  { label: "Avg Daily Balance", value: "$3,124",       sub: "3-month rolling",     subGreen: false },
  { label: "Debt-to-Income",    value: "31%",          sub: "Within target band",  subGreen: true  },
  { label: "NSF / Overdraft",   value: "0",            sub: "Last 90 days",        subGreen: false },
  { label: "Volatility",        value: "Low",          sub: "σ = 0.18 of mean",    subGreen: false },
];

const cashFlow = [
  { month: "DEC", inflow: 68, outflow: 38 },
  { month: "JAN", inflow: 55, outflow: 44 },
  { month: "FEB", inflow: 80, outflow: 22 },
  { month: "MAR", inflow: 84, outflow: 36 },
  { month: "APR", inflow: 72, outflow: 20 },
  { month: "MAY", inflow: 88, outflow: 34 },
];

const incomeSources = [
  { label: "Payroll · Acme Corp",     amount: "$6,820", pct: 100 },
  { label: "Side income · Recurring", amount: "$1,200", pct: 17  },
  { label: "Reimbursements",          amount: "$400",   pct: 6   },
];

function MetricCard({ m, index }: { m: typeof metrics[0]; index: number }) {
  const [hovered, setHovered] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.2 + index * 0.06 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      whileHover={{ y: -4 }}
      style={{
        flex: 1,
        backgroundColor: "#FFFFFF",
        border: `1px solid ${hovered ? "#C8C4BE" : "#E8E5DE"}`,
        borderRadius: 12,
        padding: "16px 18px",
        boxShadow: hovered ? "0 8px 24px rgba(0,0,0,0.08)" : "none",
        transition: "border-color 0.2s, box-shadow 0.2s",
        cursor: "default",
      }}
    >
      <p style={{ fontSize: 11, fontFamily: "JetBrains Mono, monospace", letterSpacing: "0.12em", color: "#9A9690", textTransform: "uppercase", marginBottom: 8 }}>
        {m.label}
      </p>
      <p style={{ fontSize: 32, fontWeight: 700, color: "#0A1F0F", letterSpacing: "-0.02em", marginBottom: 6, lineHeight: 1 }}>
        {m.value}
      </p>
      <p style={{ fontSize: 12, fontFamily: "JetBrains Mono, monospace", color: m.subGreen ? "#4CAF72" : "#9A9690", letterSpacing: "0.02em" }}>
        {m.sub}
      </p>
    </motion.div>
  );
}

const MAX_INFLOW = 88;

function BarGroup({ bar, index }: { bar: typeof cashFlow[0]; index: number }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", cursor: "default" }}
    >
      <div style={{
        position: "relative",
        flex: 1,
        width: "100%",
        display: "flex", alignItems: "flex-end", justifyContent: "center", gap: 6,
        paddingLeft: 6, paddingRight: 6,
        backgroundColor: hovered ? "#F0EDE6" : "transparent",
        borderRadius: "6px 6px 0 0",
        transition: "background-color 0.15s",
      }}>
        {hovered && (
          <div style={{
            position: "absolute", top: 6, left: "50%", transform: "translateX(-50%)",
            backgroundColor: "#0A1F0F", color: "#F5F2EB",
            fontSize: 11, fontFamily: "JetBrains Mono, monospace",
            padding: "4px 9px", borderRadius: 5,
            whiteSpace: "nowrap", letterSpacing: "0.04em",
            pointerEvents: "none", zIndex: 10,
          }}>
            ↑{bar.inflow}k · ↓{bar.outflow}k
          </div>
        )}
        <motion.div
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 0.5, delay: 0.55 + index * 0.07, ease: "easeOut" }}
          style={{
            width: 22,
            height: `${(bar.inflow / MAX_INFLOW) * 88}%`,
            backgroundColor: hovered ? "#3CAE68" : "#4CAF72",
            borderRadius: "3px 3px 0 0",
            transformOrigin: "bottom",
            transition: "background-color 0.15s",
          }}
        />
        <motion.div
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 0.5, delay: 0.6 + index * 0.07, ease: "easeOut" }}
          style={{
            width: 22,
            height: `${(bar.outflow / MAX_INFLOW) * 88}%`,
            backgroundColor: hovered ? "#C8C4BE" : "#DEDAD2",
            borderRadius: "3px 3px 0 0",
            transformOrigin: "bottom",
            transition: "background-color 0.15s",
          }}
        />
      </div>
      <p style={{
        fontSize: 11, fontFamily: "JetBrains Mono, monospace",
        color: hovered ? "#3A3530" : "#9A9690",
        letterSpacing: "0.08em", marginTop: 8, textTransform: "uppercase",
        transition: "color 0.15s", flexShrink: 0,
      }}>
        {bar.month}
      </p>
    </div>
  );
}

function IncomeRow({ src, delay }: { src: typeof incomeSources[0]; delay: number }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        padding: "10px 10px",
        borderRadius: 8,
        backgroundColor: hovered ? "#F5F2EB" : "transparent",
        transition: "background-color 0.15s",
        cursor: "default",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 8 }}>
        <span style={{ fontSize: 17, color: hovered ? "#0A1F0F" : "#3A3530", transition: "color 0.15s" }}>
          {src.label}
        </span>
        <span style={{ fontSize: 17, fontFamily: "JetBrains Mono, monospace", color: hovered ? "#0A1F0F" : "#3A3530", transition: "color 0.15s" }}>
          {src.amount}
        </span>
      </div>
      <div style={{ height: 4, backgroundColor: "#F0EDE6", borderRadius: 2 }}>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${src.pct}%` }}
          transition={{ duration: 0.6, delay, ease: "easeOut" }}
          style={{
            height: "100%",
            backgroundColor: hovered ? "#3CAE68" : "#4CAF72",
            borderRadius: 2,
            transition: "background-color 0.15s",
          }}
        />
      </div>
    </div>
  );
}

export default function Slide10CreditInsights() {
  const [chartHovered, setChartHovered] = useState(false);
  const [incomeHovered, setIncomeHovered] = useState(false);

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
          10 — Credit Insights
        </span>
      </div>

      {/* Eyebrow */}
      <div style={{ marginTop: 20, display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}>
        <span style={{ width: 6, height: 6, borderRadius: "50%", backgroundColor: "#4CAF72", display: "inline-block", flexShrink: 0 }} />
        <span style={{ fontSize: 14, fontFamily: "JetBrains Mono, monospace", letterSpacing: "0.14em", color: "#4CAF72", textTransform: "uppercase" }}>
          Capability 04 — Credit Insights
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
          Decision-grade insight from<br />raw financials.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.45, delay: 0.15 }}
          style={{ fontSize: 22, color: "#6A6560", lineHeight: 1.65, letterSpacing: "-0.01em", maxWidth: 440, marginLeft: "auto", textAlign: "right", paddingTop: 6 }}
        >
          From a stack of bank statements: cash flow,<br />income verification, debt-to-income, and the<br />volatility your scorecard never saw.
        </motion.p>
      </div>

      {/* Metrics row */}
      <div style={{ display: "flex", gap: 12, marginTop: 24, flexShrink: 0 }}>
        {metrics.map((m, i) => (
          <MetricCard key={m.label} m={m} index={i} />
        ))}
      </div>

      {/* Bottom panels */}
      <div style={{ display: "flex", gap: 16, marginTop: 16, flex: 1, minHeight: 0 }}>

        {/* Cash Flow */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.45 }}
          onHoverStart={() => setChartHovered(true)}
          onHoverEnd={() => setChartHovered(false)}
          whileHover={{ y: -3 }}
          style={{
            flex: "0 0 63%",
            backgroundColor: "#FFFFFF",
            border: `1px solid ${chartHovered ? "#C8C4BE" : "#E8E5DE"}`,
            borderRadius: 12,
            padding: "20px 24px",
            display: "flex",
            flexDirection: "column",
            boxShadow: chartHovered ? "0 8px 28px rgba(0,0,0,0.07)" : "none",
            transition: "border-color 0.2s, box-shadow 0.2s",
            cursor: "default",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 6, flexShrink: 0 }}>
            <div>
              <p style={{ fontSize: 11, fontFamily: "JetBrains Mono, monospace", letterSpacing: "0.12em", color: "#9A9690", textTransform: "uppercase", marginBottom: 4 }}>
                Cash Flow · 6 Months
              </p>
              <p style={{ fontSize: 20, fontWeight: 700, color: "#0A1F0F", letterSpacing: "-0.01em" }}>
                Steady inflow, narrow burn band
              </p>
            </div>
            <div style={{ display: "flex", gap: 16, alignItems: "center", paddingTop: 2 }}>
              <span style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 13, fontFamily: "JetBrains Mono, monospace", color: "#4CAF72" }}>
                <span style={{ fontSize: 8 }}>●</span> Inflow
              </span>
              <span style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 13, fontFamily: "JetBrains Mono, monospace", color: "#9A9690" }}>
                <span style={{ fontSize: 8 }}>●</span> Outflow
              </span>
            </div>
          </div>

          <div style={{ flex: 1, display: "flex", alignItems: "stretch", paddingTop: 12, overflow: "visible" }}>
            {cashFlow.map((bar, i) => (
              <BarGroup key={bar.month} bar={bar} index={i} />
            ))}
          </div>
        </motion.div>

        {/* Income Sources */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.5 }}
          onHoverStart={() => setIncomeHovered(true)}
          onHoverEnd={() => setIncomeHovered(false)}
          whileHover={{ y: -3 }}
          style={{
            flex: 1,
            backgroundColor: "#FFFFFF",
            border: `1px solid ${incomeHovered ? "#C8C4BE" : "#E8E5DE"}`,
            borderRadius: 12,
            padding: "20px 24px",
            display: "flex",
            flexDirection: "column",
            boxShadow: incomeHovered ? "0 8px 28px rgba(0,0,0,0.07)" : "none",
            transition: "border-color 0.2s, box-shadow 0.2s",
            cursor: "default",
          }}
        >
          <p style={{ fontSize: 11, fontFamily: "JetBrains Mono, monospace", letterSpacing: "0.12em", color: "#9A9690", textTransform: "uppercase", marginBottom: 12, flexShrink: 0 }}>
            Income Sources
          </p>

          <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
            {incomeSources.map((src, i) => (
              <IncomeRow key={src.label} src={src} delay={0.65 + i * 0.08} />
            ))}
          </div>

          <div style={{ borderTop: "1px solid #EDE9E2", marginTop: 12, paddingTop: 14, display: "flex", justifyContent: "space-between", alignItems: "baseline", flexShrink: 0 }}>
            <span style={{ fontSize: 15, color: "#9A9690" }}>Recurring confidence</span>
            <span style={{ fontSize: 15, fontFamily: "JetBrains Mono, monospace", color: "#4CAF72" }}>98.4%</span>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
