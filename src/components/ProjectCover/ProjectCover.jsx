import React from "react";
import { Images } from "lucide-react";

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

function getTitleSizeClass(variant, markLength) {
  if (variant === "modal") {
    return markLength > 13 ? "text-2xl sm:text-4xl" : "text-3xl sm:text-5xl";
  }
  if (variant === "featured") {
    return markLength > 13
      ? "text-2xl sm:text-3xl lg:text-[2.15rem]"
      : "text-3xl sm:text-4xl lg:text-[2.6rem]";
  }
  return markLength > 13 ? "text-xl sm:text-2xl" : "text-2xl sm:text-[1.75rem]";
}

/**
 * Typographic editorial project cover styled after "Patungin." for unified card previews.
 */
const ProjectCover = ({ project, variant = "card" }) => {
  const accent = ACCENT_STYLES[project.coverAccent] || ACCENT_STYLES.indigo;
  const mark = project.coverMark || project.title;
  const dot = project.coverDot !== undefined ? project.coverDot : ".";
  const tagline = project.coverTag || project.subtitle;
  const host = project.coverHost;
  const screensCount = project.images?.length || 0;
  const titleSize = getTitleSizeClass(variant, mark.length);

  const paddingClass =
    variant === "featured"
      ? "p-5 sm:p-6"
      : variant === "modal"
        ? "p-5 sm:p-7"
        : "p-4 sm:p-5";

  return (
    <div
      className={`relative w-full h-full bg-[#0d0d12] overflow-hidden flex flex-col justify-between ${paddingClass} select-none`}
    >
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
          className={`inline-flex items-center px-2 py-0.5 rounded-md border font-mono text-[10px] uppercase tracking-wider shrink-0 ${accent.badge}`}
        >
          {project.categoryName}
        </span>

        {host && (
          <span className="font-mono text-[10px] text-zinc-400 bg-zinc-900/80 border border-zinc-800/90 px-2 py-0.5 rounded-md truncate max-w-[180px]">
            {host}
          </span>
        )}
      </div>

      {/* Center typographic wordmark */}
      <div className="relative z-10 my-auto py-2 flex flex-col items-center text-center transition-transform duration-500 group-hover:scale-[1.03]">
        <div
          className={`font-extrabold tracking-tight text-white leading-tight ${titleSize}`}
        >
          <span>{mark}</span>
          {dot && <span className={accent.dot}>{dot}</span>}
        </div>

        {tagline && (
          <p className="mt-2 text-[11px] sm:text-xs text-zinc-400 max-w-xs line-clamp-2 leading-relaxed">
            {tagline}
          </p>
        )}
      </div>

      {/* Bottom hairline accent & optional screen count */}
      <div className="relative z-10 flex items-center gap-2.5">
        {screensCount > 0 && variant !== "modal" && (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-zinc-900/90 border border-zinc-700/80 text-[10px] font-mono text-zinc-200 shrink-0">
            <Images size={11} className="text-indigo-400" />
            <span>
              {screensCount} {screensCount === 1 ? "Screen" : "Screens"}
            </span>
          </span>
        )}
        <div className={`h-px flex-1 bg-gradient-to-r ${accent.line}`} />
        <span className="font-mono text-[10px] text-zinc-400 uppercase tracking-widest shrink-0">
          {project.tech?.slice(0, 2).join(" · ")}
        </span>
      </div>
    </div>
  );
};

export default ProjectCover;
