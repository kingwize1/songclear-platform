import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Building2,
  Check,
  ChevronDown,
  ChevronUp,
  Database,
  Disc3,
  Layers,
  Mic2,
  Radio,
  ShieldCheck,
  Sparkles,
  Waves,
} from 'lucide-react';
import {
  FOUR_AGENCY_TRACKS,
  MARQUEE_CHANNELS,
  PIPELINE_STAGES,
  PRICING_TIERS,
  RECENT_DETECTIONS,
  SEVENTEEN_AGENCIES,
  TEN_IMT_BLOCKS,
  TESTIMONIALS,
} from './data/songclearData';
import { MatrixRainCanvas } from './components/MatrixRainCanvas';
import { LiveOrchestratorFeed } from './components/LiveOrchestratorFeed';
import { InteractiveAuditTerminal } from './components/InteractiveAuditTerminal';
import { RoyaltyLeakageCalculator } from './components/RoyaltyLeakageCalculator';
import { OpenFunnelWorkspace, loadSubmissions, StoredSubmission } from './components/OpenFunnelWorkspace';
import { KnowledgeBaseModal } from './components/KnowledgeBaseModal';

type ViewMode = 'landing' | 'artist-funnel' | 'label-funnel';

export function App() {
  const [view, setView] = useState<ViewMode>('landing');
  const [planHint, setPlanHint] = useState<string | undefined>(undefined);
  const [showAllAgencies, setShowAllAgencies] = useState(false);
  const [showTenBlocks, setShowTenBlocks] = useState(false);
  const [kbOpen, setKbOpen] = useState(false);
  const [kbTab, setKbTab] = useState<'kb' | 'matrix' | 'vault'>('kb');
  const [submissions, setSubmissions] = useState<StoredSubmission[]>(() => loadSubmissions());

  const openArtistFunnel = (hint?: string) => {
    setPlanHint(hint);
    setView('artist-funnel');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openLabelFunnel = (hint?: string) => {
    setPlanHint(hint);
    setView('label-funnel');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openKb = (tab: 'kb' | 'matrix' | 'vault' = 'kb') => {
    setSubmissions(loadSubmissions());
    setKbTab(tab);
    setKbOpen(true);
  };

  if (view === 'artist-funnel' || view === 'label-funnel') {
    return (
      <OpenFunnelWorkspace
        track={view === 'artist-funnel' ? 'artist' : 'label'}
        initialPlanHint={planHint}
        onBack={() => {
          setView('landing');
          setSubmissions(loadSubmissions());
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onSwitchTrack={(next) => {
          setPlanHint(undefined);
          setView(next === 'artist' ? 'artist-funnel' : 'label-funnel');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onSubmissionSaved={() => setSubmissions(loadSubmissions())}
      />
    );
  }

  const artistTiers = PRICING_TIERS.filter((t) => t.track === 'artist');
  const subLabelTiers = PRICING_TIERS.filter((t) => t.track === 'sublabel');

  return (
    <div className="min-h-screen bg-[#08090C] text-white">
      {/* ===================================================================
          STICKY TOP NAVIGATION (Forge-style Obsidian Translucent Glass)
      =================================================================== */}
      <header className="sticky top-0 z-40 border-b border-white/[0.07] bg-[#08090C]/85 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
          <a href="#" className="flex items-center gap-3">
            {/* Custom Song Clear Soundwave Vinyl Emblem */}
            <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#121620] shadow-inner">
              <svg viewBox="0 0 28 28" className="h-5 w-5" fill="none" aria-hidden="true">
                <path d="M4 14h4l2.5-7 3.5 14 2.8-9 2.2 5 2-3h3" stroke="#2EE6A6" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="22.5" cy="14" r="2" fill="#FF2E5B" />
              </svg>
            </span>
            <div className="flex items-baseline gap-2">
              <span className="font-impact text-2xl tracking-wide text-white">SONG CLEAR</span>
              <span className="hidden font-mono text-[10px] tracking-[0.16em] text-slate-500 sm:inline">
                / BY COACH G &amp; CO
              </span>
            </div>
          </a>

          <nav className="hidden items-center gap-7 text-xs font-medium text-slate-300 lg:flex">
            <a href="#agencies" className="transition hover:text-white">
              17 Agencies
            </a>
            <a href="#audit-shell" className="transition hover:text-white">
              Live Audit
            </a>
            <a href="#pipeline" className="transition hover:text-white">
              Pipeline
            </a>
            <a href="#outcomes" className="transition hover:text-white">
              Outcomes
            </a>
            <a href="#pricing" className="transition hover:text-white">
              Pricing &amp; Splits
            </a>
            <button
              type="button"
              onClick={() => openKb('kb')}
              className="transition hover:text-white"
            >
              Knowledge Base
            </button>
          </nav>

          <div className="flex items-center gap-2.5">
            {submissions.length > 0 && (
              <button
                type="button"
                onClick={() => openKb('vault')}
                className="hidden items-center gap-1.5 rounded-full border border-[#2EE6A6]/35 bg-[#2EE6A6]/10 px-3 py-1.5 font-mono text-[11px] font-semibold text-[#2EE6A6] transition hover:bg-[#2EE6A6]/20 sm:inline-flex"
              >
                <Database className="h-3.5 w-3.5" />
                Vault ({submissions.length})
              </button>
            )}
            <button
              type="button"
              onClick={() => openArtistFunnel()}
              className="rounded-full bg-[#FF2E5B] px-5 py-2 text-xs font-bold text-white shadow-crimson-glow transition hover:brightness-110"
            >
              Start Intake — 17 Agencies
            </button>
          </div>
        </div>
      </header>

      {/* ===================================================================
          HERO SECTION (Forge-inspired Monumental Display + Matrix + Live Feed
          + BIG DUAL ENTRY POINT BUTTONS FOR ARTIST VS LABEL)
      =================================================================== */}
      <section className="relative overflow-hidden bg-architect-grid pb-14 pt-8 md:pb-16 md:pt-10">
        <MatrixRainCanvas />

        {/* Subtle radial edge glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-32 top-10 h-[420px] w-[420px] rounded-full bg-[#2EE6A6]/[0.07] blur-[120px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-40 h-[380px] w-[380px] rounded-full bg-[#FF2E5B]/[0.08] blur-[130px]"
        />

        {/* Right vertical rail indicator (Forge signature detail) */}
        <div className="pointer-events-none fixed right-3 top-1/2 z-20 hidden -translate-y-1/2 font-mono text-[10px] tracking-[0.28em] text-slate-600 xl:block">
          <span className="writing-vertical">SCROLL · CLEAR ↓</span>
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
          {/* Eyebrow Status Pill */}
          <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-white/10 bg-[#10131A]/90 px-3.5 py-1.5 font-mono text-[11px] tracking-[0.14em] text-slate-300 backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-[#2EE6A6] shadow-[0_0_8px_#2EE6A6]" />
            <span className="text-[#2EE6A6]">VFOX ISLAND TRUST DIGITAL MEDIA GROUP</span>
            <span className="text-slate-600">·</span>
            <span>17-AGENCY BLANKET SUITE</span>
            <span className="text-slate-600">·</span>
            <span>IMT PRE-CHECK</span>
          </div>

          <div className="mt-5 grid items-center gap-8 lg:grid-cols-12">
            {/* Hero Left Column */}
            <div className="lg:col-span-8">
              <h1 className="font-impact text-[3.8rem] sm:text-[5rem] md:text-[6rem] lg:text-[6.4rem] text-white">
                CLEAR EVERY SONG.
                <br />
                <span className="text-forge-gradient">CAPTURE EVERY</span>
                <br />
                ROYALTY.
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                <strong className="text-white">Song Clear</strong> by Coach G &amp; Co is the enterprise music-rights
                clearinghouse for artists, producers, songwriters, and independent labels. One{' '}
                <span className="font-mono text-[#2EE6A6]">10-Block IMT</span> intake registers your music across all{' '}
                <strong className="text-white">17 global rights agencies</strong>, automates compliance &amp;
                sanctuary reporting, and recovers every dollar trapped in the royalty black box. Exact agency portals
                unlock exclusively inside active memberships.
              </p>

              {/* TWO BIG ENTRY POINT BUTTONS (PRIMARY FUNNEL ROUTER) */}
              <div className="mt-9">
                <div className="mb-3 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-slate-400">
                  <Sparkles className="h-3.5 w-3.5 text-[#B8FF4B]" />
                  CHOOSE YOUR SMART FUNNEL ENTRY POINT (POWERED BY OPENFUNNEL)
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  {/* BIG BUTTON 1: INDEPENDENT ARTIST */}
                  <button
                    type="button"
                    onClick={() => openArtistFunnel()}
                    className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border-2 border-[#FF2E5B]/75 bg-gradient-to-br from-[#FF2E5B]/20 via-[#141019] to-[#0D0F16] p-6 text-left shadow-crimson-glow transition duration-200 hover:-translate-y-1 hover:border-[#FF2E5B] hover:from-[#FF2E5B]/30"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FF2E5B] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-white">
                          <Mic2 className="h-3 w-3" />
                          OPTION 01 · ARTIST TRACK
                        </span>
                        <span className="font-mono text-[11px] font-bold text-[#B8FF4B]">From $9.95/mo</span>
                      </div>

                      <div className="mt-4 font-impact text-3xl sm:text-4xl text-white">
                        INDEPENDENT ARTIST
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-slate-300">
                        Sign under <strong className="text-white">VFOX Island Trust Digital Media Group</strong>. Get{' '}
                        <strong className="text-white">free distribution</strong>, full 17-agency rights setup &amp;
                        lost royalty recovery. <span className="text-[#2EE6A6]">60/40 ($9.95/mo or $99/yr)</span> or{' '}
                        <span className="text-[#B8FF4B]">80/20 ($49/mo)</span> · 1-yr buyout option.
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-sm font-bold text-white">
                      <span>Launch 10-Block Artist Funnel</span>
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FF2E5B] text-white transition group-hover:translate-x-1">
                        <ArrowRight className="h-4 w-4" />
                      </span>
                    </div>
                  </button>

                  {/* BIG BUTTON 2: INDEPENDENT MUSIC LABEL */}
                  <button
                    type="button"
                    onClick={() => openLabelFunnel()}
                    className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border-2 border-[#2EE6A6]/70 bg-gradient-to-br from-[#2EE6A6]/18 via-[#0D1716] to-[#0D0F16] p-6 text-left shadow-mint-glow transition duration-200 hover:-translate-y-1 hover:border-[#2EE6A6] hover:from-[#2EE6A6]/28"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#2EE6A6] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#05140E]">
                          <Building2 className="h-3 w-3" />
                          OPTION 02 · LABEL TRACK
                        </span>
                        <span className="font-mono text-[11px] font-bold text-[#2EE6A6]">Up to 100% Split</span>
                      </div>

                      <div className="mt-4 font-impact text-3xl sm:text-4xl text-white">
                        INDEPENDENT MUSIC LABEL
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-slate-300">
                        Audit your 17-agency black-box losses &amp; license our proprietary{' '}
                        <strong className="text-white">Sub-Label / White-Label</strong> workflows. Keep{' '}
                        <span className="text-white">90% ($2,500/yr)</span>,{' '}
                        <span className="text-[#B8FF4B]">95% ($4,000/yr)</span>, or{' '}
                        <span className="text-[#2EE6A6]">100% ($5,000/yr)</span>.
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-sm font-bold text-white">
                      <span>Launch White-Label Audit Funnel</span>
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#2EE6A6] text-[#05140E] transition group-hover:translate-x-1">
                        <ArrowRight className="h-4 w-4" />
                      </span>
                    </div>
                  </button>
                </div>
              </div>

              {/* Hero KPI Strip (Forge-style) */}
              <div className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-5 border-t border-white/[0.08] pt-7">
                <div>
                  <div className="font-impact text-4xl text-white">17/17</div>
                  <div className="mt-0.5 font-mono text-[10px] tracking-[0.16em] text-slate-500">
                    AGENCIES ROUTED
                  </div>
                </div>
                <div>
                  <div className="font-impact text-4xl text-white">$4.2M+</div>
                  <div className="mt-0.5 font-mono text-[10px] tracking-[0.16em] text-slate-500">
                    ROYALTIES RECOVERED
                  </div>
                </div>
                <div>
                  <div className="font-impact text-4xl text-white">42M+</div>
                  <div className="mt-0.5 font-mono text-[10px] tracking-[0.16em] text-slate-500">
                    WORKS INDEXED
                  </div>
                </div>
                <div>
                  <div className="font-impact text-4xl text-white">99.2%</div>
                  <div className="mt-0.5 font-mono text-[10px] tracking-[0.16em] text-slate-500">
                    MATCH ACCURACY
                  </div>
                </div>
              </div>
            </div>

            {/* Hero Right Column: Live Orchestrator Feed */}
            <div className="flex justify-start lg:col-span-4 lg:justify-end">
              <LiveOrchestratorFeed />
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================
          SCROLLING 17-AGENCY MARQUEE TICKER (Forge-style logo strip)
      =================================================================== */}
      <div className="overflow-hidden border-y border-white/[0.07] bg-[#0B0D12] py-4">
        <div className="flex items-center">
          <div className="z-10 shrink-0 border-r border-white/10 bg-[#0B0D12] px-5 font-mono text-[10px] tracking-[0.2em] text-slate-500 sm:px-8">
            17-AGENCY SUITE
          </div>
          <div className="relative flex-1 overflow-hidden">
            <div className="animate-marquee items-center gap-10 pl-8 font-mono text-xs tracking-[0.14em] text-slate-400">
              {[...MARQUEE_CHANNELS, ...MARQUEE_CHANNELS].map((channel, idx) => (
                <span key={`${channel}-${idx}`} className="flex items-center gap-2.5 whitespace-nowrap">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#2EE6A6]/70" />
                  <span className="font-semibold text-slate-200">{channel}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ===================================================================
          SECTION 2: "SEVENTEEN AGENCIES. ONE STANDARD." (Forge 4-Card Showcase)
          + Expandable Full 17-Agency Source & 10-Block IMT Blueprint
      =================================================================== */}
      <section id="agencies" className="py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="font-impact text-5xl sm:text-6xl md:text-7xl text-white">
                SEVENTEEN AGENCIES.
                <br />
                <span className="text-forge-gradient">ONE STANDARD.</span>
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-base leading-relaxed text-slate-400">
                Every release ends the same way: court-admissible USCO Form SR/PA provenance, verified ISRC/ISWC/IPI
                identifiers, and a single-pass 10-Block IMT submission mapped across all 17 royalty organizations. Bring
                the music — we handle the rigour.
              </p>
            </div>
          </div>

          {/* 4 Glowing Track Cards (Directly inspired by Forge Academy's 4-track cards) */}
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {FOUR_AGENCY_TRACKS.map((card) => (
              <div
                key={card.code}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#10131A] p-6 transition duration-300 hover:-translate-y-1 hover:border-white/20"
              >
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full opacity-0 blur-3xl transition duration-300 group-hover:opacity-100 ${
                    card.accent === 'crimson'
                      ? 'bg-[#FF2E5B]/25'
                      : card.accent === 'cobalt'
                        ? 'bg-[#3B6BFF]/25'
                        : 'bg-[#2EE6A6]/25'
                  }`}
                />
                <div>
                  <div className="font-mono text-[10px] tracking-[0.18em] text-slate-500">{card.code}</div>
                  <div
                    className={`mt-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border ${
                      card.accent === 'crimson'
                        ? 'border-[#FF2E5B]/30 bg-[#FF2E5B]/10 text-[#FF5E6C]'
                        : card.accent === 'cobalt'
                          ? 'border-[#3B6BFF]/30 bg-[#3B6BFF]/10 text-[#60A5FA]'
                          : 'border-[#2EE6A6]/30 bg-[#2EE6A6]/10 text-[#2EE6A6]'
                    }`}
                  >
                    {card.accent === 'crimson' ? (
                      <Waves className="h-5 w-5" />
                    ) : card.accent === 'cobalt' ? (
                      <Radio className="h-5 w-5" />
                    ) : (
                      <Layers className="h-5 w-5" />
                    )}
                  </div>

                  <h3 className="mt-5 font-impact text-3xl text-white">{card.title}</h3>
                  <p className="mt-3 text-xs leading-relaxed text-slate-400">{card.description}</p>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {card.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-white/[0.07] bg-white/[0.04] px-2.5 py-1 font-mono text-[10.5px] text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-7 flex items-center justify-between border-t border-white/[0.07] pt-4 font-mono text-[10px] text-slate-500">
                  <span>{card.weight}</span>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4].map((n) => (
                      <span
                        key={n}
                        className={`h-1 w-4 rounded-full ${
                          n <= card.bars
                            ? card.accent === 'crimson'
                              ? 'bg-[#FF2E5B]'
                              : card.accent === 'cobalt'
                                ? 'bg-[#3B6BFF]'
                                : 'bg-[#2EE6A6]'
                            : 'bg-white/10'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Interactive Expanders: All 17 Agencies Source Breakdown & 10-Block IMT Checklist */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setShowAllAgencies((v) => !v)}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#121620] px-5 py-2.5 font-mono text-xs text-white transition hover:border-[#2EE6A6]/60"
            >
              {showAllAgencies ? <ChevronUp className="h-4 w-4 text-[#2EE6A6]" /> : <ChevronDown className="h-4 w-4 text-[#2EE6A6]" />}
              {showAllAgencies ? 'Hide All 17 Member Royalty Channels' : 'Inspect All 17 Member Royalty Channels (Unlocked In Membership)'}
            </button>
            <button
              type="button"
              onClick={() => setShowTenBlocks((v) => !v)}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#121620] px-5 py-2.5 font-mono text-xs text-white transition hover:border-[#FF2E5B]/60"
            >
              {showTenBlocks ? <ChevronUp className="h-4 w-4 text-[#FF5E6C]" /> : <ChevronDown className="h-4 w-4 text-[#FF5E6C]" />}
              {showTenBlocks ? 'Hide 10-Block IMT Questionnaire' : 'Preview All 10 IMT Questionnaire Blocks'}
            </button>
            <button
              type="button"
              onClick={() => openKb('matrix')}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2.5 font-mono text-xs text-slate-400 transition hover:border-white/25 hover:text-white"
            >
              <BookOpen className="h-3.5 w-3.5" />
              Open Full 15-Req Weighted Audit Matrix
            </button>
          </div>

          {showAllAgencies && (
            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {SEVENTEEN_AGENCIES.map((ag, i) => (
                <div
                  key={ag.id}
                  className="rounded-xl border border-white/10 bg-[#0E1118] p-4 transition hover:border-white/20"
                >
                  <div className="flex items-center justify-between font-mono text-[10px]">
                    <span className="text-[#2EE6A6]">AGENCY #{String(i + 1).padStart(2, '0')}</span>
                    <span className="text-slate-500">{ag.category}</span>
                  </div>
                  <div className="mt-1 text-sm font-bold text-white">{ag.name}</div>
                  <div className="mt-0.5 font-mono text-[11px] text-[#B8FF4B]">{ag.royaltyType}</div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400">{ag.description}</p>
                  <div className="mt-3 rounded-lg border border-[#FF2E5B]/20 bg-[#FF2E5B]/[0.06] px-2.5 py-1.5 text-[11px] text-[#FF8C96]">
                    <strong>Unregistered Risk:</strong> {ag.unregisteredLoss}
                  </div>
                </div>
              ))}
            </div>
          )}

          {showTenBlocks && (
            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {TEN_IMT_BLOCKS.map((blk) => (
                <div key={blk.blockNumber} className="rounded-xl border border-white/10 bg-[#0E1118] p-4">
                  <div className="font-mono text-[10px] font-bold text-[#FF5E6C]">
                    BLOCK {String(blk.blockNumber).padStart(2, '0')}
                  </div>
                  <div className="mt-1 text-xs font-bold text-white">{blk.title}</div>
                  <div className="mt-1 font-mono text-[9.5px] text-[#2EE6A6]">{blk.weightLabel}</div>
                  <ul className="mt-2.5 space-y-1 text-[11px] text-slate-400">
                    {blk.items.map((it) => (
                      <li key={it.id} className="leading-snug">
                        <span className="font-mono text-slate-500">{it.id}</span> {it.label}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ===================================================================
          SECTION 3: INTERACTIVE LIVE AUDIT SHELL (Forge Terminal Homage)
      =================================================================== */}
      <InteractiveAuditTerminal
        onLaunchArtist={() => openArtistFunnel()}
        onLaunchLabel={() => openLabelFunnel()}
      />

      {/* ===================================================================
          SECTION 4: "FIVE STAGES. ZERO LEAKAGE." (Forge 4-Heats Timeline)
          + Live Detection Marquee Ticker (Preserved from songclear.kimi.page)
      =================================================================== */}
      <section id="pipeline" className="border-t border-white/[0.06] py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="font-impact text-5xl sm:text-6xl md:text-7xl text-white">
                FIVE STAGES,
                <br />
                <span className="text-forge-gradient">ZERO LEAKAGE.</span>
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-base leading-relaxed text-slate-400">
                From the first studio stem or Sunday sanctuary chord to Stripe Connect disbursement. Every detection,
                agency claim, and basis-point split is enforced on an immutable integer-cents ledger (
                <code className="font-mono text-xs text-[#2EE6A6]">gross = fee + net</code>).
              </p>
            </div>
          </div>

          {/* Horizontal color-graded divider bar (Forge signature detail) */}
          <div className="mt-12 h-[2px] w-full rounded-full bg-gradient-to-r from-[#2EE6A6] via-[#E3D84B] to-[#FF2E5B]" />

          <div className="mt-8 grid gap-8 md:grid-cols-5">
            {PIPELINE_STAGES.map((stage, idx) => (
              <div
                key={stage.name}
                className={`${idx > 0 ? 'md:border-l md:border-white/[0.07] md:pl-6' : ''}`}
              >
                <div className="font-mono text-[11px] tracking-[0.16em]" style={{ color: stage.color }}>
                  {stage.step}
                </div>
                <h3 className="mt-2 font-impact text-3xl text-white">{stage.name}</h3>
                <ul className="mt-4 space-y-2.5 text-xs leading-relaxed text-slate-400">
                  {stage.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2">
                      <span className="font-mono text-slate-500">→</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Live Song Clear Global Detections Strip (Preserved from songclear.kimi.page) */}
          <div className="mt-14 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0D1017] p-4">
            <div className="mb-3 flex items-center justify-between px-2 font-mono text-[10px] tracking-[0.16em] text-slate-400">
              <span className="flex items-center gap-2">
                <Disc3 className="h-3.5 w-3.5 animate-spin text-[#2EE6A6]" style={{ animationDuration: '6s' }} />
                LIVE GLOBAL RIGHTS INDEX · ILLUSTRATIVE DETECTIONS &amp; CLAIMS
              </span>
              <span className="text-slate-500">ISRC · ISWC · IPI · SRCO · 17 MEMBER PORTALS</span>
            </div>
            <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
              {RECENT_DETECTIONS.slice(0, 4).map((det) => (
                <div
                  key={det.code}
                  className="rounded-xl border border-white/[0.06] bg-white/[0.025] p-3"
                >
                  <div className="flex items-center justify-between font-mono text-[10px]">
                    <span className="text-[#2EE6A6]">{det.match} MATCH</span>
                    <span className="font-bold text-white">{det.delta}</span>
                  </div>
                  <div className="mt-1 truncate text-xs font-bold text-white">{det.title}</div>
                  <div className="truncate text-[11px] text-slate-400">{det.artist}</div>
                  <div className="mt-2 flex items-center justify-between border-t border-white/[0.06] pt-2 font-mono text-[10px] text-slate-500">
                    <span>{det.code}</span>
                    <span className="text-[#B8FF4B]">{det.agency}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================
          SECTION 5: "THE NUMBERS COMPILE." (Forge Stats + Testimonials +
          Interactive Royalty Leakage Estimator)
      =================================================================== */}
      <section id="outcomes" className="border-t border-white/[0.06] py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="font-impact text-5xl sm:text-6xl md:text-7xl text-white">
                THE NUMBERS
                <br />
                <span className="text-forge-gradient">COMPILE.</span>
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-base leading-relaxed text-slate-400">
                Trusted from the church production booth to the independent label boardroom. Built on basis-point split
                precision, 42 million indexed works, and zero guesswork.
              </p>
            </div>
          </div>

          {/* 4-Column Monolithic Stat Bar (Forge signature) */}
          <div className="mt-12 grid divide-y divide-white/[0.07] overflow-hidden rounded-2xl border border-white/10 bg-[#0E1118] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            <div className="p-7">
              <div className="font-impact text-5xl sm:text-6xl text-white">
                $4.2M<span className="text-[#FF2E5B]">+</span>
              </div>
              <div className="mt-2 text-xs text-slate-400">Royalties recovered for rightsholders</div>
            </div>
            <div className="p-7">
              <div className="font-impact text-5xl sm:text-6xl text-white">134,100</div>
              <div className="mt-2 text-xs text-slate-400">Addressable North American church &amp; worship venues</div>
            </div>
            <div className="p-7">
              <div className="font-impact text-5xl sm:text-6xl text-white">
                99.2<span className="text-[#2EE6A6]">%</span>
              </div>
              <div className="mt-2 text-xs text-slate-400">Rights index match accuracy after review</div>
            </div>
            <div className="p-7">
              <div className="font-impact text-5xl sm:text-6xl text-white">
                17<span className="text-[#FF2E5B]">/17</span>
              </div>
              <div className="mt-2 text-xs text-slate-400">Agencies unified in one 10-Block IMT intake</div>
            </div>
          </div>

          {/* 3 Testimonial Cards (Preserved verbatim from songclear.kimi.page) */}
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.name}
                className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#10131A] p-6"
              >
                <p className="text-sm leading-relaxed text-slate-200">{t.quote}</p>
                <div className="mt-6 flex items-center gap-3">
                  <span
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-mono text-xs font-bold text-[#08090C]"
                    style={{ backgroundColor: t.color }}
                  >
                    {t.initials}
                  </span>
                  <div>
                    <div className="text-xs font-bold text-white">{t.name}</div>
                    <div className="font-mono text-[10px] tracking-wider text-slate-500">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Interactive Royalty Leakage Estimator */}
          <RoyaltyLeakageCalculator
            onLaunchArtist={() => openArtistFunnel()}
            onLaunchLabel={() => openLabelFunnel()}
          />
        </div>
      </section>

      {/* ===================================================================
          SECTION 6: "KEEP WHAT YOU EARN." (Organic Pricing & Royalty Splits
          for Artists, Producers, Songwriters & Independent Sub-Labels)
      =================================================================== */}
      <section id="pricing" className="border-t border-white/[0.06] py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="mb-3 font-mono text-xs tracking-[0.2em] text-[#2EE6A6]">
                TRANSPARENT ROYALTY ARCHITECTURE · VFOX ISLAND TRUST
              </div>
              <h2 className="font-impact text-5xl sm:text-6xl md:text-7xl text-white">
                KEEP WHAT
                <br />
                <span className="text-forge-gradient">YOU EARN.</span>
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-base leading-relaxed text-slate-400">
                Start as an independent artist, producer, or songwriter under{' '}
                <strong className="text-white">VFOX Island Trust Digital Media Group</strong> for under $10/month — or
                license the entire proprietary 17-agency system as a Sub-Label keeping up to{' '}
                <strong className="text-[#2EE6A6]">100% of all royalties</strong>.
              </p>
            </div>
          </div>

          {/* TRACK 1: INDEPENDENT ARTISTS, PRODUCERS & SONGWRITERS */}
          <div className="mt-14">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.18em] text-[#FF5E6C]">
                <Mic2 className="h-4 w-4" />
                TRACK 01 · INDEPENDENT ARTISTS, PRODUCERS &amp; SONGWRITERS (VFOX LABEL AGREEMENT)
              </div>
              <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-slate-400">
                Includes Free Distribution · Full 17-Agency Setup · 1-Yr Optional Buyout (3× Sub)
              </span>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              {artistTiers.map((tier) => (
                <div
                  key={tier.id}
                  className={`relative flex flex-col justify-between rounded-2xl border p-7 transition ${
                    tier.highlight
                      ? 'border-[#FF2E5B]/60 bg-gradient-to-b from-[#FF2E5B]/[0.12] via-[#121018] to-[#0E1118] shadow-crimson-glow'
                      : 'border-white/10 bg-[#10131A]'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="font-impact text-2xl text-white">{tier.name}</div>
                        <div className="text-xs text-slate-400">{tier.subtitle}</div>
                      </div>
                      {tier.badge && (
                        <span className="rounded-full bg-[#FF2E5B] px-3 py-1 font-mono text-[10px] font-bold tracking-wider text-white">
                          {tier.badge}
                        </span>
                      )}
                    </div>

                    <div className="mt-6 flex flex-wrap items-baseline gap-3">
                      <span className="font-impact text-6xl text-white">{tier.pricePrimary}</span>
                      <span className="font-mono text-xs text-slate-400">{tier.billingNote}</span>
                    </div>
                    {tier.priceSecondary && (
                      <div className="mt-1 font-mono text-xs font-semibold text-[#B8FF4B]">{tier.priceSecondary}</div>
                    )}

                    {/* Royalty Split Bar */}
                    <div className="mt-5 rounded-xl border border-white/10 bg-black/30 p-3.5">
                      <div className="flex items-center justify-between font-mono text-xs">
                        <span className="font-bold text-[#2EE6A6]">{tier.splitLabel}</span>
                        <span className="text-slate-400">All Uploaded Projects</span>
                      </div>
                      <div className="mt-2.5 flex h-2 overflow-hidden rounded-full bg-white/10">
                        <div className="bg-[#2EE6A6]" style={{ width: `${tier.artistPercent}%` }} />
                        <div className="bg-[#FF2E5B]" style={{ width: `${tier.labelPercent}%` }} />
                      </div>
                      {tier.buyoutNote && (
                        <p className="mt-2.5 text-[11px] leading-relaxed text-slate-400">{tier.buyoutNote}</p>
                      )}
                    </div>

                    <ul className="mt-6 space-y-2.5 text-xs text-slate-300">
                      {tier.features.map((f) => (
                        <li key={f} className="flex items-start gap-2.5">
                          <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border border-[#2EE6A6]/40 bg-[#2EE6A6]/10 text-[#2EE6A6]">
                            <Check className="h-3 w-3" />
                          </span>
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => openArtistFunnel(`${tier.name} — ${tier.pricePrimary} (${tier.splitLabel})`)}
                    className={`mt-8 flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-sm font-bold transition ${
                      tier.highlight
                        ? 'bg-[#FF2E5B] text-white shadow-crimson-glow hover:brightness-110'
                        : 'border border-white/15 bg-white/[0.06] text-white hover:bg-white/[0.12]'
                    }`}
                  >
                    {tier.ctaLabel}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* TRACK 2: INDEPENDENT MUSIC LABELS & SUB-LABEL WHITE-LABEL (ANNUAL OPTIONS ONLY) */}
          <div className="mt-16">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.18em] text-[#2EE6A6]">
                <Building2 className="h-4 w-4" />
                TRACK 02 · SUB-LABEL &amp; WHITE-LABEL PROPRIETARY SYSTEMS (ANNUAL OPTIONS ONLY)
              </div>
              <span className="rounded-full border border-[#2EE6A6]/30 bg-[#2EE6A6]/10 px-3 py-1 font-mono text-[11px] text-[#2EE6A6]">
                90/10 ($2,500/yr) · 95/5 ($4,000/yr) · 100% ($5,000/yr)
              </span>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
              {subLabelTiers.map((tier) => (
                <div
                  key={tier.id}
                  className={`relative flex flex-col justify-between rounded-2xl border p-7 transition ${
                    tier.highlight
                      ? 'border-[#2EE6A6]/65 bg-gradient-to-b from-[#2EE6A6]/[0.12] via-[#0D1615] to-[#0E1118] shadow-mint-glow'
                      : 'border-white/10 bg-[#10131A]'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="font-impact text-2xl text-white">{tier.name}</div>
                        <div className="text-xs text-slate-400">{tier.subtitle}</div>
                      </div>
                      {tier.badge && (
                        <span className="rounded-full bg-[#2EE6A6] px-3 py-1 font-mono text-[10px] font-bold tracking-wider text-[#05140E]">
                          {tier.badge}
                        </span>
                      )}
                    </div>

                    <div className="mt-6 flex items-baseline gap-2">
                      <span className="font-impact text-5xl sm:text-6xl text-white">{tier.pricePrimary}</span>
                      <span className="font-mono text-xs text-slate-400">/year</span>
                    </div>
                    <div className="mt-1 font-mono text-[11px] text-slate-400">{tier.priceSecondary}</div>

                    {/* Royalty Split Bar */}
                    <div className="mt-5 rounded-xl border border-white/10 bg-black/30 p-3">
                      <div className="flex items-center justify-between font-mono text-[11px]">
                        <span className="font-bold text-[#2EE6A6]">{tier.splitLabel}</span>
                        <span className="text-slate-500">Annual Only</span>
                      </div>
                      <div className="mt-2 flex h-2 overflow-hidden rounded-full bg-white/10">
                        <div className="bg-[#2EE6A6]" style={{ width: `${tier.artistPercent}%` }} />
                        {tier.labelPercent > 0 && (
                          <div className="bg-[#FF2E5B]" style={{ width: `${tier.labelPercent}%` }} />
                        )}
                      </div>
                    </div>

                    <ul className="mt-6 space-y-2.5 text-xs text-slate-300">
                      {tier.features.map((f) => (
                        <li key={f} className="flex items-start gap-2.5">
                          <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border border-[#2EE6A6]/40 bg-[#2EE6A6]/10 text-[#2EE6A6]">
                            <Check className="h-3 w-3" />
                          </span>
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => openLabelFunnel(`${tier.name} — ${tier.pricePrimary}/yr (${tier.splitLabel})`)}
                    className={`mt-8 flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-sm font-bold transition ${
                      tier.highlight
                        ? 'bg-[#2EE6A6] text-[#05140E] shadow-mint-glow hover:brightness-110'
                        : 'border border-white/15 bg-white/[0.06] text-white hover:bg-white/[0.12]'
                    }`}
                  >
                    {tier.ctaLabel}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Honest By Design Callout (Preserved Core Brand Principle from songclear.kimi.page) */}
          <div className="mt-14 rounded-2xl border border-white/10 bg-[#0E1118] p-6 sm:p-8">
            <div className="grid items-center gap-6 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#2EE6A6]">
                  <ShieldCheck className="h-4 w-4" />
                  HONEST BY DESIGN · SECTION 110(3) &amp; ALLOWLISTING TRANSPARENCY
                </div>
                <h3 className="mt-2 font-impact text-3xl text-white">
                  WE TELL YOU WHAT&apos;S AUTOMATED TODAY — AND WHAT&apos;S PARTNERSHIP-DEPENDENT.
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  10-Block IMT intake, 17-agency registration orchestration, sanctuary compliance
                  reporting, and basis-point royalty recovery are fully operational. Automated UGC video allowlisting is
                  controlled by rights holders, not any third-party API — so we deploy it strictly through direct
                  publisher &amp; sub-label partnerships where enabled.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
                <button
                  type="button"
                  onClick={() => openKb('kb')}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-5 py-3 font-mono text-xs font-semibold text-white transition hover:border-[#2EE6A6]/60 hover:bg-white/10"
                >
                  <BookOpen className="h-4 w-4 text-[#2EE6A6]" />
                  Read Master Knowledge Base
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================
          FINAL HEROIC CTA BAND (Forge's "HELLO, WORLD." Centered Closer)
      =================================================================== */}
      <section className="relative overflow-hidden border-t border-white/[0.07] py-28 md:py-36">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[380px] w-[680px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF2E5B]/[0.09] blur-[140px]"
        />
        <div className="relative z-10 mx-auto max-w-4xl px-5 text-center sm:px-8">
          <div className="font-mono text-[11px] uppercase tracking-[0.26em] text-slate-400">
            VFOX ISLAND TRUST DIGITAL MEDIA GROUP · 17-AGENCY CLEARINGHOUSE
          </div>
          <h2 className="mt-5 font-impact text-6xl sm:text-8xl md:text-9xl text-white">
            CLEAR YOUR
            <br />
            <span className="text-forge-gradient">CATALOG.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-slate-400">
            Stop leaving 30–55% of your music royalties stranded in the global black box. Choose your path below to
            launch the interactive OpenFunnel smart intake in under five minutes.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <button
              type="button"
              onClick={() => openArtistFunnel()}
              className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#FF2E5B] px-8 py-4 text-sm font-bold text-white shadow-crimson-glow transition hover:-translate-y-0.5 hover:brightness-110 sm:w-auto"
            >
              <Mic2 className="h-4 w-4" />
              I Am an Independent Artist ($9.95/mo+)
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => openLabelFunnel()}
              className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#2EE6A6] px-8 py-4 text-sm font-bold text-[#05140E] shadow-mint-glow transition hover:-translate-y-0.5 hover:brightness-110 sm:w-auto"
            >
              <Building2 className="h-4 w-4" />
              I Run an Independent Label (White-Label)
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* ===================================================================
          ENTERPRISE FOOTER (Preserving Exact Brand & Compliance Attribution)
      =================================================================== */}
      <footer className="border-t border-white/[0.08] bg-[#06070A] py-14">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="flex items-center gap-2.5">
                <span className="font-impact text-3xl text-white">SONG CLEAR</span>
                <span className="font-mono text-[10px] tracking-[0.16em] text-slate-500">BY COACH G &amp; CO</span>
              </div>
              <p className="mt-3 max-w-sm text-xs leading-relaxed text-slate-400">
                Seamless Music Licensing, 17-Agency Blanket Registration &amp; Royalty Recovery for Global Streams.
                Built by CoachG &amp; Co LLC for VFOX Island Trust Digital Media Group / Innovation Labs &amp; Coach G
                Ai Radio Record Pool (Principal: George Wheeler Jr.).
              </p>
              <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#2EE6A6]/25 bg-[#2EE6A6]/[0.07] px-3 py-1 font-mono text-[10px] text-[#2EE6A6]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#2EE6A6]" />
                All 17 Orchestrator Systems Operational
              </div>
            </div>

            <div className="grid grid-cols-2 gap-8 text-xs sm:grid-cols-3 md:col-span-7">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500">FUNNELS</div>
                <ul className="mt-3 space-y-2 text-slate-400">
                  <li>
                    <button type="button" onClick={() => openArtistFunnel()} className="hover:text-white">
                      Independent Artist ($9.95/mo+)
                    </button>
                  </li>
                  <li>
                    <button type="button" onClick={() => openArtistFunnel('Pro Artist — $49/mo (80/20)')} className="hover:text-white">
                      Pro Artist 80/20 ($49/mo)
                    </button>
                  </li>
                  <li>
                    <button type="button" onClick={() => openLabelFunnel()} className="hover:text-white">
                      Independent Label Audit
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => openLabelFunnel('White-Label Sovereign — $5,000/yr (100%)')}
                      className="hover:text-white"
                    >
                      100% White-Label ($5,000/yr)
                    </button>
                  </li>
                </ul>
              </div>

              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500">PLATFORM</div>
                <ul className="mt-3 space-y-2 text-slate-400">
                  <li>
                    <a href="#agencies" className="hover:text-white">
                      17-Agency Suite
                    </a>
                  </li>
                  <li>
                    <a href="#audit-shell" className="hover:text-white">
                      Interactive Audit CLI
                    </a>
                  </li>
                  <li>
                    <a href="#pipeline" className="hover:text-white">
                      5-Stage Pipeline
                    </a>
                  </li>
                  <li>
                    <a href="#pricing" className="hover:text-white">
                      Pricing &amp; Splits
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500">COMPLIANCE</div>
                <ul className="mt-3 space-y-2 text-slate-400">
                  <li>
                    <button type="button" onClick={() => openKb('kb')} className="hover:text-white">
                      Master Knowledge Base
                    </button>
                  </li>
                  <li>
                    <button type="button" onClick={() => openKb('matrix')} className="hover:text-white">
                      15-Req IMT Audit Matrix
                    </button>
                  </li>
                  <li>
                    <button type="button" onClick={() => openKb('vault')} className="hover:text-white">
                      OpenFunnel Intake Vault
                    </button>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-10 border-t border-white/[0.07] pt-6 font-mono text-[10.5px] leading-relaxed text-slate-500">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span>© 2026 CoachG &amp; Co LLC · VFOX Island Trust Digital Media Group · Song Clear</span>
              <span>17 Proprietary Global Royalty Portals · Unlocked Exclusively Inside Active Memberships &amp; Sub-Label Licenses</span>
            </div>
            <p className="mt-2 text-slate-600">
              Stream allowlisting is partnership-dependent. Sample detections and illustrative demo metrics do not
              represent live third-party balances. &quot;SongClear&quot; mark subject to USPTO TESS clearance. Not legal
              advice.
            </p>
          </div>
        </div>
      </footer>

      {/* Master Knowledge Base & IMT Matrix Modal */}
      <KnowledgeBaseModal
        open={kbOpen}
        initialTab={kbTab}
        submissions={submissions}
        onClose={() => setKbOpen(false)}
      />
    </div>
  );
}

export default App;
