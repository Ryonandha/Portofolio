import React from "react";
import {
  Building2,
  CloudUpload,
  FileCheck2,
  FileSpreadsheet,
  MessageSquareText,
  PenLine,
} from "lucide-react";

import imgVscode from "../../assets/tools/vscode.png";
import imgReact from "../../assets/tools/reactjs.png";
import imgTailwind from "../../assets/tools/tailwind.png";
import imgBootstrap from "../../assets/tools/bootstrap.png";
import imgVite from "../../assets/tools/vite.png";
import imgFigma from "../../assets/tools/figma.png";
import imgJs from "../../assets/tools/js.png";
import imgPHP from "../../assets/tools/php.png";
import imgMySQL from "../../assets/tools/mysql.png";
import imgTs from "../../assets/tools/ts.png";

const PNG_ICONS = {
  php: imgPHP,
  sql: imgMySQL,
  js: imgJs,
  ts: imgTs,
  react: imgReact,
  tailwind: imgTailwind,
  bootstrap: imgBootstrap,
  vite: imgVite,
  figma: imgFigma,
  vscode: imgVscode,
};

const LUCIDE_ICONS = {
  "cloud-deploy": <CloudUpload size={18} className="text-sky-400" aria-hidden="true" />,
  excel: <FileSpreadsheet size={18} className="text-emerald-400" aria-hidden="true" />,
  "doc-verify": <FileCheck2 size={18} className="text-emerald-400" aria-hidden="true" />,
  "org-coord": <Building2 size={18} className="text-indigo-400" aria-hidden="true" />,
  interview: <MessageSquareText size={18} className="text-sky-400" aria-hidden="true" />,
  writing: <PenLine size={18} className="text-amber-400" aria-hidden="true" />,
};

const SVG_ICONS = {
  python: (
    <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
      <path
        fill="#3776AB"
        d="M11.9 2C7.4 2 7.7 3.9 7.7 3.9v2h4.3v.6H5.9S3 6.2 3 10.6c0 4.4 2.5 4.2 2.5 4.2h1.5v-2.1s-.1-2.5 2.5-2.5h4.3s2.4 0 2.4-2.3V4.3S16.5 2 11.9 2Zm-2.3 1.4a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6Z"
      />
      <path
        fill="#FFD43B"
        d="M12.1 22c4.5 0 4.2-1.9 4.2-1.9v-2H12v-.6h6.1s2.9.3 2.9-4.1c0-4.4-2.5-4.2-2.5-4.2H17v2.1s.1 2.5-2.5 2.5h-4.3s-2.4 0-2.4 2.3v3.6S7.5 22 12.1 22Zm2.3-1.4a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6Z"
      />
    </svg>
  ),
  htmlcss: (
    <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
      <path fill="#E34F26" d="M4 3h16l-1.5 16.2L12 21l-6.5-1.8L4 3Z" />
      <path fill="#EF652A" d="M12 4.3v15.3l5.3-1.5L18.5 4.3H12Z" />
      <path
        fill="#FFFFFF"
        d="M7.3 7.5h9.4l-.2 2H9.6l.2 2h6.5l-.6 5.6-3.7 1-3.7-1-.2-2.8h2l.1 1.3 1.8.5 1.8-.5.2-2.2H7.9l-.6-5.9Z"
      />
    </svg>
  ),
  laravel: (
    <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" aria-hidden="true">
      <path
        d="M21 7.6 17.5 5.6 14 7.6v4l-3.5 2v-8L7 3.6 3.5 5.6v10l7 4 7-4v-4l3.5-2V7.6Z"
        stroke="#FF2D20"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path
        d="M3.5 5.6 7 7.6l3.5-2M7 7.6v8l3.5 2M14 7.6l3.5 2L21 7.6M17.5 9.6v4l-7 4"
        stroke="#FF2D20"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  ),
  nextjs: (
    <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill="#18181b" stroke="#52525b" strokeWidth="1.2" />
      <path
        fill="#FFFFFF"
        d="M9.1 16.5V7.5h1.5l5.9 8.1V7.5h1.4v9h-1.4l-5.9-8.1v8.1H9.1Z"
      />
    </svg>
  ),
  sklearn: (
    <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
      <ellipse cx="10.5" cy="13" rx="6.5" ry="5" fill="#F7931E" opacity="0.92" />
      <circle cx="16.5" cy="9.5" r="4.5" fill="#3499CD" opacity="0.92" />
      <circle cx="9" cy="12.5" r="1.3" fill="#FFFFFF" />
      <circle cx="16.8" cy="9.5" r="1.2" fill="#FFFFFF" />
    </svg>
  ),
  gcp: (
    <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
      <path
        fill="#EA4335"
        d="M12 5c2.2 0 4.2 1 5.4 2.7l-2.2 2.1A4.1 4.1 0 0 0 12 8.2c-1.7 0-3.2 1-3.9 2.5L5.4 8.5A7.2 7.2 0 0 1 12 5Z"
      />
      <path
        fill="#4285F4"
        d="M17.4 7.7A5.6 5.6 0 0 1 21 13c0 3.1-2.5 5.5-5.6 5.5H12v-3.2h3.4a2.3 2.3 0 0 0 0-4.6h-.3l.1-.9 2.2-2.1Z"
      />
      <path
        fill="#34A853"
        d="M12 18.5H7.2A5.2 5.2 0 0 1 4 17l2.4-2.3c.5.4 1 .6 1.6.6H12v3.2Z"
      />
      <path
        fill="#FBBC05"
        d="M5.4 8.5 8.1 10.7c-.2.5-.3 1-.3 1.5 0 .9.4 1.8 1 2.4L6.4 17A5.4 5.4 0 0 1 3 12c0-1.3.9-2.8 2.4-3.5Z"
      />
    </svg>
  ),
  github: (
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="#f4f4f5" aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.36 6.84 9.71.5.1.68-.22.68-.49 0-.24-.01-.88-.01-1.73-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .07 1.53 1.05 1.53 1.05.89 1.57 2.34 1.12 2.91.85.09-.66.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05a9.4 9.4 0 0 1 5 0c1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.64 1.03 2.76 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.81 0 .27.18.6.69.49A10.22 10.22 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z"
      />
    </svg>
  ),
  postman: (
    <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
      <circle cx="12" cy="12" r="9.5" fill="#FF6C37" />
      <path
        fill="#FFFFFF"
        d="M15.8 8.2a1.4 1.4 0 0 0-2 0l-4.4 4.4-.6 2.6 2.6-.6 4.4-4.4a1.4 1.4 0 0 0 0-2ZM10.8 13.7l-.9.2.2-.9 3.9-3.9.7.7-3.9 3.9Z"
      />
    </svg>
  ),
};

/**
 * Renders an accurate brand icon (PNG/SVG) or Lucide icon for each technical/admin skill.
 */
const SkillIcon = ({ iconKey, name }) => {
  if (SVG_ICONS[iconKey]) {
    return <span className="w-5 h-5 flex items-center justify-center shrink-0">{SVG_ICONS[iconKey]}</span>;
  }

  if (LUCIDE_ICONS[iconKey]) {
    return <span className="w-5 h-5 flex items-center justify-center shrink-0">{LUCIDE_ICONS[iconKey]}</span>;
  }

  const imgSrc = PNG_ICONS[iconKey];
  if (imgSrc) {
    return (
      <img
        src={imgSrc}
        alt={name}
        loading="lazy"
        className="w-5 h-5 object-contain shrink-0"
      />
    );
  }

  return null;
};

export default SkillIcon;
