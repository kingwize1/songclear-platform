import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Download,
  FileCheck2,
  RotateCcw,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
// Real zero-dependency OpenFunnel engine (cloned from luispdoesai/openFunnel)
import { createFunnel } from '../openfunnel/index.js';
import '../openfunnel/styles.css';
import { ARTIST_FUNNEL_CONFIG } from '../funnels/artistFunnelConfig';
import { LABEL_FUNNEL_CONFIG } from '../funnels/labelFunnelConfig';
import { TEN_IMT_BLOCKS } from '../data/songclearData';

export interface StoredSubmission {
  id: string;
  track: 'artist' | 'label';
  funnelId: string;
  batchId: string;
  submittedAt: string;
  lead: Record<string, unknown>;
  answers: Record<string, unknown>;
}

const STORAGE_KEY = 'songclear_orchestrator_submissions_v2';

export function loadSubmissions(): StoredSubmission[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveSubmission(sub: StoredSubmission) {
  try {
    const existing = loadSubmissions().filter((s) => s.id !== sub.id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify([sub, ...existing].slice(0, 25)));
  } catch {
    /* ignore storage quota */
  }
}

interface Props {
  track: 'artist' | 'label';
  initialPlanHint?: string;
  onBack: () => void;
  onSwitchTrack: (next: 'artist' | 'label') => void;
  onSubmissionSaved?: () => void;
}

const ARTIST_STEP_TO_BLOCKS: Record<string, number[]> = {
  block_1_suite: [1],
  block_2_credits: [2],
  block_3_publishing: [3],
  block_4_5_label_tax: [4, 5],
  block_6_track: [6],
  block_7_8_usco_sync: [7, 8],
  block_9_10_deliverables: [9, 10],
  vfox_orchestrator_loader: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
  vfox_agreement_checkout: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
  artist_complete: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
};

export const OpenFunnelWorkspace: React.FC<Props> = ({
  track,
  initialPlanHint,
  onBack,
  onSwitchTrack,
  onSubmissionSaved,
}) => {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const [mountNonce, setMountNonce] = useState(0);
  const [activeStepId, setActiveStepId] = useState<string>('');
  const [completedSteps, setCompletedSteps] = useState<string[]>([]);
  const [latestPayload, setLatestPayload] = useState<StoredSubmission | null>(null);
  const [isComplete, setIsComplete] = useState(false);

  const config = track === 'artist' ? ARTIST_FUNNEL_CONFIG : LABEL_FUNNEL_CONFIG;

  useEffect(() => {
    const container = hostRef.current;
    if (!container) return;

    setIsComplete(false);
    setActiveStepId(config.steps[0]?.id || '');

    const batchId = `SC-${track === 'artist' ? 'VFX' : 'WLB'}-${Math.floor(100000 + Math.random() * 900000)}`;

    const ctrl = createFunnel(container, config as never, {
      localOnly: true,
      trackEvents: false,
      resume: false,
      hideBranding: false,
      onEvent: (evt: { type: string; stepId?: string }) => {
        if (evt.type === 'step_view' && evt.stepId) {
          setActiveStepId(evt.stepId);
          if (evt.stepId === 'artist_complete' || evt.stepId === 'label_complete') {
            setIsComplete(true);
          }
        }
        if (evt.type === 'step_complete' && evt.stepId) {
          setCompletedSteps((prev) => (prev.includes(evt.stepId!) ? prev : [...prev, evt.stepId!]));
        }
      },
      onLead: (payload: {
        funnelId: string;
        sessionId: string;
        stepId?: string;
        lead: Record<string, unknown>;
        answers: Record<string, unknown>;
      }) => {
        const record: StoredSubmission = {
          id: payload.sessionId || batchId,
          track,
          funnelId: payload.funnelId,
          batchId,
          submittedAt: new Date().toISOString(),
          lead: payload.lead,
          answers: payload.answers,
        };
        setLatestPayload(record);
        saveSubmission(record);
        onSubmissionSaved?.();
      },
    } as never);

    return () => {
      ctrl.destroy();
    };
  }, [track, mountNonce]);

  const handleRestart = () => {
    try {
      localStorage.removeItem(`of.state.${config.slug}`);
    } catch {
      /* ignore */
    }
    setCompletedSteps([]);
    setLatestPayload(null);
    setIsComplete(false);
    setMountNonce((n) => n + 1);
  };

  const handleDownloadDossier = () => {
    if (!latestPayload) return;
    const blob = new Blob([JSON.stringify(latestPayload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${latestPayload.batchId}-songclear-imt-dossier.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const activeBlocks = ARTIST_STEP_TO_BLOCKS[activeStepId] || [];
  const stepIndex = Math.max(
    0,
    config.steps.findIndex((s) => s.id === activeStepId),
  );
  const maxActiveBlock = activeBlocks.length ? Math.max(...activeBlocks) : 0;

  return (
    <div className="min-h-screen bg-[#08090C] text-white">
      {/* Sticky Workspace Header */}
      <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#08090C]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 font-mono text-xs text-slate-300 transition hover:border-white/25 hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Song Clear
            </button>
            <div className="hidden h-5 w-px bg-white/10 sm:block" />
            <div className="hidden items-center gap-2 font-mono text-xs sm:flex">
              <span
                className={`inline-block h-2 w-2 rounded-full ${
                  track === 'artist' ? 'bg-[#FF2E5B]' : 'bg-[#2EE6A6]'
                }`}
              />
              <span className="font-semibold text-white">
                {track === 'artist'
                  ? 'INDEPENDENT ARTIST · VFOX LABEL & 10-BLOCK IMT FUNNEL'
                  : 'INDEPENDENT LABEL · 17-AGENCY WHITE-LABEL AUDIT FUNNEL'}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onSwitchTrack(track === 'artist' ? 'label' : 'artist')}
              className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-[11px] text-slate-300 transition hover:border-white/25 hover:text-white"
            >
              Switch to {track === 'artist' ? 'Label Track' : 'Artist Track'}
            </button>
            <button
              type="button"
              onClick={handleRestart}
              title="Restart Funnel"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-[11px] text-slate-400 transition hover:border-white/25 hover:text-white"
            >
              <RotateCcw className="h-3 w-3" />
              Reset
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-8 lg:py-10">
        {initialPlanHint && (
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#2EE6A6]/30 bg-[#2EE6A6]/[0.07] px-4 py-3 font-mono text-xs text-[#2EE6A6]">
            <span className="flex items-center gap-2">
              <Sparkles className="h-4 w-4" />
              Pre-selected path: <strong className="text-white">{initialPlanHint}</strong>
            </span>
            <span className="text-slate-400">Powered by OpenFunnel Engine · Zero-Friction IMT Intake</span>
          </div>
        )}

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Main OpenFunnel Runtime Column */}
          <div className="lg:col-span-8">
            <div
              className={`songclear-funnel-host ${
                track === 'label' ? 'funnel-theme-label' : 'funnel-theme-artist'
              }`}
            >
              <div ref={hostRef} />
            </div>

            {/* Post-Completion Dossier Summary Card */}
            {isComplete && latestPayload && (
              <div className="mx-auto mt-6 max-w-[720px] rounded-2xl border border-[#2EE6A6]/35 bg-[#0D1414] p-6 shadow-2xl">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
                  <div>
                    <div className="flex items-center gap-2 font-mono text-xs text-[#2EE6A6]">
                      <FileCheck2 className="h-4 w-4" />
                      AI LABEL ORCHESTRATOR RECEIPT SEALED
                    </div>
                    <h3 className="mt-1 font-impact text-3xl text-white">
                      {track === 'artist'
                        ? 'VFOX LABEL AGREEMENT & 10-BLOCK IMT DOSSIER'
                        : 'WHITE-LABEL SUB-LABEL DEPLOYMENT PROPOSAL'}
                    </h3>
                  </div>
                  <span className="rounded-full border border-[#2EE6A6]/40 bg-[#2EE6A6]/15 px-3 py-1 font-mono text-xs font-bold text-[#2EE6A6]">
                    BATCH: {latestPayload.batchId}
                  </span>
                </div>

                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {Object.entries(latestPayload.lead)
                    .filter(([, v]) => v !== undefined && v !== '')
                    .slice(0, 12)
                    .map(([k, v]) => (
                      <div
                        key={k}
                        className="rounded-xl border border-white/[0.07] bg-black/30 px-3.5 py-2.5"
                      >
                        <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                          {k.replace(/_/g, ' ')}
                        </div>
                        <div className="mt-0.5 truncate text-xs font-medium text-white">{String(v)}</div>
                      </div>
                    ))}
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleDownloadDossier}
                    className="inline-flex items-center gap-2 rounded-full bg-[#2EE6A6] px-5 py-2.5 text-xs font-bold text-[#05140E] transition hover:brightness-110"
                  >
                    <Download className="h-4 w-4" />
                    Export IMT JSON Dossier
                  </button>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-white/10"
                  >
                    Print Signed Summary
                  </button>
                  <button
                    type="button"
                    onClick={onBack}
                    className="ml-auto font-mono text-xs text-slate-400 underline hover:text-white"
                  >
                    Return to Platform Overview
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right Enterprise Telemetry & 10-Block Progress Rail */}
          <aside className="space-y-5 lg:col-span-4">
            <div className="rounded-2xl border border-white/10 bg-[#0F1219] p-5">
              <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-slate-400">
                <span className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-[#2EE6A6]" />
                  {track === 'artist' ? 'VFOX ARTIST DEAL TERMS' : 'SUB-LABEL LICENSING MATRIX'}
                </span>
                <span className="text-white">
                  STEP {stepIndex + 1}/{config.steps.length}
                </span>
              </div>

              {track === 'artist' ? (
                <div className="mt-4 space-y-2.5 text-xs">
                  <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
                    <div className="font-mono text-[10px] text-[#FF5E6C]">ARTIST BASIC · 60/40 SPLIT</div>
                    <div className="mt-0.5 text-sm font-bold text-white">$9.95/mo or $99/yr</div>
                    <div className="mt-1 text-slate-400">
                      Free distribution · Full 17-agency rights setup · Lost royalty recovery · 1-yr buyout ($297).
                    </div>
                  </div>
                  <div className="rounded-xl border border-[#FF2E5B]/35 bg-[#FF2E5B]/[0.08] p-3">
                    <div className="font-mono text-[10px] text-[#B8FF4B]">PRO ARTIST / INDIE · 80/20 SPLIT</div>
                    <div className="mt-0.5 text-sm font-bold text-white">$49/mo</div>
                    <div className="mt-1 text-slate-300">
                      80% artist retention · Priority 17-agency orchestration · 1-yr optional buyout (3× subscription).
                    </div>
                  </div>
                </div>
              ) : (
                <div className="mt-4 space-y-2 text-xs">
                  <div className="flex items-center justify-between rounded-xl border border-[#2EE6A6]/35 bg-[#2EE6A6]/10 px-3 py-2.5">
                    <div>
                      <div className="font-mono text-[10px] text-[#2EE6A6]">100% ROYALTIES · WHITE-LABEL</div>
                      <div className="font-bold text-white">Sovereign License</div>
                    </div>
                    <div className="font-mono text-sm font-bold text-[#2EE6A6]">$5,000/yr</div>
                  </div>
                  <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5">
                    <div>
                      <div className="font-mono text-[10px] text-slate-400">95% / 5% SPLIT</div>
                      <div className="font-semibold text-white">Sub-Label Premier</div>
                    </div>
                    <div className="font-mono text-sm font-bold text-white">$4,000/yr</div>
                  </div>
                  <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5">
                    <div>
                      <div className="font-mono text-[10px] text-slate-400">90% / 10% SPLIT</div>
                      <div className="font-semibold text-white">Sub-Label Growth</div>
                    </div>
                    <div className="font-mono text-sm font-bold text-white">$2,500/yr</div>
                  </div>
                  <p className="pt-1 font-mono text-[10.5px] text-slate-500">
                    Annual options only for Sub-Label &amp; White-Label tiers. Starter Indie Label option available at
                    $49/mo (80/20).
                  </p>
                </div>
              )}
            </div>

            {/* 10-Block IMT Compliance Checklist Tracker */}
            <div className="rounded-2xl border border-white/10 bg-[#0F1219] p-5">
              <div className="mb-3 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-slate-400">
                <span>10-BLOCK IMT MASTER CHECK</span>
                <span className="text-[#2EE6A6]">17 AGENCIES</span>
              </div>
              <div className="space-y-1.5">
                {TEN_IMT_BLOCKS.map((blk) => {
                  const isCurrent = activeBlocks.includes(blk.blockNumber);
                  const isDone =
                    isComplete ||
                    (track === 'artist' && maxActiveBlock > blk.blockNumber) ||
                    (track === 'label' && completedSteps.includes('label_10block_check'));
                  return (
                    <div
                      key={blk.blockNumber}
                      className={`flex items-center gap-2.5 rounded-lg border px-2.5 py-2 text-xs transition ${
                        isCurrent
                          ? 'border-[#FF2E5B]/60 bg-[#FF2E5B]/10 text-white'
                          : isDone
                            ? 'border-[#2EE6A6]/30 bg-[#2EE6A6]/[0.06] text-[#2EE6A6]'
                            : 'border-white/[0.05] bg-white/[0.02] text-slate-400'
                      }`}
                    >
                      {isDone ? (
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#2EE6A6]" />
                      ) : (
                        <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-white/10 font-mono text-[10px]">
                          {blk.blockNumber}
                        </span>
                      )}
                      <span className="truncate font-medium">{blk.title}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};
