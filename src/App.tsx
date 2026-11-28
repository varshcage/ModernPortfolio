/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Play, Shield, Terminal, Sparkles } from "lucide-react";

import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import SkillsSection from "./components/SkillsSection";
import ProjectsSection from "./components/ProjectsSection";
import ContactSection from "./components/ContactSection";

export default function App() {
  const [currentPage, setCurrentPage] = useState<"hero" | "about" | "skills" | "projects" | "contact">("hero");
  const [activeModal, setActiveModal] = useState<"login" | "signup" | "watch" | "action" | null>(null);

  return (
    <div id="cyber-root" className="h-screen w-screen bg-ink-950 text-ice-100 flex items-center justify-center font-sans selection:bg-glow-600 selection:text-ice-100 overflow-hidden p-0 m-0 relative">

      {/* Background Looping Video - Desktop */}
      <video
        src="https://res.cloudinary.com/by1cmiq3/video/upload/v1795852315/Varshan_mbu7y2.mp4"
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover pointer-events-none z-0 hidden md:block"
      />

      {/* Background Looping Video - Mobile */}
      <video
        src="https://res.cloudinary.com/by1cmiq3/video/upload/v1795852351/Varshanmob_gxklgt.mp4"
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover pointer-events-none z-0 block md:hidden"
      />

      {/* Subtle vignette/dark overlay over video to ensure text is fully readable */}
      <div className={`absolute inset-0 bg-gradient-to-r transition-all duration-500 pointer-events-none z-10 ${currentPage === "hero"
        ? "from-ink-950/80 via-ink-950/25 to-transparent"
        : "from-ink-950/85 via-ink-950/70 to-ink-950/80 backdrop-blur-[6px]"
        }`} />

      {/* Hexagonal overlay pattern for subtle dot-grid texture */}
      <div className="absolute inset-0 bg-[radial-gradient(#4d94ff_0.5px,transparent_0.5px)] [background-size:16px_16px] opacity-[0.12] pointer-events-none z-10" />

      {/* --- PAGE CONTAINER WITH SLIDING TRANSITIONS --- */}
      <AnimatePresence mode="wait">
        {currentPage === "hero" && (
          <HeroSection
            onNavigate={setCurrentPage}
            onOpenModal={setActiveModal}
          />
        )}
        {currentPage === "about" && (
          <AboutSection
            onNavigate={setCurrentPage}
            onOpenModal={setActiveModal}
          />
        )}
        {currentPage === "skills" && (
          <SkillsSection
            onNavigate={setCurrentPage}
            onOpenModal={setActiveModal}
          />
        )}
        {currentPage === "projects" && (
          <ProjectsSection
            onNavigate={setCurrentPage}
            onOpenModal={setActiveModal}
          />
        )}
        {currentPage === "contact" && (
          <ContactSection
            onNavigate={setCurrentPage}
            onOpenModal={setActiveModal}
          />
        )}
      </AnimatePresence>

      {/* ========================================================================= *
      /* MODALS AND INTERACTION HANDLERS                                           *
      /* ========================================================================= */}
      <AnimatePresence>
        {activeModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.8 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveModal(null)}
              className="absolute inset-0 bg-ink-950 backdrop-blur-sm"
            />

            {/* Modal Dialog */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="relative w-full max-w-md p-6 glass-strong rounded-2xl overflow-hidden z-50"
            >
              {/* Close Button */}
              <button
                onClick={() => setActiveModal(null)}
                className="absolute top-4 right-4 text-ink-200 hover:text-ice-100 transition-colors duration-200 cursor-pointer bg-transparent border-none"
              >
                <X className="w-5 h-5" />
              </button>

              {activeModal === "login" && (
                <div>
                  <div className="flex items-center gap-2 text-glow-500 mb-4">
                    <Shield className="w-6 h-6" />
                    <span className="font-display font-bold tracking-wider text-sm uppercase">Sign in</span>
                  </div>
                  <h2 className="text-2xl font-bold mb-2 font-display text-left">Welcome back</h2>
                  <p className="text-ink-200 text-sm mb-6 text-left">Sign in to your account.</p>

                  <form onSubmit={(e) => { e.preventDefault(); setActiveModal(null); }} className="space-y-4">
                    <div className="text-left">
                      <label className="block text-xs font-semibold text-ink-200 uppercase tracking-wider mb-2">Username</label>
                      <input
                        type="text"
                        required
                        placeholder="your_username"
                        className="w-full px-4 py-3 bg-ink-900 border border-ink-800 rounded-lg text-ice-100 placeholder-ink-500 focus:outline-none focus:border-glow-500/50 text-sm"
                      />
                    </div>
                    <div className="text-left">
                      <label className="block text-xs font-semibold text-ink-200 uppercase tracking-wider mb-2">Password</label>
                      <input
                        type="password"
                        required
                        placeholder="••••••••••••"
                        className="w-full px-4 py-3 bg-ink-900 border border-ink-800 rounded-lg text-ice-100 placeholder-ink-500 focus:outline-none focus:border-glow-500/50 text-sm"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full py-3 mt-2 bg-lamp-500 hover:bg-lamp-600 rounded-lg font-bold text-sm tracking-widest transition-colors duration-300 border-none cursor-pointer text-ink-950"
                    >
                      SIGN IN
                    </button>
                  </form>
                </div>
              )}

              {activeModal === "signup" && (
                <div>
                  <div className="flex items-center gap-2 text-glow-500 mb-4">
                    <Terminal className="w-6 h-6" />
                    <span className="font-display font-bold tracking-wider text-sm uppercase">Create account</span>
                  </div>
                  <h2 className="text-2xl font-bold mb-2 font-display text-left">Create your account</h2>
                  <p className="text-ink-200 text-sm mb-6 text-left">Sign up to get started.</p>

                  <form onSubmit={(e) => { e.preventDefault(); setActiveModal(null); }} className="space-y-4 text-left">
                    <div>
                      <label className="block text-xs font-semibold text-ink-200 uppercase tracking-wider mb-2">Username</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. alex_dev"
                        className="w-full px-4 py-3 bg-ink-900 border border-ink-800 rounded-lg text-ice-100 placeholder-ink-500 focus:outline-none focus:border-glow-500/50 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-ink-200 uppercase tracking-wider mb-2">Email</label>
                      <input
                        type="email"
                        required
                        placeholder="your@address.com"
                        className="w-full px-4 py-3 bg-ink-900 border border-ink-800 rounded-lg text-ice-100 placeholder-ink-500 focus:outline-none focus:border-glow-500/50 text-sm"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full py-3 mt-2 bg-lamp-500 hover:bg-lamp-600 rounded-lg font-bold text-sm tracking-widest transition-colors duration-300 border-none cursor-pointer text-ink-950"
                    >
                      CREATE ACCOUNT
                    </button>
                  </form>
                </div>
              )}

              {activeModal === "watch" && (
                <div className="text-center">
                  <div className="w-16 h-16 bg-glow-500/10 border border-glow-500/30 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Play className="w-6 h-6 text-glow-500 fill-glow-500 ml-1" />
                  </div>
                  <h2 className="text-2xl font-bold mb-2 font-display">Showreel</h2>
                  <p className="text-ink-200 text-sm mb-6">The showreel preview is not available yet.</p>

                  <div className="aspect-video w-full bg-ink-900 border border-ink-800 rounded-lg flex flex-col items-center justify-center p-4 mb-6">
                    <div className="relative flex items-center justify-center w-12 h-12">
                      <div className="absolute inset-0 border-2 border-glow-500 rounded-full animate-ping opacity-75" />
                      <div className="w-3 h-3 bg-glow-500 rounded-full" />
                    </div>
                    <span className="text-xs font-mono text-glow-500 tracking-widest uppercase mt-4">Preview loading</span>
                  </div>

                  <button
                    onClick={() => setActiveModal(null)}
                    className="w-full py-3 bg-ink-900 hover:bg-ink-800 border border-ink-800 rounded-lg font-bold text-sm tracking-widest transition-colors duration-300 cursor-pointer text-ice-100"
                  >
                    CLOSE
                  </button>
                </div>
              )}

              {activeModal === "action" && (
                <div className="text-center">
                  <div className="w-16 h-16 bg-glow-500/10 border border-glow-500/30 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Sparkles className="w-6 h-6 text-glow-500" />
                  </div>
                  <h2 className="text-2xl font-bold mb-2 font-display">Think. Create. Innovate.</h2>
                  <p className="text-ink-200 text-sm mb-4 text-center">Design, develop, deliver.</p>
                  <p className="text-xs font-mono text-ink-300 bg-ink-900 p-3 rounded-lg border border-ink-800 leading-normal mb-6 text-center">
                    Ready when you are.
                  </p>
                  <button
                    onClick={() => setActiveModal(null)}
                    className="w-full py-3 bg-lamp-500 hover:bg-lamp-600 rounded-lg font-bold text-sm tracking-widest transition-colors duration-300 border-none cursor-pointer text-ink-950"
                  >
                    CONTINUE
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
