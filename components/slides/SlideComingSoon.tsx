"use client";

interface Props {
  slideNumber: number;
  title: string;
}

export default function SlideComingSoon({ slideNumber, title }: Props) {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center gap-4">
      <p style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 12, color: "#4CAF72", letterSpacing: "0.1em" }}>
        SLIDE {String(slideNumber).padStart(2, "0")}
      </p>
      <h2 style={{ fontSize: 32, fontWeight: 700, color: "#F5F2EB", letterSpacing: "-0.02em" }}>
        {title}
      </h2>
      <p style={{ fontSize: 14, color: "#8A9E8F" }}>Coming soon</p>
    </div>
  );
}
