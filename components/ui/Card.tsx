"use client";
import { motion } from "framer-motion";
import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  style?: React.CSSProperties;
}

export default function Card({ children, className = "", hover = true, style }: CardProps) {
  return (
    <motion.div
      whileHover={hover ? { y: -4, boxShadow: "0 12px 40px rgba(76,175,114,0.15)" } : {}}
      transition={{ duration: 0.2 }}
      className={`rounded-[12px] bg-[#0F2A16] border border-[#1C3A24] ${className}`}
      style={style}
    >
      {children}
    </motion.div>
  );
}
