"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

type DocId = "bank" | "payslip" | "invoice";
type TabId = "extract" | "fraud" | "credit";

/* ── Document list ── */
const DOC_LIST: { id: DocId | null; name: string; sub: string; status: "done" | "extracting" | "error" | "queued" }[] = [
  { id: "bank",    name: "BPI Bank Statement · Jan", sub: "Bank statement · 38s · 2.3 MB",  status: "done"       },
  { id: "payslip", name: "Payslip · Jan 2024",        sub: "Payslip · 25s · 218 KB",          status: "done"       },
  { id: "invoice", name: "Sales Invoice #INV-0492",  sub: "Sales invoice · 14s · 124 KB",    status: "done"       },
  { id: null,      name: "SSS Contributions · 2025", sub: "Government form · extracting…",   status: "extracting" },
  { id: null,      name: "CoE_scan.jpg",             sub: "Couldn't parse · Tap to retry",   status: "error"      },
];
const STATUS_COLOR: Record<string, string> = {
  done: "#4CAF72", extracting: "#F59E0B", error: "#EF4444", queued: "#C8C4BE",
};

/* ── Extract data ── */
const EXTRACT: Record<DocId, {
  title: string; subtitle: string; time: string; steps: string[];
  signalsLabel: string;
  signals: { label: string; value: string }[];
  fields:  { key: string; value: string }[];
}> = {
  bank: {
    title: "BPI Bank Statement · Jan 2026",
    subtitle: "Bank statement · BPI · Account ···· 4928 · Feb 1 – Apr 30, 2026",
    time: "Extracted in 38s", steps: ["Parse", "Extract", "Signals", "Validate"],
    signalsLabel: "Signals",
    signals: [
      { label: "Avg monthly inflow",  value: "₱348,200" },
      { label: "Avg ending balance",  value: "₱82,914"  },
      { label: "Bounced",             value: "2"         },
      { label: "Transactions",        value: "418"       },
    ],
    fields: [
      { key: "Account holder",   value: "Joaquin Santos Reyes"          },
      { key: "Bank",             value: "Bank of the Philippine Islands" },
      { key: "Account number",   value: "···· ···· ···· 4928"           },
      { key: "Statement period", value: "Feb 1 – Apr 30, 2026 · 3 mo"  },
      { key: "Opening balance",  value: "₱24,118.50"                    },
      { key: "Closing balance",  value: "₱214,887.16"                   },
    ],
  },
  payslip: {
    title: "Payslip · Jan 2024 · 2nd half",
    subtitle: "Payslip · G4S Risk Management Colombia S.A · Pay period Jan 16–31, 2024",
    time: "Extracted in 25s", steps: ["Parse", "Extract", "Signals", "Validate"],
    signalsLabel: "Signals",
    signals: [
      { label: "Gross pay",     value: "$1,460,634" },
      { label: "Net pay",       value: "$1,158,820" },
      { label: "Deductions",    value: "$301,814"   },
      { label: "Pay frequency", value: "Bi-monthly" },
    ],
    fields: [
      { key: "Employee",        value: "MARRIAGA TORRES GENER ESTEBAN"    },
      { key: "Document number", value: "1066732926 · CC"                  },
      { key: "Employer",        value: "G4S Risk Management Colombia S.A" },
      { key: "Position",        value: "Supervisor · 94000-5"             },
      { key: "Pay period",      value: "Jan 16–31, 2024 · 2nd half"      },
      { key: "Cost center",     value: "VIG. EMBAJADA BOGOTA"            },
    ],
  },
  invoice: {
    title: "Sales Invoice #INV-0492",
    subtitle: "Sales invoice · Globe Telecom Inc. · Issued Mar 28, 2026",
    time: "Extracted in 14s", steps: ["Parse", "Extract", "Totals", "Validate"],
    signalsLabel: "Invoice summary",
    signals: [
      { label: "Subtotal",  value: "₱46,800" },
      { label: "VAT (12%)", value: "₱5,616"  },
      { label: "Discount",  value: "−₱2,000" },
      { label: "Total due", value: "₱50,416" },
    ],
    fields: [
      { key: "Vendor",         value: "Globe Telecom Inc."        },
      { key: "Vendor TIN",     value: "000-101-528-000"           },
      { key: "Buyer",          value: "Gutierrez Catering LLC"    },
      { key: "Invoice number", value: "INV-0492"                  },
      { key: "Issue · Due",    value: "Mar 28 → Apr 27 · Net 30" },
      { key: "Total due",      value: "₱50,416 incl. VAT"        },
    ],
  },
};

/* ── Fraud check data ── */
type AnalysisRow = { label: string; value: string; flagged?: boolean };
const FRAUD: Record<DocId, {
  title: string; subtitle: string; time: string;
  score: number; verdict: string;
  docAnalysis: AnalysisRow[]; contentValidation: AnalysisRow[];
}> = {
  bank: {
    title: "BPI Bank Statement · Jan 2026",
    subtitle: "28 integrity checks · 14 content validations",
    time: "Verified in 12s", score: 87,
    verdict: "Likely genuine. Minor font-spacing variance on p.3 worth a glance — otherwise file metadata, layout, and content are consistent.",
    docAnalysis: [
      { label: "File structure",   value: "Clean PDF · linearized · no encryption" },
      { label: "Timestamps",       value: "Created Apr 30 · no backdating"         },
      { label: "Editing software", value: "Produced by Skia/PDF"                   },
      { label: "Font consistency", value: "Minor spacing variance on p.3 row 14", flagged: true },
      { label: "Layout",           value: "Matches known BPI template"             },
      { label: "Template match",   value: "97% similarity to BPI 3-mo v2024"      },
    ],
    contentValidation: [
      { label: "Running balance arithmetic", value: "418 / 418 reconcile"                           },
      { label: "Date sequence",              value: "Chronological · no gaps"                        },
      { label: "Counterparty diversity",     value: "84% concentration on one source", flagged: true },
      { label: "Suspicious accounts",        value: "No AML watchlist hits"                          },
    ],
  },
  payslip: {
    title: "Payslip · Jan 2024 · 2nd half",
    subtitle: "24 integrity checks · 11 content validations",
    time: "Verified in 9s", score: 94,
    verdict: "Document appears genuine. SAP NetWeaver metadata is consistent with the issuing system. All payroll figures reconcile against declared compensation.",
    docAnalysis: [
      { label: "File structure",   value: "Structured PDF · no anomalies"            },
      { label: "Timestamps",       value: "Created Feb 2, 2024 · within pay period"  },
      { label: "Editing software", value: "Produced by SAP NetWeaver 7.40"           },
      { label: "Font consistency", value: "Consistent throughout"                    },
      { label: "Layout",           value: "Matches G4S Colombia payslip template"    },
      { label: "Template match",   value: "99% similarity to G4S HR template v3"    },
    ],
    contentValidation: [
      { label: "Payroll arithmetic",  value: "Gross − Deductions = Net · reconciles"      },
      { label: "Tax calculation",     value: "Consistent with CO withholding schedule"    },
      { label: "Pay period",          value: "Jan 16–31 · no overlap with prior period"   },
      { label: "Employer registry",   value: "G4S Colombia NIT validated"                 },
    ],
  },
  invoice: {
    title: "Sales Invoice #INV-0492",
    subtitle: "18 integrity checks · 9 content validations",
    time: "Verified in 7s", score: 99,
    verdict: "No anomalies detected. Globe Billing System metadata is authentic. VAT computation and invoice sequence are consistent with issuer records.",
    docAnalysis: [
      { label: "File structure",   value: "Clean PDF · 1 page · no redactions"          },
      { label: "Timestamps",       value: "Issued Mar 28, 2026 · within billing cycle"   },
      { label: "Editing software", value: "Globe Billing System v8.1"                    },
      { label: "Font consistency", value: "Consistent throughout"                         },
      { label: "Layout",           value: "Matches Globe Telecom invoice template"        },
      { label: "Template match",   value: "100% match to Globe v8 template"              },
    ],
    contentValidation: [
      { label: "VAT arithmetic",   value: "₱46,800 × 12% = ₱5,616 · correct" },
      { label: "Invoice sequence", value: "INV-0492 in known series"           },
      { label: "Seller TIN",       value: "000-101-528-000 · BIR verified"    },
      { label: "Buyer match",      value: "Gutierrez Catering LLC · verified"  },
    ],
  },
};

/* ── Credit assessment data ── */
const g = "g", o = "o", x = "x";
const CREDIT: Record<DocId, {
  title: string; subtitle: string; time: string;
  score: number; scoreLabel: string;
  metrics: { label: string; value: string; sub: string; flagged?: boolean }[];
  accounts: { name: string; acct: string; balance: string; status: string; dpd: number | string; flagged?: boolean }[];
  paymentRows: { label: string; bars: string[]; pct: string }[];
  dateRange: [string, string];
}> = {
  bank: {
    title: "Joaquin Santos Reyes — CIC Credit Report",
    subtitle: "Credit report · CIC · Pulled Apr 12, 2026 · 11 accounts",
    time: "Assessed in 22s", score: 724, scoreLabel: "Good",
    metrics: [
      { label: "Total accounts",   value: "11",  sub: "7 active · 4 closed"        },
      { label: "Failure to repay", value: "0",   sub: "No defaults · No write-offs" },
      { label: "Overdue periods",  value: "3",   sub: "₱2,840 past due · 30 DPD", flagged: true },
    ],
    accounts: [
      { name: "BPI Family Savings · Home loan", acct: "···· 9831 · Opened May 2021", balance: "₱1,840,200", status: "Active",  dpd: 0    },
      { name: "BDO Unibank · Credit card",      acct: "···· 4621 · Opened Jul 2022", balance: "₱48,920",    status: "30 DPD", dpd: 30, flagged: true },
      { name: "Toyota Financial · Auto loan",   acct: "···· 0117 · Opened Feb 2024", balance: "₱420,400",   status: "Active",  dpd: 0    },
      { name: "Metrobank · Credit card",        acct: "···· 7755 · Opened Nov 2020", balance: "₱6,210",     status: "Active",  dpd: 0    },
      { name: "Security Bank · Personal loan",  acct: "···· 2204 · Closed Aug 2024", balance: "₱0",         status: "Closed",  dpd: "—"  },
    ],
    paymentRows: [
      { label: "BPI Family Savings · Home", bars: Array(24).fill(g), pct: "100%" },
      { label: "BDO Unibank · CC",          bars: [g,g,g,g,g,g,g,g,g,g,o,g,g,g,g,o,g,g,g,g,o,g,g,g], pct: "88%" },
      { label: "Toyota Financial · Auto",   bars: [x,x,x,x,x,x,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g], pct: "100%" },
      { label: "Metrobank · CC",            bars: Array(24).fill(g), pct: "100%" },
    ],
    dateRange: ["Apr 2024", "Apr 2026"],
  },
  payslip: {
    title: "G.E. Marriaga Torres — Datacrédito Report",
    subtitle: "Credit report · Datacrédito · Pulled Feb 5, 2024 · 4 accounts",
    time: "Assessed in 18s", score: 748, scoreLabel: "Good",
    metrics: [
      { label: "Total accounts",   value: "4", sub: "3 active · 1 closed"          },
      { label: "Failure to repay", value: "0", sub: "No defaults · No write-offs"  },
      { label: "Overdue periods",  value: "0", sub: "All payments current"          },
    ],
    accounts: [
      { name: "Bancolombia · Home loan",   acct: "···· 3821 · Opened Mar 2019", balance: "COP 142M",   status: "Active", dpd: 0   },
      { name: "Davivienda · Credit card",  acct: "···· 5510 · Opened Jan 2021", balance: "COP 1.24M",  status: "Active", dpd: 0   },
      { name: "Falabella · Retail credit", acct: "···· 0094 · Opened Jun 2022", balance: "COP 380K",   status: "Active", dpd: 0   },
      { name: "Finandina · Personal loan", acct: "···· 7732 · Closed Dec 2023", balance: "COP 0",      status: "Closed", dpd: "—" },
    ],
    paymentRows: [
      { label: "Bancolombia · Home", bars: Array(24).fill(g), pct: "100%" },
      { label: "Davivienda · CC",    bars: Array(24).fill(g), pct: "100%" },
      { label: "Falabella · Retail", bars: [...Array(9).fill(x), ...Array(15).fill(g)], pct: "100%" },
    ],
    dateRange: ["Feb 2022", "Feb 2024"],
  },
  invoice: {
    title: "Gutierrez Catering LLC — Business Credit",
    subtitle: "Business credit · Philippine SEC · 3 trade lines · assessed",
    time: "Assessed in 15s", score: 692, scoreLabel: "Good",
    metrics: [
      { label: "Trade lines",        value: "3",   sub: "3 active · 0 closed"          },
      { label: "Late payments",      value: "0",   sub: "No delinquencies on record"    },
      { label: "Credit utilization", value: "18%", sub: "₱432K of ₱2.4M limit"         },
    ],
    accounts: [
      { name: "Metrobank · Business LOC", acct: "···· 5580 · Opened Jan 2023", balance: "₱380,000", status: "Active", dpd: 0   },
      { name: "BDO · Trade credit",       acct: "···· 2214 · Opened Mar 2022", balance: "₱52,000",  status: "Active", dpd: 0   },
      { name: "Globe Telecom · Trade",    acct: "NET-30 · Opened Jun 2024",   balance: "₱50,416",  status: "Active", dpd: 0   },
    ],
    paymentRows: [
      { label: "Metrobank · Business LOC", bars: [...Array(9).fill(x),  ...Array(15).fill(g)], pct: "100%" },
      { label: "BDO · Trade credit",       bars: [...Array(12).fill(x), ...Array(12).fill(g)], pct: "100%" },
      { label: "Globe Telecom · Trade",    bars: [...Array(18).fill(x), ...Array(6).fill(g)],  pct: "100%" },
    ],
    dateRange: ["Mar 2024", "Mar 2026"],
  },
};

/* ── Shared UI primitives ── */
const NAV_ITEMS = ["Capture", "Results", "History", "Batch", "API"];
const RESULT_TABS: { id: TabId; label: string }[] = [
  { id: "extract", label: "Extract"           },
  { id: "fraud",   label: "Fraud Check"       },
  { id: "credit",  label: "Credit Assessment" },
];
const BAR_COLOR: Record<string, string> = { g: "#4CAF72", o: "#F59E0B", x: "#E8E5DE" };
const EXPORT_OPTIONS = [
  { label: "Excel (.xlsx)", desc: "Structured fields + metadata" },
  { label: "CSV",           desc: "Raw field values · UTF-8"    },
  { label: "JSON",          desc: "Full structured response"     },
  { label: "PDF Report",    desc: "Formatted 1-page summary"    },
  { label: "Webhook push",  desc: "POST to configured endpoint"  },
];

function SectionHeader({ title }: { title: string }) {
  return <p style={{ fontSize: 13, fontWeight: 700, color: "#0A1F0F", margin: "0 0 12px", letterSpacing: "-0.01em" }}>{title}</p>;
}
function ResultHeader({ title, subtitle, time }: { title: string; subtitle: string; time: string }) {
  return (
    <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 6 }}>
      <div>
        <h2 style={{ fontSize: 18, fontWeight: 700, color: "#0A1F0F", margin: 0, letterSpacing: "-0.02em" }}>{title}</h2>
        <p style={{ fontSize: 11, color: "#9A9690", margin: "4px 0 0", fontFamily: "JetBrains Mono, monospace", letterSpacing: "0.02em" }}>{subtitle}</p>
      </div>
      <span style={{ fontSize: 11, color: "#4CAF72", paddingTop: 3, display: "flex", alignItems: "center", gap: 5, fontFamily: "JetBrains Mono, monospace", letterSpacing: "0.02em", flexShrink: 0 }}>
        <span style={{ fontSize: 7 }}>●</span> {time}
      </span>
    </div>
  );
}
function Divider() {
  return <div style={{ height: 1, backgroundColor: "#F0EDE6", margin: "18px 0" }} />;
}

function ExportOption({ opt, last, onClose }: { opt: { label: string; desc: string }; last: boolean; onClose: () => void }) {
  const [hov, setHov] = useState(false);
  return (
    <div
      onClick={(e) => { e.stopPropagation(); onClose(); }}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        padding: "10px 14px",
        borderBottom: last ? "none" : "1px solid #F5F2EB",
        backgroundColor: hov ? "#FAFAF8" : "#FFFFFF",
        cursor: "pointer",
        transition: "background-color 0.1s",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <div>
        <p style={{ fontSize: 13, fontWeight: 500, color: "#0A1F0F", margin: 0 }}>{opt.label}</p>
        <p style={{ fontSize: 11, color: "#9A9690", margin: "2px 0 0", fontFamily: "JetBrains Mono, monospace" }}>{opt.desc}</p>
      </div>
      <span style={{ fontSize: 13, color: hov ? "#4CAF72" : "#E8E5DE", transition: "color 0.1s" }}>↓</span>
    </div>
  );
}

/* ── Main component ── */
export default function Slide17LiveDemo() {
  const [selected,   setSelected]   = useState<DocId>("bank");
  const [activeTab,  setActiveTab]  = useState<TabId>("extract");
  const [showHints,  setShowHints]  = useState(true);
  const [exportOpen, setExportOpen] = useState(false);
  const stop = (e: React.MouseEvent) => e.stopPropagation();

  useEffect(() => {
    const t = setTimeout(() => setShowHints(false), 4500);
    return () => clearTimeout(t);
  }, []);

  const ext    = EXTRACT[selected];
  const fraud  = FRAUD[selected];
  const credit = CREDIT[selected];

  return (
    <div className="relative w-full h-full flex flex-col" style={{ backgroundColor: "#F5F2EB", padding: "36px 48px 48px" }}>

      {/* Slide header */}
      <div className="flex items-start justify-between" style={{ flexShrink: 0 }}>
        <Image src="/kita-logo.png" alt="Kita" width={138} height={46} className="object-contain object-left" style={{ maxHeight: 46 }} />
        <span style={{ fontSize: 11, fontFamily: "JetBrains Mono, monospace", letterSpacing: "0.12em", color: "#9A9690", textTransform: "uppercase", paddingTop: 4 }}>
          17 — The Product
        </span>
      </div>

      {/* Eyebrow */}
      <div style={{ marginTop: 16, display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}>
        <span style={{ width: 6, height: 6, borderRadius: "50%", backgroundColor: "#4CAF72", display: "inline-block", flexShrink: 0 }} />
        <span style={{ fontSize: 14, fontFamily: "JetBrains Mono, monospace", letterSpacing: "0.14em", color: "#4CAF72", textTransform: "uppercase" }}>
          Kita Capture · Product Preview
        </span>
      </div>

      {/* Headline */}
      <motion.h1
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        style={{ fontSize: 64, fontWeight: 900, color: "#0A1F0F", letterSpacing: "-0.03em", lineHeight: 1.05, margin: "8px 0 0", flexShrink: 0 }}
      >
        A look inside Capture.
      </motion.h1>

      {/* ── Product window ── */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.2 }}
        onClick={stop}
        style={{ flex: 1, marginTop: 20, minHeight: 0, backgroundColor: "#FFFFFF", border: "1px solid #DDD9D2", borderRadius: 12, overflow: "hidden", display: "flex", flexDirection: "column", boxShadow: "0 2px 24px rgba(0,0,0,0.07)" }}
      >
        {/* App nav */}
        <div style={{ height: 44, flexShrink: 0, borderBottom: "1px solid #EDE9E2", display: "flex", alignItems: "center", padding: "0 16px" }}>
          <span style={{ fontWeight: 700, fontSize: 15, color: "#2D6A4F", letterSpacing: "-0.02em", marginRight: 24 }}>kita</span>
          {NAV_ITEMS.map((item) => (
            <div key={item} style={{ padding: "0 12px", height: "100%", display: "flex", alignItems: "center", fontSize: 13, color: item === "Results" ? "#0A1F0F" : "#9A9690", fontWeight: item === "Results" ? 600 : 400, borderBottom: item === "Results" ? "2px solid #0A1F0F" : "2px solid transparent", letterSpacing: "-0.01em", userSelect: "none", cursor: "default" }}>
              {item}
            </div>
          ))}
          <div style={{ flex: 1 }} />
          <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
            <div style={{ textAlign: "right" }}>
              <p style={{ fontSize: 12, fontWeight: 600, color: "#0A1F0F", margin: 0, lineHeight: 1.2 }}>Carmel Limcaoco</p>
              <p style={{ fontSize: 10, color: "#9A9690", margin: 0, lineHeight: 1.2 }}>Kita Technologies</p>
            </div>
            <div style={{ width: 28, height: 28, borderRadius: "50%", backgroundColor: "#2D6A4F", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ fontSize: 12, fontWeight: 700, color: "#FFFFFF" }}>C</span>
            </div>
          </div>
        </div>

        {/* Context bar — z-index so Export dropdown floats above content */}
        <div style={{ height: 48, flexShrink: 0, borderBottom: "1px solid #EDE9E2", display: "flex", alignItems: "center", padding: "0 20px", gap: 12, backgroundColor: "#FAFAF8", position: "relative", zIndex: 10 }}>
          <span style={{ fontSize: 14, fontWeight: 600, color: "#0A1F0F" }}>Joaquin Santos</span>
          <span style={{ fontSize: 12, color: "#9A9690" }}>4 of 5 done · 1 processing · started 9 minutes ago</span>
          <div style={{ flex: 1 }} />
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6, padding: "6px 13px", backgroundColor: "#0A1F0F", borderRadius: 6, cursor: "default", userSelect: "none" }}>
              <span style={{ fontSize: 11, color: "#FFFFFF", fontWeight: 600 }}>↻ Run cross-check</span>
            </div>

            {/* Export button + dropdown */}
            <div style={{ position: "relative" }}>
              <motion.div
                onClick={(e) => { e.stopPropagation(); setExportOpen((v) => !v); }}
                whileHover={{ backgroundColor: "#F0EDE6" }}
                style={{ display: "flex", alignItems: "center", gap: 5, padding: "6px 11px", border: `1px solid ${exportOpen ? "#C8C4BE" : "#DDD9D2"}`, borderRadius: 6, cursor: "pointer", userSelect: "none", backgroundColor: exportOpen ? "#F0EDE6" : "#FFFFFF", transition: "background-color 0.1s, border-color 0.1s", position: "relative" }}
              >
                <span style={{ fontSize: 11, color: "#3A3530", fontWeight: 500 }}>↓ Export</span>
                <motion.span
                  animate={{ rotate: exportOpen ? 180 : 0 }}
                  transition={{ duration: 0.18 }}
                  style={{ fontSize: 10, color: "#9A9690", display: "inline-block", lineHeight: 1 }}
                >
                  ∨
                </motion.span>

                {/* Green pulse badge — visible while hints are showing */}
                <AnimatePresence>
                  {showHints && !exportOpen && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.6 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.6 }}
                      transition={{ delay: 0.9, duration: 0.25 }}
                      style={{ position: "absolute", top: -7, right: -7, width: 14, height: 14, borderRadius: "50%", backgroundColor: "#4CAF72", display: "flex", alignItems: "center", justifyContent: "center", pointerEvents: "none" }}
                    >
                      <motion.span
                        animate={{ opacity: [1, 0.3, 1] }}
                        transition={{ duration: 1.1, repeat: Infinity }}
                        style={{ fontSize: 8, color: "#FFFFFF", fontWeight: 700, lineHeight: 1 }}
                      >
                        !
                      </motion.span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>

              {/* Dropdown */}
              <AnimatePresence>
                {exportOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -8, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6, scale: 0.97 }}
                    transition={{ duration: 0.14 }}
                    style={{ position: "absolute", top: "calc(100% + 6px)", right: 0, backgroundColor: "#FFFFFF", border: "1px solid #DDD9D2", borderRadius: 10, overflow: "hidden", zIndex: 50, minWidth: 252, boxShadow: "0 10px 36px rgba(0,0,0,0.13)" }}
                  >
                    <div style={{ padding: "10px 14px 8px", borderBottom: "1px solid #F0EDE6", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                      <span style={{ fontSize: 10, fontFamily: "JetBrains Mono, monospace", letterSpacing: "0.10em", textTransform: "uppercase", color: "#9A9690" }}>Export as</span>
                      <span style={{ fontSize: 10, color: "#C8C4BE", fontFamily: "JetBrains Mono, monospace" }}>5 formats available</span>
                    </div>
                    {EXPORT_OPTIONS.map((opt, i) => (
                      <ExportOption key={opt.label} opt={opt} last={i === EXPORT_OPTIONS.length - 1} onClose={() => setExportOpen(false)} />
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Two-column area */}
        <div style={{ flex: 1, display: "flex", minHeight: 0 }}>

          {/* Left sidebar */}
          <div style={{ width: 232, flexShrink: 0, borderRight: "1px solid #EDE9E2", backgroundColor: "#FAFAF8", display: "flex", flexDirection: "column", overflow: "hidden" }}>
            <div style={{ padding: "10px 10px 6px", flexShrink: 0 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 7, padding: "7px 10px", backgroundColor: "#FFFFFF", border: "1px solid #E8E5DE", borderRadius: 6 }}>
                <span style={{ fontSize: 12, color: "#C8C4BE" }}>⌕</span>
                <span style={{ fontSize: 12, color: "#C8C4BE" }}>Search documents…</span>
              </div>
            </div>
            <div style={{ padding: "8px 14px 6px", display: "flex", alignItems: "center", justifyContent: "space-between", flexShrink: 0 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <span style={{ fontSize: 9, color: "#9A9690" }}>▾</span>
                <span style={{ fontSize: 12, fontWeight: 600, color: "#0A1F0F" }}>Joaquin Santos</span>
              </div>
              <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                <span style={{ fontSize: 10, fontFamily: "JetBrains Mono, monospace", color: "#9A9690" }}>5 docs</span>
                <span style={{ fontSize: 10, padding: "2px 6px", backgroundColor: "#FFF3E0", color: "#D97706", borderRadius: 4, fontWeight: 600, fontFamily: "JetBrains Mono, monospace" }}>Processing</span>
              </div>
            </div>

            {/* Doc items */}
            {DOC_LIST.map((doc, i) => {
              const isSel = doc.id === selected;
              const showArrow = showHints && doc.id === "payslip" && !isSel;
              return (
                <motion.div
                  key={i}
                  onClick={doc.id ? (e) => { e.stopPropagation(); setSelected(doc.id!); } : undefined}
                  whileHover={doc.id ? { x: 3 } : {}}
                  transition={{ type: "spring", stiffness: 500, damping: 35 }}
                  style={{ padding: "9px 14px 9px 11px", borderLeft: isSel ? "3px solid #4CAF72" : "3px solid transparent", backgroundColor: isSel ? "#EEF5F1" : "transparent", cursor: doc.id ? "pointer" : "default", display: "flex", alignItems: "flex-start", gap: 9, transition: "background-color 0.12s" }}
                >
                  <div style={{ width: 7, height: 7, borderRadius: "50%", backgroundColor: STATUS_COLOR[doc.status], marginTop: 4, flexShrink: 0 }} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ fontSize: 12, fontWeight: isSel ? 600 : 400, color: isSel ? "#0A1F0F" : "#3A3530", margin: 0, lineHeight: 1.3, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{doc.name}</p>
                    <p style={{ fontSize: 11, color: doc.status === "error" ? "#EF4444" : "#9A9690", margin: "2px 0 0", lineHeight: 1.3, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", fontFamily: "JetBrains Mono, monospace" }}>{doc.sub}</p>
                  </div>
                  {/* Pulsing arrow on payslip row while hints are active */}
                  <AnimatePresence>
                    {showArrow && (
                      <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: [0, 1, 0.4, 1] }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 1.4, repeat: Infinity, delay: 0.3 }}
                        style={{ fontSize: 13, color: "#4CAF72", alignSelf: "center", flexShrink: 0 }}
                      >
                        ←
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}

            {/* Hint chip — fades out after hints auto-dismiss */}
            <AnimatePresence>
              {showHints && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, transition: { duration: 0.6 } }}
                  transition={{ duration: 0.35, delay: 0.5 }}
                  style={{ margin: "10px 12px 12px", padding: "9px 12px", backgroundColor: "#EEF5F1", border: "1px solid #B8E8C8", borderRadius: 8, display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}
                >
                  <span style={{ fontSize: 15, color: "#4CAF72", flexShrink: 0 }}>↑</span>
                  <span style={{ fontSize: 11, color: "#2D6A4F", fontFamily: "JetBrains Mono, monospace", lineHeight: 1.4 }}>
                    Click to switch documents
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right panel */}
          <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>

            {/* Tab bar */}
            <div style={{ height: 40, flexShrink: 0, borderBottom: "1px solid #EDE9E2", display: "flex", alignItems: "center", padding: "0 20px" }}>
              {RESULT_TABS.map((t) => (
                <button key={t.id} onClick={(e) => { e.stopPropagation(); setActiveTab(t.id); }} style={{ padding: "0 14px", height: "100%", fontSize: 13, fontWeight: activeTab === t.id ? 600 : 400, color: activeTab === t.id ? "#0A1F0F" : "#9A9690", border: "none", background: "none", cursor: "pointer", borderBottom: activeTab === t.id ? "2px solid #0A1F0F" : "2px solid transparent", marginBottom: -1, letterSpacing: "-0.01em" }}>
                  {t.label}
                </button>
              ))}

              {/* Tab hint pill */}
              <AnimatePresence>
                {showHints && (
                  <motion.div
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, transition: { duration: 0.6 } }}
                    transition={{ duration: 0.35, delay: 0.7 }}
                    style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 6, padding: "4px 10px 4px 8px", backgroundColor: "#EEF5F1", border: "1px solid #B8E8C8", borderRadius: 20, flexShrink: 0 }}
                  >
                    <motion.span
                      animate={{ x: [0, 4, 0] }}
                      transition={{ duration: 1, repeat: Infinity, repeatDelay: 0.4 }}
                      style={{ fontSize: 13, color: "#4CAF72", lineHeight: 1 }}
                    >
                      →
                    </motion.span>
                    <span style={{ fontSize: 11, color: "#2D6A4F", fontFamily: "JetBrains Mono, monospace", whiteSpace: "nowrap" }}>
                      Switch tabs to explore
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Scrollable content */}
            <div style={{ flex: 1, overflowY: "auto" }}>
              <AnimatePresence mode="wait">
                <motion.div key={`${selected}-${activeTab}`} initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.16 }} style={{ padding: "18px 24px 28px" }}>

                  {/* ── EXTRACT ── */}
                  {activeTab === "extract" && <>
                    <ResultHeader title={ext.title} subtitle={ext.subtitle} time={ext.time} />
                    <div style={{ display: "flex", alignItems: "center", gap: 6, margin: "12px 0 18px" }}>
                      {ext.steps.map((step, i) => (
                        <div key={step} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                          <div style={{ display: "flex", alignItems: "center", gap: 5, padding: "4px 12px", borderRadius: 20, backgroundColor: "#EEF5F1", border: "1px solid #B8E8C8" }}>
                            <span style={{ fontSize: 11, color: "#4CAF72", fontWeight: 700 }}>✓</span>
                            <span style={{ fontSize: 12, fontWeight: 600, color: "#2D6A4F" }}>{step}</span>
                          </div>
                          {i < ext.steps.length - 1 && <span style={{ fontSize: 12, color: "#D8D3CC" }}>—</span>}
                        </div>
                      ))}
                    </div>
                    <SectionHeader title={ext.signalsLabel} />
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20, marginBottom: 22, paddingBottom: 20, borderBottom: "1px solid #F0EDE6" }}>
                      {ext.signals.map((s) => (
                        <div key={s.label}>
                          <p style={{ fontSize: 11, color: "#9A9690", margin: "0 0 6px", fontFamily: "JetBrains Mono, monospace", letterSpacing: "0.03em" }}>{s.label}</p>
                          <p style={{ fontSize: 22, fontWeight: 700, color: "#0A1F0F", margin: 0, letterSpacing: "-0.02em", lineHeight: 1 }}>{s.value}</p>
                        </div>
                      ))}
                    </div>
                    <SectionHeader title="Extracted fields" />
                    {ext.fields.map((f, i) => (
                      <div key={f.key} style={{ display: "flex", alignItems: "baseline", padding: "8px 0", borderBottom: i < ext.fields.length - 1 ? "1px solid #F5F2EB" : "none" }}>
                        <span style={{ flex: "0 0 156px", fontSize: 12, color: "#9A9690" }}>{f.key}</span>
                        <span style={{ flex: 1, fontSize: 13, color: "#0A1F0F", fontWeight: 500 }}>{f.value}</span>
                      </div>
                    ))}
                  </>}

                  {/* ── FRAUD CHECK ── */}
                  {activeTab === "fraud" && <>
                    <ResultHeader title={fraud.title} subtitle={fraud.subtitle} time={fraud.time} />
                    <Divider />
                    <SectionHeader title="Authenticity verdict" />
                    <div style={{ display: "flex", gap: 28, marginBottom: 20 }}>
                      <div style={{ flexShrink: 0 }}>
                        <div style={{ display: "flex", alignItems: "baseline", gap: 4 }}>
                          <span style={{ fontSize: 64, fontWeight: 900, color: "#0A1F0F", lineHeight: 1, letterSpacing: "-0.04em" }}>{fraud.score}</span>
                          <span style={{ fontSize: 15, color: "#9A9690" }}>/100</span>
                        </div>
                        <span style={{ display: "inline-flex", alignItems: "center", gap: 5, marginTop: 6, padding: "3px 10px", backgroundColor: "#EEF5F1", border: "1px solid #B8E8C8", borderRadius: 20, fontSize: 11, fontWeight: 600, color: "#2D6A4F" }}>
                          <span style={{ fontSize: 7, color: "#4CAF72" }}>●</span> Low risk
                        </span>
                      </div>
                      <div style={{ flex: 1 }}>
                        <p style={{ fontSize: 13, color: "#3A3530", lineHeight: 1.65, margin: "0 0 14px" }}>{fraud.verdict}</p>
                        <div style={{ height: 6, backgroundColor: "#F0EDE6", borderRadius: 3, position: "relative" }}>
                          <div style={{ width: `${fraud.score}%`, height: "100%", backgroundColor: "#4CAF72", borderRadius: 3 }} />
                        </div>
                        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 5 }}>
                          {[0, 50, 80, 100].map((n) => (
                            <span key={n} style={{ fontSize: 10, color: "#C8C4BE", fontFamily: "JetBrains Mono, monospace" }}>{n}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                    <Divider />
                    <SectionHeader title="Document analysis" />
                    {fraud.docAnalysis.map((row, i) => (
                      <div key={row.label} style={{ display: "flex", alignItems: "center", padding: "8px 0", borderBottom: i < fraud.docAnalysis.length - 1 ? "1px solid #F5F2EB" : "none" }}>
                        <span style={{ fontSize: 8, color: row.flagged ? "#F59E0B" : "#4CAF72", marginRight: 10, flexShrink: 0 }}>●</span>
                        <span style={{ flex: "0 0 148px", fontSize: 12, color: "#3A3530" }}>{row.label}</span>
                        <span style={{ flex: 1, fontSize: 12, color: row.flagged ? "#D97706" : "#9A9690", textAlign: "right", fontFamily: "JetBrains Mono, monospace", letterSpacing: "0.01em" }}>{row.value}</span>
                      </div>
                    ))}
                    <Divider />
                    <SectionHeader title="Content validation" />
                    {fraud.contentValidation.map((row, i) => (
                      <div key={row.label} style={{ display: "flex", alignItems: "center", padding: "8px 0", borderBottom: i < fraud.contentValidation.length - 1 ? "1px solid #F5F2EB" : "none" }}>
                        <span style={{ fontSize: 8, color: row.flagged ? "#F59E0B" : "#4CAF72", marginRight: 10, flexShrink: 0 }}>●</span>
                        <span style={{ flex: "0 0 148px", fontSize: 12, color: "#3A3530" }}>{row.label}</span>
                        <span style={{ flex: 1, fontSize: 12, color: row.flagged ? "#D97706" : "#9A9690", textAlign: "right", fontFamily: "JetBrains Mono, monospace", letterSpacing: "0.01em" }}>{row.value}</span>
                      </div>
                    ))}
                  </>}

                  {/* ── CREDIT ASSESSMENT ── */}
                  {activeTab === "credit" && <>
                    <ResultHeader title={credit.title} subtitle={credit.subtitle} time={credit.time} />
                    <Divider />
                    <SectionHeader title="Bureau snapshot" />
                    <div style={{ display: "flex", alignItems: "flex-end", gap: 32, marginBottom: 20 }}>
                      <div style={{ flexShrink: 0 }}>
                        <span style={{ fontSize: 64, fontWeight: 900, color: "#0A1F0F", lineHeight: 1, letterSpacing: "-0.04em" }}>{credit.score}</span>
                        <div style={{ marginTop: 6 }}>
                          <span style={{ display: "inline-flex", alignItems: "center", gap: 5, padding: "3px 10px", backgroundColor: "#EEF5F1", border: "1px solid #B8E8C8", borderRadius: 20, fontSize: 11, fontWeight: 600, color: "#2D6A4F" }}>
                            <span style={{ fontSize: 7, color: "#4CAF72" }}>●</span> {credit.scoreLabel}
                          </span>
                        </div>
                      </div>
                      <div style={{ flex: 1, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
                        {credit.metrics.map((m) => (
                          <div key={m.label} style={{ borderLeft: "2px solid #F0EDE6", paddingLeft: 14 }}>
                            <p style={{ fontSize: 11, color: "#9A9690", margin: "0 0 4px", fontFamily: "JetBrains Mono, monospace" }}>{m.label}</p>
                            <p style={{ fontSize: 24, fontWeight: 700, color: m.flagged ? "#D97706" : "#0A1F0F", margin: "0 0 3px", letterSpacing: "-0.02em", lineHeight: 1 }}>{m.value}</p>
                            <p style={{ fontSize: 10, color: m.flagged ? "#D97706" : "#9A9690", margin: 0, fontFamily: "JetBrains Mono, monospace" }}>{m.sub}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                    <Divider />
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 10 }}>
                      <p style={{ fontSize: 13, fontWeight: 700, color: "#0A1F0F", margin: 0 }}>Accounts</p>
                      <span style={{ fontSize: 11, color: "#9A9690", fontFamily: "JetBrains Mono, monospace" }}>{credit.accounts.length} of {credit.score > 700 ? 11 : credit.accounts.length} shown</span>
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 100px 70px 40px", gap: 0, marginBottom: 4 }}>
                      {["Lender", "Balance", "Status", "DPD"].map((h) => (
                        <span key={h} style={{ fontSize: 10, fontFamily: "JetBrains Mono, monospace", color: "#9A9690", textTransform: "uppercase", letterSpacing: "0.06em", padding: "4px 0" }}>{h}</span>
                      ))}
                    </div>
                    {credit.accounts.map((acc, i) => (
                      <div key={i} style={{ display: "grid", gridTemplateColumns: "1fr 100px 70px 40px", padding: "9px 0", borderTop: "1px solid #F5F2EB" }}>
                        <div>
                          <p style={{ fontSize: 12, fontWeight: 500, color: "#0A1F0F", margin: 0 }}>{acc.name}</p>
                          <p style={{ fontSize: 10, color: "#9A9690", margin: "2px 0 0", fontFamily: "JetBrains Mono, monospace" }}>{acc.acct}</p>
                        </div>
                        <span style={{ fontSize: 12, color: "#0A1F0F", fontFamily: "JetBrains Mono, monospace", alignSelf: "center" }}>{acc.balance}</span>
                        <span style={{ fontSize: 12, color: acc.flagged ? "#D97706" : acc.status === "Closed" ? "#9A9690" : "#4CAF72", fontWeight: 500, alignSelf: "center" }}>{acc.status}</span>
                        <span style={{ fontSize: 12, color: acc.flagged ? "#D97706" : "#9A9690", fontFamily: "JetBrains Mono, monospace", alignSelf: "center" }}>{acc.dpd}</span>
                      </div>
                    ))}
                    <Divider />
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                      <p style={{ fontSize: 13, fontWeight: 700, color: "#0A1F0F", margin: 0 }}>Payment history</p>
                      <div style={{ display: "flex", gap: 12 }}>
                        {[{ color: "#4CAF72", label: "On time" }, { color: "#F59E0B", label: "30 DPD" }, { color: "#E8E5DE", label: "No data" }].map((l) => (
                          <span key={l.label} style={{ fontSize: 10, color: "#9A9690", display: "flex", alignItems: "center", gap: 4, fontFamily: "JetBrains Mono, monospace" }}>
                            <span style={{ width: 8, height: 8, borderRadius: 1, backgroundColor: l.color, display: "inline-block" }} /> {l.label}
                          </span>
                        ))}
                      </div>
                    </div>
                    {credit.paymentRows.map((row) => (
                      <div key={row.label} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
                        <span style={{ flex: "0 0 160px", fontSize: 11, color: "#6A6560", fontFamily: "JetBrains Mono, monospace", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{row.label}</span>
                        <div style={{ display: "flex", gap: 2, flex: 1 }}>
                          {row.bars.map((b, i) => (
                            <div key={i} style={{ flex: 1, height: 14, borderRadius: 2, backgroundColor: BAR_COLOR[b] }} />
                          ))}
                        </div>
                        <span style={{ flex: "0 0 36px", fontSize: 11, color: "#6A6560", fontFamily: "JetBrains Mono, monospace", textAlign: "right" }}>{row.pct}</span>
                      </div>
                    ))}
                    <div style={{ display: "flex", justifyContent: "space-between", marginTop: 4 }}>
                      <span style={{ fontSize: 10, color: "#C8C4BE", fontFamily: "JetBrains Mono, monospace" }}>{credit.dateRange[0]}</span>
                      <span style={{ fontSize: 10, color: "#C8C4BE", fontFamily: "JetBrains Mono, monospace" }}>{credit.dateRange[1]}</span>
                    </div>
                  </>}

                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
