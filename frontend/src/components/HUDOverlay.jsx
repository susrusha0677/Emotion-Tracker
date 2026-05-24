const HUDOverlay = ({ faceDetected = false, fps = 0, confidence = 0 }) => {
  const bars = Math.round(confidence / 10);
  return (
    <>
      <div className="hud-corner tl" />
      <div className="hud-corner tr" />
      <div className="hud-corner bl" />
      <div className="hud-corner br" />
      <div className="scan-line" />
      <div className="absolute top-3 left-3 mono text-xs flex items-center gap-2" style={{ color: 'var(--muted)', fontSize: 10, zIndex: 10 }}>
        <div
          className="w-2 h-2 rounded-full blink"
          style={{
            background: faceDetected ? '#30d158' : '#ff453a',
            boxShadow: `0 0 6px ${faceDetected ? 'rgba(48,209,88,0.4)' : 'rgba(255,69,58,0.4)'}`,
          }}
        />
        <span className="tracking-widest">{faceDetected ? 'FACE DETECTED' : 'SCANNING...'}</span>
      </div>
      <div className="absolute top-3 right-3 mono text-xs flex items-center gap-1.5" style={{ color: 'var(--muted)', fontSize: 10, zIndex: 10 }}>
        <span>FPS:</span>
        <span style={{ color: fps > 20 ? '#30d158' : fps > 10 ? '#ffd60a' : '#ff453a', textShadow: '0 0 6px currentColor' }}>{fps}</span>
      </div>
      <div
        className="absolute bottom-0 left-0 right-0 flex items-center justify-between px-4 py-2.5 mono"
        style={{
          background: 'linear-gradient(transparent, rgba(3,5,10,0.95))',
          fontSize: 10,
          zIndex: 10,
        }}
      >
        <span style={{ color: 'var(--muted)' }}>
          CONF: <span style={{ color: '#fff', textShadow: '0 0 6px rgba(255,255,255,0.3)' }}>{confidence.toFixed(1)}%</span>
        </span>
        <span style={{ color: 'var(--emotion-primary)', letterSpacing: '1px', textShadow: '0 0 8px var(--emotion-glow)' }}>
          [{'●'.repeat(bars)}{'○'.repeat(Math.max(0, 10 - bars))}]
        </span>
      </div>
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(var(--emotion-primary) 1px, transparent 1px), linear-gradient(90deg, var(--emotion-primary) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
          opacity: 0.03,
          zIndex: 1,
        }}
      />
    </>
  );
};
export default HUDOverlay;
