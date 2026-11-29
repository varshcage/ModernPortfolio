import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MapPin, Mail, Phone, Linkedin, Palette, ChevronLeft, ChevronRight, Plus, ExternalLink, GraduationCap, Award, BrainCircuit, BadgeCheck } from "lucide-react";
import Header from "./Header";
import { certifications } from "./certificationsData";

interface AboutSectionProps {
  onNavigate: (page: "hero" | "about" | "skills" | "projects" | "contact") => void;
  onOpenModal: (type: "login" | "signup" | "watch" | "action") => void;
}

export default function AboutSection({ onNavigate, onOpenModal }: AboutSectionProps) {
  const [activeCarouselIdx, setActiveCarouselIdx] = useState(0);

  const aboutInfo = [
    { icon: MapPin, label: "Base Location", value: "Badulla, Sri Lanka" },
    { icon: Mail, label: "Direct Email", value: "heshavarshan@gmail.com", href: "mailto:heshavarshan@gmail.com" },
    { icon: Phone, label: "Direct Phone", value: "+94 740 464 926", href: "tel:+94740464926" },
    { icon: Linkedin, label: "Professional LinkedIn", value: "Srishanker Heshavarshaan", href: "https://www.linkedin.com/in/heshavarshaan-srishankar-104a34309" },
    { icon: Palette, label: "Creative Portfolio", value: "Varshcage on Behance", href: "#" },
  ];

  const languages = ['English', 'Sinhala', 'Tamil'];

  const stats = [
    { value: "98%", label: "Client Satisfaction" },
    { value: "4+", label: "Years in Design" },
    { value: "25+", label: "Completed Projects" },
  ];

  const handleNextCarousel = () => {
    setActiveCarouselIdx((prev) => (prev + 1) % aboutInfo.length);
  };

  const handlePrevCarousel = () => {
    setActiveCarouselIdx((prev) => (prev - 1 + aboutInfo.length) % aboutInfo.length);
  };

  return (
    <motion.div
      key="about-page"
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -30 }}
      transition={{ duration: 0.6, ease: "easeInOut" }}
      className="w-full h-full relative z-20 flex flex-col px-4 py-4 sm:p-8 md:p-12 lg:p-16 overflow-y-auto overflow-x-hidden"
    >
      {/* Reusable Header */}
      <Header
        currentPage="about"
        onNavigate={onNavigate}
        onOpenModal={onOpenModal}
      />

      {/* Main Content */}
      <main className="flex-grow py-4 sm:py-10 max-w-7xl mx-auto w-full">
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-start mt-2 sm:mt-4">

          {/* Left Column - Detailed Professional Bio */}
          <div className="col-span-1 lg:col-span-7 flex flex-col justify-start text-left glass-strong rounded-2xl sm:rounded-3xl p-5 sm:p-8 lg:p-10">
            {/* Header and title */}
            <div className="mb-6">
              <div className="flex items-center gap-3 mb-3 sm:mb-4">
                <span className="w-6 sm:w-8 h-px bg-lamp-500 shrink-0" />
                <span className="text-glow-500 text-xs font-mono tracking-[0.2em] sm:tracking-[0.3em] uppercase">01 — About Me</span>
              </div>
              <h2 className="font-display text-3xl sm:text-5xl xl:text-6xl font-extrabold tracking-tight leading-[1.1] text-ice-100 uppercase mt-2 sm:mt-3">
                Developer<br />
                <span className="text-lamp-400">by Logic</span>
              </h2>
              <div className="w-16 h-0.5 bg-gradient-to-r from-glow-500 to-lamp-500 mt-5 sm:mt-6" />
            </div>

            {/* Headline Card */}
            <div className="flex flex-col mb-6">
              <p className="text-glow-400 text-sm sm:text-base leading-relaxed mb-6 font-mono tracking-wide border-l-2 border-glow-500/80 pl-4 bg-glow-950/20 py-3 pr-3 rounded-r-xl">
                "Designer by heart. Engineering products that are as gorgeous as they are functionally robust."
              </p>

              <button
                onClick={() => onNavigate("contact")}
                className="flex items-center gap-4 self-start px-6 py-3 rounded-full border border-glow-400/70 hover:border-glow-500/80 hover:bg-glow-500/10 transition-all duration-300 active:scale-95 group cursor-pointer bg-transparent"
              >
                <div className="w-7 h-7 rounded-full bg-lamp-500 group-hover:bg-lamp-400 flex items-center justify-center shrink-0 transition-colors shadow-[0_0_10px_rgba(255,154,60,0.5)]">
                  <Plus className="w-4 h-4 text-ink-950" />
                </div>
                <span className="text-xs sm:text-sm font-extrabold tracking-wider text-ice-100 uppercase font-display group-hover:text-glow-400 transition-colors">
                  CONNECT NOW
                </span>
              </button>
            </div>

            {/* Paragraph Bio */}
            <div className="space-y-5 text-ink-300 text-sm sm:text-base leading-relaxed font-body">
              <p>
                I am a passionate <span className="text-ice-100 font-semibold">Software Engineering student</span> with a deep-seated love for programming and graphic design. Specializing in building modular, secure, and blazing-fast web interfaces using <span className="text-glow-400 font-semibold font-mono">React, TypeScript, and modern styling tools</span>.
              </p>
              <p>
                My dual nature as an engineer and creative allows me to bridge the gap between design mockups and live, interactive applications. I harness a full suite of vector and imaging software (<span className="text-ice-100">Figma, Photoshop, Illustrator, and Affinity Designer</span>) to perfect the visual balance of every interface before a single line of code is compiled.
              </p>
              <p>
                Based in the mountainous city of <span className="text-glow-400">Badulla, Sri Lanka</span>, I look forward to partnering with local and global clients to bring interactive concepts, customized dashboards, and user-centric brand systems to life.
              </p>
            </div>

            {/* Multi-Cards layout for Experience/Education */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
              <div className="glass-flat p-5 rounded-2xl border">
                <div className="flex items-center gap-3 text-glow-500 mb-3">
                  <GraduationCap className="w-5 h-5" />
                  <span className="text-xs font-mono uppercase tracking-widest text-ink-200">Education</span>
                </div>
                <h4 className="text-ice-100 font-bold text-sm">BSc (Hons) in Software Engineering</h4>
                <p className="text-ink-300 text-xs mt-1">Specializing in Web Technologies & User Experience</p>
              </div>

              <div className="glass-flat p-5 rounded-2xl border">
                <div className="flex items-center gap-3 text-lamp-500 mb-3">
                  <Award className="w-5 h-5" />
                  <span className="text-xs font-mono uppercase tracking-widest text-ink-200">Freelance Focus</span>
                </div>
                <h4 className="text-ice-100 font-bold text-sm">Full-Stack Dev & Brand Design</h4>
                <p className="text-ink-300 text-xs mt-1">Providing remote software engineering & graphic assets</p>
              </div>
            </div>

            {/* Certifications */}
            <div className="mt-8">
              <p className="text-xs text-ink-300 uppercase tracking-widest font-mono mb-3">Certifications</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {certifications.map((cert, idx) => (
                  <div key={cert.title} className="glass-flat p-5 rounded-2xl border">
                    <div className={`flex items-center gap-3 mb-3 ${idx % 2 === 0 ? "text-glow-500" : "text-lamp-500"}`}>
                      <BadgeCheck className="w-5 h-5" />
                      <span className="text-xs font-mono uppercase tracking-widest text-ink-200">{cert.platform} {cert.type}</span>
                    </div>
                    <h4 className="text-ice-100 font-bold text-sm">{cert.title}</h4>
                    <p className="text-ink-300 text-xs mt-1">{cert.issuer}</p>
                    {cert.url && (
                      <a href={cert.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 mt-3 text-xs font-mono uppercase tracking-widest text-glow-400 hover:text-lamp-400 transition-colors">
                        Verify <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Languages */}
            <div className="mt-8">
              <p className="text-xs text-ink-300 uppercase tracking-widest font-mono mb-3">Language Proficiencies</p>
              <div className="flex gap-2 flex-wrap">
                {languages.map((lang) => (
                  <span
                    key={lang}
                    className="border border-ink-800 text-ink-200 text-xs px-4 py-1.5 rounded-full font-body hover:border-glow-500/50 hover:text-ice-100 transition-colors"
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Carousel + Stats Panel */}
          <div className="col-span-1 lg:col-span-5 flex flex-col gap-5 sm:gap-6 lg:pl-8">

            {/* Stats Panel */}
            <div className="grid grid-cols-3 gap-2 sm:gap-3">
              {stats.map((stat, idx) => (
                <div key={idx} className="glass rounded-2xl border px-2 py-3.5 sm:px-4 sm:py-5 text-center shadow-lg">
                  <div className="font-display text-xl sm:text-3xl font-black text-lamp-500">{stat.value}</div>
                  <div className="mt-1 text-[10px] sm:text-xs uppercase tracking-wider sm:tracking-[0.15em] text-ink-300 leading-tight break-words">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Contact Interactive Carousel */}
            <div className="glass-strong p-5 sm:p-6 rounded-2xl sm:rounded-3xl border shadow-2xl relative overflow-hidden flex flex-col group">
              <div className="absolute top-0 left-8 right-8 h-[1px] bg-gradient-to-r from-transparent via-glow-500 to-transparent" />

              <div className="mb-3 sm:mb-4">
                <span className="text-glow-500 text-xs font-mono tracking-[0.2em] sm:tracking-[0.3em] uppercase">Get in touch</span>
                <h3 className="text-ice-100 font-display text-lg sm:text-xl font-bold mt-1">Contact details</h3>
                <div className="w-12 h-0.5 bg-glow-500 mt-2" />
              </div>

              <div className="flex items-center gap-3 sm:gap-4 w-full my-3 sm:my-4">
                <button
                  onClick={handlePrevCarousel}
                  aria-label="Previous contact detail"
                  className="hidden sm:flex p-3 border border-ink-800 hover:border-glow-500/50 hover:bg-glow-500/5 rounded-full transition-all duration-300 text-ink-200 hover:text-ice-100 shrink-0 cursor-pointer bg-transparent"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                <div className="glass-field relative w-full min-h-[144px] sm:min-h-[160px] rounded-2xl overflow-hidden border flex">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeCarouselIdx}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.3 }}
                      className="absolute inset-0 flex flex-col p-4 sm:p-5"
                    >
                      <div className="flex items-start gap-3 sm:gap-4">
                        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-glow-500/10 border border-glow-500/30 flex items-center justify-center shrink-0">
                          {(() => {
                            const Icon = aboutInfo[activeCarouselIdx].icon;
                            return <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-glow-400" />;
                          })()}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-[11px] sm:text-xs text-ink-300 uppercase tracking-wider font-mono">
                            {aboutInfo[activeCarouselIdx].label}
                          </p>
                          {aboutInfo[activeCarouselIdx].href && aboutInfo[activeCarouselIdx].href !== "#" ? (
                            <a
                              href={aboutInfo[activeCarouselIdx].href}
                              target="_blank"
                              rel="noreferrer"
                              className="text-ice-100 text-sm sm:text-base font-medium hover:text-glow-400 transition-colors mt-1 inline-flex items-center gap-1.5 max-w-full"
                            >
                              <span className="truncate">{aboutInfo[activeCarouselIdx].value}</span>
                              <ExternalLink className="w-3.5 h-3.5 opacity-60 shrink-0" />
                            </a>
                          ) : (
                            <p className="text-ice-100 text-sm sm:text-base font-medium mt-1 truncate">
                              {aboutInfo[activeCarouselIdx].value}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="mt-auto pt-3 border-t border-ink-900">
                        <div className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-glow-500 animate-pulse" />
                          <span className="text-xs text-ink-300 font-mono uppercase">{activeCarouselIdx + 1}/{aboutInfo.length}</span>
                        </div>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>

                <button
                  onClick={handleNextCarousel}
                  aria-label="Next contact detail"
                  className="hidden sm:flex p-3 border border-ink-800 hover:border-glow-500/50 hover:bg-glow-500/5 rounded-full transition-all duration-300 text-ink-200 hover:text-ice-100 shrink-0 cursor-pointer bg-transparent"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              {/* Controls & Progress dots */}
              <div className="flex items-center justify-between sm:justify-center gap-3 mt-1 sm:mt-2">
                <button
                  onClick={handlePrevCarousel}
                  aria-label="Previous contact detail"
                  className="flex sm:hidden p-2.5 border border-ink-800 hover:border-glow-500/50 hover:bg-glow-500/5 rounded-full transition-all duration-300 text-ink-200 hover:text-ice-100 shrink-0 cursor-pointer bg-transparent"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                <div className="flex items-center justify-center gap-2">
                  {aboutInfo.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveCarouselIdx(idx)}
                      className={`h-1.5 rounded-full transition-all duration-300 border-none cursor-pointer ${activeCarouselIdx === idx ? "bg-glow-500 w-5" : "bg-ink-800 hover:bg-ink-600 w-1.5"
                        }`}
                      aria-label={`Carousel index ${idx + 1}`}
                    />
                  ))}
                </div>

                <button
                  onClick={handleNextCarousel}
                  aria-label="Next contact detail"
                  className="flex sm:hidden p-2.5 border border-ink-800 hover:border-glow-500/50 hover:bg-glow-500/5 rounded-full transition-all duration-300 text-ink-200 hover:text-ice-100 shrink-0 cursor-pointer bg-transparent"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Core Values Card */}
            <div className="glass p-5 sm:p-6 rounded-2xl sm:rounded-3xl border shadow-xl flex gap-4 items-start">
              <div className="w-10 h-10 rounded-full bg-glow-500/10 border border-glow-500/30 flex items-center justify-center text-glow-500 shrink-0">
                <BrainCircuit className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-ice-100 font-bold text-sm uppercase tracking-wide">Design Engineering Hybrid</h4>
                <p className="text-ink-200 text-xs mt-1.5 leading-relaxed">
                  Combining precision coding logic with vector creative systems results in highly refined interfaces that are beautiful, intuitive, and extremely performant.
                </p>
              </div>
            </div>

          </div>

        </section>
      </main>

      {/* Footer block */}
      <footer className="mt-auto glass rounded-2xl px-4 sm:px-6 py-4 text-center sm:text-left flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-4 text-[11px] sm:text-xs font-mono uppercase tracking-[0.12em] sm:tracking-[0.2em] text-ink-300">
        <div>© 2026 S.HESHAVARSHAAN. DESIGN. DEVELOP. DELIVER.</div>
        <div className="flex gap-4">
          <span className="hover:text-glow-400 cursor-pointer" onClick={() => onNavigate("hero")}>BACK HOME &rarr;</span>
        </div>
      </footer>
    </motion.div>
  );
}
