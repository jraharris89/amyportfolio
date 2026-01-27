import React from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

const ParallaxElement = ({ element, scrollYProgress }) => {
  // Use a spring for smoother parallax transitions
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
  });

  const y = useTransform(smoothProgress, [0, 1], [0, -element.speed]);

  // Subtle rotation tied to scroll
  const rotate = useTransform(
    smoothProgress,
    [0, 1],
    [element.rotateStart || 0, (element.rotateStart || 0) + 45],
  );

  const colorMap = {
    indigo: "border-indigo-500/30 shadow-indigo-500/10",
    blue: "border-blue-500/30 shadow-blue-500/10",
    cyan: "border-cyan-500/30 shadow-cyan-500/10",
    teal: "border-teal-500/30 shadow-teal-500/10",
    emerald: "border-emerald-500/30 shadow-emerald-500/10",
    violet: "border-violet-500/30 shadow-violet-500/10",
  };

  const style = {
    position: "absolute",
    left: element.x,
    top: element.startY,
    y,
    rotate: element.type === "line" ? 0 : rotate,
    width: element.size || element.width,
    height: element.size || element.height,
    opacity: element.opacity,
  };

  return (
    <motion.div
      style={style}
      // Add a subtle blur to make it feel "background-y" and not distracting
      className={`border-[1.5px] backdrop-blur-[1px] shadow-xl ${colorMap[element.color] || "border-slate-500/20"}
                  ${element.type === "line" ? "rounded-full" : "rounded-sm"}`}
    />
  );
};

// 1. Move data outside to prevent re-renders
const GEOMETRIC_DATA = [
  // Hollow squares - varied sizes from small to large
  { type: "square", x: "10%", startY: "20%", speed: 250, size: 50, opacity: 0.2, color: "indigo", rotateStart: 12 },
  { type: "square", x: "85%", startY: "40%", speed: 180, size: 24, opacity: 0.25, color: "emerald", rotateStart: 45 },
  { type: "square", x: "25%", startY: "60%", speed: 320, size: 42, opacity: 0.15, color: "blue", rotateStart: 0 },
  { type: "square", x: "75%", startY: "80%", speed: 200, size: 18, opacity: 0.3, color: "teal", rotateStart: 30 },
  { type: "square", x: "50%", startY: "30%", speed: 240, size: 38, opacity: 0.18, color: "violet", rotateStart: 15 },
  { type: "square", x: "5%", startY: "90%", speed: 220, size: 28, opacity: 0.22, color: "cyan", rotateStart: 60 },

  // Diamonds (rotated squares) - more dramatic size variation
  { type: "diamond", x: "15%", startY: "50%", speed: 190, size: 32, opacity: 0.24, color: "emerald", rotateStart: 20 },
  { type: "diamond", x: "70%", startY: "25%", speed: 280, size: 46, opacity: 0.16, color: "indigo", rotateStart: 35 },
  { type: "diamond", x: "40%", startY: "70%", speed: 230, size: 22, opacity: 0.28, color: "teal", rotateStart: 10 },
  { type: "diamond", x: "90%", startY: "60%", speed: 170, size: 36, opacity: 0.2, color: "blue", rotateStart: 50 },
  { type: "diamond", x: "60%", startY: "10%", speed: 270, size: 26, opacity: 0.26, color: "violet", rotateStart: 5 },

  // Thin lines - varied lengths and widths
  { type: "line", x: "30%", startY: "15%", speed: 300, width: 2, height: 90, opacity: 0.18, color: "indigo" },
  { type: "line", x: "65%", startY: "45%", speed: 185, width: 1.5, height: 55, opacity: 0.22, color: "emerald" },
  { type: "line", x: "20%", startY: "75%", speed: 255, width: 2.5, height: 75, opacity: 0.16, color: "teal" },
  { type: "line", x: "80%", startY: "35%", speed: 205, width: 1.5, height: 68, opacity: 0.2, color: "blue" },
  { type: "line", x: "55%", startY: "85%", speed: 235, width: 2, height: 82, opacity: 0.19, color: "cyan" },
  { type: "line", x: "12%", startY: "5%", speed: 290, width: 1.5, height: 60, opacity: 0.21, color: "violet" },
];

const Aurora = () => {
  const { scrollYProgress } = useScroll();

  return (
    <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden bg-slate-50/50">
      {GEOMETRIC_DATA.map((el, i) => (
        <ParallaxElement
          key={i}
          element={el}
          scrollYProgress={scrollYProgress}
        />
      ))}

      {/* 2. Pro Tip: Add a Noise Overlay for a high-end feel */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
    </div>
  );
};

export default Aurora;
