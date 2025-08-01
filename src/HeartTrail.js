import React, { useState, useEffect } from "react";

export default function HeartTrail() {
  const [hearts, setHearts] = useState([]);

  const createHeart = (x, y) => {
    const id = Date.now();
    setHearts((prev) => [...prev, { x, y, id }]);
    setTimeout(() => setHearts((prev) => prev.filter((h) => h.id !== id)), 2000);
  };

  useEffect(() => {
    const handleMove = (e) => {
      createHeart(e.clientX, e.clientY);
    };
    window.addEventListener("mousemove", handleMove);
    window.addEventListener("touchmove", (e) => {
      if (e.touches[0]) createHeart(e.touches[0].clientX, e.touches[0].clientY);
    });
    return () => {
      window.removeEventListener("mousemove", handleMove);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-50">
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className="absolute text-pink-500 text-2xl animate-float"
          style={{ top: heart.y, left: heart.x }}
        >
          💖
        </div>
      ))}
    </div>
  );
}
