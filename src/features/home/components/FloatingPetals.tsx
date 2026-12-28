import React from "react";
import { Box } from "@mui/material";
import { motion } from "motion/react";
import { useReducedMotionPreference } from "../../../hooks/useReducedMotionPreference";

const PETALS = [
  {
    left: "8%",
    delay: 0,
    duration: 15,
    size: 12,
    color: "rgba(232, 217, 188, 0.42)",
  },
  {
    left: "24%",
    delay: 3.5,
    duration: 18,
    size: 10,
    color: "rgba(95, 113, 97, 0.24)",
  },
  {
    left: "48%",
    delay: 1.8,
    duration: 16,
    size: 11,
    color: "rgba(232, 217, 188, 0.36)",
  },
  {
    left: "72%",
    delay: 5,
    duration: 19,
    size: 13,
    color: "rgba(170, 122, 50, 0.22)",
  },
  {
    left: "90%",
    delay: 2.4,
    duration: 17,
    size: 10,
    color: "rgba(95, 113, 97, 0.26)",
  },
];

/**
 * Restrained floating botanical petals; automatically disabled under prefers-reduced-motion.
 */
export const FloatingPetals: React.FC = () => {
  const prefersReducedMotion = useReducedMotionPreference();

  if (prefersReducedMotion) {
    return null;
  }

  return (
    <Box
      aria-hidden="true"
      sx={{
        position: "fixed",
        inset: 0,
        pointerEvents: "none",
        zIndex: 10,
        overflow: "hidden",
      }}
    >
      {PETALS.map((petal, idx) => (
        <motion.div
          key={idx}
          initial={{ y: -30, x: 0, rotate: 0, opacity: 0 }}
          animate={{
            y: ["0vh", "105vh"],
            x: [0, idx % 2 === 0 ? 28 : -28, 0],
            rotate: [0, idx % 2 === 0 ? 180 : -180],
            opacity: [0, 0.85, 0.85, 0],
          }}
          transition={{
            duration: petal.duration,
            delay: petal.delay,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{
            position: "absolute",
            top: -20,
            left: petal.left,
            width: petal.size,
            height: petal.size,
          }}
        >
          <svg viewBox="0 0 20 20" width="100%" height="100%">
            <path
              d="M10 1 C15 5, 17 12, 10 19 C3 12, 5 5, 10 1 Z"
              fill={petal.color}
            />
          </svg>
        </motion.div>
      ))}
    </Box>
  );
};
