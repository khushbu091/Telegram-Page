import { useEffect, useState } from "react";
import logo from "../assets/logo.png";
import bg from "../assets/bg.jpeg";
import { FaTelegramPlane } from "react-icons/fa";

export default function LandingPage() {
  const telegramLink = "https://t.me/Radhexchangeindia";

  const [time, setTime] = useState(52);

  useEffect(() => {
    const timer = setInterval(() => {
      setTime((prev) => (prev > 0 ? prev - 1 : 52));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div
      className="relative min-h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: `url(${bg})`,
      }}
    >
      {/* Dark Overlay (No Blur) */}
      <div className="absolute inset-0 bg-black/45"></div>

      {/* Card */}
      <div className="relative z-10 w-[90%] max-w-sm rounded-3xl bg-black/45 border border-white/10 p-8 shadow-2xl">

        {/* Logo */}
        <div className="flex justify-center">
          <img
            src={logo}
            alt="Logo"
            className="w-44 object-contain"
          />
        </div>

        {/* Title */}
        <h1 className="mt-5 text-3xl font-bold text-center text-white">
          Radhe Exchange
        </h1>

        {/* Subtitle */}
        <p className="mt-2 text-center text-gray-300 text-lg">
          Cricket updates & insights
        </p>

        {/* Timer */}
        <div className="mt-8 text-center">
          <p className="uppercase tracking-widest text-gray-300 text-sm">
            FREE JOINING ENDS IN
          </p>

          <h2 className="mt-2 text-5xl font-bold text-white">
            {time}
          </h2>
        </div>

        {/* Button */}
        <a
          href={telegramLink}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 flex items-center justify-center gap-3 w-full rounded-xl bg-[#229ED9] hover:bg-[#1C93CF] active:scale-95 transition-all duration-300 py-4 text-lg font-bold text-white shadow-lg"
        >
          <FaTelegramPlane size={24} />
          JOIN CHANNEL NOW
        </a>

        {/* Disclaimer */}
        <p className="mt-8 text-center text-xs leading-7 text-gray-300">
          Disclaimer: This channel shares cricket updates, analysis and
          general information only. It does not promote betting or gambling.
          Joining or acting on any information is at your own discretion.
        </p>

      </div>
    </div>
  );
}