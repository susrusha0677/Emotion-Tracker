import { useState, useEffect, useCallback } from 'react';

export const useEmotionHistory = (currentEmotion, confidence, maxPoints = 60) => {
  const [history, setHistory] = useState([]);
  const [sessionStats, setSessionStats] = useState({
    emotionCounts: {},
    totalFrames: 0,
    avgConfidence: 0,
    startTime: Date.now(),
  });

  useEffect(() => {
    if (!currentEmotion || confidence === undefined) return;

    const point = {
      time: Date.now(),
      emotion: currentEmotion,
      confidence: Math.round(confidence * 10) / 10,
    };

    setHistory((prev) => [...prev.slice(-(maxPoints - 1)), point]);

    setSessionStats((prev) => {
      const counts = { ...prev.emotionCounts };
      counts[currentEmotion] = (counts[currentEmotion] || 0) + 1;
      const total = prev.totalFrames + 1;
      const avgConf = ((prev.avgConfidence * prev.totalFrames) + confidence) / total;
      return {
        emotionCounts: counts,
        totalFrames: total,
        avgConfidence: Math.round(avgConf * 10) / 10,
        startTime: prev.startTime,
      };
    });
  }, [currentEmotion, confidence, maxPoints]);

  const dominantEmotion = Object.entries(sessionStats.emotionCounts)
    .sort((a, b) => b[1] - a[1])[0]?.[0] || 'neutral';

  const dominantPercent = sessionStats.totalFrames > 0
    ? Math.round((sessionStats.emotionCounts[dominantEmotion] || 0) / sessionStats.totalFrames * 100)
    : 0;

  const resetStats = useCallback(() => {
    setHistory([]);
    setSessionStats({
      emotionCounts: {},
      totalFrames: 0,
      avgConfidence: 0,
      startTime: Date.now(),
    });
  }, []);

  return { history, sessionStats, dominantEmotion, dominantPercent, resetStats };
};
