import React from "react";

const ACCENT_STYLES = {
  blue: {
    dot: "text-blue-500",
    glow: "bg-blue-600/15",
    badge: "bg-blue-950/60 border-blue-500/30 text-blue-300",
    line: "from-blue-500/60 via-blue-500/20 to-transparent",
  },
  emerald: {
    dot: "text-emerald-400",
    glow: "bg-emerald-500/15",
    badge: "bg-emerald-950/60 border-emerald-500/30 text-emerald-300",
    line: "from-emerald-400/60 via-emerald-400/20 to-transparent",
  },
  amber: {
    dot: "text-amber-400",
    glow: "bg-amber-500/15",
    badge: "bg-amber-950/60 border-amber-500/30 text-amber-300",
    line: "from-amber-400/60 via-amber-400/20 to-transparent",
  },
  rose: {
    dot: "text-rose-400",
    glow: "bg-rose-500/15",
    badge: "bg-rose-950/60 border-rose-500/30 text-rose-300",
    line: "from-rose-400/60 via-rose-400/20 to-transparent",
  },
  indigo: {
    dot: "text-indigo-400",
    glow: "bg-indigo-500/15",
    badge: "bg-indigo-950/60 border-indigo-500/30 text-indigo-300",
    line: "from-indigo-400/60 via-indigo-400/20 to-transparent",
  },
};

const TITLE_SIZE_CLASSES = {
  card: "text-2xl sm:text-[1.75rem]",
  featured: "text-3xl sm:text-4xl lg:text-[2.5rem]",
  modal: "text-3xl sm:text-5xl",
};

/**
 * Typographic project cover rendered when a project does not have UI screenshots,
 * displaying its branded wordmark (e.g. "Patungin.") instead of GitHub page captures.
 */
const ProjectCover = ({ project, variant = "card" }) => {
  const accent = ACCENT_STYLES[project.coverAccent] || ACCENT_STYLES.indigo;
  const mark = project.coverMark || project.title;
  const dot = project.coverDot !== undefined ? project.coverDot : ".";
  const tagline = project.coverTag || project.subtitle;
  const host = project.coverHost;
  const titleSize = TITLE_SIZE_CLASSES[variant] || TITLE_SIZE_CLASSES.card;

  return (
    <div className="relative w-full h-full bg-[#0d0d12] overflow-hidden flex flex-col justify-between p-4 sm:p-6 select-none">
      {/* Subtle architectural background */}
      <div className="absolute inset-0 bg-dot-pattern opacity-35 pointer-events-none" />
      <div
        className={`absolute -top-12 -right-12 w-48 h-48 rounded-full blur-3xl pointer-events-none ${accent.glow}`}
      />
      <div
        className={`absolute -bottom-16 -left-10 w-44 h-44 rounded-full blur-3xl opacity-60 pointer-events-none ${accent.glow}`}
      />

      {/* Top meta row */}
      <div className="relative z-10 flex items-center justify-between gap-2">
        <span
          className={`inline-flex items-center px-2 py-0.5 rounded-md border font-mono text-[10px] uppercase tracking-wider ${accent.badge}`}
        >
          {project.categoryName}
        </span>

        {host && (
          <span className="font-mono text-[10px] text-zinc-400 bg-zinc-900/80 border border-zinc-800/90 px-2 py-0.5 rounded-md truncate max-w-[160px]">
            {host}
          </span>
        )}
      </div>

      {/* Center typographic wordmark */}
      <div className="relative z-10 my-auto py-3 flex flex-col items-center text-center transition-transform duration-500 group-hover:scale-[1.03]">
        <div
          className={`font-extrabold tracking-tight text-white leading-none ${titleSize}`}
        >
          <span>{mark}</span>
          {dot && <span className={accent.dot}>{dot}</span>}
        </div>

        {tagline && (
          <p className="mt-2.5 text-[11px] sm:text-xs text-zinc-400 max-w-xs line-clamp-2 leading-relaxed">
            {tagline}
          </p>
        )}
      </div>

      {/* Bottom hairline accent */}
      <div className="relative z-10 flex items-center gap-2">
        <div className={`h-px flex-1 bg-gradient-to-r ${accent.line}`} />
        <span className="font-mono text-[10px] text-zinc-500 uppercase tracking-widest">
          {project.tech?.slice(0, 2).join(" · ")}
        </span>
      </div>
    </div>
  );
};

export default ProjectCover;
