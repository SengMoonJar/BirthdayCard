import React, { useState, useEffect } from "react";
import confetti from "canvas-confetti";
import './BirthdayCard.css'
import image from './Images/heartBackground.jpg';
import couple from './Images/us.jpg';


const BirthdayCard = () => {
  const [isOpened, setIsOpened] = useState(false);
  const [showMessage, setShowMessage] = useState(false);

  const triggerConfetti = () => {
    confetti({
      particleCount: 100,
      spread: 110,
      colors:["#B70108", "#8C0105","#F5163F"],
      origin: { y: 0.6 },
    });
  };

  useEffect(() => {
    if (isOpened) {
      triggerConfetti();
    }
  }, [isOpened]);

  return (
    <div className="min-h-screen bg-black-300 flex items-center justify-center px-4 relative overflow-hidden">
      {/* Floating Hearts */}
      {isOpened && (
        <div className="absolute inset-0 pointer-events-none z-0">
          {[...Array(10)].map((_, i) => (
            <span
              key={i}
              className="absolute text-pink-400 text-2xl animate-float"
              style={{
                left: `${Math.random() * 100}%`,
                animationDuration: `${1 + Math.random() * 3}s`,
                animationDelay: `${Math.random()}s`,
              }}
            >
              💖
            </span>
          ))}
        </div>
      )}
      {showMessage && (
      <div className="fixed top-6 left-6 mx-5 bg-white border border-pink-300 text-pink-600 px-4 py-2 rounded shadow-lg z-50">
        Okay!Sate dat pl👾
      </div>
    )}

      <div className="relative z-10">
        {!isOpened ? (
          // Envelope View
          <div className="text-center bg-white p-6 rounded-xl shadow-lg max-w-xs w-full">
            <img
              src={image}
              width={400}
              height={40}
              alt="Envelope"
              className=" h-29 mx-auto mb-2 animate-bounce"
            />
            <h2 className="text-xl font-semibold text-pink-600 mb-2">
              A little love letter is waiting for you inside 💌
            </h2>
            <p className="text-gray-600 mb-4">
            Guess what 🎁
            </p>
            <div className="flex justify-center gap-3">
              <button
                onClick={() => setIsOpened(true)}
                className="bg-pink-500 hover:bg-pink-600 text-white px-4 py-2 rounded-full transition"
              >
                Open Envelope
              </button>
              <button
          onClick={() => {
            setShowMessage(true);
            setTimeout(() => setShowMessage(false), 3000);
          }}
>
  Not Now
</button>
            </div>
          </div>
        ) : (
          // Card View
          <div className="bg-white p-6 rounded-xl shadow-xl max-w-xs w-full text-center">
            <img
              src={couple}
              alt="Cute Love"
              className="w-24 h-24 mx-auto rounded-full shadow-md mb-4 "
            />
            <h1 className="text-2xl font-bold text-pink-600 mb-2">
              Happy Birthday, Lov 💖
            </h1>
            <p className="text-gray-700 mb-3">
              You light up my life in every way. I’m beyond lucky to call you mine. May your day be filled with laughter, kisses, and me 🎂✨
            </p>
            <p className="text-sm text-gray-500">– BapiBully👾</p>
            <div className="mt-4">
              <button
                onClick={() => setIsOpened(false)}
                className="text-pink-400 underline text-sm"
              >
                Go back to Envelope
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BirthdayCard;
