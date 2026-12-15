export function JellyfishEmblem() {
  return (
    <div className="relative mx-auto w-full max-w-[390px] overflow-hidden rounded-3xl border border-[#ccccff]/45 bg-gradient-to-b from-[#eef0ff]/90 via-[#e4ecff]/85 to-[#d8e6ff]/90 shadow-[0_24px_60px_-18px_rgba(116,120,240,0.24)] backdrop-blur-md dark:border-[#ccccff]/20 dark:from-[#121328]/95 dark:via-[#10162b]/95 dark:to-[#0d182e]/95 dark:shadow-[0_24px_60px_-18px_rgba(168,197,255,0.16)]">
      {/* Subtle top window bar */}
      <div className="flex items-center justify-between border-b border-[#ccccff]/30 px-5 py-3 dark:border-[#ccccff]/15">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ccccff]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#b8d0ff]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#9ec2ff]/70" />
        </div>
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
          tide &amp; moon · studio
        </span>
      </div>

      {/* Celestial Ocean Canvas */}
      <div className="relative flex h-[240px] items-center justify-center overflow-hidden bg-gradient-to-b from-[#211b4a] via-[#2b235c] to-[#23265a] px-6">
        {/* Twinkling stars */}
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="animate-twinkle absolute left-8 top-8 h-4 w-4 text-[#ccccff]"
          fill="currentColor"
        >
          <path d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z" />
        </svg>
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          style={{ animationDelay: "1.4s" }}
          className="animate-twinkle absolute right-10 top-10 h-5 w-5 text-[#b8d0ff]"
          fill="currentColor"
        >
          <path d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z" />
        </svg>
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          style={{ animationDelay: "2.3s" }}
          className="animate-twinkle absolute right-16 bottom-16 h-3 w-3 text-[#ccccff]"
          fill="currentColor"
        >
          <path d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z" />
        </svg>

        {/* Floating Jellyfish + Crescent Moon */}
        <div className="animate-float-slow relative z-10">
          <svg
            viewBox="0 0 180 180"
            className="h-40 w-40 drop-shadow-[0_0_22px_rgba(168,197,255,0.45)]"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="jellyBell2" x1="40" y1="30" x2="140" y2="110" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#efeaff" />
                <stop offset="50%" stopColor="#d4ccff" />
                <stop offset="100%" stopColor="#b8a8ff" />
              </linearGradient>
              <linearGradient id="jellyGlow2" x1="90" y1="30" x2="90" y2="165" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#d4ccff" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#b2a2ff" stopOpacity="0.25" />
              </linearGradient>
            </defs>

            {/* Crescent Moon */}
            <path
              d="M42 28C31.5 30.5 24 40 24 51.5C24 64.5 34.5 75 47.5 75C54.5 75 60.8 71.9 65.2 67C61.5 68.3 57.5 68.8 53.4 68.1C41.2 66.1 33 54.5 35 42.3C36 36.6 38.6 31.7 42 28Z"
              fill="#ccccff"
              opacity="0.9"
            />

            {/* Tentacles */}
            <path d="M66 96C62 114 70 128 63 148" stroke="url(#jellyGlow2)" strokeWidth="3" strokeLinecap="round" />
            <path d="M80 98C82 118 74 134 80 156" stroke="url(#jellyGlow2)" strokeWidth="3.2" strokeLinecap="round" />
            <path d="M96 98C94 120 104 136 96 158" stroke="url(#jellyGlow2)" strokeWidth="3.2" strokeLinecap="round" />
            <path d="M112 96C116 114 108 130 115 148" stroke="url(#jellyGlow2)" strokeWidth="3" strokeLinecap="round" />

            {/* Bell */}
            <path
              d="M48 92C48 63 66.8 44 90 44C113.2 44 132 63 132 92C132 97 125 100 118 98C111 96 105 101 98 99C91 97 86 101 79 99C72 97 66 100 59 98C53 96.5 48 96 48 92Z"
              fill="url(#jellyBell2)"
            />
            <path d="M62 76C65 62 75 54 88 53" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" opacity="0.7" />
            <circle cx="72" cy="83" r="3" fill="#ffffff" opacity="0.55" />
          </svg>
        </div>

        {/* Layered Ocean Waves at bottom of canvas */}
        <svg
          aria-hidden="true"
          viewBox="0 0 400 70"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-14 w-full"
        >
          <path
            d="M0 32C60 12 120 50 190 30C260 10 330 46 400 26V70H0V32Z"
            fill="#ccccff"
            fillOpacity="0.22"
          />
          <path
            d="M0 44C80 26 150 58 230 38C300 22 350 48 400 36V70H0V44Z"
            fill="#9ec2ff"
            fillOpacity="0.26"
          />
        </svg>
      </div>

      {/* Clean Designer Info Footer */}
      <div className="space-y-2.5 border-t border-[#ccccff]/30 bg-[var(--surface)]/75 px-5 py-4 backdrop-blur-sm dark:border-[#ccccff]/15 dark:bg-[#0e1022]/80">
        <div className="flex items-center justify-between text-xs">
          <span className="font-mono text-[11px] text-[var(--text-muted)]">AWARD</span>
          <span className="font-medium text-[var(--text)]">Best Presenter · ICDTE 2026</span>
        </div>
        <div className="flex items-center justify-between text-xs">
          <span className="font-mono text-[11px] text-[var(--text-muted)]">CRAFT</span>
          <span className="font-medium text-[var(--text)]">Figma · Design Systems · Next.js</span>
        </div>
        <div className="flex items-center justify-between text-xs">
          <span className="font-mono text-[11px] text-[var(--text-muted)]">STATUS</span>
          <span className="font-medium text-[#8272f0] dark:text-[#d4ccff]">Open for 2027 OJT</span>
        </div>
      </div>
    </div>
  );
}
