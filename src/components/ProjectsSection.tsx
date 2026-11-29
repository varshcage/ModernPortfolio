import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ExternalLink, Github, Folder, ArrowRight, Layers, Layout, Globe, Sparkles } from "lucide-react";
import Header from "./Header";

interface ProjectsSectionProps {
  onNavigate: (page: "hero" | "about" | "skills" | "projects" | "contact") => void;
  onOpenModal: (type: "login" | "signup" | "watch" | "action") => void;
}

interface Project {
  id: number;
  title: string;
  category: string;
  tagline: string;
  description: string;
  impact: string;
  timeline: string;
  tags: string[];
  image: string;
  liveUrl?: string;
  githubUrl?: string;
  featured?: boolean;
  /** Which filters this project belongs to, in addition to tag matching */
  roles?: ("development" | "design")[];
}

export default function ProjectsSection({ onNavigate, onOpenModal }: ProjectsSectionProps) {
  const [filter, setFilter] = useState<"all" | "featured" | "development" | "design">("all");
  const [hoveredProjectId, setHoveredProjectId] = useState<number | null>(null);

  const projects: Project[] = [
    {
      id: 10,
      title: "Nithyakalyani Boutique",
      category: "Boutique Website · UI/UX & Frontend",
      tagline: "Luxury Sarees & Couture Website",
      description: "A website for Nithyakalyani Boutique, a luxury sarees and couture brand. I designed the interface and built the frontend end to end, from the visual direction and layout to the live site.",
      impact: "Owned the full front-of-house experience: UI/UX design and frontend development, from concept to launch.",
      timeline: "Live website",
      featured: true,
      roles: ["design", "development"],
      tags: ["UI/UX Design", "Frontend", "Fashion & Retail"],
      image: "linear-gradient(135deg, #2455c4 0%, #ff9a3c 100%)",
      liveUrl: "https://nithyakalyaniboutique.com/"
    },
    { 
      id: 1,
      title: "AgroTech",
      category: "AI-Powered Full-Stack Platform",
      tagline: "Agriculture Learning Platform",
      description: "An agriculture learning platform built for students, combining crop guidance, educational content, and data-backed recommendations in a modern web experience.",
      impact: "Guided product direction across UI, frontend architecture, and API integration.",
      timeline: "Featured build",
      featured: true,
      tags: ["React", "TypeScript", "Python", "Flask"],
      image: "linear-gradient(135deg, #3b82f6 0%, #1e3a8a 100%)",
      githubUrl: "https://github.com/varshcage/AgriProject",
    },
    {
      id: 2,
      title: "Hotel Management System",
      category: "Operations Dashboard",
      tagline: "Hotel Administration Interface",
      description: "A polished hotel administration interface handling reservations, guest records, room availability, and daily operational workflows through a structured dashboard.",
      impact: "Focused on responsive frontend delivery and clear admin-side usability.",
      timeline: "Featured build",
      featured: true,
      tags: ["React", "TypeScript", "Tailwind CSS", "GitHub"],
      image: "linear-gradient(135deg, #6366f1 0%, #3730a3 100%)",
    },
    {
      id: 3,
      title: "Gallery Cafe",
      category: "Full-Stack Business Website",
      tagline: "Cafe Website with Interactive Menus",
      description: "A cafe website with interactive menus, visual gallery sections, and a PHP/MySQL backend supporting dynamic content and service updates.",
      impact: "Brought together presentation design and full-stack implementation for a small business workflow.",
      timeline: "Web application",
      featured: false,
      tags: ["HTML5", "CSS3", "JavaScript", "PHP", "MySQL"],
      image: "linear-gradient(135deg, #f59e0b 0%, #b45309 100%)",

    },
    {
      id: 4,
      title: "PahanaEdu",
      category: "Education Management Platform",
      tagline: "Student-Focused Web Application",
      description: "A student-focused web application with a responsive interface, structured academic workflows, and a MySQL-backed system for education management.",
      impact: "Balanced frontend clarity with dependable server-side structure.",
      timeline: "Academic system",
      featured: false,
      tags: ["Java", "MySQL", "Tailwind CSS", "Git"],
      image: "linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)",
      githubUrl: "https://github.com/varshcage/CSEProj",
    },
    {
      id: 5,
      title: "Employee Management System",
      category: "Desktop Administration Tool",
      tagline: "Java Swing Desktop Application",
      description: "A Java Swing desktop application for employee records, payroll handling, and internal reporting inside a single management workflow.",
      impact: "Delivered a structured desktop experience around reliability, forms, and reporting flow.",
      timeline: "Desktop application",
      featured: false,
      tags: ["Java", "GitHub"],
      image: "linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)",
    },
    {
      id: 6,
      title: "Polek E-Market",
      category: "Marketplace UI/UX Design",
      tagline: "Commerce-Focused Interface Concept",
      description: "A commerce-focused interface concept shaped around product browsing, conversion flow, and a clearer shopping experience for end users.",
      impact: "Led interface hierarchy, visual direction, and purchase-flow clarity.",
      timeline: "Design project",
      featured: false,
      tags: ["Figma", "Illustrator", "Photoshop", "Canva"],
      image: "linear-gradient(135deg, #ff9a3c 0%, #c2410c 100%)",
      liveUrl: "https://www.polekemarket.com/"
    },
        {
      id: 7,
      title: "MediCare",
      category: "Full-Stack Hospital Management Website",
      tagline: "Healthcare-Focused Web Application",
      description: "A healthcare-focused web application for managing hospital operations, patient records, and medical workflows.",
      impact: "Integrated frontend design with backend functionality for a seamless healthcare management experience.",
      timeline: "Web application",
      featured: false,
      tags: ["HTML5", "CSS3", "JavaScript", "PHP", "MySQL"],
      image: "linear-gradient(135deg, #fb923c 0%, #9a3412 100%)",
      githubUrl: "https://github.com/varshcage/MedicCare"
    },
    {
      id: 8,
      title: "SnabbBiz website",
      category: "Website Design",
      tagline: "Website for SnabbBiz App",
      description: "SnabbBiz is a business management platform for POS, inventory, and accounting, designed to help businesses manage sales and operations efficiently",
      impact: "Integrated frontend design with backend functionality for a seamless healthcare management experience.",
      timeline: "Design project",
      featured: false,
      tags: ["React","TypeScript","Tailwindcss"],
      image: "linear-gradient(135deg, #38bdf8 0%, #f97316 100%)",
      liveUrl: "https://snabbbiz.com/"
    },
        {
      id: 9,
      title: "INFODATA System",
      category: "Website Design",
      tagline: "Website for INFODATA System(pvt)ltd",
      description: "INFODATA System is a Sri Lankan software company providing business management, POS, accounting, and custom software solutions.",
      impact: "Integrated frontend design with backend functionality for a seamless healthcare management experience.",
      timeline: "Design project",
      featured: false,
      tags: ["HTML","CSS","JAVASCRIPT"],
      image: "linear-gradient(135deg, #08c1ea 0%, #041eca 100%)",
      liveUrl: "https://infodatasystem.lk/"
    },
 
  ];

  const filteredProjects = projects.filter((p) => {
    if (filter === "all") return true;
    if (filter === "featured") return p.featured;
    const normalizedTags = p.tags.map((tag) => tag.toLowerCase());
    if (filter === "development") {
      return (
        p.roles?.includes("development") ||
        normalizedTags.some((tag) =>
          ["react", "typescript", "python", "flask", "java", "php", "mysql", "html", "html5", "css", "css3", "javascript", "tailwind css", "tailwindcss", "git", "github"].includes(tag)
        )
      );
    }
    if (filter === "design") {
      return (
        p.roles?.includes("design") ||
        normalizedTags.some((tag) =>
          ["react", "tailwindcss", "tailwind css", "typescript", "figma", "illustrator", "photoshop", "canva", "ui/ux design"].includes(tag)
        )
      );
    }
    return true;
  });

  const featuredProjects = projects.filter(p => p.featured);
  const projectCount = projects.length;

  return (
    <motion.div
      key="projects-page"
      initial={{ opacity: 0, x: -30 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -30 }}
      transition={{ duration: 0.6, ease: "easeInOut" }}
      className="w-full h-full relative z-20 flex flex-col px-4 py-4 sm:p-8 md:p-12 lg:p-16 overflow-y-auto overflow-x-hidden"
    >
      <Header 
        currentPage="projects" 
        onNavigate={onNavigate} 
        onOpenModal={onOpenModal} 
      />

      <main className="flex-grow py-4 sm:py-10 max-w-7xl mx-auto w-full">
        <section className="flex flex-col gap-5 sm:gap-6 md:flex-row md:items-end md:justify-between mt-2 sm:mt-4 mb-8 sm:mb-10">
          <div className="max-w-2xl text-left glass-strong rounded-2xl sm:rounded-3xl p-5 sm:p-8">
            <div className="flex items-center gap-2.5 sm:gap-3 mb-3 sm:mb-4">
              <span className="w-6 sm:w-8 h-px bg-lamp-500 shrink-0" />
              <span className="font-mono text-glow-500 text-xs uppercase tracking-widest">03 — Projects</span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-ice-100 uppercase leading-tight">
              Selected <br />
              <span className="text-lamp-400">Work</span>
            </h2>
            <div className="mt-4 sm:mt-5 h-0.5 w-16 bg-gradient-to-r from-glow-500 to-lamp-500" />
            <p className="mt-4 sm:mt-6 text-ink-200 text-sm sm:text-base leading-relaxed max-w-xl font-body">
              A more structured view of product, system, and interface work across frontend engineering, full-stack delivery, and visual design.
            </p>
          </div>

          <div className="glass grid grid-cols-2 sm:flex sm:items-center gap-1.5 sm:gap-2 border p-1.5 rounded-2xl sm:rounded-full w-full sm:w-auto self-start">
            {[
              { id: "all", label: "All Works" },
              { id: "featured", label: "Featured" },
              { id: "development", label: "Engineering" },
              { id: "design", label: "Design" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setFilter(tab.id as any)}
                className={`px-3 sm:px-4 py-2 rounded-xl sm:rounded-full text-[11px] sm:text-xs font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer border-none whitespace-nowrap text-center ${
                  filter === tab.id
                    ? "bg-lamp-500 text-ink-950 shadow-[0_0_15px_rgba(255,154,60,0.3)]"
                    : "text-ink-300 hover:text-ice-100 bg-transparent"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </section>

        {/* Stats Cards */}
        <div className="grid grid-cols-3 gap-2 sm:gap-4 mb-8 sm:mb-10">
          <div className="glass rounded-2xl border px-2 py-3.5 sm:px-4 sm:py-4 text-center">
            <div className="font-display text-xl sm:text-2xl font-semibold text-ice-100">{projectCount}</div>
            <div className="mt-1 text-[10px] sm:text-xs uppercase tracking-wider sm:tracking-[0.18em] text-ink-300">Projects</div>
          </div>
          <div className="glass rounded-2xl border px-2 py-3.5 sm:px-4 sm:py-4 text-center">
            <div className="font-display text-xl sm:text-2xl font-semibold text-ice-100">{featuredProjects.length}</div>
            <div className="mt-1 text-[10px] sm:text-xs uppercase tracking-wider sm:tracking-[0.18em] text-ink-300">Featured</div>
          </div>
          <div className="glass rounded-2xl border px-2 py-3.5 sm:px-4 sm:py-4 text-center">
            <div className="font-display text-xl sm:text-2xl font-semibold text-ice-100">SVG</div>
            <div className="mt-1 text-[10px] sm:text-xs uppercase tracking-wider sm:tracking-[0.18em] text-ink-300">Stack Marks</div>
          </div>
        </div>

        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pb-12">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => {
              const isHovered = hoveredProjectId === project.id;

              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  onMouseEnter={() => setHoveredProjectId(project.id)}
                  onMouseLeave={() => setHoveredProjectId(null)}
                  className={`glass rounded-3xl border overflow-hidden flex flex-col group/project hover:border-glow-500/30 transition-all duration-500 relative ${
                    project.featured ? 'md:col-span-2 lg:col-span-1' : ''
                  }`}
                >
                  {project.featured && (
                    <div className="absolute top-4 left-4 z-30 bg-lamp-500/95 border border-lamp-400 rounded-full px-3 py-1 backdrop-blur-md">
                      <span className="text-xs font-mono font-bold text-ink-950 uppercase tracking-widest">Featured</span>
                    </div>
                  )}

                  <div className="glass absolute top-4 right-4 z-30 border rounded-full px-3 py-1 flex items-center gap-1.5">
                    {project.tags.some(tag => ["Figma", "Illustrator", "Photoshop", "Canva"].includes(tag)) ? (
                      <>
                        <Layout className="w-3 h-3 text-glow-400" />
                        <span className="text-xs font-mono font-bold text-ink-200 uppercase tracking-widest">Design</span>
                      </>
                    ) : (
                      <>
                        <Globe className="w-3 h-3 text-glow-400" />
                        <span className="text-xs font-mono font-bold text-ink-200 uppercase tracking-widest">Engineering</span>
                      </>
                    )}
                  </div>

                  <div 
                    className="h-44 sm:h-48 relative overflow-hidden flex items-center justify-center p-6"
                    style={{ background: project.image }}
                  >
                    <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:10px_10px] pointer-events-none" />
                    
                    <Folder className="w-12 h-12 text-ice-100/40 group-hover/project:scale-110 group-hover/project:text-ice-100/80 transition-all duration-500 relative z-10" />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/20 to-transparent pointer-events-none" />
                  </div>

                  <div className="p-5 sm:p-6 flex flex-col flex-grow text-left">
                    <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                      <span className="text-glow-400 text-xs font-mono uppercase tracking-wider sm:tracking-widest font-bold">
                        {project.category}
                      </span>
                      <span className="text-ink-300 text-xs font-mono uppercase tracking-wider sm:tracking-widest shrink-0">
                        {project.timeline}
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-ice-100 mt-1 group-hover/project:text-glow-400 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-ink-200 text-xs sm:text-sm mt-3 leading-relaxed flex-grow font-body">
                      {project.description}
                    </p>
                    
                    <div className="mt-3 border-l-2 border-glow-500 pl-4">
                      <p className="text-ink-300 text-xs leading-relaxed italic">
                        {project.impact}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1.5 my-5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="glass-chip text-ink-200 text-xs px-2.5 py-1 rounded-md font-mono"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="w-full h-px bg-ink-900 mb-4" />

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="p-2 border border-ink-900 hover:border-glow-500/40 hover:bg-glow-500/5 rounded-full transition-all duration-300 text-ink-300 hover:text-ice-100"
                          >
                            <Github className="w-4 h-4" />
                          </a>
                        )}
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="p-2 border border-ink-900 hover:border-glow-500/40 hover:bg-glow-500/5 rounded-full transition-all duration-300 text-ink-300 hover:text-ice-100"
                          >
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        )}
                      </div>

                      <button
                        onClick={() => onNavigate("contact")}
                        className="bg-transparent border-none p-0 flex items-center gap-1.5 text-xs font-mono font-black tracking-widest text-ink-300 hover:text-ice-100 uppercase transition-colors cursor-pointer group-hover/project:text-glow-400"
                      >
                        INQUIRE <ArrowRight className="w-3.5 h-3.5 group-hover/project:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </section>
      </main>

      <footer className="mt-auto glass rounded-2xl px-4 sm:px-6 py-4 text-center sm:text-left flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-4 text-[11px] sm:text-xs font-mono uppercase tracking-[0.12em] sm:tracking-[0.2em] text-ink-300">
        <div>© 2026 S.HESHAVARSHAAN. DESIGN. DEVELOP. DELIVER.</div>
        <button
          onClick={() => onNavigate("contact")}
          className="bg-transparent border-none p-0 flex items-center gap-1.5 text-xs font-mono tracking-widest text-glow-400 hover:text-ice-100 transition-colors cursor-pointer uppercase"
        >
          CONTACT <Sparkles className="w-3.5 h-3.5" />
        </button>
      </footer>
    </motion.div>
  );
}