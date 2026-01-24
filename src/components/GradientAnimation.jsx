import React, { useEffect, useRef } from 'react';

const GradientAnimation = ({ className = '' }) => {
  const canvasRef = useRef(null);
  const animationRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    // Gradient orb configuration with earth/sky colors - increased opacity for visibility
    const orbs = [
      {
        x: w * 0.2,
        y: h * 0.3,
        radius: 350,
        color: 'rgba(30, 27, 75, 0.15)', // Indigo-900
        vx: 0.3,
        vy: 0.2,
      },
      {
        x: w * 0.8,
        y: h * 0.6,
        radius: 300,
        color: 'rgba(6, 95, 70, 0.15)', // Emerald-800
        vx: -0.25,
        vy: 0.3,
      },
      {
        x: w * 0.5,
        y: h * 0.5,
        radius: 320,
        color: 'rgba(67, 56, 202, 0.12)', // Indigo-700
        vx: 0.2,
        vy: -0.25,
      },
      {
        x: w * 0.7,
        y: h * 0.2,
        radius: 280,
        color: 'rgba(21, 128, 61, 0.12)', // Emerald-700
        vx: -0.3,
        vy: 0.15,
      },
    ];

    const animate = () => {
      ctx.clearRect(0, 0, w, h);

      // Update and draw orbs
      orbs.forEach((orb) => {
        // Update position
        orb.x += orb.vx;
        orb.y += orb.vy;

        // Bounce off edges
        if (orb.x + orb.radius > w || orb.x - orb.radius < 0) {
          orb.vx *= -1;
        }
        if (orb.y + orb.radius > h || orb.y - orb.radius < 0) {
          orb.vy *= -1;
        }

        // Create radial gradient
        const gradient = ctx.createRadialGradient(
          orb.x,
          orb.y,
          0,
          orb.x,
          orb.y,
          orb.radius
        );
        gradient.addColorStop(0, orb.color);
        gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');

        // Draw orb
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(orb.x, orb.y, orb.radius, 0, Math.PI * 2);
        ctx.fill();
      });

      // Apply blur effect
      ctx.filter = 'blur(40px)';

      animationRef.current = requestAnimationFrame(animate);
    };

    const handleResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;

      // Reposition orbs on resize
      orbs[0].x = w * 0.2;
      orbs[0].y = h * 0.3;
      orbs[1].x = w * 0.8;
      orbs[1].y = h * 0.6;
      orbs[2].x = w * 0.5;
      orbs[2].y = h * 0.5;
      orbs[3].x = w * 0.7;
      orbs[3].y = h * 0.2;
    };

    window.addEventListener('resize', handleResize);
    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={`fixed inset-0 z-0 ${className}`}
      style={{
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
      }}
    />
  );
};

export default GradientAnimation;
