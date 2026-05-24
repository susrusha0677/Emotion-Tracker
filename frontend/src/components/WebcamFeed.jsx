import { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import HUDOverlay from './HUDOverlay';
import FaceBox from './FaceBox';

const WebcamFeed = ({ frameData, demoMode = false }) => {
  const containerRef = useRef(null);
  const [dims, setDims] = useState({ width: 640, height: 480 });
  const videoRef = useRef(null);

  useEffect(() => {
    const updateDims = () => {
      if (containerRef.current) {
        setDims({
          width: containerRef.current.offsetWidth,
          height: containerRef.current.offsetHeight,
        });
      }
    };
    updateDims();
    window.addEventListener('resize', updateDims);
    return () => window.removeEventListener('resize', updateDims);
  }, []);

  // For demo mode: use getUserMedia directly
  useEffect(() => {
    if (demoMode && videoRef.current) {
      navigator.mediaDevices?.getUserMedia({ video: { width: 640, height: 480 } })
        .then((stream) => {
          if (videoRef.current) videoRef.current.srcObject = stream;
        })
        .catch(() => {});
    }
    return () => {
      if (videoRef.current?.srcObject) {
        videoRef.current.srcObject.getTracks().forEach(t => t.stop());
      }
    };
  }, [demoMode]);

  const hasImage = frameData?.image;
  const emotion = frameData?.emotion || 'neutral';
  const faceDetected = frameData?.face_detected || false;
  const faceBox = frameData?.face_box;
  const fps = frameData?.fps || 0;
  const confidence = frameData?.confidence || 0;

  return (
    <motion.div
      ref={containerRef}
      className="relative w-full overflow-hidden"
      style={{
        aspectRatio: '4/3',
        background: 'var(--surface)',
        boxShadow: `inset 0 0 50px var(--emotion-glow), 0 0 30px rgba(0,0,0,0.5)`,
        border: '1px solid var(--border)',
        transition: 'box-shadow 0.6s ease, border-color 0.6s ease',
      }}
      whileHover={{ borderColor: 'rgba(0, 229, 255, 0.15)' }}
    >
      {/* Video / Image */}
      {hasImage ? (
        <img
          src={`data:image/jpeg;base64,${frameData.image}`}
          alt="Webcam feed"
          className="w-full h-full object-cover"
          style={{ transform: 'scaleX(-1)' }}
        />
      ) : demoMode ? (
        <video
          ref={videoRef}
          autoPlay
          muted
          playsInline
          className="w-full h-full object-cover"
          style={{ transform: 'scaleX(-1)' }}
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center">
          <div className="text-center">
            <div className="mono text-xs mb-3" style={{ color: 'var(--muted)' }}>NO SIGNAL</div>
            <div
              className="w-12 h-12 border-2 border-t-transparent rounded-full animate-spin mx-auto"
              style={{
                borderColor: 'var(--emotion-primary)',
                borderTopColor: 'transparent',
                filter: 'drop-shadow(0 0 6px var(--emotion-glow))',
              }}
            />
            <div className="mono text-xs mt-3" style={{ color: 'var(--muted)', fontSize: 9 }}>AWAITING INPUT STREAM</div>
          </div>
        </div>
      )}

      {/* Face bounding box */}
      <FaceBox
        faceBox={faceBox}
        emotion={emotion}
        containerWidth={dims.width}
        containerHeight={dims.height}
      />

      {/* HUD overlay */}
      <HUDOverlay faceDetected={faceDetected} fps={fps} confidence={confidence} />
    </motion.div>
  );
};

export default WebcamFeed;
