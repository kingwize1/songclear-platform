import React, { useState } from 'react';
import { Terminal } from 'lucide-react';

interface Props {
  onLaunchArtist: () => void;
  onLaunchLabel: () => void;
}

interface LogEntry {
  cmd: string;
  lines: { text: string; tone?: 'muted' | 'mint' | 'crimson' | 'amber' | 'white' }[];
}

const QUICK_COMMANDS = [
  'help',
  'songclear audit --17-agencies',
  'vfox --splits',
  'imt --blocks',
  'launch --artist',
  'launch --label',
];

export const InteractiveAuditTerminal: React.FC<Props> = ({ onLaunchArtist, onLaunchLabel }) => {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<LogEntry[]>([
    {
      cmd: 'songclear audit --17-agencies',
      lines: [
        { text: '> initializing SongClear IMT Pre-Check Engine (CoachG&Co / VFOX Island Trust)...', tone: 'muted' },
        { text: '> verifying 10-Block Master KB schema ✓   USCO Form SR/PA ✓   10,000 bps invariant ✓', tone: 'muted' },
        { text: '> mapping across 17 proprietary agencies (PROs, Mechanicals, Digital Radio, ACR, Radio, B2B, Church)...', tone: 'amber' },
        { text: '✓ 17/17 agencies mapped in 412ms — zero black-box metadata gaps detected', tone: 'mint' },
        { text: 'Ready. Run `vfox --splits` to inspect royalty tiers or `launch --artist` / `launch --label`.', tone: 'crimson' },
      ],
    },
  ]);

  const execute = (raw: string) => {
    const cmd = raw.trim();
    if (!cmd) return;
    const lower = cmd.toLowerCase();

    if (lower === 'clear') {
      setHistory([]);
      return;
    }
    if (lower === 'launch --artist' || lower === 'artist') {
      setHistory((prev) => [
        ...prev,
        {
          cmd,
          lines: [{ text: '✓ Launching OpenFunnel Independent Artist 10-Block IMT & VFOX Label Flow...', tone: 'mint' }],
        },
      ]);
      setTimeout(() => onLaunchArtist(), 350);
      return;
    }
    if (lower === 'launch --label' || lower === 'label') {
      setHistory((prev) => [
        ...prev,
        {
          cmd,
          lines: [{ text: '✓ Launching OpenFunnel Independent Label White-Label & Sub-Label Audit...', tone: 'mint' }],
        },
      ]);
      setTimeout(() => onLaunchLabel(), 350);
      return;
    }

    let lines: LogEntry['lines'];
    if (lower === 'help') {
      lines = [
        { text: 'Available Song Clear CLI commands:', tone: 'white' },
        { text: '  songclear audit --17-agencies   Simulate 17-agency blanket clearance check', tone: 'mint' },
        { text: '  vfox --splits                   Display Artist, Pro & Sub-Label split tiers', tone: 'mint' },
        { text: '  imt --blocks                    List all 10 IMT Master Intake Questionnaire blocks', tone: 'mint' },
        { text: '  launch --artist                 Open Independent Artist VFOX Funnel ($9.95/mo+)', tone: 'crimson' },
        { text: '  launch --label                  Open Independent Music Label White-Label Funnel', tone: 'crimson' },
        { text: '  clear                           Clear terminal output', tone: 'muted' },
      ];
    } else if (lower.includes('audit')) {
      lines = [
        { text: '> scanning Global Rights Index (42,000,000+ works)...', tone: 'muted' },
        { text: '  [PROs]     3 Performance Collectives [Member Portal] ... 10/10 GATEKEEPER ✓', tone: 'mint' },
        { text: '  [MECH]     Streaming & Print Mechanicals [Member] ...... 10/10 GATEKEEPER ✓', tone: 'mint' },
        { text: '  [DIGITAL]  4 Digital Radio, ACR & UGC Portals [Member] . 10/10 GATEKEEPER ✓', tone: 'mint' },
        { text: '  [CHARTS]   4 Radio, Chart & Sync Portals [Member] ......  9/10 COVERAGE ✓', tone: 'amber' },
        { text: '  [B2B/CH]   5 Commercial Retail & Church Portals [Member]  8/10 EXPANSION ✓', tone: 'amber' },
        { text: '✓ Exact 17-agency directory & direct mappings unlock inside active membership.', tone: 'white' },
      ];
    } else if (lower.includes('split') || lower.includes('vfox')) {
      lines = [
        { text: 'VFOX ISLAND TRUST DIGITAL MEDIA GROUP — ROYALTY SPLIT MATRIX:', tone: 'white' },
        { text: '  [ARTIST BASIC]    $9.95/mo or $99/yr   →  60% Artist / 40% VFOX (1-yr buyout: 3× sub)', tone: 'mint' },
        { text: '  [PRO / INDIE]     $49/mo               →  80% Artist / 20% VFOX (1-yr buyout: 3× sub)', tone: 'mint' },
        { text: '  [SUB-LABEL 90]    $2,500/yr (Annual)   →  90% Label  / 10% VFOX', tone: 'amber' },
        { text: '  [SUB-LABEL 95]    $4,000/yr (Annual)   →  95% Label  /  5% VFOX', tone: 'amber' },
        { text: '  [WHITE-LABEL 100] $5,000/yr (Annual)   → 100% Label  /  0% VFOX (Full Sovereign)', tone: 'crimson' },
        { text: '  Invariant: gross = fee + net · 10,000 basis points enforced via Stripe Connect.', tone: 'muted' },
      ];
    } else if (lower.includes('imt') || lower.includes('block')) {
      lines = [
        { text: 'SONGCLEAR — 10-BLOCK IMT MASTER QUESTIONNAIRE:', tone: 'white' },
        { text: '  Block 01: Target 17-Agency Suite & Baseline Fees (Pre-Populated)', tone: 'muted' },
        { text: '  Block 02: Artist, Songwriter, Producer & Arranger Credits (10/10)', tone: 'mint' },
        { text: '  Block 03: Publishing, PRO (IPI/CAE) & Mechanical Admin (10/10)', tone: 'mint' },
        { text: '  Block 04: Independent Record Label & SRCO Master Ownership (10/10)', tone: 'mint' },
        { text: '  Block 05: Legal Entity, IRS W-9/W-8BEN Tax & Banking Vault (10/10)', tone: 'mint' },
        { text: '  Block 06: Track Title, Mix Tag, ISRC, ISWC, UPC & Duration (10/10)', tone: 'mint' },
        { text: '  Block 07: USCO Library of Congress (SR/PA) & IMT Proof (10/10)', tone: 'mint' },
        { text: '  Block 08: Commercial Sync, Retail Mall & Broadcast Metadata (8/10)', tone: 'amber' },
        { text: '  Block 09: Collaborations, Co-Writer Splits & Producer LODs (8/10)', tone: 'amber' },
        { text: '  Block 10: 24-bit WAV Stems, Timed Lyrics, Art & Church Addendum (9/10)', tone: 'amber' },
      ];
    } else {
      lines = [
        { text: `command not found: ${cmd}. Type "help" or click any quick command chip on the left.`, tone: 'crimson' },
      ];
    }

    setHistory((prev) => [...prev.slice(-4), { cmd, lines }]);
  };

  return (
    <section id="audit-shell" className="relative border-t border-white/[0.06] py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left copy + quick command chips */}
          <div className="lg:col-span-5">
            <div className="mb-4 font-mono text-xs tracking-[0.2em] text-slate-400">
              AUDIT 00 · <span className="text-[#2EE6A6]">INTERACTIVE CLI</span>
            </div>
            <h2 className="font-impact text-5xl sm:text-6xl md:text-7xl text-white">
              DON&apos;T GUESS
              <br />
              YOUR RIGHTS.
              <br />
              <span className="text-forge-gradient">AUDIT THEM.</span>
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-slate-400">
              This is a live Song Clear compliance shell. Inspect the 17-agency blanket mapping, compare VFOX Island
              Trust royalty splits, review the 10-block IMT questionnaire, or launch your funnel without leaving the
              page. Type <span className="font-mono text-[#2EE6A6]">help</span> to begin.
            </p>

            <div className="mt-7 flex flex-wrap gap-2.5">
              {QUICK_COMMANDS.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => execute(c)}
                  className="rounded-full border border-white/10 bg-[#13161E] px-3.5 py-2 font-mono text-xs text-slate-200 transition hover:border-[#2EE6A6]/60 hover:bg-[#191E2A] hover:text-white"
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          {/* Right interactive terminal */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0A0C10] shadow-[0_30px_90px_rgba(0,0,0,0.65)]">
              <div className="flex items-center justify-between border-b border-white/[0.07] bg-[#10131A] px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F56]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#27C93F]" />
                </div>
                <div className="flex items-center gap-2 font-mono text-[11px] text-slate-400">
                  <Terminal className="h-3.5 w-3.5 text-[#2EE6A6]" />
                  songclear-orchestrator — v2.17
                </div>
                <div className="font-mono text-[10px] text-[#2EE6A6]">ONLINE</div>
              </div>

              <div className="max-h-[390px] min-h-[340px] space-y-4 overflow-y-auto p-5 font-mono text-[12.5px] leading-relaxed">
                {history.map((entry, i) => (
                  <div key={i} className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[#2EE6A6]">you@songclear:~$</span>
                      <span className="text-white">{entry.cmd}</span>
                    </div>
                    {entry.lines.map((line, j) => (
                      <div
                        key={j}
                        className={
                          line.tone === 'mint'
                            ? 'text-[#2EE6A6]'
                            : line.tone === 'crimson'
                              ? 'text-[#FF5E6C]'
                              : line.tone === 'amber'
                                ? 'text-[#F6C453]'
                                : line.tone === 'white'
                                  ? 'text-white font-semibold'
                                  : 'text-slate-400'
                        }
                      >
                        {line.text}
                      </div>
                    ))}
                  </div>
                ))}

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    execute(input);
                    setInput('');
                  }}
                  className="flex items-center gap-2 pt-1"
                >
                  <span className="shrink-0 text-[#2EE6A6]">you@songclear:~$</span>
                  <input
                    id="songclear-cli-input"
                    name="songclear_cli_command"
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="type a command (e.g. help, vfox --splits)..."
                    aria-label="Song Clear compliance terminal input"
                    className="w-full bg-transparent text-white placeholder-slate-500 focus:outline-none"
                  />
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
