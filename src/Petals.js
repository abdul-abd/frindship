import React from "react";

export default function Petals() {
  const petals = Array.from({ length: 15 });

  return (
    <div className="pointer-events-none">
      {petals.map((_, i) => (
        <img
          key={i}
          src="/petal.png"
          alt="petal"
          className="petal absolute w-8 opacity-70"
          style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`,
            animationDuration: `${5 + Math.random() * 5}s`
          }}
        />
      ))}
    </div>
  );
}
