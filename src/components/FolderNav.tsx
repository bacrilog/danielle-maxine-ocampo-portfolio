"use client";

export type TabId = "about" | "projects" | "skills" | "contact";

const TABS: { id: TabId; num: string; label: string }[] = [
  { id: "about", num: "01", label: "About" },
  { id: "projects", num: "02", label: "Work" },
  { id: "skills", num: "03", label: "Skills" },
  { id: "contact", num: "04", label: "Contact" },
];

interface FolderNavProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
}

export function FolderNav({ activeTab, onSelectTab }: FolderNavProps) {
  return (
    <nav
      aria-label="Folder section navigation"
      className="flex items-end gap-1 self-end"
    >
      {TABS.map((tab, idx) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onSelectTab(tab.id)}
            style={{ zIndex: isActive ? 20 : 10 - idx }}
            className={`relative -mb-px inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-t-xl border border-b-0 px-2.5 py-1.5 font-mono text-[11px] transition-all duration-200 sm:gap-1.5 sm:px-3.5 sm:py-2 sm:text-xs ${
              isActive
                ? "border-[#7478f0]/60 bg-[#7478f0] font-semibold text-white shadow-[0_-4px_14px_rgba(116,120,240,0.22)] dark:border-[#ccccff]/60 dark:bg-[#ccccff] dark:text-[#12121e]"
                : "border-[var(--border)] bg-[var(--surface)]/75 text-[var(--text-muted)] hover:bg-[var(--surface)] hover:text-[var(--text)] dark:bg-[#17172b]/80"
            }`}
          >
            <span className="text-[10px] opacity-70">{tab.num}</span>
            <span>{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
