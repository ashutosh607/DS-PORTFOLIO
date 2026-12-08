import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * TextBlurReveal
 * Smooth word-by-word editorial blur-to-clear reveal.
 * Each word glides softly from optical blur + subtle offset into sharp clarity,
 * with clean reduced-motion accessibility support across desktop and mobile.
 */
export default function TextBlurReveal({
  text,
  children,
  as: Component = 'div',
  className = '',
  style = {},
  delay = 0,
  stagger = 0.055,
  blurAmount = 10,
  yOffset = 10,
  xOffset = 0,
  duration = 0.62,
  once = true,
  margin = '-30px',
  immediate = false,
}) {
  const shouldReduceMotion = useReducedMotion();
  const rawText = text || (typeof children === 'string' ? children : '');
  const words = rawText ? rawText.trim().split(/\s+/) : [];

  const containerVariants = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : stagger,
        delayChildren: shouldReduceMotion ? 0 : delay,
      },
    },
  };

  const wordVariants = {
    hidden: {
      opacity: 0,
      filter: shouldReduceMotion ? 'none' : `blur(${blurAmount}px)`,
      y: shouldReduceMotion ? 0 : yOffset,
      x: shouldReduceMotion ? 0 : xOffset,
    },
    visible: {
      opacity: 1,
      filter: 'blur(0px)',
      y: 0,
      x: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : duration,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  if (!words.length || shouldReduceMotion) {
    return (
      <Component className={className} style={style}>
        {rawText || children}
      </Component>
    );
  }

  return (
    <Component className={className} style={style}>
      <motion.span
        variants={containerVariants}
        initial="hidden"
        {...(immediate
          ? { animate: 'visible' }
          : { whileInView: 'visible', viewport: { once, margin } })}
        style={{ display: 'inline', color: 'inherit' }}
      >
        {words.map((word, idx) => (
          <motion.span
            key={idx}
            variants={wordVariants}
            style={{
              display: 'inline-block',
              willChange: 'transform, filter, opacity',
              color: 'inherit',
            }}
          >
            {word}
            {idx < words.length - 1 ? '\u00A0' : ''}
          </motion.span>
        ))}
      </motion.span>
    </Component>
  );
}
