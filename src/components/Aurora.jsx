import React from "react";

const Aurora = ({ className = "", containerClassName = "" }) => {
  return (
    <div
      className={`fixed inset-0 z-0 overflow-hidden pointer-events-none ${containerClassName}`}
    >
      <div className={`relative w-full h-full ${className}`}>
        {/* Interactive gradient orbs with custom animations */}
        <div
          className="absolute rounded-full opacity-30 mix-blend-multiply filter blur-2xl"
          style={{
            width: "40%",
            height: "40%",
            left: "10%",
            top: "10%",
            backgroundColor: "#c7d2fe", // Indigo-200
            animation: "moveVertical 30s ease infinite",
          }}
        />
        <div
          className="absolute rounded-full opacity-30 mix-blend-multiply filter blur-2xl"
          style={{
            width: "35%",
            height: "35%",
            right: "10%",
            top: "20%",
            backgroundColor: "#a7f3d0", // Emerald-200
            animation: "moveInCircle 20s reverse infinite",
          }}
        />
        <div
          className="absolute rounded-full opacity-30 mix-blend-multiply filter blur-2xl"
          style={{
            width: "45%",
            height: "45%",
            left: "50%",
            top: "50%",
            backgroundColor: "#fde68a", // Amber-200
            animation: "moveInCircle 40s linear infinite",
          }}
        />
        <div
          className="absolute rounded-full opacity-30 mix-blend-multiply filter blur-2xl"
          style={{
            width: "30%",
            height: "30%",
            left: "20%",
            bottom: "20%",
            backgroundColor: "#ddd6fe", // Violet-200
            animation: "moveHorizontal 40s ease infinite",
          }}
        />
        <div
          className="absolute rounded-full opacity-30 mix-blend-multiply filter blur-2xl"
          style={{
            width: "38%",
            height: "38%",
            right: "20%",
            bottom: "10%",
            backgroundColor: "#bfdbfe", // Blue-200
            animation: "moveInCircle 20s ease infinite",
          }}
        />
      </div>
    </div>
  );
};

export default Aurora;
