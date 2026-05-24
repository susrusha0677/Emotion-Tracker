import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, Brain, BarChart3, Shield, Zap, Target, Eye, Cpu, Activity } from 'lucide-react';
import ParticleField from '../components/ParticleField';
import Footer from '../components/Footer';
import { emotionConfig } from '../utils/emotionConfig';

const BOOT_LINES = [
  { text: '> INITIALIZING NEURAL PERCEPTION ENGINE...', delay: 0 },
  { text: '> LOADING FACIAL LANDMARK MODELS... [████████████] 100%', delay: 600 },
  { text: '> CALIBRATING EMOTION CLASSIFIERS...', delay: 1200 },
  { text: '> DEEPFACE MODEL LOADED SUCCESSFULLY', delay: 1800 },
  { text: '> EMOTION CLASSIFICATION READY', delay: 2400 },
  { text: '> PRESS START TO BEGIN SCAN', delay: 2800 },
];

const CountUp = ({ end, duration = 2000, suffix = '', prefix = '' }) => {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setStarted(true);
    }, { threshold: 0.5 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    const step = end / (duration / 16);
    let current = 0;
    const timer = setInterval(() => {
      current += step;
      if (current >= end) { setCount(end); clearInterval(timer); }
      else setCount(Math.floor(current));
    }, 16);
    return () => clearInterval(timer);
  }, [started, end, duration]);

  return <span ref={ref}>{prefix}{typeof end === 'number' ? count : end}{suffix}</span>;
};

const stagger = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.3 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 30, filter: 'blur(4px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.6, ease: 'easeOut' } },
};

const Landing = () => {
  const navigate = useNavigate();
  const [bootComplete, setBootComplete] = useState(false);
  const [visibleLines, setVisibleLines] = useState([]);

  useEffect(() => {
    BOOT_LINES.forEach((line, i) => {
      setTimeout(() => {
        setVisibleLines((prev) => [...prev, line.text]);
        if (i === BOOT_LINES.length - 1) {
          setTimeout(() => setBootComplete(true), 500);
        }
      }, line.delay);
    });
  }, []);

  const features = [
    { icon: Camera, title: 'LIVE WEBCAM', desc: 'No upload needed. Real-time webcam analysis with continuous frame processing.', num: '01' },
    { icon: Brain, title: 'DEEPFACE AI', desc: '7 emotion classes powered by deep learning neural networks for accurate detection.', num: '02' },
    { icon: BarChart3, title: 'REAL-TIME ANALYTICS', desc: 'Live confidence scores, timeline charts, session statistics and mood tracking.', num: '03' },
  ];

  const steps = [
    { icon: Eye, title: 'DETECT', desc: 'Webcam captures your facial expressions in real-time' },
    { icon: Cpu, title: 'ANALYZE', desc: 'DeepFace AI processes micro-expressions and facial landmarks' },
    { icon: Activity, title: 'VISUALIZE', desc: 'Results displayed with dynamic HUD overlays and analytics' },
  ];

  const stats = [
    { value: 7, suffix: '', label: 'Emotions Detected' },
    { value: 50, prefix: '<', suffix: 'ms', label: 'Analysis Speed' },
    { value: 97, suffix: '%', label: 'Accuracy (FER)' },
    { value: 0, suffix: '', label: 'Data Stored' },
  ];

  const emotionShowcase = Object.entries(emotionConfig).map(([key, config]) => ({
    key,
    ...config,
  }));

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background layers */}
      <div className="aurora-bg" />
      <div className="flowing-grid" />
      <div className="absolute inset-0"><ParticleField count={100} /></div>

      {/* Boot sequence overlay */}
      <AnimatePresence>
        {!bootComplete && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center"
            style={{ background: '#03050a' }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="max-w-xl w-full px-6">
              <div className="mono text-sm space-y-2" style={{ color: '#30d158' }}>
                {visibleLines.map((line, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3 }}
                    style={{ textShadow: '0 0 10px rgba(48, 209, 88, 0.3)' }}
                  >
                    {line}
                  </motion.div>
                ))}
              </div>
              <motion.div
                className="mt-6 h-1 rounded-full overflow-hidden"
                style={{ background: 'rgba(48, 209, 88, 0.15)' }}
              >
                <motion.div
                  className="h-full rounded-full"
                  style={{ background: '#30d158', boxShadow: '0 0 15px rgba(48, 209, 88, 0.5)' }}
                  initial={{ width: '0%' }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 2.8, ease: 'easeInOut' }}
                />
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main content */}
      <motion.div
        className="relative z-10 min-h-screen flex flex-col"
        initial={{ opacity: 0 }}
        animate={{ opacity: bootComplete ? 1 : 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        {/* Navigation bar */}
        <motion.nav
          className="flex items-center justify-between px-6 md:px-10 py-4"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          <div className="flex items-center gap-3">
            <div className="w-2.5 h-2.5 rounded-full blink" style={{ background: 'var(--emotion-primary)', boxShadow: '0 0 8px var(--emotion-glow)' }} />
            <span className="font-display font-bold text-lg tracking-wider" style={{ color: 'var(--emotion-primary)' }}>◈ EMOSCAN</span>
          </div>
          <div className="flex items-center gap-4">
            <motion.button
              onClick={() => navigate('/about')}
              className="mono text-xs tracking-widest transition-all duration-200"
              style={{ color: 'var(--muted)', fontSize: 10 }}
              whileHover={{ color: 'var(--emotion-primary)' }}
            >
              ABOUT
            </motion.button>
            <span className="mono text-xs tracking-widest" style={{ color: 'var(--muted)', fontSize: 10 }}>v1.0</span>
          </div>
        </motion.nav>

        {/* Hero */}
        <div className="flex-1 flex items-center justify-center px-6 relative">
          <div className="hero-glow" />
          <motion.div
            className="text-center max-w-3xl relative z-10"
            variants={stagger}
            initial="hidden"
            animate="show"
          >
            {/* Badge */}
            <motion.div
              variants={fadeUp}
              className="inline-flex items-center gap-3 px-5 py-2 mb-8 mono text-xs tracking-widest"
              style={{
                border: '1px solid rgba(0, 229, 255, 0.15)',
                background: 'rgba(0, 229, 255, 0.03)',
                backdropFilter: 'blur(8px)',
                color: 'var(--muted)',
                fontSize: 10,
                borderRadius: 2,
              }}
            >
              <span className="w-1.5 h-1.5 rounded-full blink" style={{ background: '#30d158', boxShadow: '0 0 6px rgba(48, 209, 88, 0.4)' }} />
              COMPUTER VISION · DEEPFACE AI · REAL-TIME
            </motion.div>

            {/* Title */}
            <motion.h1
              variants={fadeUp}
              className="font-display font-bold text-5xl md:text-7xl lg:text-8xl leading-none tracking-tight mb-6"
            >
              <span className="text-white block" style={{ textShadow: '0 0 60px rgba(255,255,255,0.1)' }}>READ YOUR FACE.</span>
              <span className="shimmer-text block mt-2">KNOW YOUR MIND.</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              variants={fadeUp}
              className="mono text-sm md:text-base mb-10 max-w-lg mx-auto"
              style={{ color: 'var(--muted)', lineHeight: 1.8 }}
            >
              Real-time facial emotion detection powered by DeepFace AI.
              <br />
              <span style={{ color: 'rgba(0, 229, 255, 0.6)' }}>7 emotions • Zero data storage • Instant results</span>
            </motion.p>

            {/* CTA Button */}
            <motion.div variants={fadeUp}>
              <motion.button
                id="initialize-scanner-btn"
                onClick={() => navigate('/detector')}
                className="group relative px-12 py-4 mono text-sm tracking-widest font-bold transition-all duration-300 pulse-ring"
                style={{
                  border: '2px solid var(--emotion-primary)',
                  background: 'rgba(0, 229, 255, 0.05)',
                  color: 'var(--emotion-primary)',
                  position: 'relative',
                  overflow: 'hidden',
                }}
                whileHover={{
                  backgroundColor: 'var(--emotion-primary)',
                  color: '#000',
                  boxShadow: '0 0 40px var(--emotion-glow), 0 0 80px var(--emotion-glow), inset 0 0 20px rgba(255,255,255,0.1)',
                }}
                whileTap={{ scale: 0.97 }}
              >
                [ INITIALIZE SCANNER ]
              </motion.button>
            </motion.div>

            {/* System ready */}
            <motion.div
              variants={fadeUp}
              className="mt-8 mono text-xs flex items-center justify-center gap-3"
              style={{ color: 'var(--muted)' }}
            >
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full blink" style={{ background: '#30d158', boxShadow: '0 0 6px rgba(48, 209, 88, 0.3)' }} />
                SYSTEM READY
              </div>
              <span style={{ color: 'var(--border)' }}>|</span>
              <span>WEBCAM ACCESS REQUIRED</span>
            </motion.div>
          </motion.div>
        </div>

        {/* Neon divider */}
        <div className="neon-divider" />

        {/* Features */}
        <motion.div
          className="px-6 pb-12"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-8">
            <span className="mono text-xs tracking-widest" style={{ color: 'var(--emotion-primary)', fontSize: 10 }}>// CAPABILITIES</span>
            <h2 className="font-display font-bold text-2xl md:text-3xl text-white mt-2 tracking-wider">CORE FEATURES</h2>
          </div>
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-5">
            {features.map((f, i) => (
              <motion.div
                key={i}
                className="glass-card p-6 group relative overflow-hidden"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.5 }}
              >
                {/* Feature number watermark */}
                <span
                  className="absolute top-3 right-4 font-display font-bold text-4xl"
                  style={{ color: 'rgba(0, 229, 255, 0.04)' }}
                >
                  {f.num}
                </span>
                <div className="flex items-center gap-3 mb-3">
                  <div
                    className="p-2 rounded"
                    style={{ background: 'rgba(0, 229, 255, 0.08)', border: '1px solid rgba(0, 229, 255, 0.1)' }}
                  >
                    <f.icon size={18} style={{ color: 'var(--emotion-primary)' }} className="icon-glow" />
                  </div>
                  <h3 className="font-display font-bold text-sm tracking-wider">{f.title}</h3>
                </div>
                <p className="mono text-xs leading-relaxed" style={{ color: 'var(--muted)', fontSize: 11 }}>{f.desc}</p>
                {/* Bottom accent line */}
                <div
                  className="absolute bottom-0 left-0 right-0 h-[1px]"
                  style={{
                    background: 'linear-gradient(90deg, transparent, var(--emotion-primary), transparent)',
                    opacity: 0.2,
                    transition: 'opacity 0.3s',
                  }}
                />
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Neon divider */}
        <div className="neon-divider" />

        {/* How It Works */}
        <motion.div
          className="px-6 py-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-10">
            <span className="mono text-xs tracking-widest" style={{ color: 'var(--emotion-primary)', fontSize: 10 }}>// PROCESS</span>
            <h2 className="font-display font-bold text-2xl md:text-3xl text-white mt-2 tracking-wider">HOW IT WORKS</h2>
          </div>
          <div className="max-w-3xl mx-auto flex flex-col md:flex-row items-stretch gap-0">
            {steps.map((s, i) => (
              <motion.div
                key={i}
                className="flex-1 text-center px-6 py-8 relative"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2, duration: 0.5 }}
              >
                {/* Step number circle */}
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4 relative"
                  style={{
                    background: 'rgba(0, 229, 255, 0.06)',
                    border: '1px solid rgba(0, 229, 255, 0.15)',
                    boxShadow: '0 0 20px var(--emotion-glow)',
                  }}
                >
                  <s.icon size={22} style={{ color: 'var(--emotion-primary)' }} />
                </div>
                {/* Connector line */}
                {i < steps.length - 1 && (
                  <div
                    className="hidden md:block absolute top-1/2 -right-4 w-8 h-[1px]"
                    style={{ background: 'linear-gradient(90deg, var(--emotion-primary), transparent)', opacity: 0.3 }}
                  />
                )}
                <h3 className="font-display font-bold text-base tracking-wider mb-2" style={{ color: 'var(--emotion-primary)' }}>{s.title}</h3>
                <p className="mono text-xs" style={{ color: 'var(--muted)', fontSize: 11, lineHeight: 1.6 }}>{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Neon divider */}
        <div className="neon-divider" />

        {/* Stats */}
        <motion.div
          className="px-6 py-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="max-w-3xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((s, i) => (
              <motion.div
                key={i}
                className="text-center py-6 relative"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
              >
                <div
                  className="font-display font-bold text-4xl md:text-5xl stat-glow"
                  style={{ color: 'var(--emotion-primary)' }}
                >
                  <CountUp end={s.value} prefix={s.prefix || ''} suffix={s.suffix} />
                </div>
                <div className="mono text-xs mt-2 tracking-widest" style={{ color: 'var(--muted)', fontSize: 10 }}>{s.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Neon divider */}
        <div className="neon-divider" />

        {/* Emotion Showcase */}
        <motion.div
          className="px-6 py-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-8">
            <span className="mono text-xs tracking-widest" style={{ color: 'var(--emotion-primary)', fontSize: 10 }}>// DETECTION RANGE</span>
            <h2 className="font-display font-bold text-2xl md:text-3xl text-white mt-2 tracking-wider">SUPPORTED EMOTIONS</h2>
          </div>
          <div className="max-w-4xl mx-auto flex flex-wrap justify-center gap-3">
            {emotionShowcase.map((e, i) => (
              <motion.div
                key={e.key}
                className="flex items-center gap-2 px-4 py-2.5 rounded-sm"
                style={{
                  background: `${e.primary}08`,
                  border: `1px solid ${e.primary}20`,
                  transition: 'all 0.3s ease',
                }}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.3 }}
                whileHover={{
                  borderColor: `${e.primary}60`,
                  boxShadow: `0 0 15px ${e.glow}`,
                  scale: 1.05,
                }}
              >
                <span className="text-lg">{e.emoji}</span>
                <span className="mono text-xs font-bold tracking-wider" style={{ color: e.primary, fontSize: 11 }}>{e.label}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Footer */}
        <Footer />
      </motion.div>
    </div>
  );
};

export default Landing;
