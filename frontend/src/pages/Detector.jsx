import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Power, PowerOff } from 'lucide-react';
import { useSocket } from '../hooks/useSocket';
import { useEmotionHistory } from '../hooks/useEmotionHistory';
import { emotionConfig, applyEmotionTheme } from '../utils/emotionConfig';
import WebcamFeed from '../components/WebcamFeed';
import EmotionOrb from '../components/EmotionOrb';
import EmotionDisplay from '../components/EmotionDisplay';
import EmotionBar from '../components/EmotionBar';
import EmotionHistoryChart from '../components/EmotionHistory';
import MoodStats from '../components/MoodStats';

const Detector = () => {
  const navigate = useNavigate();
  const [demoMode, setDemoMode] = useState(true);
  const { connected, frameData, startStream, stopStream, streaming } = useSocket(demoMode);

  const currentEmotion = frameData?.emotion || 'neutral';
  const currentConfidence = frameData?.confidence || 0;
  const currentScores = frameData?.scores || {};

  const { history, sessionStats, dominantEmotion, dominantPercent, resetStats } = useEmotionHistory(
    streaming ? currentEmotion : null,
    streaming ? currentConfidence : null
  );

  const [sessionTime, setSessionTime] = useState(0);
  const [isActive, setIsActive] = useState(false);

  // Session timer
  useEffect(() => {
    if (!isActive) return;
    const interval = setInterval(() => {
      setSessionTime(Date.now() - sessionStats.startTime);
    }, 1000);
    return () => clearInterval(interval);
  }, [isActive, sessionStats.startTime]);

  // Apply dynamic emotion theme
  useEffect(() => {
    if (streaming && currentEmotion) {
      applyEmotionTheme(currentEmotion);
    }
  }, [currentEmotion, streaming]);

  // Reset theme on unmount
  useEffect(() => {
    return () => applyEmotionTheme('neutral');
  }, []);

  const handleStart = useCallback(() => {
    startStream();
    setIsActive(true);
    resetStats();
  }, [startStream, resetStats]);

  const handleStop = useCallback(() => {
    stopStream();
    setIsActive(false);
  }, [stopStream]);

  const formatTime = (ms) => {
    const s = Math.floor(ms / 1000);
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = s % 60;
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'var(--bg)' }}>
      {/* Header */}
      <header className="flex items-center justify-between px-4 md:px-6 py-3" style={{ borderBottom: '1px solid var(--border)' }}>
        <div className="flex items-center gap-4">
          <button onClick={() => navigate('/')} className="p-2 transition-colors hover:opacity-70" style={{ color: 'var(--muted)' }}>
            <ArrowLeft size={18} />
          </button>
          <h1 className="font-display font-bold text-lg tracking-wider" style={{ color: 'var(--emotion-primary)' }}>
            ◈ EMOSCAN
          </h1>
        </div>

        <div className="flex items-center gap-2 mono text-xs" style={{ fontSize: 11 }}>
          <div className="w-1.5 h-1.5 rounded-full blink" style={{ background: streaming ? '#30d158' : connected ? '#ffd60a' : '#ff453a' }} />
          <span style={{ color: 'var(--muted)' }}>
            {streaming ? 'SCANNING ACTIVE' : connected ? 'CONNECTED' : 'OFFLINE'}
          </span>
          {demoMode && (
            <span className="ml-2 px-2 py-0.5 text-xs" style={{ background: 'rgba(191,90,242,0.15)', color: '#bf5af2', fontSize: 9 }}>DEMO</span>
          )}
        </div>

        <div className="mono text-sm tabular-nums" style={{ color: 'var(--muted)' }}>
          SESSION {formatTime(sessionTime)}
        </div>
      </header>

      {/* Main content */}
      <div className="flex-1 flex flex-col lg:flex-row gap-4 p-4 md:p-6">
        {/* Left: Webcam */}
        <div className="lg:w-[55%] flex flex-col gap-4">
          <WebcamFeed frameData={streaming ? frameData : null} demoMode={demoMode && streaming} />

          {/* Controls */}
          <div className="flex items-center gap-3">
            {!streaming ? (
              <motion.button
                id="start-scan-btn"
                onClick={handleStart}
                className="flex-1 flex items-center justify-center gap-2 py-3 mono text-sm font-bold tracking-wider transition-all duration-300"
                style={{ border: '2px solid #30d158', color: '#30d158', background: 'rgba(48,209,88,0.05)' }}
                whileHover={{ background: 'rgba(48,209,88,0.15)', boxShadow: '0 0 20px rgba(48,209,88,0.2)' }}
                whileTap={{ scale: 0.98 }}
              >
                <Power size={16} /> START SCAN
              </motion.button>
            ) : (
              <motion.button
                id="stop-scan-btn"
                onClick={handleStop}
                className="flex-1 flex items-center justify-center gap-2 py-3 mono text-sm font-bold tracking-wider transition-all duration-300"
                style={{ border: '2px solid #ff453a', color: '#ff453a', background: 'rgba(255,69,58,0.05)' }}
                whileHover={{ background: 'rgba(255,69,58,0.15)', boxShadow: '0 0 20px rgba(255,69,58,0.2)' }}
                whileTap={{ scale: 0.98 }}
              >
                <PowerOff size={16} /> STOP SCAN
              </motion.button>
            )}

            <button
              onClick={() => setDemoMode(!demoMode)}
              className="px-4 py-3 mono text-xs tracking-wider transition-all duration-300"
              style={{
                border: '1px solid var(--border)',
                color: demoMode ? '#bf5af2' : 'var(--muted)',
                background: demoMode ? 'rgba(191,90,242,0.08)' : 'transparent',
                fontSize: 10,
              }}
            >
              {demoMode ? 'DEMO MODE' : 'LIVE MODE'}
            </button>
          </div>
        </div>

        {/* Right: Emotion panel */}
        <div className="lg:w-[45%] flex flex-col gap-4">
          {/* Orb + Display */}
          <div className="glass-card p-6 flex flex-col items-center gap-4">
            <EmotionOrb emotion={streaming ? currentEmotion : 'neutral'} />
            <EmotionDisplay emotion={streaming ? currentEmotion : 'neutral'} confidence={streaming ? currentConfidence : 0} />
          </div>

          {/* Confidence Bars */}
          <div className="glass-card p-4">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-1.5 h-1.5 rounded-full" style={{ background: 'var(--emotion-primary)' }} />
              <span className="mono text-xs tracking-widest" style={{ color: 'var(--muted)', fontSize: 10 }}>EMOTION ANALYSIS</span>
            </div>
            <EmotionBar scores={streaming ? currentScores : {}} dominantEmotion={streaming ? currentEmotion : 'neutral'} />
          </div>

          {/* Session Stats */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-1.5 h-1.5 rounded-full" style={{ background: 'var(--emotion-primary)' }} />
              <span className="mono text-xs tracking-widest" style={{ color: 'var(--muted)', fontSize: 10 }}>SESSION STATS</span>
            </div>
            <MoodStats
              dominantEmotion={dominantEmotion}
              dominantPercent={dominantPercent}
              sessionStats={sessionStats}
              sessionTime={sessionTime}
            />
          </div>
        </div>
      </div>

      {/* Bottom: History chart */}
      <EmotionHistoryChart history={history} />
    </div>
  );
};

export default Detector;
