import React from 'react';
import { Box } from '@mui/material';
import { motion } from 'motion/react';
import { useReducedMotionPreference } from '../../../hooks/useReducedMotionPreference';

export interface BotanicalDividerProps {
  tone?: 'gold' | 'champagne' | 'sage';
}

/**
 * Fine-art botanical leaf-and-hairline divider for editorial section breaks.
 * Draws its hairline rules and botanical stroke smoothly on scroll into view.
 */
export const BotanicalDivider: React.FC<BotanicalDividerProps> = ({
  tone = 'gold',
}) => {
  const prefersReducedMotion = useReducedMotionPreference();
  const color =
    tone === 'champagne'
      ? '#E8D9BC'
      : tone === 'sage'
      ? '#5F7161'
      : '#AA7A32';

  return (
    <Box
      aria-hidden="true"
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 2,
        my: 1.5,
        color,
      }}
    >
      <motion.div
        initial={prefersReducedMotion ? false : { scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 0.45 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        style={{
          width: 48,
          height: 1,
          backgroundColor: 'currentColor',
          transformOrigin: 'right center',
        }}
      />
      <Box
        component="svg"
        viewBox="0 0 36 20"
        sx={{ width: 28, height: 16, opacity: 0.85 }}
      >
        <motion.path
          d="M18 18 C18 10, 12 4, 4 3 C7 10, 12 14, 18 15 M18 18 C18 10, 24 4, 32 3 C29 10, 24 14, 18 15 M18 18 L18 2"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
          initial={prefersReducedMotion ? false : { pathLength: 0, opacity: 0.3 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        />
      </Box>
      <motion.div
        initial={prefersReducedMotion ? false : { scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 0.45 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        style={{
          width: 48,
          height: 1,
          backgroundColor: 'currentColor',
          transformOrigin: 'left center',
        }}
      />
    </Box>
  );
};
