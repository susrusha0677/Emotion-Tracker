import { emotionConfig } from '../utils/emotionConfig';

const MoodStats = ({ dominantEmotion, dominantPercent, sessionStats, sessionTime }) => {
  const config = emotionConfig[dominantEmotion] || emotionConfig.neutral;

  const formatTime = (ms) => {
    const totalSec = Math.floor(ms / 1000);
    const h = Math.floor(totalSec / 3600);
    const m = Math.floor((totalSec % 3600) / 60);
    const s = totalSec % 60;
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const stats = [
    { label: 'DOMINANT', value: `${config.emoji} ${config.label}`, sub: `${dominantPercent}% of time`, color: config.primary },
    { label: 'SESSION TIME', value: formatTime(sessionTime), sub: 'elapsed', color: 'var(--emotion-primary)' },
    { label: 'TOTAL FRAMES', value: sessionStats.totalFrames.toLocaleString(), sub: 'analyzed', color: 'var(--emotion-primary)' },
    { label: 'AVG CONF.', value: `${sessionStats.avgConfidence}%`, sub: 'mean confidence', color: 'var(--emotion-primary)' },
  ];

  return (
    <div className="grid grid-cols-2 gap-2">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="glass-card px-3 py-2.5 flex flex-col"
          style={{ borderColor: `${stat.color}15` }}
        >
          <span className="mono text-xs tracking-widest" style={{ color: 'var(--muted)', fontSize: 9 }}>
            {stat.label}
          </span>
          <span className="mono text-sm font-bold mt-0.5 tabular-nums" style={{ color: stat.color }}>
            {stat.value}
          </span>
          <span className="mono text-xs" style={{ color: 'var(--muted)', fontSize: 9 }}>
            {stat.sub}
          </span>
        </div>
      ))}
    </div>
  );
};

export default MoodStats;
