import React, { useState, useEffect, useRef } from "react";
import { Terminal, ShieldCheck, Zap, Smartphone } from "lucide-react";

const BIO_PARAGRAPHS: string[][] = [
  [
    "I'm",
    "Om",
    "(OYSM),",
    "a",
    "full-stack",
    "engineer",
    "who",
    "owns",
    "products",
    "end",
    "to",
    "end:",
    "architecture,",
    "data",
    "modelling,",
    "UI,",
    "APIs",
    "and",
    "release.",
    "I",
    "started",
    "in",
    "mobile,",
    "shipping",
    "an",
    "Android",
    "app",
    "to",
    "the",
    "Google",
    "Play",
    "Store,",
    "and",
    "today",
    "I",
    "build",
    "real-time",
    "sports",
    "platforms,",
    "encrypted",
    "tele-health",
    "apps,",
    "AI-powered",
    "retrieval",
    "systems",
    "and",
    "bespoke",
    "client",
    "websites.",
  ],
  [
    "My",
    "rule",
    "is",
    "simple:",
    "strict",
    "architecture",
    "underneath,",
    "an",
    "award-grade",
    "feel",
    "on",
    "top.",
  ],
];

const BIO_TOTAL_WORDS = BIO_PARAGRAPHS.reduce(
  (total, words) => total + words.length,
  0,
);

const BIO_PARAGRAPH_STARTS = BIO_PARAGRAPHS.map((_, paragraphIndex) =>
  BIO_PARAGRAPHS.slice(0, paragraphIndex).reduce(
    (total, words) => total + words.length,
    0,
  ),
);

/** Words that carry the story get the accent colour once lit. */
const isAccentWord = (word: string) =>
  word.includes("Om") ||
  word.includes("OYSM") ||
  word.includes("Google") ||
  word.includes("Play") ||
  word.includes("AI") ||
  word.includes("award-grade");

export const AboutSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const progress = Math.max(
        0,
        Math.min(
          1,
          (windowHeight - rect.top) / (rect.height + windowHeight * 0.5),
        ),
      );
      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const highlightedWordCount = Math.floor(
    scrollProgress * (BIO_TOTAL_WORDS + 5),
  );

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative w-full py-28 px-6 sm:px-8 md:px-12 bg-[#060608] border-t border-[#1a1a1a]"
    >
      <div className="max-w-7xl mx-auto w-full space-y-20">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-8 border-b border-[#1c1c1c]">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-mono text-[#ff7900] tracking-wider uppercase">
              <Terminal className="w-3.5 h-3.5" />
              <span>02. ARCHITECT PROFILE &amp; TRAJECTORY</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-display text-white">
              Full-Stack Engineer — Web, Mobile &amp; AI
            </h2>
          </div>
          <div className="font-mono text-xs text-[#737069]">
            [OM_OYSM_KERNEL_ONLINE]
          </div>
        </div>

        {/* Scroll-Reveal Illuminated Bio */}
        <div className="max-w-5xl space-y-8">
          {BIO_PARAGRAPHS.map((words, paragraphIndex) => (
            <p
              key={paragraphIndex}
              className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-display font-medium leading-[1.3] tracking-tight"
            >
              {words.map((word, wordIndex) => {
                const idx =
                  BIO_PARAGRAPH_STARTS[paragraphIndex] + wordIndex;
                const isLit = idx < highlightedWordCount;
                const isAccent = isLit && isAccentWord(word);
                return (
                  <span
                    key={idx}
                    className={`inline-block mr-2.5 transition-colors duration-200 ${
                      isLit ? "text-white" : "text-[#363430]"
                    } ${isAccent ? "text-[#ff7900] font-bold text-glow-orange" : ""}`}
                  >
                    {word}
                  </span>
                );
              })}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
};
