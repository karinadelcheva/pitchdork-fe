import React from 'react';

interface StartScreenProps {
  onStart: () => void;
}

const StartScreen: React.FC<StartScreenProps> = ({ onStart }) => {
  return (
    <div className="h-full flex flex-col slide-up">
      {/* Best New Game banner — replaces default header accent */}
      <div className="bg-destructive text-destructive-foreground px-3 py-1 flex justify-between items-center text-[10px] font-bold uppercase tracking-widest">
        <span className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-destructive-foreground" />
          Best New Game
        </span>
        <span className="opacity-80">
          {new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).toUpperCase()}
        </span>
      </div>

      {/* Hero: wordmark + decimal score */}
      <div className="px-4 pt-3 pb-2 flex gap-2 items-start">
        <div className="flex-1 min-w-0">
          <img
            src="/Pitchdork.png"
            alt="Pitchdork"
            className="h-8 w-auto"
          />
          <p className="mt-1 text-[11px] italic text-muted-foreground">
            A rating game
          </p>
        </div>
        <div className="text-right flex-shrink-0">
          <div className="font-bold text-[40px] leading-none tracking-tight text-destructive tabular-nums">
            9.1
          </div>
          <div className="text-[8px] font-medium text-muted-foreground tracking-wider mt-0.5">
            — PITCHDORK
          </div>
        </div>
      </div>

      {/* Deck copy */}
      <div className="px-4 pb-2 border-b border-border">
        <span className="block text-[9px] font-semibold uppercase tracking-widest text-muted-foreground mb-1">
          The Take —
        </span>
        <p className="text-[12px] leading-snug text-foreground font-serif" style={{ fontFamily: 'Georgia, serif' }}>
          Can you guess the scores of 10 random Pitchfork reviews only by looking at their cover, genre, and preview text? Do you know your <em>Do Make Say Think-s from your Clap Your Hands Say Yeah-s</em>. One way to find out if you're a true Pitchdork 👉🏻
        </p>
      </div>

      {/* How it plays */}
      {/*<div className="px-4 py-2 grid grid-cols-[auto_1fr] gap-x-2.5 gap-y-1 text-[11px] text-foreground">*/}
      {/*  {[*/}
      {/*    ['01', 'See an album. No listening required (we trust you).'],*/}
      {/*    ['02', 'Spin the wheel to land on a score, 0.0–10.0.'],*/}
      {/*    ['03', 'We reveal the real review. You cringe or gloat.'],*/}
      {/*  ].map(([n, t]) => (*/}
      {/*    <React.Fragment key={n}>*/}
      {/*      <span className="font-bold text-destructive text-[10px] tabular-nums">*/}
      {/*        {n}*/}
      {/*      </span>*/}
      {/*      <span className="leading-snug" style={{ fontFamily: 'Georgia, serif' }}>*/}
      {/*        {t}*/}
      {/*      </span>*/}
      {/*    </React.Fragment>*/}
      {/*  ))}*/}
      {/*</div>*/}

      {/* CTA footer — tapping calls onStart, same as wheel center */}
      <button
        onClick={onStart}
        className="mt-auto bg-foreground text-background px-4 py-2 flex items-center justify-between text-[10px] font-mono tracking-wider uppercase cursor-pointer transition-opacity hover:opacity-90 active:opacity-80"
      >
        <span className="opacity-60">Press ● to play</span>
        <span className="flex items-center gap-1">
          ~2 min <span className="opacity-50">·</span> 5 albums
        </span>
      </button>
    </div>
  );
};

export default StartScreen;
