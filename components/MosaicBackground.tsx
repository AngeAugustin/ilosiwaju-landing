"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const COLS = 16;
const ROWS = 10;

function MosaicGrid() {
  return (
    <div
      className="absolute inset-0 grid opacity-40"
      style={{
        gridTemplateColumns: `repeat(${COLS}, 1fr)`,
        gridTemplateRows: `repeat(${ROWS}, 1fr)`,
      }}
    >
      {Array.from({ length: COLS * ROWS }).map((_, i) => {
        const delay = (i % 7) * 0.3 + Math.floor(i / COLS) * 0.15;
        const duration = 3 + (i % 5) * 0.8;
        const isAccent = i % 11 === 0 || i % 17 === 0;
        const isPurple = i % 13 === 0;

        return (
          <motion.div
            key={i}
            className="border border-black/[0.04]"
            style={{
              background: isAccent
                ? isPurple
                  ? "rgba(124,58,237,0.05)"
                  : "rgba(59,130,246,0.04)"
                : "transparent",
            }}
            animate={{
              opacity: isAccent ? [0.3, 1, 0.3] : [0, 0.2, 0],
            }}
            transition={{
              duration,
              delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        );
      })}
    </div>
  );
}

export default function MosaicBackground() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], [0, -80]);

  return (
    <div ref={ref} className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Soft radial tints */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(124,58,237,0.07),transparent)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_80%_60%,rgba(59,130,246,0.05),transparent)]" />

      {/* Parallax mosaic grid */}
      <motion.div className="absolute inset-0" style={{ y }}>
        <MosaicGrid />
      </motion.div>

      {/* Bottom fade to white */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-white to-transparent" />
    </div>
  );
}
