import React from "react";
import { Typewriter } from "react-simple-typewriter";
import { motion } from "framer-motion";

export default function HeartMessage() {
  const message = `
Hey Lavanya 💕,

I honestly don’t even know where to start… because words will never be enough to explain how much you mean to me. 
ನೀನು ನನ್ನ life‑ನಲ್ಲಿರುವ ಅತ್ಯಂತ special ವ್ಯಕ್ತಿ. You’re not just my best friend… 
you are my safe place, my happiness, and my favorite person in the world. 🌸

From the very first day we became friends till today, every memory with you is a treasure for me… 
the random laughs, the teasing, the emotional talks, and those times when just your one message made my whole day better. 😄

Thank you for being YOU – crazy, funny, caring, a little irritating sometimes 😜 but always genuine and real. 
If friendship had a level, ours would be infinity. 
On this Friendship Day, I just want to promise you… 
no matter where life takes us, you’ll always have a permanent place in my heart. 💖

Forever your best friend,
Someone Who Always Cares for You 🌸
  `;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-pink-50 relative px-6 text-center overflow-hidden">
      {/* Floating hearts */}
      {Array.from({ length: 15 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-pink-400 text-2xl"
          initial={{ y: "100vh", x: Math.random() * window.innerWidth }}
          animate={{ y: "-10vh" }}
          transition={{ duration: 10 + Math.random() * 5, repeat: Infinity }}
        >
          💖
        </motion.div>
      ))}

      {/* Message box */}
      <motion.div
        className="bg-white shadow-xl rounded-2xl p-6 max-w-2xl border-2 border-pink-200"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <span className="text-gray-700 text-lg whitespace-pre-line">
          <Typewriter
            words={[message]}
            cursor
            cursorStyle="❤️"
            typeSpeed={40}
            deleteSpeed={0}
            delaySpeed={1000}
          />
        </span>
      </motion.div>
    </div>
  );
}
