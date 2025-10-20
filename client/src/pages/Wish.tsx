import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import { Home, Copy, Check } from "lucide-react";

export default function Wish() {
  const [, setLocation] = useLocation();
  const [isOpened, setIsOpened] = useState(false);
  const [showMessage, setShowMessage] = useState(false);
  const [copied, setCopied] = useState(false);
  const [fireworks, setFireworks] = useState<Array<{ id: number; x: number; y: number }>>([]);

  const wishMessage = `🎉 Happy Diwali! 🎉

May the light of Diwali bring happiness, prosperity, and joy to your life!

Wishing you a festival filled with:
✨ Brightness and positivity
🎆 Endless celebrations
💝 Love and togetherness
🌟 Success and good health
🎊 Moments of pure joy

May this Diwali illuminate your path to success and fill your heart with warmth and happiness!

With warm wishes,
Kinsu 🙏`;

  const handleGiftClick = () => {
    if (!isOpened) {
      setIsOpened(true);
      setTimeout(() => setShowMessage(true), 600);
      createFireworks();
    }
  };

  const createFireworks = () => {
    const newFireworks = Array.from({ length: 15 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
    }));
    setFireworks(newFireworks);
    setTimeout(() => setFireworks([]), 1000);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(wishMessage);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-red-900 to-orange-900 overflow-hidden relative">
      {/* Animated Background with Fireworks */}
      <div className="fixed inset-0 pointer-events-none">
        <svg className="absolute inset-0 w-full h-full" style={{ pointerEvents: "none" }}>
          <defs>
            <filter id="glow-intense">
              <feGaussianBlur stdDeviation="6" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <circle cx="10%" cy="20%" r="2" fill="#FFD700" opacity="0.8" filter="url(#glow-intense)">
            <animate attributeName="r" values="2;10;2" dur="2s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.8;0;0.8" dur="2s" repeatCount="indefinite" />
          </circle>
          <circle cx="90%" cy="30%" r="3" fill="#FF6B35" opacity="0.7" filter="url(#glow-intense)">
            <animate attributeName="r" values="3;12;3" dur="2.3s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.7;0;0.7" dur="2.3s" repeatCount="indefinite" />
          </circle>
          <circle cx="20%" cy="80%" r="2.5" fill="#FF8C42" opacity="0.75" filter="url(#glow-intense)">
            <animate attributeName="r" values="2.5;11;2.5" dur="2.1s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.75;0;0.75" dur="2.1s" repeatCount="indefinite" />
          </circle>
          <circle cx="80%" cy="70%" r="2" fill="#FFD700" opacity="0.8" filter="url(#glow-intense)">
            <animate attributeName="r" values="2;9;2" dur="2.4s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.8;0;0.8" dur="2.4s" repeatCount="indefinite" />
          </circle>
          <circle cx="50%" cy="15%" r="3" fill="#FF1744" opacity="0.7" filter="url(#glow-intense)">
            <animate attributeName="r" values="3;13;3" dur="2.2s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.7;0;0.7" dur="2.2s" repeatCount="indefinite" />
          </circle>
          <circle cx="30%" cy="50%" r="2.5" fill="#FFD700" opacity="0.75" filter="url(#glow-intense)">
            <animate attributeName="r" values="2.5;10;2.5" dur="2.5s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.75;0;0.75" dur="2.5s" repeatCount="indefinite" />
          </circle>
        </svg>

        {/* Floating Decorations */}
        <div className="absolute top-10 left-10 text-6xl animate-float">🎆</div>
        <div className="absolute top-20 right-20 text-5xl animate-float" style={{ animationDelay: "1s" }}>
          ✨
        </div>
        <div className="absolute bottom-32 left-1/4 text-5xl animate-float" style={{ animationDelay: "2s" }}>
          🎇
        </div>
        <div className="absolute bottom-20 right-1/3 text-6xl animate-float" style={{ animationDelay: "0.5s" }}>
          🪔
        </div>
      </div>

      {/* Burst Fireworks */}
      {fireworks.map((fw) => (
        <div
          key={fw.id}
          className="fixed w-3 h-3 rounded-full pointer-events-none animate-fireworks"
          style={{
            left: "50%",
            top: "50%",
            backgroundColor: ["#FFD700", "#FF6B35", "#FF8C42", "#FF1744"][fw.id % 4],
            "--tx": `${(Math.random() - 0.5) * 300}px`,
            "--ty": `${(Math.random() - 0.5) * 300}px`,
          } as unknown as React.CSSProperties}
        />
      ))}

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4">
        {/* Home Button */}
        <Button
          onClick={() => setLocation("/")}
          variant="ghost"
          className="absolute top-6 left-6 text-white hover:bg-white/20"
        >
          <Home className="w-6 h-6" />
        </Button>

        <div className="text-center max-w-2xl mx-auto">
          {!isOpened ? (
            <>
              {/* Gift Box Container */}
              <div className="mb-12 flex justify-center">
                <div
                  onClick={handleGiftClick}
                  className={`relative w-48 h-48 cursor-pointer transition-transform duration-500 ${
                    isOpened ? "animate-gift-open" : "hover:scale-110"
                  }`}
                  style={{
                    perspective: "1000px",
                    transformStyle: "preserve-3d",
                  }}
                >
                  {/* Gift Box SVG */}
                  <svg
                    viewBox="0 0 200 200"
                    className="w-full h-full drop-shadow-2xl animate-pulse-glow"
                  >
                    {/* Box Body */}
                    <rect x="30" y="60" width="140" height="100" fill="#FF6B35" rx="8" />
                    {/* Box Top */}
                    <rect x="30" y="30" width="140" height="35" fill="#FF8C42" rx="8" />
                    {/* Ribbon */}
                    <rect x="95" y="20" width="10" height="140" fill="#FFD700" />
                    <rect x="20" y="65" width="160" height="10" fill="#FFD700" />
                    {/* Bow */}
                    <circle cx="80" cy="50" r="12" fill="#FFD700" />
                    <circle cx="120" cy="50" r="12" fill="#FFD700" />
                    <circle cx="100" cy="50" r="8" fill="#FFF8F0" />
                    {/* Shine Effect */}
                    <ellipse cx="60" cy="80" rx="20" ry="15" fill="white" opacity="0.3" />
                  </svg>

                  {/* Click Text */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <p className="text-white font-bold text-lg text-center animate-bounce">
                      Tap to Open
                    </p>
                  </div>
                </div>
              </div>

              {/* Instructions */}
              <h2 className="text-4xl font-bold text-white mb-4">Your Special Gift Awaits!</h2>
              <p className="text-xl text-yellow-200 mb-8">Click on the gift box to reveal your Diwali wish</p>
            </>
          ) : (
            <>
              {/* Opened State */}
              <div className="mb-8 animate-bounce-in">
                <h1 className="text-6xl md:text-7xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-orange-300 to-red-300">
                  🎉 Happy Diwali! 🎉
                </h1>
              </div>

              {/* Message Display */}
              {showMessage && (
                <div className="bg-white/95 backdrop-blur rounded-2xl p-8 md:p-12 shadow-2xl mb-8 animate-bounce-in max-h-96 overflow-y-auto">
                  <p className="text-gray-800 text-lg leading-relaxed whitespace-pre-wrap font-medium">
                    {wishMessage}
                  </p>
                </div>
              )}

              {/* Copy Button */}
              {showMessage && (
                <Button
                  onClick={copyToClipboard}
                  className="bg-gradient-to-r from-yellow-400 to-orange-400 hover:from-yellow-500 hover:to-orange-500 text-gray-900 px-6 py-3 font-bold rounded-full shadow-lg transform hover:scale-105 transition-all duration-300 flex items-center gap-2 mx-auto mb-8"
                >
                  {copied ? (
                    <>
                      <Check className="w-5 h-5" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="w-5 h-5" />
                      Copy Message
                    </>
                  )}
                </Button>
              )}

              {/* Share Text */}
              <p className="text-yellow-200 text-sm md:text-base">Share this wish with your loved ones! 💝</p>
            </>
          )}
        </div>
      </div>

      {/* Footer */}
      <div className="fixed bottom-6 left-0 right-0 text-center text-white/70 text-sm">
        <p>Created by Kinsu with ❤️</p>
      </div>
    </div>
  );
}

