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

// === Firebase Tracking ===
import { initializeApp } from "firebase/app";
import { getDatabase, ref, push } from "firebase/database";

const firebaseConfig = {
  apiKey: "YOUR_FIREBASE_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  databaseURL: "https://YOUR_PROJECT.firebaseio.com",
  projectId: "YOUR_PROJECT",
  storageBucket: "YOUR_PROJECT.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdefghij",
};
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

export default function App() {
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });
  const [playMusic, setPlayMusic] = useState(false);
  const [clickCount, setClickCount] = useState(0);
  const [showPopup, setShowPopup] = useState(false);
  const [showSecretLetter, setShowSecretLetter] = useState(false);
  const [showGifts, setShowGifts] = useState(false);
  const audioRef = useRef(null);
  const messageRef = useRef(null);

  // Window resize for Confetti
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

  // Track clicks for secret and popup
  useEffect(() => {
    if (clickCount === 3) {
      setShowSecretLetter(true);
      logEvent("secret_letter_opened");
    }
    if (clickCount === 5) {
      setShowPopup(true);
      logEvent("popup_surprise_opened");
    }
  }, [clickCount]);

  // Firebase event logging
  const logEvent = (eventName) => {
    push(ref(db, "tracking"), {
      event: eventName,
      timestamp: new Date().toISOString(),
    });
  };

  useEffect(() => {
    logEvent("page_viewed");
  }, []);

  const scrollToMessage = () => {
    messageRef.current.scrollIntoView({ behavior: "smooth" });
  };

  const handleGiftOpen = () => {
    setShowGifts(true);
    logEvent("digital_gifts_opened");
  };

  return (
    <div
      className="w-screen min-h-screen overflow-x-hidden bg-pink-50"
      onClick={() => {
        setClickCount((c) => c + 1);
        logEvent("page_click");
      }}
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
              onClick={() => {
                setPlayMusic(true);
                logEvent("music_started");
              }}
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

      {/* ===== Secret Letter (3 Clicks) ===== */}
      {showSecretLetter && (
        <SecretLetter
          show={showSecretLetter}
          onClose={() => setShowSecretLetter(false)}
        />
      )}

      {/* ===== Polaroid Memories Section ===== */}
      <div className="relative w-screen min-h-screen bg-gradient-to-b from-pink-50 to-pink-100 flex items-center justify-center overflow-hidden">
        <h2 className="absolute top-10 text-3xl md:text-5xl font-bold text-pink-600 drop-shadow-lg animate-bounce">
          🌸 SKETCHES FOR YOU 🌸
        </h2>
        <FloatingPolaroids />
      </div>

      {/* ===== Magical Photo Carousel ===== */}
      <PhotoCarousel />

      {/* ===== Digital Gifts Section ===== */}
      <div className="relative w-screen min-h-screen bg-pink-100 flex flex-col items-center justify-center overflow-hidden">
        {playMusic && <Petals />}
        <h2 className="text-4xl font-bold text-pink-600 mb-6">🎁 A Surprise For You 🎁</h2>

        {!showGifts && (
          <button
            className="px-8 py-4 bg-pink-500 text-white font-bold rounded-full shadow-lg hover:bg-pink-600"
            onClick={handleGiftOpen}
          >
            Open Your Digital Gifts 💖
          </button>
        )}

        {showGifts && (
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-10 mt-10"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
          >
            {["chocolate", "teddy", "flowers", "earrings"].map((gift, i) => (
              <motion.img
                key={gift}
                src={`/gifts/${gift}.png`}
                className="w-44 h-44 object-contain drop-shadow-xl hover:scale-110 transition-transform duration-300"
                alt={gift}
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 2 + i * 0.2 }}
              />
            ))}
          </motion.div>
        )}
      </div>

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

      {/* ===== 5 Click Popup Surprise ===== */}
      {showPopup && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/60 z-50">
          <div className="bg-pink-100 p-8 rounded-3xl shadow-xl text-center max-w-lg relative">
            <button
              className="absolute top-3 right-3 text-pink-600 font-bold"
              onClick={() => setShowPopup(false)}
            >
              ✖
            </button>
            <h2 className="text-3xl font-bold text-pink-600 mb-4">
              🌸 Lavanya 🌸
            </h2>
            <p className="text-xl text-gray-800 mb-4">
              This website exists because you are my <b>best friend forever</b> 💖  
              Happy Friendship Day! 🎉
            </p>
            <p className="text-lg text-gray-600">
              – Forever your caring friend 💌
            </p>
          </div>
        </div>
      )}

      {/* ===== Little Hunt Message ===== */}
      <div className="text-center py-6 text-gray-500 text-sm">
        💡 Hint: Tap anywhere 3 times or 5 times for secret surprises!  
      </div>
    </div>
  );
}
