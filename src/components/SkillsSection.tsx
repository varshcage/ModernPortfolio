import { useState } from "react";
import { motion } from "motion/react";
import { Sparkles, Code2, Database, Layers, Palette, Star, ArrowUpRight, BadgeCheck, ExternalLink } from "lucide-react";
import Header from "./Header";
import { certifications } from "./certificationsData";

interface SkillsSectionProps {
  onNavigate: (page: "hero" | "about" | "skills" | "projects" | "contact") => void;
  onOpenModal: (type: "login" | "signup" | "watch" | "action") => void;
}

type TechItem = {
  name: string;
  slug: string;
  note: string;
  proficiency: number; // Percentage
  invertInDark?: boolean;
};

type TechGroup = {
  title: string;
  summary: string;
  icon: any;
  items: TechItem[];
};

const techGroups: TechGroup[] = [
  {
    title: 'Frontend Engineering',
    summary: 'Core UI stack for crafting highly animated, production-facing responsive web apps.',
    icon: Code2,
    items: [
      { name: 'React', slug: 'react', note: 'Component architecture', proficiency: 92 },
      { name: 'TypeScript', slug: 'typescript', note: 'Strictly typed applications', proficiency: 90 },
      { name: 'JavaScript', slug: 'javascript', note: 'High performance script logic', proficiency:75 },
      { name: 'HTML5', slug: 'html5', note: 'Semantic accessibility structures', proficiency: 98 },
      { name: 'CSS3', slug: 'css', note: 'Custom grids & layouts', proficiency: 95 },
      { name: 'Tailwind CSS', slug: 'tailwind-css', note: 'Utility-first utility libraries', proficiency: 96 },
    ],
  },
  {
    title: 'Backend & App Logic',
    summary: 'Languages and framework runtimes used to construct custom backend servers, APIs, and microservices.',
    icon: Layers,
    items: [
      { name: 'Java', slug: 'java', note: 'Object-oriented core logic', proficiency: 50 },
      { name: 'Python', slug: 'python', note: 'Script automation & ML tooling', proficiency: 48 },
      { name: 'PHP', slug: 'php', note: 'Dynamic server site delivery', proficiency: 50 },
      { name: 'Flask', slug: 'flask', note: 'Micro-API service routes', proficiency: 30, invertInDark: true },
      { name: 'C++', slug: 'cplusplus', note: 'Performance computing fundamentals', proficiency:88 },
    ],
  },
  {
    title: 'Data & Platform Tools',
    summary: 'Data models, standard database clusters, pipeline systems, and collaborative development tools.',
    icon: Database,
    items: [
      { name: 'MongoDB', slug: 'mongodb', note: 'Document model structures', proficiency: 85 },
      { name: 'MySQL', slug: 'mysql', note: 'Relational schema structures', proficiency: 88 },
      { name: 'Git', slug: 'git', note: 'Version state control tracking', proficiency: 92 },
      { name: 'GitHub', slug: 'github', note: 'Cloud continuous integration', proficiency: 94, invertInDark: true },
      { name: 'Postman', slug: 'postman', note: 'API communication unit testing', proficiency: 90 },
      { name: 'Swagger', slug: 'swagger', note: 'API documentation & testing', proficiency: 98},
    ],
  },
  {
    title: 'Design & Creative Suite',
    summary: 'Imaging editors, branding tools, vector vector graphics software, and prototype designers.',
    icon: Palette,
    items: [
      { name: 'Figma', slug: 'figma', note: 'High fidelity interface testing', proficiency: 94 },
      { name: 'Photoshop', slug: 'photoshop', note: 'Precision design & layer adjustment', proficiency: 95 },
      { name: 'Illustrator', slug: 'illustrator', note: 'Scalable emblem & branding systems', proficiency: 92 },
      { name: 'Canva', slug: 'canva', note: 'Accelerated creative media assets', proficiency: 90 },
      { name: 'Affinity Designer', slug: 'affinity-designer', note: 'Vector curves and typography grids', proficiency: 88 },
    ],
  },
];

function getTechIcon(slug: string) {
  return `https://cdn.jsdelivr.net/gh/glincker/thesvg@main/public/icons/${slug}/default.svg`;
}

function getFallbackLabel(name: string) {
  return name
    .split(/[\s+/.-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

function TechLogo({ item }: { item: TechItem }) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div className="flex h-8 w-8 items-center justify-center rounded-md bg-ink-850 text-xs font-bold tracking-wide text-glow-400">
        {getFallbackLabel(item.name)}
      </div>
    );
  }

  return (
    <img
      src={getTechIcon(item.slug)}
      alt={`${item.name} logo`}
      className={`h-7 w-7 object-contain ${item.invertInDark ? 'invert brightness-200' : ''}`}
      loading="lazy"
      decoding="async"
      onError={() => setHasError(true)}
      referrerPolicy="no-referrer"
    />
  );
}

export default function SkillsSection({ onNavigate, onOpenModal }: SkillsSectionProps) {
  const [activeGroupIndex, setActiveGroupIndex] = useState<number | null>(null);

  const totalTechs = techGroups.reduce((acc, group) => acc + group.items.length, 0);

  return (
    <motion.div
      key="skills-page"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -30 }}
      transition={{ duration: 0.6, ease: "easeInOut" }}
      className="w-full h-full relative z-20 flex flex-col px-4 py-4 sm:p-8 md:p-12 lg:p-16 overflow-y-auto overflow-x-hidden"
    >
      {/* Reusable Header */}
      <Header 
        currentPage="skills" 
        onNavigate={onNavigate} 
        onOpenModal={onOpenModal} 
      />

      {/* Main Content */}
      <main className="flex-grow py-4 sm:py-10 max-w-7xl mx-auto w-full">
        {/* Intro Banner */}
        <section className="flex flex-col gap-5 sm:gap-6 lg:flex-row lg:items-end lg:justify-between mt-2 sm:mt-4 mb-8 sm:mb-10">
          <div className="max-w-2xl text-left glass-strong rounded-2xl sm:rounded-3xl p-5 sm:p-8">
            <div className="flex items-center gap-2.5 sm:gap-3 mb-3 sm:mb-4">
              <span className="w-6 sm:w-8 h-px bg-lamp-500 shrink-0" />
              <span className="font-mono text-glow-500 text-xs uppercase tracking-widest">02 — My Skills</span>
            </div>
            <h2 className="font-display text-[clamp(1.6rem,6.8vw,2.5rem)] sm:text-5xl font-extrabold text-ice-100 uppercase leading-tight break-words">
              Tech Stack &amp;<br />
              <span className="text-lamp-400">Professional Toolbox</span>
            </h2>
            <div className="mt-4 sm:mt-5 h-0.5 w-16 bg-gradient-to-r from-glow-500 to-lamp-500" />
            <p className="mt-4 sm:mt-6 text-ink-200 text-sm sm:text-base leading-relaxed max-w-xl font-body">
              A comprehensive directory of my multi-disciplinary expertise. I balance deep code engineering logic with sophisticated visual design system software.
            </p>
          </div>

          {/* Quick Counter Bento Cards */}
          <div className="grid grid-cols-3 gap-2 sm:gap-3 sm:min-w-[340px] w-full lg:w-auto">
            <div className="glass rounded-2xl border px-2 py-3.5 sm:p-4 text-center">
              <div className="font-display text-xl sm:text-2xl font-black text-lamp-500">{totalTechs}</div>
              <div className="mt-1 text-[10px] sm:text-xs uppercase tracking-normal sm:tracking-wider text-ink-300 break-words">Technologies</div>
            </div>
            <div className="glass rounded-2xl border px-2 py-3.5 sm:p-4 text-center">
              <div className="font-display text-xl sm:text-2xl font-black text-lamp-500">{techGroups.length}</div>
              <div className="mt-1 text-[10px] sm:text-xs uppercase tracking-normal sm:tracking-wider text-ink-300 break-words">Domains</div>
            </div>
            <div className="glass rounded-2xl border px-2 py-3.5 sm:p-4 text-center">
              <div className="font-display text-xl sm:text-2xl font-black text-lamp-500">SVG</div>
              <div className="mt-1 text-[10px] sm:text-xs uppercase tracking-normal sm:tracking-wider text-ink-300 break-words">Brand Icons</div>
            </div>
          </div>
        </section>

        {/* Dynamic Skills Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 pb-10 sm:pb-12">
          {techGroups.map((group, groupIndex) => {
            const GroupIcon = group.icon;
            const isHovered = activeGroupIndex === groupIndex;

            return (
              <motion.article
                key={group.title}
                onMouseEnter={() => setActiveGroupIndex(groupIndex)}
                onMouseLeave={() => setActiveGroupIndex(null)}
                className={`glass rounded-2xl sm:rounded-3xl border p-5 sm:p-8 transition-all duration-500 relative overflow-hidden flex flex-col ${
                  isHovered 
                    ? "border-glow-500/40 shadow-[0_0_30px_rgba(77,148,255,0.08)]" 
                    : ""
                }`}
              >
                {/* Decorative glow bar on hover */}
                <div className={`absolute top-0 left-8 right-8 h-[1px] bg-gradient-to-r from-transparent via-glow-500 to-transparent transition-opacity duration-500 ${
                  isHovered ? "opacity-100" : "opacity-0"
                }`} />

                {/* Card Title & Info */}
                <div className="mb-5 sm:mb-6 flex items-start justify-between gap-3 sm:gap-4">
                  <div className="text-left min-w-0">
                    <div className="flex items-center gap-2 text-glow-400 mb-1">
                      <GroupIcon className="w-5 h-5 text-glow-400 shrink-0" />
                      <span className="font-mono text-xs tracking-widest uppercase text-ink-300">Domain {groupIndex + 1}</span>
                    </div>
                    <h3 className="font-display text-lg sm:text-2xl font-bold text-ice-100 group-hover:text-glow-400 transition-colors">
                      {group.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-ink-200 max-w-sm">
                      {group.summary}
                    </p>
                  </div>

                  <span className="glass-field shrink-0 rounded-full border px-2.5 sm:px-3 py-1 text-[11px] sm:text-xs font-mono uppercase tracking-wider sm:tracking-[0.15em] text-ink-300">
                    {group.items.length} Skills
                  </span>
                </div>

                {/* Sub-divider line */}
                <div className="w-full h-px bg-ink-900 mb-5 sm:mb-6" />

                {/* Grid List with percentage sliders */}
                <ul className="grid grid-cols-1 gap-4 sm:gap-5 flex-grow">
                  {group.items.map((item) => (
                    <li
                      key={item.name}
                      className="flex flex-col gap-2 group/item"
                    >
                      <div className="flex items-center justify-between gap-3">
                        {/* Logo & Name */}
                        <div className="flex items-center gap-3 min-w-0 flex-1">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-ink-900 border border-ink-800/60 group-hover/item:border-glow-500/20 transition-all duration-300">
                            <TechLogo item={item} />
                          </div>
                          <div className="text-left min-w-0 flex-1">
                            <p className="truncate text-sm font-semibold text-ice-100 group-hover/item:text-glow-400 transition-colors">
                              {item.name}
                            </p>
                            <p className="truncate text-xs text-ink-300 font-normal">
                              {item.note}
                            </p>
                          </div>
                        </div>

                        {/* Star + percentage */}
                        <div className="flex items-center gap-1 shrink-0">
                          <Star className="w-3 h-3 text-lamp-500 fill-lamp-500" />
                          <span className="text-xs font-mono font-bold text-ink-300">{item.proficiency}%</span>
                        </div>
                      </div>

                      {/* Animated slide bar */}
                      <div className="w-full h-1 bg-ink-900 rounded-full overflow-hidden mt-1">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${item.proficiency}%` }}
                          transition={{ duration: 0.9, ease: "easeOut", delay: 0.1 }}
                          className="h-full bg-gradient-to-r from-glow-500 to-lamp-500 rounded-full"
                        />
                      </div>
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </section>

        {/* Certifications */}
        <section className="mt-10" aria-labelledby="certifications-heading">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-px bg-lamp-500" />
            <h3 id="certifications-heading" className="text-xs font-mono uppercase tracking-[0.3em] text-glow-500">Certifications</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {certifications.map((cert, idx) => (
              <div key={cert.title} className="glass rounded-2xl border p-5 flex items-start gap-4">
                <div className={`shrink-0 w-10 h-10 rounded-xl glass-chip flex items-center justify-center ${idx % 2 === 0 ? "text-glow-400" : "text-lamp-500"}`}>
                  <BadgeCheck className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <h4 className="text-ice-100 font-display font-bold text-sm sm:text-base leading-snug">{cert.title}</h4>
                  <p className="text-ink-200 text-xs mt-1">{cert.issuer} · {cert.platform} {cert.type}</p>
                  {cert.url && (
                    <a href={cert.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 mt-2 text-xs font-mono uppercase tracking-widest text-glow-400 hover:text-lamp-400 transition-colors">
                      Verify <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="mt-auto glass rounded-2xl px-4 sm:px-6 py-4 text-center sm:text-left flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-4 text-[11px] sm:text-xs font-mono uppercase tracking-[0.12em] sm:tracking-[0.2em] text-ink-300">
        <div>THINK. CREATE. INNOVATE.</div>
        <button
          onClick={() => onNavigate("projects")}
          className="bg-transparent border-none p-0 flex items-center gap-1.5 text-xs font-mono tracking-widest text-glow-400 hover:text-ice-100 transition-colors cursor-pointer uppercase"
        >
          EXPLORE PROJECTS <ArrowUpRight className="w-3.5 h-3.5" />
        </button>
      </footer>
    </motion.div>
  );
}
