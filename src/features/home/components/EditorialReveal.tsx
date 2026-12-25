import React from 'react';
import { motion } from 'motion/react';

export interface EditorialRevealProps {
  children: React.ReactNode;
  delay?: number;
  yOffset?: number;
  scaleFrom?: number;
  fullHeight?: boolean;
}

/**
 * Restrained editorial reveal wrapper powered by Motion for React.
 * Uses GPU-composited opacity, translation, and subtle scale without filter blur.
 */
export const EditorialReveal: React.FC<EditorialRevealProps> = ({
  children,
  delay = 0,
  yOffset = 22,
  scaleFrom = 0.985,
  fullHeight = false,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset, scale: scaleFrom }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{
        duration: 0.75,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      style={fullHeight ? { height: '100%' } : undefined}
    >
      {children}
    </motion.div>
  );
};
