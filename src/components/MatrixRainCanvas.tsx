import React, { useEffect, useRef } from 'react';

const GLYPHS = [
  'ISRC', 'ISWC', 'CCLI', 'IPI', 'SRCO', 'MLC', 'BMI', 'ASCAP', 'SESAC', 'IMT',
  'VFOX', 'WAV24', '10000', 'BPS', 'LOD', 'ACR', 'UPC', 'USCO', 'SR/PA', '0x7F',
  '7138219', '98.6%', '17/17', 'PAID', 'SYNC', 'HFA', 'BDS', 'META', 'CID',
];

export const MatrixRainCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      canvas.width = parent.clientWidth;
      canvas.height = parent.clientHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const colWidth = 42;
    let cols = Math.max(12, Math.floor(canvas.width / colWidth));
    let drops = Array.from({ length: cols }, () => ({
      y: Math.random() * -40,
      speed: 0.14 + Math.random() * 0.22,
      token: GLYPHS[Math.floor(Math.random() * GLYPHS.length)],
      charIdx: 0,
      accent: Math.random() > 0.82 ? '#2EE6A6' : Math.random() > 0.9 ? '#FF2E5B' : '#3C4658',
    }));

    const draw = () => {
      const nextCols = Math.max(12, Math.floor(canvas.width / colWidth));
      if (nextCols !== cols) {
        cols = nextCols;
        drops = Array.from({ length: cols }, () => ({
          y: Math.random() * -40,
          speed: 0.14 + Math.random() * 0.22,
          token: GLYPHS[Math.floor(Math.random() * GLYPHS.length)],
          charIdx: 0,
          accent: Math.random() > 0.82 ? '#2EE6A6' : Math.random() > 0.9 ? '#FF2E5B' : '#3C4658',
        }));
      }

      ctx.fillStyle = 'rgba(8, 9, 12, 0.16)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.font = '500 11px "JetBrains Mono", monospace';
      for (let i = 0; i < drops.length; i++) {
        // Keep left side clear for headline legibility
        const x = i * colWidth + 14;
        const horizontalWeight = x / Math.max(1, canvas.width);
        if (horizontalWeight < 0.42 && i % 2 === 0) {
          drops[i].y += drops[i].speed;
          continue;
        }

        const d = drops[i];
        const ch = d.token[d.charIdx % d.token.length];
        const yPx = d.y * 16;

        ctx.fillStyle = d.accent;
        ctx.globalAlpha = horizontalWeight < 0.5 ? 0.14 : 0.42;
        ctx.fillText(ch, x, yPx);
        ctx.globalAlpha = 1;

        d.y += d.speed;
        if (Math.random() > 0.72) d.charIdx++;

        if (yPx > canvas.height + 40) {
          d.y = Math.random() * -18;
          d.token = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          d.accent = Math.random() > 0.78 ? '#2EE6A6' : Math.random() > 0.88 ? '#FF2E5B' : '#4A5568';
        }
      }

      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-90"
    />
  );
};
