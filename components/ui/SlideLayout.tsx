"use client";
import { motion, AnimatePresence } from "framer-motion";
import { ReactNode } from "react";

interface SlideLayoutProps {
  children: ReactNode;
  slideKey: string | number;
}

export default function SlideLayout({ children, slideKey }: SlideLayoutProps) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={slideKey}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.4, ease: "easeInOut" }}
        className="w-full h-screen flex flex-col"
        style={{ backgroundColor: "#0A1F0F", color: "#F5F2EB" }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
