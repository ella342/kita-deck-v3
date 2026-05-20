"use client";
import { useState, useRef } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

type DocType = "payslip" | "bank_statement" | "government_id";
type StepState = "idle" | "active" | "complete";
type DemoState = "idle" | "running" | "complete";

const DOC_LABELS: Record<DocType, string> = {
  payslip:        "Payslip",
  bank_statement: "Bank Statement",
  government_id:  "Government ID",
};

const MOCK_DATA: Record<DocType, Record<string, string | boolean | number>> = {
  payslip: {
    employer:       "Jollibee Foods Corp",
    monthly_income: "₱42,500",
    net_pay:        "₱36,200",
    pay_period:     "April 2026",
    fraud_flag:     false,
  },
  bank_statement: {
    bank:                  "BDO Unibank",
    avg_monthly_balance:   "₱58,300",
    transactions_flagged:  0,
    cashflow_score:        "Stable",
    period:                "Jan–Apr 2026",
  },
  government_id: {
    id_type:   "PhilSys ID",
    name:      "Maria Santos",
    dob:       "1991-03-14",
    id_number: "****-****-3821",
    verified:  true,
  },
};

const STEPS = [
  { key: "ingest",     label: "Ingest",     desc: "Reading document structure"    },
  { key: "understand", label: "Understand",  desc: "Parsing fields & context"      },
  { key: "output",     label: "Output",      desc: "Generating structured result"  },
];

export default function Slide17LiveDemo() {
  const [docType,    setDocType]    = useState<DocType>("payslip");
  const [demoState,  setDemoState]  = useState<DemoState>("idle");
  const [stepStates, setStepStates] = useState<StepState[]>(["idle", "idle", "idle"]);
  const timeoutsRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  function clearTimeouts() {
    timeoutsRef.current.forEach(clearTimeout);
    timeoutsRef.current = [];
  }

  function runDemo() {
    clearTimeouts();
    setDemoState("running");
    setStepStates(["active", "idle", "idle"]);
    const t1 = setTimeout(() => setStepStates(["complete", "active",   "idle"    ]), 1500);
    const t2 = setTimeout(() => setStepStates(["complete", "complete", "active"  ]), 3000);
    const t3 = setTimeout(() => {
      setStepStates(["complete", "complete", "complete"]);
      setDemoState("complete");
    }, 4500);
    timeoutsRef.current = [t1, t2, t3];
  }

  function reset() {
    clearTimeouts();
    setDemoState("idle");
    setStepStates(["idle", "idle", "idle"]);
  }

  const resultEntries = Object.entries(MOCK_DATA[docType]);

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
          17 — Live Demo
        </span>
      </div>

      {/* Eyebrow */}
      <div style={{ marginTop: 20, display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}>
        <span style={{ width: 6, height: 6, borderRadius: "50%", backgroundColor: "#4CAF72", display: "inline-block", flexShrink: 0 }} />
        <span style={{
          fontSize: 14, fontFamily: "JetBrains Mono, monospace",
          letterSpacing: "0.14em", color: "#4CAF72", textTransform: "uppercase",
        }}>
          Interactive Demo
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
          Try it yourself.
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
          Choose a document type and watch Kita<br />
          extract structured data in seconds.
        </motion.p>
      </div>

      {/* Demo area */}
      <div style={{ display: "flex", gap: 16, marginTop: 32, flex: 1, minHeight: 0 }}>

        {/* ── Left: controls (white card) ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.25 }}
          style={{
            flex: "0 0 36%",
            backgroundColor: "#FFFFFF",
            border: "1px solid #E8E5DE",
            borderRadius: 14,
            padding: "24px 24px 28px",
            display: "flex", flexDirection: "column",
          }}
        >
          {/* Doc type label */}
          <p style={{
            fontSize: 11, fontFamily: "JetBrains Mono, monospace",
            letterSpacing: "0.14em", color: "#9A9690",
            textTransform: "uppercase", marginBottom: 10, flexShrink: 0,
          }}>
            Document Type
          </p>

          {/* Selector buttons */}
          <div style={{ display: "flex", flexDirection: "column", gap: 7, marginBottom: 18, flexShrink: 0 }}>
            {(Object.keys(DOC_LABELS) as DocType[]).map((key) => (
              <button
                key={key}
                onClick={(e) => {
                  e.stopPropagation();
                  if (demoState === "running") return;
                  setDocType(key);
                  if (demoState === "complete") reset();
                }}
                style={{
                  textAlign: "left", padding: "10px 14px",
                  borderRadius: 8,
                  border: `1px solid ${docType === key ? "#0A1F0F" : "#E8E5DE"}`,
                  backgroundColor: docType === key ? "#0A1F0F" : "transparent",
                  color: docType === key ? "#F5F2EB" : "#6A6560",
                  fontFamily: "JetBrains Mono, monospace",
                  fontSize: 13, letterSpacing: "0.04em",
                  cursor: demoState === "running" ? "default" : "pointer",
                  transition: "all 0.15s",
                }}
              >
                {DOC_LABELS[key]}
              </button>
            ))}
          </div>

          {/* Action button */}
          {demoState !== "complete" ? (
            <button
              onClick={(e) => { e.stopPropagation(); if (demoState !== "running") runDemo(); }}
              disabled={demoState === "running"}
              style={{
                width: "100%", padding: "12px 0",
                borderRadius: 8, border: "none",
                backgroundColor: demoState === "running" ? "#B8E8C8" : "#4CAF72",
                color: "#0A1F0F",
                fontFamily: "JetBrains Mono, monospace",
                fontSize: 13, fontWeight: 700,
                letterSpacing: "0.08em", textTransform: "uppercase",
                cursor: demoState === "running" ? "default" : "pointer",
                transition: "background-color 0.2s",
                marginBottom: 20, flexShrink: 0,
              }}
            >
              {demoState === "running" ? "Running…" : "Run Kita"}
            </button>
          ) : (
            <button
              onClick={(e) => { e.stopPropagation(); reset(); }}
              style={{
                width: "100%", padding: "12px 0",
                borderRadius: 8, border: "1px solid #E8E5DE",
                backgroundColor: "transparent", color: "#0A1F0F",
                fontFamily: "JetBrains Mono, monospace",
                fontSize: 13, letterSpacing: "0.08em", textTransform: "uppercase",
                cursor: "pointer", transition: "background-color 0.15s",
                marginBottom: 20, flexShrink: 0,
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#F5F2EB")}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
            >
              Try Another Document
            </button>
          )}

          {/* Steps */}
          <div style={{ flex: 1 }}>
            {STEPS.map((step, i) => {
              const state = stepStates[i];
              return (
                <div
                  key={step.key}
                  style={{
                    display: "flex", alignItems: "center", gap: 12,
                    padding: "11px 0",
                    borderTop: "1px solid #F0EDE6",
                    borderBottom: i === STEPS.length - 1 ? "1px solid #F0EDE6" : "none",
                  }}
                >
                  <div style={{
                    width: 22, height: 22, borderRadius: "50%", flexShrink: 0,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    border: `1px solid ${state !== "idle" ? "#4CAF72" : "#DEDAD2"}`,
                    backgroundColor: state === "complete" ? "#4CAF72" : "transparent",
                    transition: "all 0.3s",
                    animation: state === "active" ? "kita-pulse 1.1s ease-in-out infinite" : "none",
                  }}>
                    {state === "complete" && (
                      <svg width="11" height="11" viewBox="0 0 12 12" fill="none">
                        <path d="M2.5 6l2.8 2.8 4.2-4.6" stroke="#0A1F0F" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                    {state === "active" && (
                      <div style={{ width: 7, height: 7, borderRadius: "50%", backgroundColor: "#4CAF72" }} />
                    )}
                  </div>

                  <div style={{ flex: 1 }}>
                    <p style={{
                      fontFamily: "JetBrains Mono, monospace",
                      fontSize: 13, fontWeight: 700, letterSpacing: "0.04em",
                      color: state === "idle" ? "#C8C4BE" : "#0A1F0F",
                      margin: 0, transition: "color 0.3s",
                    }}>
                      {step.label}
                    </p>
                    <p style={{
                      fontFamily: "JetBrains Mono, monospace",
                      fontSize: 11, letterSpacing: "0.03em",
                      color: "#B8B4AE", margin: "2px 0 0",
                    }}>
                      {step.desc}
                    </p>
                  </div>

                  <span style={{
                    fontFamily: "JetBrains Mono, monospace",
                    fontSize: 11, color: "#DEDAD2", letterSpacing: "0.06em",
                  }}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* ── Right: output panel (dark card) ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.33 }}
          style={{
            flex: 1,
            backgroundColor: "#0D1A10",
            borderRadius: 14,
            display: "flex", alignItems: "center", justifyContent: "center",
            position: "relative", overflow: "hidden",
            padding: 32,
          }}
        >
          {/* Grid texture */}
          <div style={{
            position: "absolute", inset: 0, pointerEvents: "none",
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)
            `,
            backgroundSize: "32px 32px",
          }} />

          {/* Idle */}
          {demoState === "idle" && (
            <div style={{ textAlign: "center", position: "relative", zIndex: 1 }}>
              <p style={{
                fontSize: 11, fontFamily: "JetBrains Mono, monospace",
                letterSpacing: "0.14em", color: "#2D5A38",
                textTransform: "uppercase", marginBottom: 12,
              }}>
                Awaiting input
              </p>
              <p style={{ fontSize: 22, color: "#3A6A44", lineHeight: 1.5, letterSpacing: "-0.01em" }}>
                Select a document type<br />and run the pipeline.
              </p>
            </div>
          )}

          {/* Running */}
          {demoState === "running" && (
            <div style={{ textAlign: "center", position: "relative", zIndex: 1 }}>
              <p style={{
                fontSize: 11, fontFamily: "JetBrains Mono, monospace",
                letterSpacing: "0.14em", color: "#4CAF72",
                textTransform: "uppercase", marginBottom: 12,
              }}>
                Processing
              </p>
              <p style={{ fontSize: 26, color: "#8AC99A", lineHeight: 1.3, letterSpacing: "-0.01em" }}>
                Reading {DOC_LABELS[docType]}…
              </p>
            </div>
          )}

          {/* Complete — JSON result */}
          {demoState === "complete" && (
            <div style={{ width: "100%", maxWidth: 500, position: "relative", zIndex: 1 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
                <span style={{ width: 5, height: 5, borderRadius: "50%", backgroundColor: "#4CAF72", display: "inline-block", flexShrink: 0 }} />
                <span style={{
                  fontSize: 10, fontFamily: "JetBrains Mono, monospace",
                  letterSpacing: "0.16em", color: "#4CAF72", textTransform: "uppercase",
                }}>
                  Extraction complete
                </span>
              </div>

              <div style={{ border: "1px solid #1C3A24", borderRadius: 10, overflow: "hidden" }}>
                {/* Bar */}
                <div style={{
                  backgroundColor: "#0A1A0C", padding: "10px 18px",
                  borderBottom: "1px solid #1C3A24",
                  display: "flex", justifyContent: "space-between", alignItems: "center",
                }}>
                  <span style={{
                    fontSize: 10, fontFamily: "JetBrains Mono, monospace",
                    letterSpacing: "0.14em", color: "#4CAF72", textTransform: "uppercase",
                  }}>
                    kita.capture.output
                  </span>
                  <span style={{ fontSize: 10, fontFamily: "JetBrains Mono, monospace", color: "#2D5A38", letterSpacing: "0.06em" }}>
                    {docType}.json
                  </span>
                </div>

                {/* JSON body */}
                <div style={{ padding: "18px 22px", backgroundColor: "#0C1F12" }}>
                  <p style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 13, color: "#2D5A38", marginBottom: 4 }}>{"{"}</p>
                  {resultEntries.map(([k, v], i) => (
                    <p key={k} style={{
                      fontFamily: "JetBrains Mono, monospace", fontSize: 13,
                      paddingLeft: 20, lineHeight: 1.6,
                      marginBottom: i < resultEntries.length - 1 ? 4 : 2,
                    }}>
                      <span style={{ color: "#4CAF72" }}>&quot;{k}&quot;</span>
                      <span style={{ color: "#2D5A38" }}>: </span>
                      <span style={{ color: typeof v === "boolean" ? "#6EC48A" : typeof v === "number" ? "#8AC99A" : "#F5F2EB" }}>
                        {typeof v === "string" ? `"${v}"` : String(v)}
                      </span>
                      {i < resultEntries.length - 1 && <span style={{ color: "#2D5A38" }}>,</span>}
                    </p>
                  ))}
                  <p style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 13, color: "#2D5A38", marginTop: 4 }}>{"}"}</p>
                </div>

                {/* Footer */}
                <div style={{
                  backgroundColor: "#0A1A0C", padding: "9px 18px",
                  borderTop: "1px solid #1C3A24",
                  display: "flex", justifyContent: "space-between",
                }}>
                  <span style={{ fontSize: 10, fontFamily: "JetBrains Mono, monospace", color: "#2D5A38", letterSpacing: "0.08em", textTransform: "uppercase" }}>
                    confidence: 99.2%
                  </span>
                  <span style={{ fontSize: 10, fontFamily: "JetBrains Mono, monospace", color: "#2D5A38", letterSpacing: "0.08em", textTransform: "uppercase" }}>
                    4.3s · kita capture v2
                  </span>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </div>

      <style>{`
        @keyframes kita-pulse {
          0%   { box-shadow: 0 0 0 0   rgba(76,175,114,0.5); }
          70%  { box-shadow: 0 0 0 8px rgba(76,175,114,0);   }
          100% { box-shadow: 0 0 0 0   rgba(76,175,114,0);   }
        }
      `}</style>
    </div>
  );
}
