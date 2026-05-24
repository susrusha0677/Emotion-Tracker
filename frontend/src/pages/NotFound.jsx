import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { AlertTriangle, Home, ArrowLeft } from 'lucide-react';
import ParticleField from '../components/ParticleField';

const glitchKeyframes = {
  initial: { x: 0, textShadow: 'none' },
  animate: {
    x: [0, -3, 3, -1, 1, 0],
    textShadow: [
      'none',
      '3px 0 #ff453a, -3px 0 #0a84ff',
      '-3px 0 #ff453a, 3px 0 #0a84ff',
      '2px 0 #ff453a, -2px 0 #0a84ff',
      'none',
      'none',
    ],
    transition: {
      duration: 0.4,
      repeat: Infinity,
      repeatDelay: 3,
      ease: 'easeInOut',
    },
  },
};

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen relative overflow-hidden flex items-center justify-center">
      {/* Background */}
      <div className="aurora-bg" />
      <div className="flowing-grid" />
      <div className="absolute inset-0"><ParticleField count={40} /></div>

      {/* Centered glow */}
      <div
        className="absolute"
        style={{
          width: 500,
          height: 500,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255, 69, 58, 0.08) 0%, transparent 70%)',
          filter: 'blur(60px)',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          pointerEvents: 'none',
        }}
      />

      {/* Content */}
      <motion.div
        className="relative z-10 text-center px-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* Warning icon */}
        <motion.div
          className="mb-6 flex justify-center"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
        >
          <div
            className="w-20 h-20 rounded-full flex items-center justify-center"
            style={{
              background: 'rgba(255, 69, 58, 0.08)',
              border: '1px solid rgba(255, 69, 58, 0.2)',
              boxShadow: '0 0 30px rgba(255, 69, 58, 0.15)',
            }}
          >
            <AlertTriangle size={36} style={{ color: '#ff453a', filter: 'drop-shadow(0 0 8px rgba(255,69,58,0.4))' }} />
          </div>
        </motion.div>

        {/* 404 Number */}
        <motion.h1
          className="font-display font-bold text-8xl md:text-9xl tracking-tight mb-2"
          style={{ color: '#ff453a', textShadow: '0 0 40px rgba(255,69,58,0.3), 0 0 80px rgba(255,69,58,0.1)' }}
          variants={glitchKeyframes}
          initial="initial"
          animate="animate"
        >
          404
        </motion.h1>

        {/* Error terminal output */}
        <div
          className="glass-card inline-block px-6 py-3 mb-6 mono text-xs"
          style={{ borderColor: 'rgba(255, 69, 58, 0.15)' }}
        >
          <div className="flex items-center gap-2 mb-2" style={{ color: '#ff453a', fontSize: 10 }}>
            <span className="w-1.5 h-1.5 rounded-full blink" style={{ background: '#ff453a' }} />
            ERROR_SIGNAL_LOST
          </div>
          <div style={{ color: 'var(--muted)', fontSize: 11 }}>
            {'> '}TARGET ROUTE NOT FOUND IN SYSTEM REGISTRY
          </div>
          <div style={{ color: 'var(--muted)', fontSize: 11 }}>
            {'> '}RECOMMENDED: RETURN TO KNOWN COORDINATES
          </div>
        </div>

        {/* Subtitle */}
        <motion.p
          className="mono text-sm mb-10 max-w-md mx-auto"
          style={{ color: 'var(--muted)', lineHeight: 1.7 }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          The neural pathway you're looking for doesn't exist in our system.
          <br />
          <span style={{ color: 'rgba(255, 69, 58, 0.6)' }}>Navigate back to a known sector.</span>
        </motion.p>

        {/* Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-3"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.4 }}
        >
          <motion.button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 px-8 py-3 mono text-sm tracking-wider font-bold"
            style={{
              border: '2px solid var(--emotion-primary)',
              background: 'rgba(0, 229, 255, 0.05)',
              color: 'var(--emotion-primary)',
            }}
            whileHover={{
              backgroundColor: 'var(--emotion-primary)',
              color: '#000',
              boxShadow: '0 0 30px var(--emotion-glow)',
            }}
            whileTap={{ scale: 0.97 }}
          >
            <Home size={16} />
            HOME BASE
          </motion.button>

          <motion.button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 px-8 py-3 mono text-sm tracking-wider"
            style={{
              border: '1px solid var(--border)',
              color: 'var(--muted)',
              background: 'transparent',
            }}
            whileHover={{
              borderColor: 'rgba(0, 229, 255, 0.2)',
              color: 'var(--emotion-primary)',
              boxShadow: '0 0 15px var(--emotion-glow)',
            }}
            whileTap={{ scale: 0.97 }}
          >
            <ArrowLeft size={16} />
            GO BACK
          </motion.button>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default NotFound;
