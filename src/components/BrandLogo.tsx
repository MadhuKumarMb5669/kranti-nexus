import React from 'react';

interface BrandLogoProps {
  className?: string;
  size?: number;
  showText?: boolean;
  theme?: 'dark' | 'light';
  glowEffect?: boolean;
}

export default function BrandLogo({
  className = '',
  size = 48,
  showText = true,
  theme = 'light',
  glowEffect = true
}: BrandLogoProps) {
  return (
    <div className={`flex items-center gap-3 ${className}`} id="brand-logo-container">
      {/* Dynamic Shield Vector SVG */}
      <svg
        width={size}
        height={size}
        viewBox="0 0 512 512"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`shrink-0 transition-transform duration-300 hover:scale-105 ${glowEffect ? 'drop-shadow-[0_0_12px_rgba(0,163,255,0.4)]' : ''}`}
        id="kranti-nexus-svg-shield"
      >
        <defs>
          {/* Main Shield Gradient Background */}
          <linearGradient id="shieldBg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1E3A8A" />
            <stop offset="50%" stopColor="#0F2042" />
            <stop offset="100%" stopColor="#060C1C" />
          </linearGradient>

          {/* Electric Cyan Neon Accent */}
          <linearGradient id="neonCyan" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00E5FF" />
            <stop offset="100%" stopColor="#0077FF" />
          </linearGradient>

          {/* Metallic Silver K */}
          <linearGradient id="metalSilver" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="40%" stopColor="#E2E8F0" />
            <stop offset="70%" stopColor="#CBD5E1" />
            <stop offset="100%" stopColor="#94A3B8" />
          </linearGradient>

          {/* Metallic Slate N */}
          <linearGradient id="metalDark" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#1E293B" />
            <stop offset="50%" stopColor="#0F172A" />
            <stop offset="100%" stopColor="#020617" />
          </linearGradient>

          {/* Chrome Border Highlights */}
          <linearGradient id="chromeBorder" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#E2E8F0" />
            <stop offset="30%" stopColor="#FFFFFF" />
            <stop offset="70%" stopColor="#A7F3D0" stopOpacity={0} />
            <stop offset="100%" stopColor="#00E5FF" />
          </linearGradient>
        </defs>

        {/* 1. Shield Outer Border (Metallic Chrome Highlight) */}
        <path
          d="M256 36 L430 84 C430 84 445 280 410 376 C375 472 256 488 256 488 C256 488 137 472 102 376 C67 280 82 84 82 84 L256 36 Z"
          fill="url(#shieldBg)"
          stroke="url(#chromeBorder)"
          strokeWidth="12"
          strokeLinejoin="round"
        />

        {/* 2. Inner Shield Shadow & Glow Overlay */}
        <path
          d="M256 50 L414 94 C414 94 428 270 396 360 C364 450 256 466 256 466 C256 466 148 450 116 360 C84 270 98 94 98 94 L256 50 Z"
          fill="#111827"
          fillOpacity="0.4"
          stroke="#00D4FF"
          strokeWidth="4"
          strokeDasharray="16 12"
        />

        {/* 3. High-Tech Cyber Circuit Lines Background */}
        <g opacity="0.4" stroke="url(#neonCyan)" strokeWidth="3" strokeLinecap="round">
          {/* Left Branch */}
          <path d="M160 160 H220 L240 200" />
          <circle cx="160" cy="160" r="6" fill="#00D4FF" />
          
          <path d="M140 260 H200 L215 285" />
          <polyline points="140,290 180,290 200,320" />
          <circle cx="140" cy="260" r="6" fill="#00D4FF" />

          {/* Right Branch */}
          <path d="M352 160 H292 L272 200" />
          <circle cx="352" cy="160" r="6" fill="#00D4FF" />

          <path d="M372 260 H312 L297 285" />
          <polyline points="372,290 332,290 312,320" />
          <circle cx="372" cy="260" r="6" fill="#00D4FF" />

          {/* Core Tracks */}
          <path d="M256 100 V174" />
          <circle cx="256" cy="100" r="5" fill="#00D4FF" />
          
          <path d="M256 400 V430" />
        </g>

        {/* 4. Giant Stylized KN Letters Monogram */}
        {/* Glow behind monogram */}
        <circle cx="256" cy="256" r="48" fill="#00E5FF" opacity="0.35" filter="blur(16px)" />

        {/* Letter "K" (Silver Metallic) */}
        <path
          d="M170 170 H210 V232 L270 170 H320 L245 245 L325 342 H272 L210 268 V342 H170 V170 Z"
          fill="url(#metalSilver)"
          stroke="#0F172A"
          strokeWidth="3"
        />

        {/* Letter "N" (Dark Luxury Slate) */}
        {/* Placed partly behind the K branch but layering on top for depth */}
        <path
          d="M260 170 H300 L350 286 V170 H390 V342 H350 L300 226 V342 H260 V170 Z"
          fill="url(#metalDark)"
          stroke="#38BDF8"
          strokeWidth="2"
        />

        {/* 5. Glowing Central Node representing "Nexus" */}
        <circle cx="256" cy="256" r="22" fill="#FFFFFF" stroke="#00E5FF" strokeWidth="6" />
        <circle cx="256" cy="256" r="10" fill="#00E5FF" className="animate-pulse" />
      </svg>

      {/* Brand Text */}
      {showText && (
        <div className="flex flex-col select-none" id="brand-logo-text-group">
          <div className="flex items-center leading-none" id="brand-words">
            <span className="font-display font-bold tracking-tight text-2xl text-[#0057FF] drop-shadow-[0_0_8px_rgba(0,87,255,0.2)]">
              KRANTI
            </span>
            <span className={`font-display font-bold tracking-tight text-2xl ml-1.5 ${theme === 'dark' ? 'text-white' : 'text-[#0A1F44]'}`}>
              NEXUS
            </span>
          </div>
          <span className={`text-[9px] font-medium tracking-[0.22em] uppercase leading-none mt-1 ${theme === 'dark' ? 'text-[#00D4FF]' : 'text-gray-500'}`}>
            Transforming Ideas
          </span>
        </div>
      )}
    </div>
  );
}
