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
        <div className="w-1.5 h-1.5 rounded-full blink" style={{ background: faceDetected ? '#30d158' : '#ff453a' }} />
        <span className="tracking-widest">{faceDetected ? 'FACE DETECTED' : 'SCANNING...'}</span>
      </div>
      <div className="absolute top-3 right-3 mono text-xs" style={{ color: 'var(--muted)', fontSize: 10, zIndex: 10 }}>
        FPS: <span style={{ color: '#fff' }}>{fps}</span>
      </div>
      <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between px-4 py-2 mono" style={{ background: 'linear-gradient(transparent, rgba(3,5,10,0.9))', fontSize: 10, zIndex: 10 }}>
        <span style={{ color: 'var(--muted)' }}>CONF: <span style={{ color: '#fff' }}>{confidence.toFixed(1)}%</span></span>
        <span style={{ color: 'var(--emotion-primary)', letterSpacing: '1px' }}>[{'●'.repeat(bars)}{'○'.repeat(Math.max(0, 10 - bars))}]</span>
      </div>
      <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: 'linear-gradient(var(--emotion-primary) 1px, transparent 1px), linear-gradient(90deg, var(--emotion-primary) 1px, transparent 1px)', backgroundSize: '80px 80px', opacity: 0.03, zIndex: 1 }} />
    </>
  );
};
export default HUDOverlay;
