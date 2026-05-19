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
    <div className="space-y-2 w-full">
      {sortedEmotions.map(({ key, score, config }) => {
        const isActive = key === dominantEmotion;
        return (
          <div key={key} className="flex items-center gap-3">
            {/* Emoji */}
            <span className="text-sm w-5 text-center">{config.emoji}</span>

            {/* Label */}
            <span
              className="mono text-xs w-24 tracking-wider"
              style={{
                color: isActive ? config.primary : 'var(--muted)',
                fontWeight: isActive ? 700 : 400,
              }}
            >
              {config.label}
            </span>

            {/* Bar track */}
            <div className="flex-1 h-2 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.05)' }}>
              <div
                className="h-full rounded-full"
                style={{
                  width: `${Math.min(score, 100)}%`,
                  background: isActive ? config.gradient : config.primary,
                  opacity: isActive ? 1 : 0.5,
                  transition: 'width 0.3s ease, opacity 0.3s ease',
                  boxShadow: isActive ? `0 0 8px ${config.glow}` : 'none',
                }}
              />
            </div>

            {/* Percentage */}
            <span
              className="mono text-xs w-14 text-right tabular-nums"
              style={{
                color: isActive ? '#fff' : 'var(--muted)',
                fontWeight: isActive ? 700 : 400,
              }}
            >
              {score.toFixed(1)}%
            </span>
          </div>
        );
      })}
    </div>
  );
};

export default EmotionBar;
