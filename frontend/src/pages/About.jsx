import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Shield,
  Lock,
  Eye,
  Server,
  HelpCircle,
  ChevronDown,
  Brain,
  Cpu,
  Zap,
  GitBranch,
  Users,
  Globe,
} from 'lucide-react';
import { useState } from 'react';
import ParticleField from '../components/ParticleField';
import Footer from '../components/Footer';

const fadeUp = {
  hidden: { opacity: 0, y: 30, filter: 'blur(4px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.6, ease: 'easeOut' } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
};

const FAQ_ITEMS = [
  {
    q: 'Is my webcam data sent to any server?',
    a: 'In Live Mode, video frames are streamed only to your local Flask backend via WebSocket. No data is ever sent to external servers. In Demo Mode, no webcam access is used at all — the interface runs on simulated data.',
  },
  {
    q: 'What emotions can EMOSCAN detect?',
    a: 'EMOSCAN detects 7 fundamental emotions: Happy, Sad, Angry, Neutral, Surprise, Disgust, and Fear. These are based on the Facial Action Coding System (FACS) and analyzed using the DeepFace AI framework.',
  },
  {
    q: 'Do I need a GPU to run the backend?',
    a: 'No. DeepFace uses lightweight pre-trained models that run efficiently on CPU. However, a CUDA-compatible GPU will provide faster inference for real-time analysis.',
  },
  {
    q: 'What browsers are supported?',
    a: 'EMOSCAN works best in modern Chromium-based browsers (Chrome, Edge, Brave) and Firefox. Safari has limited WebSocket support which may affect real-time streaming performance.',
  },
  {
    q: 'Can I use EMOSCAN on mobile devices?',
    a: 'The frontend is fully responsive. However, the backend requires a Python environment with OpenCV, which typically runs on a desktop or server. You can access the frontend from a mobile browser if the backend is hosted on a reachable server.',
  },
  {
    q: 'How accurate is the emotion detection?',
    a: 'DeepFace achieves ~97% accuracy on the FER-2013 benchmark dataset. Real-world accuracy depends on lighting conditions, camera quality, face angle, and distance from the camera.',
  },
];

const FAQItem = ({ item, isOpen, onToggle }) => (
  <motion.div
    className="glass-card overflow-hidden"
    initial={false}
  >
    <motion.button
      onClick={onToggle}
      className="w-full flex items-center justify-between p-5 text-left mono text-sm tracking-wider transition-all duration-300"
      style={{ color: isOpen ? 'var(--emotion-primary)' : 'var(--text)' }}
      whileHover={{ background: 'rgba(0, 229, 255, 0.03)' }}
    >
      <span className="flex items-center gap-3">
        <HelpCircle size={14} style={{ color: 'var(--emotion-primary)', opacity: isOpen ? 1 : 0.5 }} />
        {item.q}
      </span>
      <motion.span
        animate={{ rotate: isOpen ? 180 : 0 }}
        transition={{ duration: 0.3 }}
      >
        <ChevronDown size={16} style={{ color: 'var(--muted)' }} />
      </motion.span>
    </motion.button>
    <motion.div
      initial={false}
      animate={{
        height: isOpen ? 'auto' : 0,
        opacity: isOpen ? 1 : 0,
      }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      style={{ overflow: 'hidden' }}
    >
      <div
        className="px-5 pb-5 mono text-xs leading-relaxed"
        style={{ color: 'var(--muted)', fontSize: 12, borderTop: '1px solid var(--border)', paddingTop: '1rem' }}
      >
        {item.a}
      </div>
    </motion.div>
  </motion.div>
);

const About = () => {
  const navigate = useNavigate();
  const [openFAQ, setOpenFAQ] = useState(null);

  const privacyFeatures = [
    { icon: Lock, title: 'LOCAL PROCESSING', desc: 'All emotion analysis runs on your local machine. Nothing leaves your network.' },
    { icon: Eye, title: 'NO DATA COLLECTION', desc: 'Zero facial data, images, or video frames are stored, logged, or transmitted externally.' },
    { icon: Server, title: 'NO CLOUD DEPENDENCY', desc: 'The backend runs locally on Flask. No third-party APIs, no cloud services, no tracking.' },
    { icon: Shield, title: 'OPEN SOURCE', desc: 'Full source code is available for audit. Verify exactly what the application does.' },
  ];

  const techDetails = [
    { icon: Brain, title: 'DEEPFACE ENGINE', desc: 'Advanced deep learning framework built on top of Keras/TensorFlow for facial attribute analysis.', tag: 'AI' },
    { icon: Cpu, title: 'OPENCV PIPELINE', desc: 'High-performance computer vision library handling webcam capture, frame processing, and face detection.', tag: 'CV' },
    { icon: Zap, title: 'SOCKET.IO STREAMING', desc: 'Bidirectional WebSocket communication enabling sub-100ms latency between backend and frontend.', tag: 'NET' },
    { icon: GitBranch, title: 'REACT + VITE', desc: 'Modern frontend stack with hot module replacement, optimized builds, and component-based architecture.', tag: 'UI' },
  ];

  return (
    <div className="min-h-screen relative overflow-hidden flex flex-col">
      {/* Background */}
      <div className="aurora-bg" />
      <div className="flowing-grid" />
      <div className="absolute inset-0"><ParticleField count={60} /></div>

      {/* Header */}
      <motion.nav
        className="flex items-center justify-between px-6 md:px-10 py-4 relative z-20"
        style={{
          borderBottom: '1px solid var(--border)',
          background: 'rgba(3, 5, 10, 0.8)',
          backdropFilter: 'blur(12px)',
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
        <div className="mono text-xs tracking-widest" style={{ color: 'var(--muted)', fontSize: 10 }}>// ABOUT</div>
      </motion.nav>

      {/* Main Content */}
      <div className="relative z-10 flex-1">
        {/* Hero section */}
        <motion.div
          className="text-center px-6 pt-16 pb-12"
          variants={stagger}
          initial="hidden"
          animate="show"
        >
          <motion.div variants={fadeUp}>
            <span
              className="inline-flex items-center gap-2 px-4 py-1.5 mono text-xs tracking-widest mb-6"
              style={{
                border: '1px solid rgba(0, 229, 255, 0.15)',
                background: 'rgba(0, 229, 255, 0.03)',
                color: 'var(--muted)',
                fontSize: 10,
                borderRadius: 2,
              }}
            >
              <Info size={12} style={{ color: 'var(--emotion-primary)' }} />
              SYSTEM DOCUMENTATION
            </span>
          </motion.div>
          <motion.h1
            variants={fadeUp}
            className="font-display font-bold text-4xl md:text-6xl tracking-tight mb-4"
          >
            <span className="text-white" style={{ textShadow: '0 0 40px rgba(255,255,255,0.08)' }}>ABOUT </span>
            <span className="shimmer-text">EMOSCAN</span>
          </motion.h1>
          <motion.p
            variants={fadeUp}
            className="mono text-sm max-w-xl mx-auto"
            style={{ color: 'var(--muted)', lineHeight: 1.8 }}
          >
            A real-time facial emotion recognition system that combines cutting-edge deep learning
            with a cinematic sci-fi interface. Privacy-first, open-source, and blazing fast.
          </motion.p>
        </motion.div>

        <div className="neon-divider" />

        {/* Privacy Section */}
        <motion.div
          className="px-6 py-12"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-10">
            <span className="mono text-xs tracking-widest" style={{ color: 'var(--emotion-primary)', fontSize: 10 }}>// PRIVACY</span>
            <h2 className="font-display font-bold text-2xl md:text-3xl text-white mt-2 tracking-wider flex items-center justify-center gap-3">
              <Shield size={24} style={{ color: 'var(--emotion-primary)', filter: 'drop-shadow(0 0 8px var(--emotion-glow))' }} />
              YOUR DATA, YOUR CONTROL
            </h2>
          </div>
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4">
            {privacyFeatures.map((f, i) => (
              <motion.div
                key={i}
                className="glass-card p-6 flex gap-4"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
              >
                <div
                  className="flex-shrink-0 w-10 h-10 rounded flex items-center justify-center"
                  style={{ background: 'rgba(0, 229, 255, 0.08)', border: '1px solid rgba(0, 229, 255, 0.12)' }}
                >
                  <f.icon size={18} style={{ color: 'var(--emotion-primary)' }} className="icon-glow" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-sm tracking-wider mb-1">{f.title}</h3>
                  <p className="mono text-xs" style={{ color: 'var(--muted)', fontSize: 11, lineHeight: 1.6 }}>{f.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <div className="neon-divider" />

        {/* Technology Deep Dive */}
        <motion.div
          className="px-6 py-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-10">
            <span className="mono text-xs tracking-widest" style={{ color: 'var(--emotion-primary)', fontSize: 10 }}>// ARCHITECTURE</span>
            <h2 className="font-display font-bold text-2xl md:text-3xl text-white mt-2 tracking-wider">TECHNOLOGY DEEP DIVE</h2>
          </div>
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4">
            {techDetails.map((t, i) => (
              <motion.div
                key={i}
                className="glass-card p-6 relative overflow-hidden"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.5 }}
              >
                {/* Tag watermark */}
                <span
                  className="absolute top-3 right-4 font-display font-bold text-3xl"
                  style={{ color: 'rgba(0, 229, 255, 0.04)' }}
                >
                  {t.tag}
                </span>
                <div className="flex items-center gap-3 mb-3">
                  <div
                    className="p-2 rounded"
                    style={{ background: 'rgba(0, 229, 255, 0.08)', border: '1px solid rgba(0, 229, 255, 0.1)' }}
                  >
                    <t.icon size={18} style={{ color: 'var(--emotion-primary)' }} className="icon-glow" />
                  </div>
                  <h3 className="font-display font-bold text-sm tracking-wider">{t.title}</h3>
                </div>
                <p className="mono text-xs" style={{ color: 'var(--muted)', fontSize: 11, lineHeight: 1.6 }}>{t.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <div className="neon-divider" />

        {/* FAQ Section */}
        <motion.div
          className="px-6 py-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-10">
            <span className="mono text-xs tracking-widest" style={{ color: 'var(--emotion-primary)', fontSize: 10 }}>// SUPPORT</span>
            <h2 className="font-display font-bold text-2xl md:text-3xl text-white mt-2 tracking-wider flex items-center justify-center gap-3">
              <HelpCircle size={24} style={{ color: 'var(--emotion-primary)', filter: 'drop-shadow(0 0 8px var(--emotion-glow))' }} />
              FREQUENTLY ASKED QUESTIONS
            </h2>
          </div>
          <div className="max-w-3xl mx-auto flex flex-col gap-3">
            {FAQ_ITEMS.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.4 }}
              >
                <FAQItem
                  item={item}
                  isOpen={openFAQ === i}
                  onToggle={() => setOpenFAQ(openFAQ === i ? null : i)}
                />
              </motion.div>
            ))}
          </div>
        </motion.div>

        <div className="neon-divider" />

        {/* CTA */}
        <motion.div
          className="px-6 py-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-display font-bold text-2xl md:text-3xl text-white tracking-wider mb-4">
            READY TO SCAN?
          </h2>
          <p className="mono text-xs mb-8" style={{ color: 'var(--muted)', lineHeight: 1.7 }}>
            Experience real-time emotion detection with our advanced neural perception engine.
          </p>
          <motion.button
            onClick={() => navigate('/detector')}
            className="px-10 py-3.5 mono text-sm tracking-widest font-bold pulse-ring"
            style={{
              border: '2px solid var(--emotion-primary)',
              background: 'rgba(0, 229, 255, 0.05)',
              color: 'var(--emotion-primary)',
            }}
            whileHover={{
              backgroundColor: 'var(--emotion-primary)',
              color: '#000',
              boxShadow: '0 0 40px var(--emotion-glow), 0 0 80px var(--emotion-glow)',
            }}
            whileTap={{ scale: 0.97 }}
          >
            [ LAUNCH SCANNER ]
          </motion.button>
        </motion.div>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default About;
