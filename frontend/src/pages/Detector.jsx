import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Power, PowerOff, Radio } from 'lucide-react';
import { useSocket } from '../hooks/useSocket';
import { useEmotionHistory } from '../hooks/useEmotionHistory';
import { emotionConfig, applyEmotionTheme } from '../utils/emotionConfig';
import WebcamFeed from '../components/WebcamFeed';
import EmotionOrb from '../components/EmotionOrb';
import EmotionDisplay from '../components/EmotionDisplay';
import EmotionBar from '../components/EmotionBar';
import EmotionHistoryChart from '../components/EmotionHistory';
import MoodStats from '../components/MoodStats';

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: 'easeOut' },
  }),
};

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
      <motion.header
        className="flex items-center justify-between px-4 md:px-6 py-3 relative"
        style={{
          borderBottom: '1px solid var(--border)',
          background: 'rgba(3, 5, 10, 0.8)',
          backdropFilter: 'blur(12px)',
          zIndex: 20,
        }}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center gap-4">
          <motion.button
            onClick={() => navigate('/')}
            className="p-2 transition-all duration-300 rounded"
            style={{ color: 'var(--muted)' }}
            whileHover={{ color: 'var(--emotion-primary)', background: 'rgba(0, 229, 255, 0.08)' }}
            whileTap={{ scale: 0.95 }}
          >
            <ArrowLeft size={18} />
          </motion.button>
          <h1 className="font-display font-bold text-lg tracking-wider flex items-center gap-2" style={{ color: 'var(--emotion-primary)' }}>
            <span style={{ filter: 'drop-shadow(0 0 6px var(--emotion-glow))' }}>◈</span>
            EMOSCAN
          </h1>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 mono text-xs" style={{ fontSize: 11 }}>
            <div
              className="w-2 h-2 rounded-full blink"
              style={{
                background: streaming ? '#30d158' : connected ? '#ffd60a' : '#ff453a',
                boxShadow: `0 0 8px ${streaming ? 'rgba(48,209,88,0.4)' : connected ? 'rgba(255,214,10,0.4)' : 'rgba(255,69,58,0.4)'}`,
              }}
            />
            <span style={{ color: 'var(--muted)' }}>
              {streaming ? 'SCANNING' : connected ? 'CONNECTED' : 'OFFLINE'}
            </span>
            {demoMode && (
              <span
                className="ml-1 px-2 py-0.5 rounded-sm text-xs"
                style={{ background: 'rgba(191,90,242,0.15)', color: '#bf5af2', fontSize: 9, border: '1px solid rgba(191,90,242,0.2)' }}
              >
                DEMO
              </span>
            )}
          </div>

          <div
            className="mono text-sm tabular-nums px-3 py-1 rounded-sm"
            style={{
              color: 'var(--emotion-primary)',
              background: 'rgba(0, 229, 255, 0.05)',
              border: '1px solid rgba(0, 229, 255, 0.1)',
              textShadow: '0 0 10px var(--emotion-glow)',
            }}
          >
            {formatTime(sessionTime)}
          </div>
        </div>
      </motion.header>

      {/* Main content */}
      <div className="flex-1 flex flex-col lg:flex-row gap-4 p-4 md:p-6">
        {/* Left: Webcam */}
        <motion.div
          className="lg:w-[55%] flex flex-col gap-4"
          variants={fadeIn}
          custom={0}
          initial="hidden"
          animate="show"
        >
          <WebcamFeed frameData={streaming ? frameData : null} demoMode={demoMode && streaming} />

          {/* Controls */}
          <div className="flex items-center gap-3">
            {!streaming ? (
              <motion.button
                id="start-scan-btn"
                onClick={handleStart}
                className="flex-1 flex items-center justify-center gap-2 py-3.5 mono text-sm font-bold tracking-wider transition-all duration-300 relative overflow-hidden"
                style={{
                  border: '2px solid #30d158',
                  color: '#30d158',
                  background: 'rgba(48,209,88,0.05)',
                }}
                whileHover={{
                  background: 'rgba(48,209,88,0.15)',
                  boxShadow: '0 0 25px rgba(48,209,88,0.2), inset 0 0 25px rgba(48,209,88,0.05)',
                }}
                whileTap={{ scale: 0.98 }}
              >
                <Power size={16} /> START SCAN
              </motion.button>
            ) : (
              <motion.button
                id="stop-scan-btn"
                onClick={handleStop}
                className="flex-1 flex items-center justify-center gap-2 py-3.5 mono text-sm font-bold tracking-wider transition-all duration-300"
                style={{
                  border: '2px solid #ff453a',
                  color: '#ff453a',
                  background: 'rgba(255,69,58,0.05)',
                }}
                whileHover={{
                  background: 'rgba(255,69,58,0.15)',
                  boxShadow: '0 0 25px rgba(255,69,58,0.2), inset 0 0 25px rgba(255,69,58,0.05)',
                }}
                whileTap={{ scale: 0.98 }}
              >
                <PowerOff size={16} /> STOP SCAN
              </motion.button>
            )}

            <motion.button
              onClick={() => setDemoMode(!demoMode)}
              className="px-4 py-3.5 mono text-xs tracking-wider transition-all duration-300 flex items-center gap-2"
              style={{
                border: `1px solid ${demoMode ? 'rgba(191,90,242,0.3)' : 'var(--border)'}`,
                color: demoMode ? '#bf5af2' : 'var(--muted)',
                background: demoMode ? 'rgba(191,90,242,0.08)' : 'transparent',
                fontSize: 10,
              }}
              whileHover={{
                borderColor: demoMode ? 'rgba(191,90,242,0.5)' : 'rgba(0, 229, 255, 0.2)',
                boxShadow: demoMode ? '0 0 15px rgba(191,90,242,0.15)' : '0 0 15px var(--emotion-glow)',
              }}
            >
              <Radio size={12} />
              {demoMode ? 'DEMO MODE' : 'LIVE MODE'}
            </motion.button>
          </div>
        </motion.div>

        {/* Right: Emotion panel */}
        <motion.div
          className="lg:w-[45%] flex flex-col gap-4"
          variants={fadeIn}
          custom={1}
          initial="hidden"
          animate="show"
        >
          {/* Orb + Display */}
          <div className="glass-card p-6 flex flex-col items-center gap-4 relative overflow-hidden">
            {/* Subtle background gradient */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: `radial-gradient(ellipse at center, var(--emotion-glow), transparent 70%)`,
                opacity: 0.15,
                transition: 'background 0.6s ease',
              }}
            />
            <EmotionOrb emotion={streaming ? currentEmotion : 'neutral'} />
            <EmotionDisplay emotion={streaming ? currentEmotion : 'neutral'} confidence={streaming ? currentConfidence : 0} />
          </div>

          {/* Confidence Bars */}
          <div className="glass-card p-4">
            <div className="flex items-center gap-2 mb-3">
              <div
                className="w-1.5 h-1.5 rounded-full"
                style={{ background: 'var(--emotion-primary)', boxShadow: '0 0 6px var(--emotion-glow)' }}
              />
              <span className="mono text-xs tracking-widest" style={{ color: 'var(--muted)', fontSize: 10 }}>EMOTION ANALYSIS</span>
            </div>
            <EmotionBar scores={streaming ? currentScores : {}} dominantEmotion={streaming ? currentEmotion : 'neutral'} />
          </div>

          {/* Session Stats */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div
                className="w-1.5 h-1.5 rounded-full"
                style={{ background: 'var(--emotion-primary)', boxShadow: '0 0 6px var(--emotion-glow)' }}
              />
              <span className="mono text-xs tracking-widest" style={{ color: 'var(--muted)', fontSize: 10 }}>SESSION STATS</span>
            </div>
            <MoodStats
              dominantEmotion={dominantEmotion}
              dominantPercent={dominantPercent}
              sessionStats={sessionStats}
              sessionTime={sessionTime}
            />
          </div>
        </motion.div>
      </div>

      {/* Bottom: History chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
      >
        <EmotionHistoryChart history={history} />
      </motion.div>
    </div>
  );
};

export default Detector;
