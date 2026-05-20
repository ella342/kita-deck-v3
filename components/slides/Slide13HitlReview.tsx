"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

const queueItems = [
  { id: "4128", type: "Bank stmt",   flag: "Low confidence",  pct: 82 },
  { id: "4127", type: "ID",          flag: "Tampering signal", pct: 71 },
  { id: "4126", type: "Payslip",     flag: "Custom rule",      pct: 88 },
  { id: "4125", type: "Tax return",  flag: "DTI flag",         pct: 90 },
];

const tableRows = [
  { date: "02/01", debit: "4,000.00", credit: "–",        bal: "3,485.72", flagged: false },
  { date: "02/01", debit: "–",        credit: "4,900.00", bal: "7,510.72", flagged: true  },
  { date: "02/05", debit: "1,200.00", credit: "–",        bal: "6,310.72", flagged: false },
  { date: "02/12", debit: "–",        credit: "2,800.00", bal: "9,110.72", flagged: false },
];

const extractedFields = [
  { label: "Account holder",  value: "Maria S. Reyes", conf: 99, flagged: false },
  { label: "Period",          value: "Feb ’24",   conf: 99, flagged: false },
  { label: "Credit (Feb 1)",  value: "4,900.00",       conf: 82, flagged: true  },
  { label: "Closing balance", value: "9,110.72",       conf: 99, flagged: false },
];

function ZoomBtn({ label }: { label: string }) {
  const [h, setH] = useState(false);
  return (
    <button
      onMouseEnter={() => setH(true)}
      onMouseLeave={() => setH(false)}
      style={{
        width: 28, height: 28, borderRadius: 6,
        border: "1px solid #E8E5DE",
        backgroundColor: h ? "#F5F2EB" : "#FFFFFF",
        fontSize: 13, color: "#6A6560", cursor: "pointer",
        display: "flex", alignItems: "center", justifyContent: "center",
        transition: "background-color 0.15s",
      }}
    >
      {label}
    </button>
  );
}

export default function Slide13HitlReview() {
  const [activeItem, setActiveItem] = useState(0);
  const [approveH, setApproveH] = useState(false);
  const [correctH, setCorrectH] = useState(false);
  const [escalateH, setEscalateH] = useState(false);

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
          13 — Human-in-the-Loop
        </span>
      </div>

      {/* Eyebrow */}
      <div style={{ marginTop: 20, display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}>
        <span style={{ width: 6, height: 6, borderRadius: "50%", backgroundColor: "#4CAF72", display: "inline-block", flexShrink: 0 }} />
        <span style={{ fontSize: 14, fontFamily: "JetBrains Mono, monospace", letterSpacing: "0.14em", color: "#4CAF72", textTransform: "uppercase" }}>
          Human-in-the-Loop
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
          Capture flags.<br />Your team approves.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.45, delay: 0.15 }}
          style={{ fontSize: 22, color: "#6A6560", lineHeight: 1.65, letterSpacing: "-0.01em", maxWidth: 460, marginLeft: "auto", textAlign: "right", paddingTop: 6 }}
        >
          Edge cases route to a review queue with<br />confidence scores, side-by-side document,<br />and one-click approve / correct / escalate.
        </motion.p>
      </div>

      {/* ── Main panel ── */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.25 }}
        style={{
          flex: 1, minHeight: 0, marginTop: 22,
          backgroundColor: "#FFFFFF",
          border: "1px solid #E8E5DE",
          borderRadius: 14,
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
        }}
      >
        {/* Title bar */}
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "11px 20px",
          borderBottom: "1px solid #EDE9E2",
          flexShrink: 0,
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ display: "flex", gap: 6 }}>
              <div style={{ width: 10, height: 10, borderRadius: "50%", backgroundColor: "#FF5F57" }} />
              <div style={{ width: 10, height: 10, borderRadius: "50%", backgroundColor: "#FFBD2E" }} />
              <div style={{ width: 10, height: 10, borderRadius: "50%", backgroundColor: "#28CA41" }} />
            </div>
            <span style={{ fontSize: 11, fontFamily: "JetBrains Mono, monospace", letterSpacing: "0.12em", color: "#9A9690", textTransform: "uppercase" }}>
              Capture Studio · Review Queue
            </span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6, backgroundColor: "#FEF3E8", border: "1px solid #F0C880", borderRadius: 20, padding: "4px 12px" }}>
              <span style={{ width: 6, height: 6, borderRadius: "50%", backgroundColor: "#E8A020", display: "inline-block" }} />
              <span style={{ fontSize: 11, fontFamily: "JetBrains Mono, monospace", letterSpacing: "0.10em", color: "#C07820", textTransform: "uppercase" }}>
                7 Needs Review
              </span>
            </div>
            <span style={{ fontSize: 12, fontFamily: "JetBrains Mono, monospace", color: "#9A9690", letterSpacing: "0.04em" }}>
              Avg time / case · 1m 12s
            </span>
          </div>
        </div>

        {/* Three-column body */}
        <div style={{ flex: 1, minHeight: 0, display: "flex" }}>

          {/* ── Left: queue ── */}
          <div style={{ flex: "0 0 22%", borderRight: "1px solid #EDE9E2", display: "flex", flexDirection: "column" }}>
            {queueItems.map((item, i) => {
              const isActive = activeItem === i;
              return (
                <motion.div
                  key={item.id}
                  onClick={() => setActiveItem(i)}
                  whileHover={{ backgroundColor: isActive ? "#EDE9E2" : "#F9F8F5" }}
                  style={{
                    display: "flex", alignItems: "center", gap: 10,
                    padding: "13px 16px 13px 20px",
                    borderBottom: "1px solid #EDE9E2",
                    backgroundColor: isActive ? "#F5F2EB" : "#FFFFFF",
                    cursor: "pointer",
                    position: "relative",
                    transition: "background-color 0.15s",
                  }}
                >
                  {isActive && (
                    <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 3, backgroundColor: "#4CAF72", borderRadius: "0 2px 2px 0" }} />
                  )}
                  <div style={{
                    width: 30, height: 36, borderRadius: 4, flexShrink: 0,
                    backgroundColor: isActive ? "#1A1A1A" : "#EDE9E2",
                    border: isActive ? "none" : "1px solid #DEDAD2",
                  }} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 15, fontWeight: 600, color: "#0A1F0F", marginBottom: 3 }}>
                      Application #{item.id}
                    </div>
                    <div style={{ fontSize: 11, fontFamily: "JetBrains Mono, monospace", color: "#9A9690", letterSpacing: "0.02em", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                      {item.type} · {item.flag}
                    </div>
                  </div>
                  <span style={{ fontSize: 15, fontFamily: "JetBrains Mono, monospace", color: "#E87456", fontWeight: 600, flexShrink: 0 }}>
                    {item.pct}%
                  </span>
                </motion.div>
              );
            })}
          </div>

          {/* ── Middle: document preview ── */}
          <div style={{ flex: 1, borderRight: "1px solid #EDE9E2", display: "flex", flexDirection: "column" }}>
            {/* Preview header */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 20px", borderBottom: "1px solid #EDE9E2", flexShrink: 0 }}>
              <span style={{ fontSize: 11, fontFamily: "JetBrains Mono, monospace", letterSpacing: "0.12em", color: "#9A9690", textTransform: "uppercase" }}>
                Document Preview
              </span>
              <div style={{ display: "flex", gap: 6 }}>
                <ZoomBtn label="−" />
                <ZoomBtn label="+" />
                <ZoomBtn label="↻" />
              </div>
            </div>

            {/* Document content */}
            <div style={{ flex: 1, padding: "22px 28px", backgroundColor: "#FAFAF8", overflowY: "auto" }}>
              <div style={{ height: 26, backgroundColor: "#1A1A1A", borderRadius: 3, marginBottom: 14 }} />
              <div style={{ height: 7, backgroundColor: "#E0DCD4", borderRadius: 2, width: "84%", marginBottom: 7 }} />
              <div style={{ height: 7, backgroundColor: "#E0DCD4", borderRadius: 2, width: "66%", marginBottom: 22 }} />

              {/* Table */}
              <div style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 12 }}>
                <div style={{ display: "grid", gridTemplateColumns: "72px 1fr 1fr 1fr", borderBottom: "1px solid #DEDAD2", paddingBottom: 8, marginBottom: 2 }}>
                  {["DATE", "DEBIT", "CREDIT", "BAL"].map((h, i) => (
                    <span key={h} style={{ fontSize: 10, letterSpacing: "0.09em", color: "#9A9690", textAlign: i === 0 ? "left" : "right" }}>{h}</span>
                  ))}
                </div>
                {tableRows.map((row, i) => (
                  <div key={i} style={{
                    display: "grid", gridTemplateColumns: "72px 1fr 1fr 1fr",
                    padding: "9px 0",
                    backgroundColor: row.flagged ? "#FEF8E6" : "transparent",
                    borderBottom: "1px solid #F0EDE6",
                    marginLeft: row.flagged ? -4 : 0,
                    paddingLeft: row.flagged ? 4 : 0,
                    borderRadius: row.flagged ? 4 : 0,
                  }}>
                    <span style={{ color: "#3A3530" }}>{row.date}</span>
                    <span style={{ textAlign: "right", color: "#3A3530" }}>{row.debit}</span>
                    <span style={{ textAlign: "right", color: row.flagged ? "#B07010" : "#3A3530", fontWeight: row.flagged ? 600 : 400 }}>{row.credit}</span>
                    <span style={{ textAlign: "right", color: "#3A3530" }}>{row.bal}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ── Right: review panel ── */}
          <div style={{ flex: "0 0 28%", display: "flex", flexDirection: "column", padding: "16px 18px", gap: 14 }}>

            {/* Warning */}
            <div style={{
              backgroundColor: "#FEF8E6", border: "1px solid #F0D870",
              borderRadius: 8, padding: "11px 14px",
              display: "flex", alignItems: "flex-start", gap: 10, flexShrink: 0,
            }}>
              <span style={{ fontSize: 15, color: "#C07820", flexShrink: 0, lineHeight: 1.2 }}>⚠</span>
              <span style={{ fontSize: 15, color: "#7A5000", lineHeight: 1.45 }}>
                Low confidence on row 2 — split deposit pattern
              </span>
            </div>

            {/* Extracted fields */}
            <div style={{ flex: 1, display: "flex", flexDirection: "column", minHeight: 0 }}>
              <div style={{ fontSize: 11, fontFamily: "JetBrains Mono, monospace", letterSpacing: "0.12em", color: "#9A9690", textTransform: "uppercase", marginBottom: 10, flexShrink: 0 }}>
                Extracted · Confirm
              </div>

              {extractedFields.map((field, i) => (
                <div key={i} style={{
                  display: "flex", justifyContent: "space-between", alignItems: "center",
                  padding: "9px 8px",
                  backgroundColor: field.flagged ? "#FEF8E6" : "transparent",
                  borderRadius: field.flagged ? 6 : 0,
                  borderBottom: i < extractedFields.length - 1 ? "1px solid #F0EDE6" : "none",
                }}>
                  <span style={{ fontSize: 15, color: "#9A9690" }}>{field.label}</span>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ fontSize: 15, fontFamily: "JetBrains Mono, monospace", color: "#0A1F0F" }}>{field.value}</span>
                    <span style={{ fontSize: 11, fontFamily: "JetBrains Mono, monospace", color: field.conf >= 95 ? "#4CAF72" : "#E87456", fontWeight: 600 }}>
                      {field.conf}%
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Action buttons */}
            <div style={{ display: "flex", gap: 8, flexShrink: 0 }}>
              <button
                onMouseEnter={() => setApproveH(true)}
                onMouseLeave={() => setApproveH(false)}
                style={{
                  flex: 1, padding: "11px 0",
                  backgroundColor: approveH ? "#2D5A38" : "#1C3A24",
                  color: "#F5F2EB",
                  border: "none", borderRadius: 8, cursor: "pointer",
                  fontSize: 15, fontWeight: 600,
                  transition: "background-color 0.15s",
                }}
              >
                Approve
              </button>
              <button
                onMouseEnter={() => setCorrectH(true)}
                onMouseLeave={() => setCorrectH(false)}
                style={{
                  flex: 1, padding: "11px 0",
                  backgroundColor: correctH ? "#F5F2EB" : "#FFFFFF",
                  color: "#3A3530",
                  border: "1px solid #DEDAD2", borderRadius: 8, cursor: "pointer",
                  fontSize: 15, fontWeight: 500,
                  transition: "background-color 0.15s",
                }}
              >
                Correct
              </button>
              <button
                onMouseEnter={() => setEscalateH(true)}
                onMouseLeave={() => setEscalateH(false)}
                style={{
                  flex: 1, padding: "11px 0",
                  backgroundColor: escalateH ? "#F5F2EB" : "#FFFFFF",
                  color: "#3A3530",
                  border: "1px solid #DEDAD2", borderRadius: 8, cursor: "pointer",
                  fontSize: 15, fontWeight: 500,
                  transition: "background-color 0.15s",
                }}
              >
                Escalate
              </button>
            </div>
          </div>

        </div>
      </motion.div>
    </div>
  );
}
