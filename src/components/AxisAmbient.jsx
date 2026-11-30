import React, { useEffect, useRef } from 'react';

export default function AxisAmbient({ isSoundOn, onToggleSound }) {
  const canvasRef = useRef(null);

  // Simple ambient animation placeholder – draws moving circles on the canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.width = canvas.offsetWidth;
    const h = canvas.height = canvas.offsetHeight;
    const circles = [];
    const num = 30;
    for (let i = 0; i < num; i++) {
      circles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 5 + Math.random() * 15,
        dx: -0.5 + Math.random(),
        dy: -0.5 + Math.random(),
        hue: Math.random() * 360,
      });
    }
    let animationFrame;
    function draw() {
      ctx.clearRect(0, 0, w, h);
      circles.forEach(c => {
        ctx.beginPath();
        ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${c.hue}, 80%, 60%, 0.7)`;
        ctx.fill();
        c.x += c.dx;
        c.y += c.dy;
        if (c.x < -c.r || c.x > w + c.r) c.dx *= -1;
        if (c.y < -c.r || c.y > h + c.r) c.dy *= -1;
      });
      animationFrame = requestAnimationFrame(draw);
    }
    draw();
    return () => cancelAnimationFrame(animationFrame);
  }, []);

  return (
    <div className="axh-pin">
      <div className="axh-wall is-off" style={{ '--p': 0, '--axh-off': '0px', visibility: 'hidden', opacity: 1, transform: 'none' }}>
        <div className="axh-col is-still">
          <div className="axh-colin" style={{ '--axh-s': '70s' }} />
        </div>
        <div className="axh-col is-still">
          <div className="axh-colin" style={{ '--axh-s': '79s' }} />
        </div>
        <div className="axh-col is-still">
          <div className="axh-colin" style={{ '--axh-s': '88s' }}>
            <div className="axh-hole" />
            <div className="axh-hole" aria-hidden="true" />
          </div>
        </div>
        <div className="axh-col is-still">
          <div className="axh-colin" style={{ '--axh-s': '97s' }} />
        </div>
        <div className="axh-col is-still">
          <div className="axh-colin" style={{ '--axh-s': '106s' }} />
        </div>
        <div className="axh-scrim-b" style={{ opacity: 0 }} />
        <div className="axh-wallhead" style={{ opacity: 0 }}>
          <h2 className="axk-head">200+ productions a month. Here's a few.</h2>
          <div className="axh-chips" role="toolbar" aria-label="Filter by genre">
            <button type="button" className="axh-chip is-on" aria-pressed="true">All</button>
          </div>
        </div>
        <div className="axh-grid">
          <div className="axh-copy" style={{ pointerEvents: 'auto', opacity: 1, transform: 'none' }}>
            <div className="axh-copyin" style={{ opacity: 0 }}>
              <div className="axh-logo" style={{ '--axh-lh': '48px' }}>
                <img src="https://framerusercontent.com/images/Zc1sRqILpaRuMwMV7jANIM5AQ.png?width=512&height=512" alt="AXIS AI STUDIOS" draggable="false" />
              </div>
              <h1 className="axk-h1">Vertical AI Series</h1>
              <p className="axk-body">Studio grade AI series, produced end to end at full scale.</p>
              <p className="axk-label axh-proof">900M+ views across our filmmakers' work</p>
              <div className="axh-btns">
                <button type="button" className="axk-btn axk-btn-primary">Start a conversation</button>
              </div>
            </div>
          </div>
          <div className="axh-stage">
            <div className="axh-slot">
              <div aria-hidden="true" style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: 1 }}>
                <canvas width="18" height="32" className="axh-amb" ref={canvasRef} />
              </div>
              <div className="axh-frame" style={{ transform: 'none' }}>
                <div style={{ position: 'absolute', inset: 0, borderRadius: 0, overflow: 'hidden', background: '#0B0B0B' }}>
                  {/* Placeholder video – replace src with your own if needed */}
                  <video src="https://framerusercontent.com/assets/2k0AJRTyvLN4oZSRAU64qFOAL4.mp4" muted loop playsInline preload="auto" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                </div>
              </div>
              <div className="axh-soundpos" style={{ opacity: 1, bottom: '20px' }}>
                <button type="button" className="axh-sound" aria-pressed={isSoundOn} aria-label={isSoundOn ? 'Turn sound off' : 'Turn sound on'} onClick={() => onToggleSound(prev => !prev)}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M11 5L6 9H2v6h4l5 4V5z" fill="currentColor" />
                    <path d="M16 9l6 6M22 9l-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                  {isSoundOn ? 'Sound on' : 'Tap for sound'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
