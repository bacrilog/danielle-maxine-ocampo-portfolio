export function AmbientJellyfish() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Top-left drifting translucent jellyfish */}
      <svg
        viewBox="0 0 120 140"
        className="animate-float-slow absolute -left-6 top-28 h-44 w-44 -rotate-12 text-[#7478f0]/15 dark:text-[#ccccff]/12"
        fill="none"
      >
        <path
          d="M25 62C25 38 40.7 22 60 22C79.3 22 95 38 95 62C95 66 89 68 83 66C77 64 72 68 66 66C60 64 55 68 49 66C43 64 38 67 32 65C28 64 25 65 25 62Z"
          fill="currentColor"
        />
        <path d="M40 67C37 84 44 98 38 116" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M53 68C55 86 48 102 53 122" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M67 68C65 88 73 104 67 124" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M80 67C83 84 76 98 82 116" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      </svg>

      {/* Bottom-right smaller drifting jellyfish */}
      <svg
        viewBox="0 0 120 140"
        style={{ animationDelay: "2.2s" }}
        className="animate-float-slow absolute bottom-8 right-6 h-36 w-36 rotate-12 text-[#7aa7ff]/18 dark:text-[#a8c5ff]/10"
        fill="none"
      >
        <path
          d="M25 62C25 38 40.7 22 60 22C79.3 22 95 38 95 62C95 66 89 68 83 66C77 64 72 68 66 66C60 64 55 68 49 66C43 64 38 67 32 65C28 64 25 65 25 62Z"
          fill="currentColor"
        />
        <path d="M40 67C37 84 44 98 38 116" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M53 68C55 86 48 102 53 122" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M67 68C65 88 73 104 67 124" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M80 67C83 84 76 98 82 116" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      </svg>

      {/* Subtle twinkling background stars */}
      <svg
        viewBox="0 0 24 24"
        className="animate-twinkle absolute left-1/4 top-1/3 h-3 w-3 text-[#7478f0]/25 dark:text-[#ccccff]/25"
        fill="currentColor"
      >
        <path d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z" />
      </svg>
      <svg
        viewBox="0 0 24 24"
        style={{ animationDelay: "1.8s" }}
        className="animate-twinkle absolute bottom-1/4 left-1/3 h-2.5 w-2.5 text-[#7aa7ff]/30 dark:text-[#b8d0ff]/25"
        fill="currentColor"
      >
        <path d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z" />
      </svg>
    </div>
  );
}
