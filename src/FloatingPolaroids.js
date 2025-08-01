import React from "react";
import "./FloatingPolaroids.css";

export default function FloatingPolaroids() {
  const polaroidPhotos = [
    "/polaroids/lav1.jpg",
    "/polaroids/lav2.jpg",
    "/polaroids/lav3.jpg",
    "/polaroids/lav4.jpg",
    "/polaroids/lav5.jpg",
  ];

  return (
    <div className="polaroid-container">
      {polaroidPhotos.map((photo, index) => (
        <div
          className="polaroid"
          key={index}
          style={{
            top: `${Math.random() * 80}%`,
            left: `${Math.random() * 80}%`,
            transform: `rotate(${Math.random() * 30 - 15}deg)`,
          }}
        >
          <img src={photo} alt={`Memory ${index + 1}`} />
        </div>
      ))}
    </div>
  );
}
