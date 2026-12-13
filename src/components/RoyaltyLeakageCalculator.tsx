import React, { useState } from 'react';
import { ArrowRight, Calculator, ShieldAlert } from 'lucide-react';

interface Props {
  onLaunchArtist: () => void;
  onLaunchLabel: () => void;
}

export const RoyaltyLeakageCalculator: React.FC<Props> = ({ onLaunchArtist, onLaunchLabel }) => {
  const [mode, setMode] = useState<'artist' | 'label'>('label');
  const [tracks, setTracks] = useState(40);
  const [monthlyStreams, setMonthlyStreams] = useState(250000);
  const [agenciesRegistered, setAgenciesRegistered] = useState(3);

  const missingCount = Math.max(0, 17 - agenciesRegistered);
  const missingRatio = missingCount / 17;

  // Conservative music-industry blended model across DSP mechanicals (MLC), SoundExchange digital radio,
  // YouTube/Meta UGC Content ID, B2B Retail (Mood Media/Soundtrack/Rockbot), and Church/Worship (CCLI/OneLicense).
  const annualStreams = monthlyStreams * 12;
  const baselineGrossRoyalty = annualStreams * 0.0042 + tracks * 185;
  const annualUnclaimedLoss = Math.round(baselineGrossRoyalty * (0.28 + missingRatio * 0.42));

  const basicArtistNet = Math.round(annualUnclaimedLoss * 0.6 - 99);
  const proArtistNet = Math.round(annualUnclaimedLoss * 0.8 - 588);
  const subLabel90Net = Math.round(annualUnclaimedLoss * 0.9 - 2500);
  const subLabel95Net = Math.round(annualUnclaimedLoss * 0.95 - 4000);
  const whiteLabel100Net = Math.round(annualUnclaimedLoss - 5000);

  return (
    <div className="mt-16 rounded-2xl border border-white/10 bg-[#0E1118] p-6 sm:p-8 shadow-2xl">
      <div className="flex flex-col gap-4 border-b border-white/[0.08] pb-6 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#FF5E6C]">
            <Calculator className="h-4 w-4" />
            17-AGENCY BLACK-BOX LEAKAGE ESTIMATOR
          </div>
          <h3 className="mt-2 font-impact text-3xl sm:text-4xl text-white">
            WHAT ARE UNREGISTERED AGENCIES COSTING YOUR CATALOG?
          </h3>
        </div>
        <div className="inline-flex rounded-full border border-white/10 bg-[#08090C] p-1">
          <button
            type="button"
            onClick={() => {
              setMode('artist');
              setTracks(12);
              setMonthlyStreams(35000);
              setAgenciesRegistered(2);
            }}
            className={`rounded-full px-4 py-1.5 font-mono text-xs transition ${
              mode === 'artist' ? 'bg-[#FF2E5B] text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            Independent Artist
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('label');
              setTracks(85);
              setMonthlyStreams(450000);
              setAgenciesRegistered(4);
            }}
            className={`rounded-full px-4 py-1.5 font-mono text-xs transition ${
              mode === 'label' ? 'bg-[#2EE6A6] text-[#05140E] font-semibold' : 'text-slate-400 hover:text-white'
            }`}
          >
            Independent Label
          </button>
        </div>
      </div>

      <div className="mt-7 grid gap-8 lg:grid-cols-12">
        {/* Sliders */}
        <div className="space-y-6 lg:col-span-6">
          <div>
            <div className="mb-2 flex justify-between font-mono text-xs">
              <span className="text-slate-400">ACTIVE TRACKS IN CATALOG</span>
              <span className="font-bold text-white">{tracks} tracks</span>
            </div>
            <input
              id="calc-tracks"
              name="catalog_tracks"
              aria-label="Active tracks in catalog"
              type="range"
              min={1}
              max={mode === 'artist' ? 100 : 500}
              value={tracks}
              onChange={(e) => setTracks(Number(e.target.value))}
              className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-white/10 accent-[#2EE6A6]"
            />
          </div>

          <div>
            <div className="mb-2 flex justify-between font-mono text-xs">
              <span className="text-slate-400">MONTHLY STREAMS / UGC / VENUE PLAYS</span>
              <span className="font-bold text-white">{monthlyStreams.toLocaleString()}/mo</span>
            </div>
            <input
              id="calc-streams"
              name="monthly_streams"
              aria-label="Monthly streams, UGC and venue plays"
              type="range"
              min={5000}
              max={mode === 'artist' ? 500000 : 3000000}
              step={5000}
              value={monthlyStreams}
              onChange={(e) => setMonthlyStreams(Number(e.target.value))}
              className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-white/10 accent-[#FF2E5B]"
            />
          </div>

          <div>
            <div className="mb-2 flex justify-between font-mono text-xs">
              <span className="text-slate-400">AGENCIES CURRENTLY REGISTERED (OF 17)</span>
              <span className="font-bold text-[#FF5E6C]">
                {agenciesRegistered} / 17 ({missingCount} missing)
              </span>
            </div>
            <input
              id="calc-agencies"
              name="agencies_registered"
              aria-label="Agencies currently registered out of 17"
              type="range"
              min={0}
              max={16}
              value={agenciesRegistered}
              onChange={(e) => setAgenciesRegistered(Number(e.target.value))}
              className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-white/10 accent-[#B8FF4B]"
            />
          </div>

          <div className="rounded-xl border border-[#FF2E5B]/25 bg-[#FF2E5B]/[0.07] p-4 text-xs leading-relaxed text-slate-300">
            <div className="mb-1 flex items-center gap-2 font-mono font-semibold text-[#FF5E6C]">
              <ShieldAlert className="h-4 w-4" />
              MISSING REVENUE POOLS DETECTED ({missingCount} AGENCIES)
            </div>
            Unmatched MLC mechanicals, SoundExchange SRCO &amp; Producer LOD shares, Audible Magic ACR UGC claims,
            Mood Media / Rockbot B2B commercial venues, and CCLI / One License church plays sit in black-box holds
            until all 17 portals receive matching USCO + ISRC/ISWC + IPI metadata.
          </div>
        </div>

        {/* Output Panel */}
        <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#080A0F] p-6 lg:col-span-6">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-400">
              ESTIMATED ANNUAL UNCLAIMED ROYALTY VALUE
            </div>
            <div className="mt-2 font-impact text-5xl sm:text-6xl text-forge-gradient">
              ${annualUnclaimedLoss.toLocaleString()}
              <span className="ml-2 font-mono text-sm font-normal text-slate-400">/year at risk</span>
            </div>

            {mode === 'artist' ? (
              <div className="mt-6 space-y-3">
                <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3">
                  <div>
                    <div className="font-mono text-xs text-slate-300">Artist Basic ($9.95/mo or $99/yr · 60/40)</div>
                    <div className="text-[11px] text-slate-500">Est. net recovered to Artist after VFOX 40% split</div>
                  </div>
                  <div className="font-mono text-lg font-bold text-[#2EE6A6]">
                    ${Math.max(0, basicArtistNet).toLocaleString()}/yr
                  </div>
                </div>
                <div className="flex items-center justify-between rounded-xl border border-[#FF2E5B]/40 bg-[#FF2E5B]/10 px-4 py-3">
                  <div>
                    <div className="font-mono text-xs font-semibold text-white">Pro Artist ($49/mo · 80/20 Split)</div>
                    <div className="text-[11px] text-slate-300">Est. net recovered to Artist after VFOX 20% split</div>
                  </div>
                  <div className="font-mono text-lg font-bold text-[#B8FF4B]">
                    ${Math.max(0, proArtistNet).toLocaleString()}/yr
                  </div>
                </div>
              </div>
            ) : (
              <div className="mt-6 space-y-2.5">
                <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5">
                  <span className="font-mono text-xs text-slate-300">Sub-Label 90/10 ($2,500/yr)</span>
                  <span className="font-mono text-sm font-bold text-white">
                    ${Math.max(0, subLabel90Net).toLocaleString()} net/yr
                  </span>
                </div>
                <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5">
                  <span className="font-mono text-xs text-slate-300">Sub-Label 95/5 ($4,000/yr)</span>
                  <span className="font-mono text-sm font-bold text-[#2EE6A6]">
                    ${Math.max(0, subLabel95Net).toLocaleString()} net/yr
                  </span>
                </div>
                <div className="flex items-center justify-between rounded-xl border border-[#2EE6A6]/40 bg-[#2EE6A6]/10 px-4 py-3">
                  <div>
                    <div className="font-mono text-xs font-bold text-white">White-Label Sovereign 100% ($5,000/yr)</div>
                    <div className="text-[11px] text-slate-300">Zero royalty split — your label keeps 100%</div>
                  </div>
                  <span className="font-mono text-lg font-bold text-[#2EE6A6]">
                    ${Math.max(0, whiteLabel100Net).toLocaleString()} net/yr
                  </span>
                </div>
              </div>
            )}
          </div>

          <div className="mt-6">
            <button
              type="button"
              onClick={mode === 'artist' ? onLaunchArtist : onLaunchLabel}
              className={`flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold transition ${
                mode === 'artist'
                  ? 'bg-[#FF2E5B] text-white shadow-crimson-glow hover:brightness-110'
                  : 'bg-[#2EE6A6] text-[#05140E] shadow-mint-glow hover:brightness-110'
              }`}
            >
              {mode === 'artist'
                ? 'Recover My Missing Royalties — Start Artist Funnel'
                : 'White-Label the 17-Agency Engine — Start Label Funnel'}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
