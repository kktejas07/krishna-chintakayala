import {
  Activity, Bot, BookOpen, Box, Building2, Clock, Cpu, Database, FileSearch, Gauge, GitBranch, Layers, ListOrdered, Mic,
  MonitorSmartphone, Network, Plug, Radar, Radio, Repeat, Route, Server, Share2, Smartphone, Sparkles, Timer, UserCheck,
  Webhook, Workflow, Wrench, type LucideIcon,
} from "lucide-react";

// Picks an icon from the words in a label, so new builds get icons without extra data.
const ICONS: [RegExp, LucideIcon][] = [
  [/tool call/i, Wrench], [/speech/i, Mic], [/webhook/i, Webhook], [/ledger/i, BookOpen], [/state machine/i, GitBranch],
  [/idempot/i, Repeat], [/rate limit/i, Gauge], [/vector|pgvector/i, Radar], [/schedul/i, Clock], [/real-time/i, Radio],
  [/cross-platform/i, Smartphone], [/retrieval/i, FileSearch], [/langgraph/i, Workflow], [/rank/i, ListOrdered],
  [/knowledge graph/i, Share2], [/sandbox/i, Box], [/tenan/i, Building2], [/network/i, Network], [/runtime/i, Cpu],
  [/routing/i, Route], [/observ/i, Activity], [/human/i, UserCheck], [/mcp/i, Plug], [/hybrid/i, Layers],
  [/background/i, Timer], [/degrad/i, Activity], [/agent/i, Bot], [/api/i, Plug],
  [/client|app$|browser/i, MonitorSmartphone], [/data|knowledge|stored|model/i, Database], [/./, Server],
];
export function Icon({ label, fallback = Sparkles }: { label: string; fallback?: LucideIcon }) {
  const I = ICONS.find(([re]) => re.test(label))?.[1] ?? fallback;
  return <I aria-hidden="true" size={22} strokeWidth={2.2} />;
}

// One line drawing per build, drawn in the current text colour.
const ART: Record<string, React.ReactNode> = {
  "wehive-visa-graph": <>
    <path d="M44 150L84 84M44 150l84 6M84 84l56-26M84 84l44 72M140 58l22 62" strokeWidth="3.5" />
    <ellipse cx="112" cy="71" rx="52" ry="30" transform="rotate(-25 112 71)" strokeDasharray="2 12" />
    {[[44, 150, 15], [84, 84, 11], [140, 58, 11], [128, 156, 11], [162, 120, 11]].map(([x, y, r]) => <circle key={`${x}${y}`} cx={x} cy={y} r={r} fill="currentColor" />)}
  </>,
  chitti: <>
    {[[30, 70], [52, 120], [74, 50], [96, 150], [118, 90], [140, 130], [162, 60]].map(([x, h]) => <line key={x} x1={x} x2={x} y1={100 - h / 2} y2={100 + h / 2} />)}
    <path d="M150 150l34 12-14 6-6 14z" fill="currentColor" />
  </>,
  "tap-tap": <>
    <rect x="40" y="26" width="78" height="148" rx="14" /><line x1="68" y1="154" x2="90" y2="154" />
    <path d="M136 78a30 30 0 0 1 0 44M152 62a52 52 0 0 1 0 76M168 46a76 76 0 0 1 0 108" />
    <rect x="54" y="60" width="50" height="32" rx="5" /><line x1="54" y1="72" x2="104" y2="72" />
  </>,
  studentalumni: <>
    <path d="M100 40L46 92M100 40l56 50M46 92l30 64M156 90l-30 66M46 92h110M76 156h50M100 40v116" strokeWidth="3.5" />
    {[[100, 40, 16], [46, 92, 13], [156, 90, 13], [76, 156, 11], [126, 156, 11]].map(([x, y, r]) => <circle key={`${x}${y}`} cx={x} cy={y} r={r} fill="currentColor" />)}
  </>,
  wehive: <>
    <circle cx="92" cy="106" r="62" /><ellipse cx="92" cy="106" rx="26" ry="62" /><line x1="30" y1="106" x2="154" y2="106" />
    <path d="M44 66h96M44 146h96" strokeWidth="3.5" />
    <path d="M150 30c28 10 38 44 20 70" strokeDasharray="2 12" /><path d="M160 106l10-8 4 14z" fill="currentColor" />
  </>,
  codespectra: <>
    <rect x="22" y="36" width="156" height="128" rx="12" /><line x1="22" y1="66" x2="178" y2="66" />
    <path d="M76 94l-24 22 24 22M124 94l24 22-24 22M108 88l-16 56" />
    {[38, 54, 70].map((x) => <circle key={x} cx={x} cy="51" r="3" fill="currentColor" />)}
  </>,
  applylane: <>
    <path d="M158 62a68 68 0 1 0 10 52" /><path d="M146 40l18 26-30 6z" fill="currentColor" />
    <path d="M70 102l22 22 40-44" />
  </>,
  hyra: <>
    {[0, 60, 120, 180, 240, 300].map((a) => {
      const x = 100 + 68 * Math.cos((a * Math.PI) / 180), y = 100 + 68 * Math.sin((a * Math.PI) / 180);
      return <g key={a}><line x1="100" y1="100" x2={x} y2={y} strokeWidth="3.5" /><circle cx={x} cy={y} r="13" fill="currentColor" /></g>;
    })}
    <circle cx="100" cy="100" r="26" fill="currentColor" />
  </>,
};
export function Art({ slug }: { slug: string }) {
  return (
    <svg className="art" viewBox="0 0 200 200" fill="none" stroke="currentColor" color="#fff" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {ART[slug] ?? <circle cx="100" cy="100" r="60" />}
    </svg>
  );
}
