import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import { Sparkles, Gift } from "lucide-react";

export default function Welcome() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-orange-50 to-red-50 overflow-hidden">
      {/* Animated Background Decorations */}
      <div className="fixed inset-0 pointer-events-none">
        {/* Floating Diyas */}
        <div className="absolute top-10 left-10 text-6xl animate-float">🪔</div>
        <div className="absolute top-20 right-20 text-5xl animate-float" style={{ animationDelay: "1s" }}>
          🎆
        </div>
        <div className="absolute bottom-32 left-1/4 text-5xl animate-float" style={{ animationDelay: "2s" }}>
          🌸
        </div>
        <div className="absolute bottom-20 right-1/3 text-6xl animate-float" style={{ animationDelay: "0.5s" }}>
          🎇
        </div>
        <div className="absolute top-1/3 right-10 text-5xl animate-float" style={{ animationDelay: "1.5s" }}>
          ✨
        </div>

        {/* Animated Fireworks Background */}
        <svg className="absolute inset-0 w-full h-full" style={{ pointerEvents: "none" }}>
          <defs>
            <filter id="glow">
              <feGaussianBlur stdDeviation="4" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Animated circles for fireworks effect */}
          <circle cx="20%" cy="30%" r="3" fill="#FFD700" opacity="0.6" filter="url(#glow)">
            <animate attributeName="r" values="3;8;3" dur="2s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.6;0.2;0.6" dur="2s" repeatCount="indefinite" />
          </circle>
          <circle cx="80%" cy="40%" r="2" fill="#FF6B35" opacity="0.5" filter="url(#glow)">
            <animate attributeName="r" values="2;6;2" dur="2.5s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.5;0.1;0.5" dur="2.5s" repeatCount="indefinite" />
          </circle>
          <circle cx="15%" cy="70%" r="2.5" fill="#FF8C42" opacity="0.6" filter="url(#glow)">
            <animate attributeName="r" values="2.5;7;2.5" dur="2.2s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.6;0.15;0.6" dur="2.2s" repeatCount="indefinite" />
          </circle>
          <circle cx="85%" cy="60%" r="3" fill="#D4AF37" opacity="0.5" filter="url(#glow)">
            <animate attributeName="r" values="3;9;3" dur="2.8s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.5;0.1;0.5" dur="2.8s" repeatCount="indefinite" />
          </circle>
        </svg>
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4">
        <div className="text-center max-w-2xl mx-auto">
          {/* Logo/Icon */}
          <div className="mb-8 animate-bounce-in">
            <div className="inline-block p-6 bg-gradient-to-br from-yellow-300 via-orange-300 to-red-300 rounded-full shadow-2xl">
              <Gift className="w-24 h-24 text-white" />
            </div>
          </div>

          {/* Main Heading */}
          <h1 className="text-6xl md:text-7xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-orange-600 via-red-600 to-yellow-600 animate-pulse">
            Happy Diwali!
          </h1>

          {/* Subheading */}
          <p className="text-xl md:text-2xl text-gray-700 mb-8 font-semibold">
            🎉 Celebrate the Festival of Lights 🎉
          </p>

          {/* Description */}
          <p className="text-lg text-gray-600 mb-12 leading-relaxed">
            Get ready to spread joy and happiness! Click the button below to open your special Diwali wish with a surprise gift.
          </p>

          {/* CTA Button */}
          <Button
            onClick={() => setLocation("/wish")}
            className="bg-gradient-to-r from-orange-500 via-red-500 to-yellow-500 hover:from-orange-600 hover:via-red-600 hover:to-yellow-600 text-white px-8 py-6 text-lg font-bold rounded-full shadow-2xl transform hover:scale-105 transition-all duration-300 flex items-center gap-3 mx-auto"
          >
            <Sparkles className="w-6 h-6" />
            Open Your Gift
            <Sparkles className="w-6 h-6" />
          </Button>

          {/* Decorative Text */}
          <div className="mt-16 text-4xl space-x-4 animate-pulse">
            <span>🪔</span>
            <span>🎆</span>
            <span>🌺</span>
            <span>🎇</span>
            <span>🪔</span>
          </div>
        </div>
      </div>
    </div>
  );
}

