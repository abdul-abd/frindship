import React from "react";
import "./StarryNight.css";

export default function StarryNight() {
  const stars = Array.from({ length: 100 });

  return (
    <div className="starry-night absolute inset-0 overflow-hidden">
      {stars.map((_, i) => (
        <div
          key={i}
          className="star"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            animationDuration: `${2 + Math.random() * 3}s`,
            animationDelay: `${Math.random() * 5}s`,
          }}
        />
      ))}
    </div>
  );
}
