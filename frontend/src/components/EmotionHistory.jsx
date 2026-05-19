import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { emotionConfig } from '../utils/emotionConfig';

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    const config = emotionConfig[data.emotion] || emotionConfig.neutral;
    return (
      <div
        className="mono text-xs px-3 py-2"
        style={{
          background: 'rgba(13, 21, 32, 0.95)',
          border: `1px solid ${config.primary}40`,
          borderRadius: 4,
          boxShadow: `0 4px 20px rgba(0,0,0,0.5)`,
        }}
      >
        <div className="flex items-center gap-2 mb-1">
          <span>{config.emoji}</span>
          <span style={{ color: config.primary }}>{config.label}</span>
        </div>
        <div style={{ color: '#fff' }}>
          {data.confidence?.toFixed(1)}%
        </div>
      </div>
    );
  }
  return null;
};

const EmotionHistoryChart = ({ history = [] }) => {
  // Transform history into chart data
  const chartData = history.map((point, i) => ({
    time: i,
    emotion: point.emotion,
    confidence: point.confidence,
  }));

  // If not enough data, show placeholder
  if (chartData.length < 2) {
    return (
      <div
        className="w-full flex items-center justify-center mono text-xs"
        style={{
          height: 140,
          background: 'var(--surface)',
          color: 'var(--muted)',
          borderTop: '1px solid var(--border)',
        }}
      >
        <div className="flex flex-col items-center gap-2">
          <div className="flex gap-1">
            {[...Array(12)].map((_, i) => (
              <div
                key={i}
                className="rounded-full"
                style={{
                  width: 3,
                  height: 8 + Math.random() * 20,
                  background: 'var(--emotion-primary)',
                  opacity: 0.15 + Math.random() * 0.15,
                }}
              />
            ))}
          </div>
          <span>AWAITING EMOTION DATA...</span>
        </div>
      </div>
    );
  }

  return (
    <div
      className="w-full"
      style={{
        height: 140,
        background: 'var(--surface)',
        borderTop: '1px solid var(--border)',
      }}
    >
      <div className="flex items-center gap-2 px-4 pt-2 pb-1">
        <div
          className="w-1.5 h-1.5 rounded-full blink"
          style={{ background: 'var(--emotion-primary)' }}
        />
        <span
          className="mono text-xs tracking-widest"
          style={{ color: 'var(--muted)', fontSize: 10 }}
        >
          EMOTION TIMELINE — LAST {chartData.length} FRAMES
        </span>
      </div>
      <ResponsiveContainer width="100%" height={110}>
        <LineChart data={chartData} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
          <XAxis dataKey="time" hide />
          <YAxis domain={[0, 100]} hide />
          <Tooltip content={<CustomTooltip />} />
          <Line
            type="monotone"
            dataKey="confidence"
            stroke="var(--emotion-primary)"
            strokeWidth={2}
            dot={false}
            isAnimationActive={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default EmotionHistoryChart;
