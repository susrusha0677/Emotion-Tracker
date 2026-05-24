import { motion } from 'framer-motion';
import { emotionConfig } from '../utils/emotionConfig';

const EmotionBar = ({ scores = {}, dominantEmotion = 'neutral' }) => {
  const emotions = Object.keys(emotionConfig);

  // Sort emotions by score, highest first
  const sortedEmotions = emotions
    .map((key) => ({
      key,
      score: scores[key] || 0,
      config: emotionConfig[key],
    }))
    .sort((a, b) => b.score - a.score);

  return (
    <div className="space-y-2.5 w-full">
      {sortedEmotions.map(({ key, score, config }, i) => {
        const isActive = key === dominantEmotion;
        return (
          <motion.div
            key={key}
            className="flex items-center gap-3"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05, duration: 0.3 }}
          >
            {/* Emoji */}
            <span className="text-sm w-5 text-center" style={{ filter: isActive ? 'drop-shadow(0 0 4px ' + config.glow + ')' : 'none' }}>{config.emoji}</span>

            {/* Label */}
            <span
              className="mono text-xs w-24 tracking-wider transition-all duration-300"
              style={{
                color: isActive ? config.primary : 'var(--muted)',
                fontWeight: isActive ? 700 : 400,
                textShadow: isActive ? `0 0 8px ${config.glow}` : 'none',
              }}
            >
              {config.label}
            </span>

            {/* Bar track */}
            <div
              className="flex-1 h-2.5 rounded-full overflow-hidden relative"
              style={{ background: 'rgba(255,255,255,0.04)' }}
            >
              <motion.div
                className="h-full rounded-full relative"
                style={{
                  background: isActive ? config.gradient : config.primary,
                  opacity: isActive ? 1 : 0.45,
                  boxShadow: isActive ? `0 0 12px ${config.glow}, inset 0 1px 0 rgba(255,255,255,0.2)` : 'none',
                }}
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(score, 100)}%` }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
              />
            </div>

            {/* Percentage */}
            <span
              className="mono text-xs w-14 text-right tabular-nums transition-all duration-300"
              style={{
                color: isActive ? '#fff' : 'var(--muted)',
                fontWeight: isActive ? 700 : 400,
                textShadow: isActive ? '0 0 8px rgba(255,255,255,0.3)' : 'none',
              }}
            >
              {score.toFixed(1)}%
            </span>
          </motion.div>
        );
      })}
    </div>
  );
};

export default EmotionBar;
