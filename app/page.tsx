"use client";
import { useState, useEffect, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Slide00Gate from "@/components/slides/Slide00Gate";
import Slide01Hero from "@/components/slides/Slide01Hero";
import Slide02WhoItsFor from "@/components/slides/Slide02WhoItsFor";
import Slide03AboutKita from "@/components/slides/Slide03AboutKita";
import Slide04ThroughTheYears from "@/components/slides/Slide04ThroughTheYears";
import Slide05TraditionalVsKita from "@/components/slides/Slide05TraditionalVsKita";
import Slide06ProductOverview from "@/components/slides/Slide06ProductOverview";
import Slide07ReadAnything from "@/components/slides/Slide07ReadAnything";
import Slide08ClassifyExtract from "@/components/slides/Slide08ClassifyExtract";
import Slide09FraudSignals from "@/components/slides/Slide09FraudSignals";
import Slide10CreditInsights from "@/components/slides/Slide10CreditInsights";
import Slide11CustomAnalysis from "@/components/slides/Slide11CustomAnalysis";
import Slide12DocumentCoverage from "@/components/slides/Slide12DocumentCoverage";
import Slide13HitlReview from "@/components/slides/Slide13HitlReview";
import Slide14ComparedToIndustry from "@/components/slides/Slide14ComparedToIndustry";
import Slide15InProduction from "@/components/slides/Slide15InProduction";
import Slide16Integration from "@/components/slides/Slide16Integration";
import Slide17LiveDemo from "@/components/slides/Slide17LiveDemo";
import Slide18CTA from "@/components/slides/Slide18CTA";
import SlideCounter from "@/components/ui/SlideCounter";
import SlideComingSoon from "@/components/slides/SlideComingSoon";
import CustomCursor from "@/components/ui/CustomCursor";

const TOTAL_SLIDES = 18;

const SLIDE_META = [
  { number: 1, title: "Hero" },
  { number: 2, title: "Who It's For" },
  { number: 3, title: "About Kita" },
  { number: 4, title: "Through the Years" },
  { number: 5, title: "Traditional vs Kita" },
  { number: 6, title: "Product Overview" },
  { number: 7, title: "Read Anything" },
  { number: 8, title: "Classify & Extract" },
  { number: 9, title: "Fraud Signals" },
  { number: 10, title: "Credit Insights" },
  { number: 11, title: "Custom Analysis" },
  { number: 12, title: "Document Coverage" },
  { number: 13, title: "HITL Review" },
  { number: 14, title: "Compared to Industry" },
  { number: 15, title: "Customer Outcomes" },
  { number: 16, title: "Integration" },
  { number: 17, title: "Live Demo" },
  { number: 18, title: "CTA" },
];

function renderSlide(index: number) {
  const meta = SLIDE_META[index];
  switch (index) {
    case 0: return <Slide01Hero />;
    case 1: return <Slide02WhoItsFor />;
    case 2: return <Slide03AboutKita />;
    case 3: return <Slide04ThroughTheYears />;
    case 4: return <Slide05TraditionalVsKita />;
    case 5: return <Slide06ProductOverview />;
    case 6: return <Slide07ReadAnything />;
    case 7: return <Slide08ClassifyExtract />;
    case 8: return <Slide09FraudSignals />;
    case 9: return <Slide10CreditInsights />;
    case 10: return <Slide11CustomAnalysis />;
    case 11: return <Slide12DocumentCoverage />;
    case 12: return <Slide13HitlReview />;
    case 13: return <Slide14ComparedToIndustry />;
    case 14: return <Slide15InProduction />;
    case 15: return <Slide16Integration />;
    case 16: return <Slide17LiveDemo />;
    case 17: return <Slide18CTA />;
    default: return <SlideComingSoon slideNumber={meta.number} title={meta.title} />;
  }
}

export default function Home() {
  const [gated, setGated] = useState(true);
  const [slideIndex, setSlideIndex] = useState(0); // 0-based, maps to slides 01–19
  const [direction, setDirection] = useState(1);
  const [hovered, setHovered] = useState(false);

  const goNext = useCallback(() => {
    if (slideIndex < TOTAL_SLIDES - 1) {
      setDirection(1);
      setSlideIndex((i) => i + 1);
    }
  }, [slideIndex]);

  const goPrev = useCallback(() => {
    if (slideIndex > 0) {
      setDirection(-1);
      setSlideIndex((i) => i - 1);
    }
  }, [slideIndex]);

  useEffect(() => {
    if (gated) return;

    function handleKey(e: KeyboardEvent) {
      if (e.key === "ArrowRight" || e.key === "ArrowDown" || e.key === " ") {
        e.preventDefault();
        goNext();
      }
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        e.preventDefault();
        goPrev();
      }
    }

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [gated, goNext, goPrev]);

  const variants = {
    enter: (dir: number) => ({ opacity: 0, x: dir > 0 ? 24 : -24 }),
    center: { opacity: 1, x: 0 },
    exit: (dir: number) => ({ opacity: 0, x: dir > 0 ? -24 : 24 }),
  };

  return (
    <>
      {/* Custom cursor — always shown, adapts to gate vs deck */}
      <CustomCursor light={gated} />

      <main
        className="relative w-screen h-screen overflow-hidden"
        style={{ backgroundColor: gated ? "#F5F2EB" : "#0A1F0F", cursor: "none" }}
        onClick={!gated ? goNext : undefined}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {/* Email gate */}
        {gated && <Slide00Gate onPass={() => setGated(false)} />}

        {/* Slide content */}
        {!gated && (
          <>
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={slideIndex}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.35, ease: "easeInOut" }}
                className="absolute inset-0"
                style={{ padding: 0 }}
              >
                {renderSlide(slideIndex)}
              </motion.div>
            </AnimatePresence>

            {/* Slide counter — light mode for cream-background slides */}
            <SlideCounter
              current={slideIndex + 1}
              total={TOTAL_SLIDES}
              visible={hovered}
              light={slideIndex === 3 || slideIndex === 6 || slideIndex === 7 || slideIndex === 9 || slideIndex === 10 || slideIndex === 11 || slideIndex === 12 || slideIndex === 14 || slideIndex === 15 || slideIndex === 16}
            />

            {/* Click zones for prev/next */}
            <button
              onClick={(e) => { e.stopPropagation(); goPrev(); }}
              className="fixed left-0 top-0 w-[5vw] h-full z-40 opacity-0"
              style={{ cursor: "none" }}
              aria-label="Previous slide"
            />
            <button
              onClick={(e) => { e.stopPropagation(); goNext(); }}
              className="fixed right-0 top-0 w-[5vw] h-full z-40 opacity-0"
              style={{ cursor: "none" }}
              aria-label="Next slide"
            />
          </>
        )}
      </main>
    </>
  );
}
