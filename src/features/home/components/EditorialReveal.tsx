import React from 'react';
import { motion } from 'motion/react';

export interface EditorialRevealProps {
  children: React.ReactNode;
  delay?: number;
  yOffset?: number;
}

/**
 * Restrained editorial reveal wrapper powered by Motion for React.
 */
export const EditorialReveal: React.FC<EditorialRevealProps> = ({
  children,
  delay = 0,
  yOffset = 22,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{
        duration: 0.75,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
};
