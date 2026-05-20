"use client";
import { useEffect, useRef } from "react";

interface CustomCursorProps {
  light?: boolean; // true = dark dot for light backgrounds (gate)
}

export default function CustomCursor({ light = false }: CustomCursorProps) {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  const dotColor = light ? "#0A1F0F" : "#4CAF72";
  const ringColor = light ? "rgba(10,31,15,0.35)" : "rgba(76,175,114,0.45)";

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let mouseX = 0, mouseY = 0;
    let ringX = 0, ringY = 0;
    let raf: number;
    let visible = false;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.transform = `translate(${mouseX - 3}px, ${mouseY - 3}px)`;
      if (!visible) {
        visible = true;
        dot.style.opacity = "1";
        ring.style.opacity = "1";
      }
    };

    const animate = () => {
      ringX += (mouseX - ringX) * 0.12;
      ringY += (mouseY - ringY) * 0.12;
      ring.style.transform = `translate(${ringX - 16}px, ${ringY - 16}px)`;
      raf = requestAnimationFrame(animate);
    };

    const onEnterInteractive = () => {
      dot.style.opacity = "0";
      ring.style.transform = `scale(1.4) translate(${ringX - 16}px, ${ringY - 16}px)`;
      ring.style.borderWidth = "2px";
    };

    const onLeaveInteractive = () => {
      dot.style.opacity = "1";
      ring.style.borderWidth = "1.5px";
    };

    window.addEventListener("mousemove", onMove);
    raf = requestAnimationFrame(animate);

    const bindInteractives = () => {
      document.querySelectorAll("a, button, input, label, [role='button']").forEach((el) => {
        el.removeEventListener("mouseenter", onEnterInteractive);
        el.removeEventListener("mouseleave", onLeaveInteractive);
        el.addEventListener("mouseenter", onEnterInteractive);
        el.addEventListener("mouseleave", onLeaveInteractive);
      });
    };

    bindInteractives();

    const observer = new MutationObserver(bindInteractives);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
      observer.disconnect();
    };
  }, []);

  // Update colors when light prop changes
  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (dot) dot.style.backgroundColor = dotColor;
    if (ring) ring.style.borderColor = ringColor;
  }, [light, dotColor, ringColor]);

  return (
    <>
      <div
        ref={dotRef}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: 6,
          height: 6,
          borderRadius: "50%",
          backgroundColor: dotColor,
          pointerEvents: "none",
          zIndex: 9999,
          opacity: 0,
          transition: "opacity 0.2s, background-color 0.3s",
          willChange: "transform",
        }}
      />
      <div
        ref={ringRef}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: 32,
          height: 32,
          borderRadius: "50%",
          border: `1.5px solid ${ringColor}`,
          pointerEvents: "none",
          zIndex: 9998,
          opacity: 0,
          transition: "opacity 0.2s, border-color 0.3s, border-width 0.15s",
          willChange: "transform",
        }}
      />
    </>
  );
}
