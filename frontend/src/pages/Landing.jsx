import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, Brain, BarChart3, Shield, Zap, Target, Database } from 'lucide-react';
import ParticleField from '../components/ParticleField';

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
    { icon: Camera, title: 'LIVE WEBCAM', desc: 'No upload needed. Real-time webcam analysis at 25 FPS.' },
    { icon: Brain, title: 'DEEPFACE AI', desc: '7 emotion classes. Deep learning neural networks.' },
    { icon: BarChart3, title: 'REAL-TIME ANALYTICS', desc: 'Confidence scores, timeline charts, session stats.' },
  ];

  const stats = [
    { value: 7, suffix: '', label: 'Emotions Detected' },
    { value: 50, prefix: '<', suffix: 'ms', label: 'Analysis Speed' },
    { value: 97, suffix: '%', label: 'Accuracy (FER)' },
    { value: 0, suffix: '', label: 'Data Stored' },
  ];

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Particle background */}
      <div className="absolute inset-0"><ParticleField count={80} /></div>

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
                  style={{ background: '#30d158' }}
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
        {/* Hero */}
        <div className="flex-1 flex items-center justify-center px-6">
          <div className="text-center max-w-3xl">
            {/* Badge */}
            <motion.div
              className="inline-flex items-center gap-2 px-4 py-1.5 mb-8 mono text-xs tracking-widest"
              style={{ border: '1px solid var(--border)', color: 'var(--muted)', fontSize: 10 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <span className="w-1.5 h-1.5 rounded-full blink" style={{ background: '#30d158' }} />
              COMPUTER VISION · DEEPFACE AI · REAL-TIME
            </motion.div>

            {/* Title */}
            <motion.h1
              className="font-display font-bold text-5xl md:text-7xl lg:text-8xl leading-none tracking-tight mb-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.6 }}
            >
              <span className="text-white block">READ YOUR FACE.</span>
              <span className="shimmer-text block mt-2">KNOW YOUR MIND.</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              className="mono text-sm md:text-base mb-10 max-w-lg mx-auto"
              style={{ color: 'var(--muted)' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.0 }}
            >
              Real-time facial emotion detection powered by DeepFace AI
            </motion.p>

            {/* CTA Button */}
            <motion.button
              id="initialize-scanner-btn"
              onClick={() => navigate('/detector')}
              className="group relative px-10 py-4 mono text-sm tracking-widest font-bold transition-all duration-300"
              style={{
                border: '2px solid var(--emotion-primary)',
                background: 'transparent',
                color: 'var(--emotion-primary)',
              }}
              whileHover={{
                backgroundColor: 'var(--emotion-primary)',
                color: '#000',
                boxShadow: '0 0 30px var(--emotion-glow), 0 0 60px var(--emotion-glow)',
              }}
              whileTap={{ scale: 0.97 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 }}
            >
              [ INITIALIZE SCANNER ]
            </motion.button>

            {/* System ready */}
            <motion.div
              className="mt-6 mono text-xs flex items-center justify-center gap-2"
              style={{ color: 'var(--muted)' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5 }}
            >
              <span className="w-2 h-2 rounded-full blink" style={{ background: '#30d158' }} />
              SYSTEM READY
            </motion.div>
          </div>
        </div>

        {/* Features */}
        <motion.div
          className="px-6 pb-12"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.6, duration: 0.6 }}
        >
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4">
            {features.map((f, i) => (
              <div
                key={i}
                className="glass-card p-5 group hover:border-opacity-30 transition-all duration-300"
                style={{ borderColor: 'var(--emotion-primary)' }}
              >
                <f.icon size={20} style={{ color: 'var(--emotion-primary)' }} className="mb-3" />
                <h3 className="font-display font-bold text-sm tracking-wider mb-1">{f.title}</h3>
                <p className="mono text-xs" style={{ color: 'var(--muted)', fontSize: 11 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          className="px-6 pb-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.9 }}
        >
          <div className="max-w-3xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map((s, i) => (
              <div key={i} className="text-center py-4">
                <div className="font-display font-bold text-3xl md:text-4xl" style={{ color: 'var(--emotion-primary)' }}>
                  <CountUp end={s.value} prefix={s.prefix || ''} suffix={s.suffix} />
                </div>
                <div className="mono text-xs mt-1" style={{ color: 'var(--muted)', fontSize: 10 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Footer */}
        <footer
          className="px-6 py-4 text-center mono text-xs"
          style={{ borderTop: '1px solid var(--emotion-primary)', color: 'var(--muted)', fontSize: 10, borderTopColor: 'rgba(0,229,255,0.2)' }}
        >
          EMOTION SCANNER v1.0 — Built with DeepFace + OpenCV + React
        </footer>
      </motion.div>
    </div>
  );
};

export default Landing;
