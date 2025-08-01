import React, { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import Confetti from "react-confetti";
import Petals from "./Petals";
import HeartMessage from "./HeartMessage";
import HeartTrail from "./HeartTrail";
import SecretLetter from "./SecretLetter";
import StarryNight from "./StarryNight";
import Certificate from "./Certificate";
import PhotoCarousel from "./PhotoCarousel";
import FloatingPolaroids from "./FloatingPolaroids";

export default function App() {
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });
  const [playMusic, setPlayMusic] = useState(false);
  const [clickCount, setClickCount] = useState(0);
  const [showPopup, setShowPopup] = useState(false);
  const audioRef = useRef(null);
  const messageRef = useRef(null);

  // Handle window resize for confetti
  useEffect(() => {
    const handleResize = () => {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Auto play music when enabled
  useEffect(() => {
    if (playMusic && audioRef.current) {
      audioRef.current.play().catch(() => {});
    }
  }, [playMusic]);

  // Show popup after 5 clicks
  useEffect(() => {
    if (clickCount >= 5) {
      setShowPopup(true);
    }
  }, [clickCount]);

  const scrollToMessage = () => {
    messageRef.current.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div
      className="w-screen min-h-screen overflow-x-hidden bg-pink-50"
      onClick={() => setClickCount((c) => c + 1)}
    >
      <HeartTrail /> {/* Floating hearts */}

      {/* ===== Landing Page ===== */}
      <div className="relative w-screen h-screen overflow-hidden bg-pink-100 flex items-center justify-center">
        <Confetti
          width={windowSize.width}
          height={windowSize.height}
          numberOfPieces={150}
          recycle={true}
        />
        {playMusic && <Petals />}

        <audio ref={audioRef} loop>
          <source src="/music.mp3" type="audio/mpeg" />
        </audio>

        {/* Background */}
        <div
          className="absolute inset-0 bg-cover bg-center blur-sm opacity-80"
          style={{ backgroundImage: "url('/flowers.jpg')" }}
        />

        {/* Center Content */}
        <div className="relative text-center flex flex-col items-center z-20">
          <motion.img
            src="/lavanya.jpg"
            alt="Lavanya"
            className="w-48 h-48 rounded-full shadow-2xl border-4 border-pink-300 mb-6"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1 }}
          />

          <motion.h1
            className="text-3xl md:text-5xl font-bold text-pink-600 drop-shadow-lg"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2 }}
          >
            🌸 Happy Friendship Day Lavanya 🌸
          </motion.h1>

          <motion.p
            className="mt-4 text-lg md:text-xl text-gray-700 max-w-lg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 1 }}
          >
            You are my bestest best friend forever 💖
          </motion.p>

          {!playMusic && (
            <motion.button
              className="mt-6 px-6 py-3 bg-pink-500 text-white rounded-full shadow-lg hover:bg-pink-600"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2 }}
              onClick={() => setPlayMusic(true)}
            >
              🎵 Tap to Start Magic
            </motion.button>
          )}

          <motion.button
            className="mt-4 px-6 py-3 bg-white text-pink-600 font-semibold rounded-full shadow-md border border-pink-300 hover:bg-pink-100"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 3 }}
            onClick={scrollToMessage}
          >
            💌 Read My Heart
          </motion.button>
        </div>
      </div>

      {/* ===== Heartfelt Message Page ===== */}
      <div ref={messageRef}>
        <HeartMessage />
      </div>

      {/* ===== Secret Letter ===== */}
      <SecretLetter show={clickCount >= 3} />

      {/* ===== Polaroid Memories Section ===== */}
      <div className="relative w-screen min-h-screen bg-gradient-to-b from-pink-50 to-pink-100 flex items-center justify-center overflow-hidden">
        <h2 className="absolute top-10 text-3xl md:text-5xl font-bold text-pink-600 drop-shadow-lg animate-bounce">
          🌸 SKETCHES FOR YOU  🌸
        </h2>
        <FloatingPolaroids />
      </div>

      {/* ===== Magical Photo Carousel ===== */}
      <PhotoCarousel />

      {/* ===== Starry Night Certificate Section ===== */}
      <div className="relative min-h-screen">
        <StarryNight />
        <Certificate />
        <Confetti
          width={windowSize.width}
          height={windowSize.height}
          numberOfPieces={200}
          recycle={false}
        />
      </div>

      {/* ===== Final Popup Surprise ===== */}
      {showPopup && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/60 z-50">
          <div className="bg-pink-100 p-8 rounded-3xl shadow-xl text-center max-w-lg animate-bounce">
            <h2 className="text-3xl font-bold text-pink-600 mb-4">
              🌸 Lavanya 🌸
            </h2>
            <p className="text-xl text-gray-800 mb-4">
              This website exists because you are my{" "}
              <b>best friend forever</b> 💖  
              Happy Friendship Day! 🎉
            </p>
            <p className="text-lg text-gray-600">
              – Forever your caring friend 💌
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
