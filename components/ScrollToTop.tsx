"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);
  const [running, setRunning] = useState(false);
  const animRef = useRef<number | null>(null);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 200);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const stop = () => {
    if (animRef.current) cancelAnimationFrame(animRef.current);
    setRunning(false);
    animRef.current = null;
  };

  const step = () => {
    if (window.scrollY <= 0) {
      stop();
      return;
    }
    window.scrollBy({ top: -16, left: 0, behavior: "auto" });
    animRef.current = requestAnimationFrame(step);
  };

  const handleClick = () => {
    if (running) {
      stop();
    } else {
      setRunning(true);
      animRef.current = requestAnimationFrame(step);
    }
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          key="scroll-to-top"
          initial={{ opacity: 0, y: 12, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: running ? 1.04 : 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.98 }}
          transition={{ type: "spring", stiffness: 360, damping: 26 }}
          className="scroll-to-top"
          onClick={handleClick}
          aria-label={running ? "Stop auto scroll" : "Auto scroll to top"}
          title={running ? "Stop" : "Scroll to top"}
        >
          <motion.span
            aria-hidden
            initial={false}
            animate={
              running
                ? { scale: [1, 1.8, 1], opacity: [0.6, 0, 0] }
                : { scale: 1, opacity: 0 }
            }
            transition={running ? { duration: 1.6, repeat: Infinity, ease: "easeOut" } : { duration: 0 }}
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: 9999,
              pointerEvents: "none",
              background: "rgba(14,165,233,0.12)",
            }}
          />

          <motion.svg
            className="stt-icon"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            width={22}
            height={22}
            animate={running ? { rotate: 360 } : { rotate: 0 }}
            transition={running ? { repeat: Infinity, duration: 1, ease: "linear" } : { duration: 0.4 }}
          >
            <path d="M12 19V6" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M5 12l7-7 7 7" strokeLinecap="round" strokeLinejoin="round" />
          </motion.svg>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
