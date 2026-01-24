import React, { useEffect, useRef } from 'react';

const WavyBackground = ({
  className = '',
  containerClassName = '',
  colors = ['#1e1b4b', '#065f46'],
  waveWidth = 50,
  blur = 10,
  speed = 'slow',
  waveOpacity = 0.3,
  children,
  ...props
}) => {
  const canvasRef = useRef(null);
  const animationRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const waves = [];
    const waveCount = colors.length;

    // Initialize waves
    for (let i = 0; i < waveCount; i++) {
      waves.push({
        y: h / 2,
        length: 0.01 + i * 0.0005,
        amplitude: 100 + i * 20,
        frequency: 0.01 - i * 0.002,
        color: colors[i % colors.length],
      });
    }

    let increment = speed === 'fast' ? 0.003 : speed === 'slow' ? 0.0005 : 0.001;

    const animate = () => {
      ctx.fillStyle = 'transparent';
      ctx.clearRect(0, 0, w, h);

      waves.forEach((wave, index) => {
        ctx.fillStyle = wave.color;
        ctx.globalAlpha = waveOpacity;

        ctx.beginPath();
        ctx.moveTo(0, h / 2);

        for (let i = 0; i < w; i++) {
          const y =
            h / 2 +
            Math.sin(i * wave.length + wave.frequency) * wave.amplitude *
            Math.sin(wave.frequency);
          ctx.lineTo(i, y);
        }

        ctx.lineTo(w, h / 2);
        ctx.lineTo(w, h);
        ctx.lineTo(0, h);
        ctx.closePath();

        if (blur > 0) {
          ctx.filter = `blur(${blur}px)`;
        }

        ctx.fill();
        ctx.filter = 'none';

        wave.frequency += increment;
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    const handleResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);
    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [colors, waveWidth, blur, speed, waveOpacity]);

  return (
    <div
      className={`relative ${containerClassName}`}
      {...props}
    >
      <canvas
        ref={canvasRef}
        className={`fixed inset-0 z-0 ${className}`}
        style={{
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
        }}
      />
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
};

export default WavyBackground;
