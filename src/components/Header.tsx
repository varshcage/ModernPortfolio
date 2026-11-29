import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Shield } from "lucide-react";

interface HeaderProps {
  currentPage: "hero" | "about" | "skills" | "projects" | "contact";
  onNavigate: (page: "hero" | "about" | "skills" | "projects" | "contact") => void;
  onOpenModal: (type: "login" | "signup" | "watch" | "action") => void;
}

export default function Header({ currentPage, onNavigate, onOpenModal }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const lastScrollY = useRef(0);
  const headerRef = useRef<HTMLElement>(null);

  const links = [
    { label: "Home", page: "hero" as const },
    { label: "About", page: "about" as const },
    { label: "Skills", page: "skills" as const },
    { label: "Projects", page: "projects" as const },
    { label: "Contact", page: "contact" as const },
  ];

  useEffect(() => {
    const headerEl = headerRef.current;
    if (!headerEl) return;

    const scrollableParent = headerEl.parentElement;
    if (!scrollableParent) return;

    const handleScroll = () => {
      const currentScrollY = scrollableParent.scrollTop;

      // Update glass backdrop scrolled state
      setIsScrolled(currentScrollY > 15);

      if (mobileMenuOpen) return;

      // Always show at the top of the container or on negative elastic rubber-band scrolls
      if (currentScrollY <= 15) {
        setIsVisible(true);
        lastScrollY.current = currentScrollY;
        return;
      }

      // Check if near the very bottom to prevent disappearing right before footer
      const maxScrollable = scrollableParent.scrollHeight - scrollableParent.clientHeight;
      if (currentScrollY >= maxScrollable - 30) {
        setIsVisible(true);
        lastScrollY.current = currentScrollY;
        return;
      }

      // Calculate scroll difference
      const diff = currentScrollY - lastScrollY.current;

      // Use a subtle threshold of 8 pixels to prevent touch jitter on mobile screens
      if (Math.abs(diff) > 8) {
        if (diff > 0 && currentScrollY > 60) {
          // Scrolling down - smoothly hide header
          setIsVisible(false);
        } else if (diff < 0) {
          // Scrolling up - smoothly show header
          setIsVisible(true);
        }
      }

      lastScrollY.current = currentScrollY;
    };

    // Attach scroll listener
    scrollableParent.addEventListener("scroll", handleScroll, { passive: true });
    
    // Initial evaluation
    handleScroll();

    return () => {
      scrollableParent.removeEventListener("scroll", handleScroll);
    };
  }, [mobileMenuOpen]);

  return (
    <header
      ref={headerRef}
      id="portfolio-header"
      className={`w-full sticky top-0 z-50 flex-shrink-0 transition-all duration-500 ease-in-out h-16 sm:h-20 flex items-center ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-full pointer-events-none"
      }`}
    >
      <div
        className="relative w-full flex items-center justify-between gap-2 transition-all duration-500 ease-in-out h-13 sm:h-14 rounded-2xl glass px-3.5 sm:px-5"
      >
        {/* Logo */}
        <div 
          onClick={() => onNavigate("hero")}
          className="font-display text-base sm:text-xl md:text-2xl font-black tracking-wide sm:tracking-wider text-ice-100 select-none cursor-pointer hover:text-glow-400 transition-colors duration-300 truncate min-w-0"
        >
          S.Heshavarshaan
        </div>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 lg:gap-12 text-ink-200 font-medium tracking-wide">
          {links.map((link) => (
            <button
              key={link.label}
              onClick={() => onNavigate(link.page)}
              className={`hover:text-ice-100 transition-colors duration-300 relative py-1 px-0 group text-sm font-semibold cursor-pointer bg-transparent border-none ${
                currentPage === link.page ? "text-ice-100" : "text-ink-200"
              }`}
            >
              {link.label}
              <span className={`absolute bottom-0 left-0 h-0.5 bg-lamp-500 transition-all duration-300 group-hover:w-full ${
                currentPage === link.page ? "w-full" : "w-0"
              }`} />
            </button>
          ))}
        </nav>

        {/* Contact Button & Mobile Menu */}
        <div className="flex items-center gap-2 sm:gap-4 shrink-0">
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onNavigate("contact");
            }}
            className="relative px-3.5 sm:px-6 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-semibold tracking-wide text-ice-100 border border-glow-500/60 hover:border-glow-500 bg-transparent hover:bg-glow-500/10 active:scale-95 transition-all duration-300 hover:shadow-[0_0_15px_rgba(77,148,255,0.3)] cursor-pointer whitespace-nowrap"
          >
            Contact
          </button>

          {/* Mobile Hamburger menu toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-1.5 text-ink-200 hover:text-ice-100 focus:outline-none transition-colors bg-transparent border-none cursor-pointer flex items-center justify-center"
            aria-label="Toggle Menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Nav Overlay */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
              className="absolute top-full left-0 right-0 md:hidden glass-strong rounded-2xl p-4 sm:p-6 flex flex-col gap-1 z-50 mt-2"
            >
              {links.map((link) => (
                <button
                  key={link.label}
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onNavigate(link.page);
                  }}
                  className={`text-base font-semibold py-3 px-2 rounded-xl border-b border-ink-900 last:border-0 text-left bg-transparent border-t-0 border-x-0 cursor-pointer transition-colors ${
                    currentPage === link.page ? "text-glow-400 font-bold" : "text-ink-200 hover:text-ice-100"
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
