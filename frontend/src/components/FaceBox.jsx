import { motion } from 'framer-motion';
import { emotionConfig } from '../utils/emotionConfig';

const FaceBox = ({ faceBox, emotion = 'neutral', videoWidth = 640, videoHeight = 480, containerWidth, containerHeight }) => {
  if (!faceBox) return null;

  const config = emotionConfig[emotion] || emotionConfig.neutral;
  const [fx, fy, fw, fh] = faceBox;

  // Scale face box coordinates to container size
  const scaleX = (containerWidth || 640) / videoWidth;
  const scaleY = (containerHeight || 480) / videoHeight;

  const x = fx * scaleX;
  const y = fy * scaleY;
  const w = fw * scaleX;
  const h = fh * scaleY;

  const cornerSize = 16;
  const cornerThickness = 2;

  return (
    <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 5 }}>
      <svg width="100%" height="100%" className="absolute inset-0">
        {/* Main face rectangle — dashed animated */}
        <motion.rect
          x={x}
          y={y}
          width={w}
          height={h}
          fill="none"
          stroke={config.primary}
          strokeWidth={1.5}
          strokeDasharray="8 4"
          strokeOpacity={0.5}
          initial={{ strokeDashoffset: 0 }}
          animate={{ strokeDashoffset: -24 }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
        />
      </svg>

      {/* Corner brackets */}
      {/* Top-left */}
      <div
        className="absolute"
        style={{
          left: x,
          top: y,
          width: cornerSize,
          height: cornerSize,
          borderLeft: `${cornerThickness}px solid ${config.primary}`,
          borderTop: `${cornerThickness}px solid ${config.primary}`,
          transition: 'border-color 0.4s ease',
          filter: `drop-shadow(0 0 4px ${config.glow})`,
        }}
      />
      {/* Top-right */}
      <div
        className="absolute"
        style={{
          left: x + w - cornerSize,
          top: y,
          width: cornerSize,
          height: cornerSize,
          borderRight: `${cornerThickness}px solid ${config.primary}`,
          borderTop: `${cornerThickness}px solid ${config.primary}`,
          transition: 'border-color 0.4s ease',
          filter: `drop-shadow(0 0 4px ${config.glow})`,
        }}
      />
      {/* Bottom-left */}
      <div
        className="absolute"
        style={{
          left: x,
          top: y + h - cornerSize,
          width: cornerSize,
          height: cornerSize,
          borderLeft: `${cornerThickness}px solid ${config.primary}`,
          borderBottom: `${cornerThickness}px solid ${config.primary}`,
          transition: 'border-color 0.4s ease',
          filter: `drop-shadow(0 0 4px ${config.glow})`,
        }}
      />
      {/* Bottom-right */}
      <div
        className="absolute"
        style={{
          left: x + w - cornerSize,
          top: y + h - cornerSize,
          width: cornerSize,
          height: cornerSize,
          borderRight: `${cornerThickness}px solid ${config.primary}`,
          borderBottom: `${cornerThickness}px solid ${config.primary}`,
          transition: 'border-color 0.4s ease',
          filter: `drop-shadow(0 0 4px ${config.glow})`,
        }}
      />

      {/* Label tag above face box */}
      <motion.div
        className="absolute mono text-xs px-2 py-0.5"
        style={{
          left: x,
          top: y - 24,
          background: config.primary,
          color: '#000',
          fontWeight: 700,
          fontSize: 10,
          letterSpacing: '0.1em',
        }}
        initial={{ opacity: 0, y: 5 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
      >
        {config.label}
      </motion.div>
    </div>
  );
};

export default FaceBox;
