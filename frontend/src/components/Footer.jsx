import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Github, Shield, Info, Heart } from 'lucide-react';

const Footer = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const navLinks = [
    { label: 'HOME', path: '/' },
    { label: 'SCANNER', path: '/detector' },
    { label: 'ABOUT', path: '/about' },
  ];

  return (
    <footer
      className="relative px-6 py-8 mono text-xs"
      style={{
        borderTop: '1px solid rgba(0,229,255,0.1)',
        background: 'rgba(3, 5, 10, 0.6)',
        backdropFilter: 'blur(8px)',
      }}
    >
      {/* Top accent line */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 h-[1px] w-48"
        style={{
          background: 'linear-gradient(90deg, transparent, var(--emotion-primary), transparent)',
          opacity: 0.5,
        }}
      />

      <div className="max-w-5xl mx-auto">
        {/* Main footer grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div
                className="w-2.5 h-2.5 rounded-full blink"
                style={{ background: 'var(--emotion-primary)', boxShadow: '0 0 8px var(--emotion-glow)' }}
              />
              <span className="font-display font-bold text-base tracking-wider" style={{ color: 'var(--emotion-primary)' }}>
                ◈ EMOSCAN
              </span>
            </div>
            <p style={{ color: 'var(--muted)', fontSize: 11, lineHeight: 1.7 }}>
              Real-time facial emotion detection powered by DeepFace AI and OpenCV. Built with React, Vite, and modern web technologies.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <span
              className="text-xs tracking-widest font-bold block mb-3"
              style={{ color: 'var(--emotion-primary)', fontSize: 10 }}
            >
              // NAVIGATION
            </span>
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <motion.button
                  key={link.path}
                  onClick={() => navigate(link.path)}
                  className="text-left tracking-wider transition-all duration-200"
                  style={{
                    color: location.pathname === link.path ? 'var(--emotion-primary)' : 'var(--muted)',
                    fontSize: 11,
                  }}
                  whileHover={{ color: 'var(--emotion-primary)', x: 4 }}
                >
                  {location.pathname === link.path ? '▸ ' : '  '}{link.label}
                </motion.button>
              ))}
            </div>
          </div>

          {/* Tech Stack */}
          <div>
            <span
              className="text-xs tracking-widest font-bold block mb-3"
              style={{ color: 'var(--emotion-primary)', fontSize: 10 }}
            >
              // TECH STACK
            </span>
            <div className="flex flex-wrap gap-2">
              {['React', 'Vite', 'DeepFace', 'OpenCV', 'Flask', 'Socket.IO', 'Tailwind'].map((tech) => (
                <span
                  key={tech}
                  className="px-2 py-1 rounded-sm"
                  style={{
                    background: 'rgba(0, 229, 255, 0.05)',
                    border: '1px solid rgba(0, 229, 255, 0.1)',
                    color: 'var(--muted)',
                    fontSize: 10,
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="neon-divider" style={{ margin: '0 0 1rem 0' }} />
        <div className="flex flex-col md:flex-row items-center justify-between gap-3" style={{ fontSize: 10 }}>
          <div className="flex items-center gap-4" style={{ color: 'var(--muted)' }}>
            <span>EMOSCAN v1.0</span>
            <span style={{ color: 'var(--border)' }}>|</span>
            <span className="flex items-center gap-1">
              Built with <Heart size={10} style={{ color: '#ff453a' }} /> by EMOSCAN Team
            </span>
          </div>
          <div className="flex items-center gap-4" style={{ color: 'var(--muted)' }}>
            <span style={{ color: 'var(--emotion-primary)', opacity: 0.6 }}>
              <Shield size={10} className="inline mr-1" style={{ verticalAlign: 'middle' }} />
              ZERO DATA STORED
            </span>
            <span style={{ color: 'var(--border)' }}>|</span>
            <span>© {new Date().getFullYear()} EMOSCAN</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
