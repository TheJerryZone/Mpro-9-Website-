const nodes = [[20, 30], [20, 80], [75, 20], [75, 55], [75, 90], [135, 55]];
export default function Demo({ i, className = "" }: { i: number; className?: string }) {
  const scenes = [
    <g key="0"><path d="M30 25h100v70H30z" opacity=".3" /><path d="M50 40h35v35H50zM95 55h22v28H95z" className="blink" /><path d="M30 25h100" className="scan" /></g>,
    <g key="1"><path d="M20 20h120v80H20zM20 35h120M55 35v65" /><path d="M65 50h60M65 62h40M65 74h52M28 50h18M28 62h18" className="flow" /></g>,
    <g key="2"><path d="M20 100h120M30 100V90h20v10" /><g className="swing"><path d="M40 90 62 45l40-5 14 16M116 56l-8 8M116 56l10 6" /><circle cx="62" cy="45" r="5" /><circle cx="102" cy="40" r="4" /></g></g>,
    <g key="3"><path d="M60 45h40v30H60z" />{[18, 30, 42].map((r, k) => <circle key={r} cx="80" cy="60" r={r + 8} className="blink" style={{ animationDelay: `${k * 0.3}s` }} />)}<path d="M80 45V20M60 60H25M100 60h35" className="flow" /></g>,
    <g key="4"><path d="M25 25h110v70H25z" /><path d="M35 40h25l15 15h20M35 80h40l20-20M125 40h-25l-5 15M125 80H95" className="flow" /><path d="M72 48h22v22H72z" /></g>,
    <g key="5">{[0, 1, 2, 3, 4].map((k) => <path key={k} d={`M80 ${85 - k * 11}l40-12-40-12-40 12z`} className="blink" style={{ animationDelay: `${k * 0.25}s` }} />)}</g>,
    <g key="6"><path d="M35 40h90v40h-28l-9-12H72l-9 12H35z" /><circle cx="57" cy="58" r="9" className="blink" /><circle cx="103" cy="58" r="9" className="blink" /><g className="spin"><ellipse cx="80" cy="60" rx="66" ry="24" strokeDasharray="6 8" /></g></g>,
    <g key="7">{nodes.map(([x, y], k) => <circle key={k} cx={x} cy={y} r="6" />)}<path d="M26 30 69 20M26 30l43 25M26 80l43-25M26 80l43 10M81 20l48 35M81 55h48M81 90l48-35" className="flow" /></g>,
  ];
  return <svg viewBox="0 0 160 120" fill="none" stroke="currentColor" strokeWidth="1.3" className={className} aria-hidden="true">{scenes[i % 8]}</svg>;
}
