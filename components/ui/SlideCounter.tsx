"use client";
import { motion, AnimatePresence } from "framer-motion";

interface SlideCounterProps {
  current: number;
  total: number;
  visible: boolean;
  light?: boolean;
}

export default function SlideCounter({ current, total, visible, light = false }: SlideCounterProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed bottom-6 right-8 z-50 select-none"
          style={{ fontFamily: "var(--font-jetbrains, 'JetBrains Mono', monospace)" }}
        >
          <span style={{ fontSize: 12, color: light ? "#2D6A4F" : "#4CAF72", letterSpacing: "0.1em" }}>
            {String(current).padStart(2, "0")}
          </span>
          <span style={{ fontSize: 12, color: light ? "#9A9690" : "#2A4A2F", letterSpacing: "0.1em" }}>
            {" / "}
            {String(total).padStart(2, "0")}
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
