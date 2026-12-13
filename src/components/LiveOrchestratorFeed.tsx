import React, { useEffect, useState } from 'react';

interface FeedEntry {
  initials: string;
  color: string;
  textColor: string;
  label: string;
  delta: string;
}

const POOL: FeedEntry[] = [
  { initials: '04', color: '#2EE6A6', textColor: '#04140e', label: 'mech-pool: streaming match · US-VFX-26-0412', delta: '+$412' },
  { initials: '05', color: '#F59E0B', textColor: '#140c02', label: 'digital-radio: SRCO + LOD verified', delta: '+$1.2k' },
  { initials: '16', color: '#B8FF4B', textColor: '#0e1702', label: 'sanctuary: #7138219 church stream cleared', delta: '+$663' },
  { initials: '06', color: '#FF2E5B', textColor: '#ffffff', label: 'acr-vault: 24-bit WAV fingerprinted', delta: '17/17' },
  { initials: '07', color: '#3B6BFF', textColor: '#ffffff', label: 'ugc-video: fan claim → Stripe Connect', delta: '+$287' },
  { initials: '13', color: '#2EE6A6', textColor: '#04140e', label: 'b2b-retail: commercial venue rotation', delta: '+$196' },
  { initials: 'US', color: '#F59E0B', textColor: '#140c02', label: 'usco: Form SR/PA IMT provenance sealed', delta: '10/10' },
];

export const LiveOrchestratorFeed: React.FC = () => {
  const [offset, setOffset] = useState(0);
  const [count, setCount] = useState(1296);

  useEffect(() => {
    const id = setInterval(() => {
      setOffset((o) => (o + 1) % POOL.length);
      setCount((c) => c + Math.floor(Math.random() * 3) + 1);
    }, 3200);
    return () => clearInterval(id);
  }, []);

  const visible = [0, 1, 2, 3].map((i) => POOL[(offset + i) % POOL.length]);

  return (
    <div className="w-full max-w-[390px] rounded-2xl border border-white/10 bg-[#0D1016]/90 p-4 backdrop-blur-xl shadow-2xl">
      <div className="mb-3.5 flex items-center justify-between font-mono text-[10px] tracking-[0.16em] text-slate-400">
        <span className="flex items-center gap-2">
          <span className="inline-block h-2 w-2 rounded-full bg-[#2EE6A6] shadow-[0_0_10px_#2EE6A6]" />
          LIVE · AI ORCHESTRATOR
        </span>
        <span className="text-slate-500">17-AGENCY SYNC</span>
      </div>

      <div className="space-y-2.5">
        {visible.map((item, idx) => (
          <div
            key={`${item.label}-${idx}`}
            className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.06] bg-white/[0.025] px-3 py-2.5 transition-all"
          >
            <div className="flex min-w-0 items-center gap-2.5">
              <span
                className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-mono text-[10px] font-bold"
                style={{ backgroundColor: item.color, color: item.textColor }}
              >
                {item.initials}
              </span>
              <span className="truncate font-mono text-[11.5px] text-slate-200">{item.label}</span>
            </div>
            <span className="shrink-0 font-mono text-[11px] font-semibold text-[#2EE6A6]">{item.delta}</span>
          </div>
        ))}
      </div>

      <div className="mt-3.5 flex items-center justify-between border-t border-white/[0.07] pt-3 font-mono text-[11px]">
        <span className="text-slate-400">Claims cleared this cycle</span>
        <span className="font-bold text-white">{count.toLocaleString()}</span>
      </div>
    </div>
  );
};
