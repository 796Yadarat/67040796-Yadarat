import type { MainTab } from '../types';

interface TopNavProps {
  activeTab: MainTab;
  isPlaying: boolean;
  onSelectTab: (tab: MainTab) => void;
  onQuickStart: () => void;
}

const NAV_LINKS: { id: MainTab; label: string }[] = [
  { id: 'stages', label: 'ด่านทั้งหมด' },
  { id: 'shop', label: 'ร้านค้า' },
  { id: 'stats', label: 'สถิติ & รางวัล' },
];

export function TopNav({ activeTab, isPlaying, onSelectTab, onQuickStart }: TopNavProps) {
  return (
    <header className="sticky top-0 z-20 border-b border-[#E2E8F2] bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1160px] items-center justify-between gap-4 px-4 py-3 sm:gap-8 sm:px-6">
        <button
          type="button"
          onClick={() => onSelectTab('stages')}
          className="font-display text-lg font-semibold tracking-tight text-[#223047] whitespace-nowrap shrink-0 cursor-pointer transition-opacity hover:opacity-80 sm:text-xl"
        >
          Uni Life Challenge
        </button>

        <nav className="hidden items-center gap-6 md:flex" aria-label="เมนูหลัก">
          {NAV_LINKS.map((item) => {
            const active = !isPlaying && activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  active ? 'text-[#2E51B8]' : 'text-[#5B6B83] hover:text-[#223047]'
                }`}
              >
                {item.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[13px] h-[2.5px] rounded-full bg-[#3C64D8]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onQuickStart}
            className="min-h-[40px] rounded-xl bg-[#3C64D8] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:bg-[#2E51B8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3C64D8] sm:text-sm"
          >
            {isPlaying ? 'เริ่มใหม่' : 'เริ่มเล่น'}
          </button>
        </div>
      </div>

      {/* Mobile navigation strip */}
      <nav
        className="flex items-center gap-5 border-t border-[#EDF1F7] px-4 py-1.5 md:hidden"
        aria-label="เมนูมือถือ"
      >
        {NAV_LINKS.map((item) => {
          const active = !isPlaying && activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              className={`min-h-[36px] text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                active
                  ? 'text-[#2E51B8] underline decoration-[#3C64D8] decoration-2 underline-offset-4'
                  : 'text-[#5B6B83]'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
}
