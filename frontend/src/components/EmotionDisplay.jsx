import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { emotionConfig } from '../utils/emotionConfig';

const EmotionDisplay = ({ emotion = 'neutral', confidence = 0 }) => {
  const config = emotionConfig[emotion] || emotionConfig.neutral;
  const [glitch, setGlitch] = useState(false);
  const prevEmotionRef = useRef(emotion);

  // Trigger glitch effect when emotion changes
  useEffect(() => {
    if (emotion !== prevEmotionRef.current) {
      setGlitch(true);
      const timer = setTimeout(() => setGlitch(false), 400);
      prevEmotionRef.current = emotion;
      return () => clearTimeout(timer);
    }
  }, [emotion]);

  return (
    <div className="flex flex-col items-center gap-2">
      {/* Emotion Label */}
      <AnimatePresence mode="wait">
        <motion.h2
          key={emotion}
          initial={{ opacity: 0, y: 10, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -10, scale: 0.9 }}
          transition={{ duration: 0.3 }}
          className={`font-display font-bold text-4xl md:text-5xl tracking-wider ${glitch ? 'glitch-text' : ''}`}
          style={{ color: config.primary }}
        >
          {config.label}
        </motion.h2>
      </AnimatePresence>

      {/* Description */}
      <p className="mono text-xs tracking-wide" style={{ color: 'var(--muted)' }}>
        {config.description}
      </p>

      {/* Confidence */}
      <div className="flex items-center gap-2 mt-1">
        <span className="mono text-xs" style={{ color: 'var(--muted)' }}>CONFIDENCE</span>
        <motion.span
          key={confidence}
          initial={{ opacity: 0.5 }}
          animate={{ opacity: 1 }}
          className="mono text-2xl font-bold text-white tabular-nums"
        >
          {confidence.toFixed(1)}%
        </motion.span>
      </div>

      {/* Confidence meter */}
      <div className="w-48 h-1 rounded-full overflow-hidden mt-1" style={{ background: 'rgba(255,255,255,0.08)' }}>
        <motion.div
          className="h-full rounded-full"
          style={{ background: config.gradient }}
          initial={{ width: 0 }}
          animate={{ width: `${Math.min(confidence, 100)}%` }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
};

export default EmotionDisplay;
