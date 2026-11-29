import { useState } from "react";
import { motion } from "motion/react";
import { Zap, Sparkles } from "lucide-react";
import Header from "./Header";

interface HeroSectionProps {
  onNavigate: (page: "hero" | "about" | "skills" | "projects" | "contact") => void;
  onOpenModal: (type: "login" | "signup" | "watch" | "action") => void;
}

export default function HeroSection({ onNavigate, onOpenModal }: HeroSectionProps) {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const heroDescription = "Front-End Developer & Graphic Designer crafting elegant digital experiences — from intuitive interfaces to robust backends.";

  const cardsData = [
    { 
      id: 1, 
      title: "Interactive UI/UX", 
      desc: "Creating seamless web experiences with fine-tuned typography, animations, and fluid responsive design." 
    },
    { 
      id: 2, 
      title: "Full-Stack Logic", 
      desc: "Developing reliable server application logic, secure communication bridges, and database solutions." 
    },
    { 
      id: 3, 
      title: "Graphic & Brand Design", 
      desc: "Harnessing professional design toolkits to forge powerful brand visuals, logos, and digital marketing materials." 
    },
    { 
      id: 4, 
      title: "Results-Driven Growth", 
      desc: "Deploying production-ready applications that capture attention, engage visitors, and convert them into clients." 
    },
  ];

  return (
    <motion.div
      key="hero-page"
      initial={{ opacity: 0, x: -30 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ duration: 0.6, ease: "easeInOut" }}
      className="w-full h-full relative z-20 flex flex-col justify-between px-4 py-4 sm:p-8 md:p-12 lg:p-16 overflow-y-auto overflow-x-hidden"
    >
      {/* Reusable Header */}
      <Header 
        currentPage="hero" 
        onNavigate={onNavigate} 
        onOpenModal={onOpenModal} 
      />

      {/* Body */}
      <main className="flex-grow flex flex-col justify-center my-auto py-6 sm:py-10 md:py-16">
        <div className="w-full sm:w-fit max-w-full glass-strong rounded-2xl sm:rounded-3xl p-5 sm:p-8 md:p-10">
          {/* Top Label Tag */}
          <div className="flex items-center gap-2.5 sm:gap-3 mb-3 sm:mb-4">
            <span className="w-6 sm:w-8 h-px bg-lamp-500 shrink-0" />
            <span className="text-glow-400 text-[11px] sm:text-xs font-mono tracking-wider sm:tracking-widest uppercase">Software Engineer · Frontend · UI/UX</span>
          </div>

          {/* Massive Heading */}
          <div>
            <h1 className="font-display text-[clamp(1.45rem,6.8vw,2.5rem)] sm:text-5xl md:text-6xl xl:text-7xl font-extrabold tracking-tight leading-[1.1] text-ice-100 uppercase mt-2 sm:mt-3 break-words">
              Srishanker<br />
              <span className="text-lamp-400">Heshavarshaan</span>
            </h1>
            <div className="w-16 sm:w-20 h-1 bg-gradient-to-r from-glow-500 to-lamp-500 mt-4 sm:mt-6 mb-4 sm:mb-6" />
          </div>

          {/* Paragraph */}
          <p className="text-ink-100 text-sm sm:text-base md:text-lg leading-relaxed mb-6 sm:mb-8 font-normal max-w-xl">
            {heroDescription}
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
            <button 
              onClick={() => onOpenModal("watch")}
              className="w-full sm:w-auto px-6 sm:px-8 py-3.5 rounded-full text-xs font-bold tracking-widest text-ice-100 border-2 border-glow-400/70 hover:bg-glow-400 hover:text-ink-950 hover:border-glow-300 transition-all duration-300 active:scale-95 cursor-pointer uppercase shrink-0 text-center"
            >
              WATCH SHOWREEL
            </button>

            <button 
              onClick={() => onNavigate("about")}
              className="w-full sm:w-auto px-6 sm:px-8 py-3.5 rounded-full text-xs font-bold tracking-widest text-ink-950 bg-lamp-500 hover:bg-lamp-600 active:scale-95 transition-all duration-300 hover:shadow-[0_0_20px_rgba(255,154,60,0.4)] cursor-pointer uppercase shrink-0 flex items-center justify-center gap-2 group border-none"
            >
              EXPLORE WORK
              <Sparkles className="w-4 h-4 group-hover:rotate-12 transition-transform" />
            </button>
          </div>
        </div>
      </main>

      {/* Footer Row Cards */}
      <footer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6 mt-4 pb-2">
        {cardsData.map((card) => (
          <div
            key={card.id}
            onMouseEnter={() => setHoveredCard(card.id)}
            onMouseLeave={() => setHoveredCard(null)}
            className="glass relative p-4 sm:p-5 lg:p-6 rounded-xl sm:rounded-2xl border hover:border-glow-500/30 transition-all duration-500 group overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-glow-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            <div className="flex items-center gap-3 mb-2 relative z-10">
              <motion.div
                animate={{ 
                  scale: hoveredCard === card.id ? [1, 1.2, 1] : 1,
                  rotate: hoveredCard === card.id ? [0, -10, 10, 0] : 0
                }}
                transition={{ duration: 0.4 }}
                className="text-glow-500 shrink-0"
              >
                <Zap className="w-4 h-4 sm:w-5 sm:h-5 fill-glow-500 text-glow-500" />
              </motion.div>
              <h3 className="font-semibold text-ice-100 tracking-wide text-xs sm:text-sm md:text-base">
                {card.title}
              </h3>
            </div>
            <p className="text-ink-200 text-xs sm:text-xs leading-relaxed relative z-10 transition-colors duration-300 group-hover:text-ice-100">
              {card.desc}
            </p>
          </div>
        ))}
      </footer>
    </motion.div>
  );
}
