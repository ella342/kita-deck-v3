"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

interface Slide00GateProps {
  onPass: () => void;
}

export default function Slide00Gate({ onPass }: Slide00GateProps) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [exiting, setExiting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/gate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Something went wrong");
        setLoading(false);
        return;
      }
      setExiting(true);
      setTimeout(onPass, 600);
    } catch {
      setError("Network error — please try again");
      setLoading(false);
    }
  }

  return (
    <AnimatePresence>
      {!exiting && (
        <motion.div
          key="gate"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 flex flex-col"
          style={{ backgroundColor: "#F5F2EB" }}
        >
          {/* Logo top-left */}
          <div style={{ padding: "36px 48px" }}>
            <Image
              src="/kita-logo.png"
              alt="Kita"
              width={138}
              height={46}
              className="object-contain object-left"
              style={{ maxHeight: 46 }}
            />
          </div>

          {/* Center content */}
          <div className="flex-1 flex flex-col items-center justify-center">
            <div style={{ width: "100%", maxWidth: 480, padding: "0 48px" }}>
              <h1
                style={{
                  fontSize: 64,
                  fontWeight: 800,
                  color: "#0A1F0F",
                  lineHeight: 1.05,
                  letterSpacing: "-0.03em",
                  marginBottom: 16,
                }}
              >
                Request<br />access.
              </h1>
              <p
                style={{
                  fontSize: 16,
                  color: "#8A9E8F",
                  marginBottom: 28,
                  letterSpacing: "-0.01em",
                }}
              >
                Enter your work email to continue.
              </p>

              <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                <input
                  type="email"
                  required
                  placeholder="you@company.com"
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); setError(""); }}
                  style={{
                    backgroundColor: "#FFFFFF",
                    border: `1.5px solid ${error ? "#ef4444" : "#E0DDD6"}`,
                    borderRadius: 10,
                    padding: "16px 20px",
                    fontSize: 16,
                    color: "#0A1F0F",
                    fontFamily: "inherit",
                    outline: "none",
                    transition: "border-color 0.15s",
                  }}
                  onFocus={(e) => { if (!error) e.target.style.borderColor = "#4CAF72"; }}
                  onBlur={(e) => { if (!error) e.target.style.borderColor = "#E0DDD6"; }}
                />

                <AnimatePresence>
                  {error && (
                    <motion.p
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      style={{ fontSize: 13, color: "#ef4444", marginTop: -4, paddingLeft: 2 }}
                    >
                      {error}
                    </motion.p>
                  )}
                </AnimatePresence>

                <motion.button
                  type="submit"
                  disabled={loading}
                  whileHover={{ scale: 1.01, backgroundColor: "#1A4A2A" }}
                  whileTap={{ scale: 0.99 }}
                  style={{
                    backgroundColor: "#2D6A4F",
                    color: "#FFFFFF",
                    border: "none",
                    borderRadius: 10,
                    padding: "16px 24px",
                    fontSize: 16,
                    fontWeight: 600,
                    cursor: loading ? "not-allowed" : "pointer",
                    opacity: loading ? 0.7 : 1,
                    fontFamily: "inherit",
                    letterSpacing: "-0.01em",
                    transition: "background-color 0.15s",
                  }}
                >
                  {loading ? "Verifying..." : "Continue →"}
                </motion.button>
              </form>
            </div>
          </div>

          {/* Footer */}
          <div
            style={{
              padding: "28px 48px",
              display: "flex",
              justifyContent: "center",
            }}
          >
            <span
              style={{
                fontSize: 11,
                fontFamily: "JetBrains Mono, monospace",
                letterSpacing: "0.12em",
                color: "#B5B0A8",
                textTransform: "uppercase",
              }}
            >
              Kita Capture · Document AI
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
