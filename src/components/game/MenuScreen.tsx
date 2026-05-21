import React from 'react';

interface MenuScreenProps {
  selectedIndex: number;
  hasInteracted: boolean;
  toastLabel: string | null;
}

export interface MenuItem {
  key: 'new-game' | 'how-to-play' | 'genres' | 'leaderboard' | 'about';
  label: string;
  sub: string;
  comingSoon: boolean;
}

export const MENU_ITEMS: MenuItem[] = [
  { key: 'new-game',     label: 'New Game',    sub: '5 albums · ~2 min',            comingSoon: false },
  // { key: 'how-to-play',  label: 'How to Play', sub: '3-step refresher',             comingSoon: true  },
  // { key: 'genres',       label: 'Genres',      sub: 'Indie · Rap · Pop · Shoegaze', comingSoon: true  },
  { key: 'leaderboard',  label: 'Leaderboard', sub: 'Coming soon™',                 comingSoon: true  },
  { key: 'about',        label: 'About',       sub: 'Who reviews the reviewers?',   comingSoon: true  },
];

const MenuScreen: React.FC<MenuScreenProps> = ({ selectedIndex, hasInteracted, toastLabel }) => {
  return (
    <div className="h-full flex flex-col slide-up relative">
      {/* Wordmark bar — fixed height, as lean as possible */}
      <div className="px-3 py-0.5 border-b border-border flex items-center justify-between gap-2 shrink-0">
        <img src="/Pitchdork.png" alt="Pitchdork" className="h-4 w-auto" />
        <span className="font-mono text-[8px] text-muted-foreground tracking-wider">
          v1.0 · 6.8/10
        </span>
      </div>

      {/* Menu list — flex-1 so items share all remaining height equally */}
      <div className="flex-1 flex flex-col min-h-0">
        {MENU_ITEMS.map((it, i) => {
          const sel = i === selectedIndex;
          return (
            <div
              key={it.key}
              data-menu-item={it.key}
              className={[
                'flex flex-1 items-center justify-between px-3 transition-colors min-h-0',
                sel
                  ? 'bg-gradient-to-b from-primary/90 to-primary text-primary-foreground'
                  : 'text-foreground',
              ].join(' ')}
            >
              <div className="min-w-0">
                <div
                  className={[
                    'text-[13px] tracking-tight flex items-center gap-1',
                    sel ? 'font-bold' : 'font-semibold',
                  ].join(' ')}
                >
                  {!it.comingSoon && (
                    <span
                      className={[
                        'inline-block w-1 h-1 rounded-sm shrink-0',
                        sel ? 'bg-primary-foreground' : 'bg-primary',
                      ].join(' ')}
                    />
                  )}
                  {it.label}
                </div>
                <div
                  className={[
                    'font-mono text-[10.5px] tracking-tight',
                    sel ? 'opacity-90' : 'opacity-60',
                  ].join(' ')}
                >
                  {it.sub}
                </div>
              </div>
              <span className={['text-sm shrink-0', sel ? 'opacity-95' : 'opacity-30'].join(' ')}>›</span>
            </div>
          );
        })}
      </div>

      {/* Footer — fixed height */}
      <div className="px-3 py-0.5 border-t border-border font-mono text-[9px] text-muted-foreground flex justify-between tracking-wider shrink-0">
        <span className={hasInteracted ? '' : 'animate-pulse-glow text-primary font-semibold'}>
          ↻ spin
        </span>
        <span>● select</span>
      </div>

      {/* Toast overlay */}
      {toastLabel && (
        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-foreground/95 text-background px-4 py-2.5 rounded-lg text-center shadow-xl font-mono text-xs tracking-wider z-10 fade-in"
          style={{ minWidth: 120 }}
        >
          {toastLabel === 'new-game' ? (
            <div className="font-bold">GAME ON ▶</div>
          ) : (
            <>
              <div className="font-bold mb-0.5">
                {MENU_ITEMS.find((i) => i.key === toastLabel)?.label}
              </div>
              <div className="text-[9.5px] opacity-70">COMING SOON</div>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default MenuScreen;
