import { motion } from 'framer-motion';
import { emotionConfig } from '../utils/emotionConfig';

const EmotionOrb = ({ emotion = 'neutral' }) => {
  const config = emotionConfig[emotion] || emotionConfig.neutral;

  return (
    <div className="relative flex items-center justify-center" style={{ width: 220, height: 220 }}>
      {/* Pulsing rings */}
      {[1, 2, 3].map((i) => (
        <motion.div
          key={`ring-${i}`}
          className="absolute rounded-full"
          style={{
            width: 180 + i * 44,
            height: 180 + i * 44,
            border: `1px solid ${config.secondary}`,
            opacity: 0.3 / i,
          }}
          animate={{
            scale: [1, 1.12, 1],
            opacity: [0.3 / i, 0.08 / i, 0.3 / i],
          }}
          transition={{
            duration: 2.5,
            delay: i * 0.35,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}

      {/* Outer glow ring */}
      <motion.div
        className="absolute rounded-full"
        style={{
          width: 200,
          height: 200,
          background: `radial-gradient(circle, transparent 50%, ${config.glow} 100%)`,
        }}
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Core orb */}
      <motion.div
        key={emotion}
        initial={{ scale: 0.7, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        className="rounded-full flex items-center justify-center relative overflow-hidden"
        style={{
          width: 180,
          height: 180,
          background: config.gradient,
          boxShadow: `0 0 40px ${config.glow}, 0 0 80px ${config.glow}, inset 0 0 30px rgba(0,0,0,0.3)`,
        }}
      >
        {/* Inner shimmer */}
        <motion.div
          className="absolute inset-0 rounded-full"
          style={{
            background: 'radial-gradient(circle at 35% 35%, rgba(255,255,255,0.3), transparent 60%)',
          }}
          animate={{ opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Emoji */}
        <span className="text-5xl relative z-10 select-none" style={{ filter: 'drop-shadow(0 2px 8px rgba(0,0,0,0.4))' }}>
          {config.emoji}
        </span>
      </motion.div>
    </div>
  );
};

export default EmotionOrb;
