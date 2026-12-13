import React, { useState } from 'react';
import { BookOpen, CheckCircle2, Database, FileText, X } from 'lucide-react';
import { IMT_REQUIREMENTS, KNOWLEDGE_BASE_SECTIONS, TEN_IMT_BLOCKS } from '../data/songclearData';
import { StoredSubmission } from './OpenFunnelWorkspace';

interface Props {
  open: boolean;
  initialTab?: 'kb' | 'matrix' | 'vault';
  submissions: StoredSubmission[];
  onClose: () => void;
}

export const KnowledgeBaseModal: React.FC<Props> = ({
  open,
  initialTab = 'kb',
  submissions,
  onClose,
}) => {
  const [tab, setTab] = useState<'kb' | 'matrix' | 'vault'>(initialTab);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label="Song Clear Master Knowledge Base & IMT Audit Matrix"
    >
      <div className="flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#0C0F16] shadow-[0_30px_100px_rgba(0,0,0,0.85)]">
        {/* Modal Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#10141E] px-6 py-4">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#2EE6A6]">
              SONGCLEAR BY COACH G &amp; CO · VFOX ISLAND TRUST
            </div>
            <h2 className="mt-0.5 font-impact text-3xl text-white">
              MASTER KNOWLEDGE BASE &amp; 17-AGENCY IMT AUDIT
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-full border border-white/10 bg-white/5 p-2 text-slate-300 transition hover:bg-white/10 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-white/10 bg-[#0A0D13] px-6 py-3">
          <button
            type="button"
            onClick={() => setTab('kb')}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-mono text-xs transition ${
              tab === 'kb' ? 'bg-[#FF2E5B] text-white' : 'bg-white/5 text-slate-400 hover:text-white'
            }`}
          >
            <BookOpen className="h-3.5 w-3.5" />
            Master KB (KB-01 – KB-05)
          </button>
          <button
            type="button"
            onClick={() => setTab('matrix')}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-mono text-xs transition ${
              tab === 'matrix' ? 'bg-[#2EE6A6] font-semibold text-[#04140E]' : 'bg-white/5 text-slate-400 hover:text-white'
            }`}
          >
            <FileText className="h-3.5 w-3.5" />
            15 Weighted Reqs &amp; 10 IMT Blocks
          </button>
          <button
            type="button"
            onClick={() => setTab('vault')}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-mono text-xs transition ${
              tab === 'vault' ? 'bg-[#B8FF4B] font-semibold text-[#0B1202]' : 'bg-white/5 text-slate-400 hover:text-white'
            }`}
          >
            <Database className="h-3.5 w-3.5" />
            Submitted Funnel Vault ({submissions.length})
          </button>
        </div>

        {/* Scroll Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {tab === 'kb' && (
            <div className="space-y-5">
              {KNOWLEDGE_BASE_SECTIONS.map((sec) => (
                <div key={sec.id} className="rounded-xl border border-white/10 bg-white/[0.025] p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold text-[#2EE6A6]">{sec.id}</span>
                    <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 font-mono text-[10px] text-slate-300">
                      {sec.tag}
                    </span>
                  </div>
                  <h3 className="mt-2 font-impact text-2xl text-white">{sec.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-300">{sec.summary}</p>
                  <ul className="mt-3 space-y-2">
                    {sec.bullets.map((b, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-400">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2EE6A6]" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}

          {tab === 'matrix' && (
            <div className="space-y-8">
              <div>
                <h3 className="font-impact text-2xl text-white">
                  01 · 17-AGENCY BLANKET REGISTRATION PRE-CHECK MATRIX (WEIGHTED 1–10)
                </h3>
                <p className="mt-1 text-xs text-slate-400">
                  Baseline assumption: USCO Registered (Form SR/PA + Deposit). Items scored 10/10 represent universal
                  gatekeeper credentials required across all 17 target organizations.
                </p>
                <div className="mt-4 overflow-x-auto rounded-xl border border-white/10">
                  <table className="w-full min-w-[720px] border-collapse text-left text-xs">
                    <thead>
                      <tr className="border-b border-white/10 bg-white/[0.04] font-mono text-[10px] uppercase tracking-wider text-slate-400">
                        <th className="px-3 py-3">Req</th>
                        <th className="px-3 py-3">Master KB Input Field / Credential</th>
                        <th className="px-3 py-3">Weight</th>
                        <th className="px-3 py-3">Agency Coverage</th>
                        <th className="px-3 py-3">IMT Legal Compliance Purpose</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/[0.06]">
                      {IMT_REQUIREMENTS.map((r) => (
                        <tr key={r.reqNo} className="hover:bg-white/[0.02]">
                          <td className="px-3 py-3 font-mono font-bold text-[#2EE6A6]">{r.reqNo}</td>
                          <td className="px-3 py-3">
                            <div className="font-semibold text-white">{r.field}</div>
                            <div className="mt-0.5 text-[11px] text-slate-400">{r.detail}</div>
                          </td>
                          <td className="px-3 py-3 font-mono">
                            <span
                              className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                                r.weight === 10
                                  ? 'bg-[#FF2E5B]/20 text-[#FF5E6C]'
                                  : r.weight >= 8
                                    ? 'bg-[#2EE6A6]/20 text-[#2EE6A6]'
                                    : 'bg-white/10 text-slate-300'
                              }`}
                            >
                              {r.weight}/10
                            </span>
                          </td>
                          <td className="px-3 py-3 text-slate-300">{r.coverage}</td>
                          <td className="px-3 py-3 text-slate-400">{r.purpose}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div>
                <h3 className="font-impact text-2xl text-white">
                  02 · 10-BLOCK IMT MASTER ARTIST QUESTIONNAIRE (SINGLE-PASS 17-AGENCY TRANSFER)
                </h3>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {TEN_IMT_BLOCKS.map((blk) => (
                    <div key={blk.blockNumber} className="rounded-xl border border-white/10 bg-white/[0.025] p-4">
                      <div className="flex items-center justify-between font-mono text-[10px] text-[#2EE6A6]">
                        <span>BLOCK {blk.blockNumber}</span>
                        <span className="text-slate-400">{blk.weightLabel}</span>
                      </div>
                      <div className="mt-1 text-sm font-bold text-white">{blk.title}</div>
                      <ul className="mt-2.5 space-y-1.5 text-xs text-slate-400">
                        {blk.items.map((it) => (
                          <li key={it.id} className="flex gap-2">
                            <span className="font-mono text-[#FF5E6C]">{it.id}</span>
                            <span>{it.label}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {tab === 'vault' && (
            <div>
              {submissions.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-white/15 bg-white/[0.02] p-10 text-center">
                  <Database className="mx-auto h-10 w-10 text-slate-500" />
                  <h3 className="mt-3 font-impact text-2xl text-white">NO FUNNEL SUBMISSIONS RECORDED YET</h3>
                  <p className="mx-auto mt-2 max-w-md text-xs text-slate-400">
                    Complete either the Independent Artist 10-Block IMT Funnel or the Independent Label White-Label
                    Funnel to see sealed OpenFunnel intake records appear here in real time.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {submissions.map((sub) => (
                    <div key={sub.id} className="rounded-xl border border-white/10 bg-white/[0.03] p-5">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                        <div className="flex items-center gap-2.5">
                          <span
                            className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase ${
                              sub.track === 'artist'
                                ? 'bg-[#FF2E5B]/20 text-[#FF5E6C]'
                                : 'bg-[#2EE6A6]/20 text-[#2EE6A6]'
                            }`}
                          >
                            {sub.track === 'artist' ? 'ARTIST VFOX INTAKE' : 'LABEL WHITE-LABEL'}
                          </span>
                          <span className="font-mono text-xs font-bold text-white">{sub.batchId}</span>
                        </div>
                        <span className="font-mono text-[11px] text-slate-400">
                          {new Date(sub.submittedAt).toLocaleString()}
                        </span>
                      </div>
                      <div className="mt-3 grid gap-2 sm:grid-cols-3">
                        {Object.entries(sub.lead)
                          .filter(([, val]) => val !== undefined && val !== '')
                          .slice(0, 9)
                          .map(([k, val]) => (
                            <div key={k} className="rounded-lg bg-black/30 px-3 py-2">
                              <div className="font-mono text-[10px] uppercase text-slate-500">
                                {k.replace(/_/g, ' ')}
                              </div>
                              <div className="truncate text-xs text-slate-200">{String(val)}</div>
                            </div>
                          ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
