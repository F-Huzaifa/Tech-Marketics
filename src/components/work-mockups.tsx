import { ArrowUpRight, Check, Heart, Play, Search, ShoppingBag, Sparkles } from "lucide-react";

export type WorkProjectName =
  | "Nexora"
  | "Orbit"
  | "Pulse"
  | "Cloudly"
  | "Rise"
  | "Trace"
  | "Veloce"
  | "Kinetix";

function NexoraMockup() {
  return (
    <div className="relative h-full overflow-hidden bg-[#101512] p-5 sm:p-7">
      <div className="absolute -right-10 -top-20 h-56 w-56 rounded-full bg-lime/15 blur-3xl" />
      <div className="relative h-full overflow-hidden rounded-xl border border-white/10 bg-[#151c18] shadow-2xl">
        <div className="flex h-8 items-center gap-1.5 border-b border-white/10 px-3">
          <i className="h-1.5 w-1.5 rounded-full bg-red-400/80" />
          <i className="h-1.5 w-1.5 rounded-full bg-yellow-300/80" />
          <i className="h-1.5 w-1.5 rounded-full bg-green-400/80" />
          <span className="ml-3 rounded bg-black/20 px-3 py-0.5 text-[8px] text-white/40">nexora.app</span>
        </div>
        <div className="grid h-[calc(100%-2rem)] grid-cols-[1.05fr_.95fr] items-center gap-3 p-4 sm:gap-6 sm:p-7">
          <div>
            <p className="text-[8px] font-semibold tracking-[.22em] text-primary sm:text-[10px]">NEXORA WORKSPACE</p>
            <p className="mt-2 max-w-[190px] font-display text-lg font-bold leading-tight text-white sm:text-3xl">Make work move faster.</p>
            <div className="mt-2 space-y-1">
              <div className="h-1 w-full rounded bg-white/15" />
              <div className="h-1 w-4/5 rounded bg-white/15" />
            </div>
            <div className="mt-3 inline-flex items-center gap-2 rounded-md bg-primary px-2.5 py-1.5 text-[8px] font-bold text-black sm:mt-5 sm:px-3 sm:text-[10px]">
              Start free trial <ArrowUpRight className="h-3 w-3" />
            </div>
          </div>
          <div className="relative rounded-lg border border-white/10 bg-[#0e1310] p-2.5 sm:p-4">
            <div className="flex items-center justify-between text-[8px] text-white/50">
              <span>Conversion rate</span><span className="text-primary">+210%</span>
            </div>
            <div className="mt-3 flex h-16 items-end gap-1 sm:h-24">
              {[25, 38, 31, 52, 48, 65, 58, 84, 76, 100].map((height, index) => (
                <span key={index} style={{ height: `${height}%` }} className="flex-1 rounded-t-sm bg-gradient-to-t from-primary/25 to-primary" />
              ))}
            </div>
            <svg viewBox="0 0 180 38" className="absolute inset-x-2 bottom-9 h-10 w-[calc(100%-1rem)] sm:bottom-12">
              <path d="M2 32C24 30 25 21 45 24S69 13 90 18s27-11 45-9 24-7 43-7" fill="none" stroke="#c8f53b" strokeWidth="2" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function OrbitMockup() {
  return (
    <div className="relative h-full overflow-hidden bg-[#0b1115] p-5 sm:p-7">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_5%,rgba(75,166,135,.2),transparent_55%)]" />
      <div className="relative h-full rounded-xl border border-white/10 bg-[#11191d] p-3 sm:p-5">
        <div className="flex items-center justify-between">
          <div><p className="text-[8px] uppercase tracking-[.18em] text-white/40">Orbit Ads Manager</p><p className="mt-1 text-[11px] font-semibold text-white sm:text-sm">Campaign performance</p></div>
          <span className="flex items-center gap-1 rounded-full border border-primary/20 bg-primary/10 px-2 py-1 text-[8px] text-primary"><i className="h-1.5 w-1.5 rounded-full bg-primary" />Live</span>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {[["ROAS", "6.8x"], ["CPA", "$12.40"], ["CTR", "4.82%"]].map(([label, value]) => (
            <div key={label} className="rounded-lg border border-white/5 bg-white/[.035] p-2">
              <p className="text-[8px] text-white/40">{label}</p><p className="mt-1 text-xs font-semibold text-white sm:text-sm">{value}</p>
            </div>
          ))}
        </div>
        <div className="relative mt-3 h-[calc(100%-5rem)] min-h-16 rounded-lg bg-black/15 p-2">
          <div className="absolute inset-x-2 top-1/4 border-t border-white/[.07]" />
          <div className="absolute inset-x-2 top-2/4 border-t border-white/[.07]" />
          <div className="absolute inset-x-2 top-3/4 border-t border-white/[.07]" />
          <svg viewBox="0 0 400 130" preserveAspectRatio="none" className="absolute inset-2 h-[calc(100%-1rem)] w-[calc(100%-1rem)]">
            <defs><linearGradient id="orbit-fill" x1="0" x2="0" y1="0" y2="1"><stop stopColor="#c8f53b" stopOpacity=".3" /><stop offset="1" stopColor="#c8f53b" stopOpacity="0" /></linearGradient></defs>
            <path d="M0 114C42 108 49 95 83 99s44-34 75-24 45-18 77-15 47-31 80-25 43-21 85-30v125H0Z" fill="url(#orbit-fill)" />
            <path d="M0 114C42 108 49 95 83 99s44-34 75-24 45-18 77-15 47-31 80-25 43-21 85-30" fill="none" stroke="#c8f53b" strokeWidth="3" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function PulseMockup() {
  return (
    <div className="relative h-full overflow-hidden bg-[#141215] p-5 sm:p-7">
      <div className="absolute -left-12 -top-16 h-48 w-48 rounded-full bg-fuchsia-400/10 blur-3xl" />
      <div className="relative grid h-full grid-cols-[1fr_.85fr] gap-3">
        <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#1d1a1e] p-3 sm:p-5">
          <div className="flex items-center gap-2">
            <svg viewBox="0 0 40 40" className="h-7 w-7 sm:h-9 sm:w-9"><path d="M20 2 38 12v16L20 38 2 28V12L20 2Z" fill="none" stroke="#c8f53b" strokeWidth="2" /><path d="m12 25 8-14 8 14h-5l-3-5-3 5h-5Z" fill="#c8f53b" /></svg>
            <span className="font-display text-sm font-bold tracking-widest text-white sm:text-base">PULSE</span>
          </div>
          <div><p className="text-[8px] uppercase tracking-[.18em] text-white/40">Brand system / 2026</p><p className="mt-2 font-display text-3xl font-semibold text-white sm:text-5xl">Aa</p><p className="text-[8px] text-white/50 sm:text-[10px]">Sora · Inter · Bold / Regular</p></div>
          <div className="flex gap-1.5">{["#C8F53B", "#9274FF", "#F5F0E8", "#29252B"].map((color) => <span key={color} style={{ backgroundColor: color }} className="h-5 flex-1 rounded sm:h-7" />)}</div>
        </div>
        <div className="flex flex-col gap-3">
          <div className="flex flex-1 flex-col justify-between rounded-xl bg-primary p-3 text-black sm:p-5">
            <span className="text-[8px] font-bold tracking-[.2em]">P / STUDIO</span>
            <span className="font-display text-xl font-bold leading-none sm:text-3xl">Feel good.<br />Move well.</span>
            <span className="w-fit rounded-full bg-black px-2 py-1 text-[7px] font-semibold text-white sm:text-[9px]">PULSE ACTIVE</span>
          </div>
          <div className="flex h-9 items-center justify-between rounded-lg border border-white/10 bg-white/[.04] px-3 sm:h-12">
            <span className="text-[8px] text-white/50">IDENTITY KIT</span><span className="text-[8px] text-primary">01 — 06</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function CloudlyMockup() {
  return (
    <div className="relative h-full overflow-hidden bg-[#10141a] p-5 sm:p-7">
      <div className="absolute right-0 top-0 h-48 w-48 rounded-full bg-blue-500/10 blur-3xl" />
      <div className="relative grid h-full grid-cols-[1.1fr_.9fr] gap-3">
        <div className="rounded-xl border border-white/10 bg-[#171c24] p-3 sm:p-5">
          <div className="flex items-center gap-2 rounded-full border border-white/10 bg-black/20 px-3 py-1.5">
            <Search className="h-3 w-3 text-blue-300" /><span className="text-[8px] text-white/60 sm:text-[10px]">best cloud software</span>
          </div>
          <div className="mt-3 flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-400/15 text-[9px] font-bold text-blue-300">C</span>
            <div><p className="text-[8px] text-white/70">cloudly.io</p><p className="text-[7px] text-white/35">https://cloudly.io › platform</p></div>
          </div>
          <p className="mt-2 text-xs font-medium text-blue-300 sm:text-sm">Cloud software made simple | Cloudly</p>
          <p className="mt-1 text-[8px] leading-relaxed text-white/45 sm:text-[9px]">Scale your workflow with secure tools built for growing teams.</p>
          <div className="mt-3 flex items-center gap-2">
            <span className="rounded-full bg-primary px-2 py-1 text-[8px] font-bold text-black">#1 RANK</span>
            <span className="text-[8px] text-white/45">40 keywords in top 3</span>
          </div>
        </div>
        <div className="flex flex-col rounded-xl border border-white/10 bg-[#171c24] p-3 sm:p-5">
          <div className="flex items-start justify-between"><div><p className="text-[8px] text-white/40">Organic sessions</p><p className="mt-1 text-sm font-bold text-white sm:text-lg">82.4K</p></div><span className="text-[8px] text-primary">+68%</span></div>
          <div className="mt-auto flex h-20 items-end gap-1 sm:h-28">
            {[22, 33, 28, 46, 41, 58, 53, 70, 65, 84, 78, 100].map((height, index) => <span key={index} style={{ height: `${height}%` }} className="flex-1 rounded-t-sm bg-gradient-to-t from-blue-500/30 to-primary/80" />)}
          </div>
          <div className="mt-2 flex gap-1"><span className="rounded bg-white/5 px-1.5 py-1 text-[7px] text-white/50">#1–3 · 28</span><span className="rounded bg-white/5 px-1.5 py-1 text-[7px] text-white/50">#4–10 · 12</span></div>
        </div>
      </div>
    </div>
  );
}

function RiseMockup() {
  return (
    <div className="relative flex h-full items-center justify-center overflow-hidden bg-[#131013] p-3">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_30%,rgba(226,75,118,.2),transparent_55%)]" />
      <div className="relative h-[96%] aspect-[9/16] overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-[#351f2a] via-[#151219] to-[#20271b] shadow-2xl">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_55%_38%,rgba(200,245,59,.55),transparent_18%),linear-gradient(145deg,transparent_45%,rgba(221,91,142,.45))]" />
        <div className="absolute left-2 top-2 flex items-center gap-1 rounded-full bg-black/40 px-2 py-1 text-[7px] text-white"><span className="h-1 w-1 rounded-full bg-red-400" /> RISE REELS</div>
        <div className="absolute inset-0 flex items-center justify-center"><div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 backdrop-blur"><Play className="ml-0.5 h-4 w-4 fill-white text-white" /></div></div>
        <div className="absolute bottom-2 left-2 right-2">
          <p className="text-[8px] font-semibold text-white">One small habit. A whole new pace.</p>
          <div className="mt-1 flex items-center gap-1 text-[7px] text-white/75"><Heart className="h-2.5 w-2.5 fill-pink-400 text-pink-400" /> 42.8K <span className="ml-auto">500K followers</span></div>
          <div className="mt-2 flex h-3 items-center gap-[2px]">{Array.from({ length: 28 }, (_, i) => <span key={i} style={{ height: `${25 + ((i * 17) % 70)}%` }} className={`flex-1 rounded-full ${i < 17 ? "bg-primary" : "bg-white/35"}`} />)}</div>
        </div>
      </div>
      <div className="absolute right-4 top-4 rounded-full border border-white/10 bg-black/40 px-2 py-1 text-[8px] text-white/80">9:16 · 00:28</div>
    </div>
  );
}

function TraceMockup() {
  return (
    <div className="relative h-full overflow-hidden bg-[#12150f] p-5 sm:p-7">
      <div className="absolute -left-12 bottom-0 h-48 w-48 rounded-full bg-primary/10 blur-3xl" />
      <div className="relative h-full overflow-hidden rounded-xl border border-white/10 bg-[#191d17]">
        <div className="flex h-8 items-center justify-between border-b border-white/10 px-3">
          <span className="font-display text-[9px] font-bold tracking-widest text-white">TRACE / GOODS</span>
          <span className="flex items-center gap-1 text-[8px] text-white/50"><ShoppingBag className="h-3 w-3" /> Bag · 2</span>
        </div>
        <div className="grid h-[calc(100%-2rem)] grid-cols-[1fr_.72fr] gap-2 p-3 sm:gap-4 sm:p-5">
          <div>
            <p className="text-[8px] uppercase tracking-[.18em] text-primary">Objects for everyday</p>
            <p className="mt-1 font-display text-sm font-semibold text-white sm:text-xl">Carry less.<br />Go further.</p>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {[0, 1, 2, 3].map((item) => <div key={item} className={`flex aspect-square items-center justify-center rounded-lg ${item % 2 ? "bg-[#28372b]" : "bg-[#3a3428]"}`}><div className={`h-3/5 w-2/5 rounded-lg border border-white/15 ${item % 2 ? "bg-[#617d57]" : "bg-[#aa8a5e]"}`} /></div>)}
            </div>
          </div>
          <div className="flex flex-col rounded-lg border border-white/10 bg-[#10130f] p-2.5 sm:p-3">
            <div className="flex items-center justify-between"><span className="text-[8px] font-semibold text-white">Your cart</span><span className="text-[7px] text-white/40">02 items</span></div>
            <div className="mt-3 space-y-2">
              {["Field Pack", "Transit Bottle"].map((item) => <div key={item} className="flex items-center gap-2"><span className="h-6 w-6 rounded bg-primary/20" /><span className="min-w-0 text-[7px] text-white/70">{item}<br /><b className="text-white">$48.00</b></span></div>)}
            </div>
            <div className="mt-auto border-t border-white/10 pt-2"><div className="flex justify-between text-[8px] text-white/50"><span>Total</span><span className="text-white">$96.00</span></div><div className="mt-2 rounded bg-primary py-1.5 text-center text-[7px] font-bold text-black">CHECKOUT</div></div>
          </div>
        </div>
      </div>
      <div className="absolute right-7 top-6 flex items-center gap-1 rounded-full bg-primary px-2 py-1 text-[8px] font-bold text-black"><Sparkles className="h-3 w-3" /> $2M revenue</div>
    </div>
  );
}

function VeloceMockup() {
  return (
    <div className="relative h-full overflow-hidden bg-[#151114] p-5 sm:p-7">
      <div className="absolute right-0 top-0 h-48 w-48 rounded-full bg-orange-400/10 blur-3xl" />
      <div className="relative grid h-full grid-cols-[1.05fr_.95fr] gap-3">
        <div className="relative flex flex-col justify-between overflow-hidden rounded-xl bg-gradient-to-br from-[#ed9e65] via-[#b45d4e] to-[#492936] p-3 sm:p-5">
          <div className="flex items-center justify-between text-[8px] font-bold tracking-[.18em] text-white">VELOCE <span>FORMULA Nº 04</span></div>
          <div className="absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rotate-12 rounded-[35%] border border-white/35 bg-white/10 backdrop-blur-sm sm:h-32 sm:w-32">
            <div className="absolute inset-3 rounded-[35%] border border-white/35" /><div className="absolute inset-0 flex items-center justify-center font-display text-3xl font-bold text-white/90">V</div>
          </div>
          <div className="relative"><p className="font-display text-xl font-bold leading-none text-white sm:text-3xl">Own the<br />moment.</p><span className="mt-2 inline-block rounded-full bg-white/20 px-2 py-1 text-[7px] text-white">CAMPAIGN / SPRING</span></div>
        </div>
        <div className="flex flex-col gap-2">
          <div className="flex flex-1 flex-col justify-between rounded-xl border border-white/10 bg-[#211b1e] p-3 sm:p-4">
            <div className="flex items-center justify-between"><span className="text-[8px] text-white/45">SOCIAL CREATIVE</span><ArrowUpRight className="h-3 w-3 text-primary" /></div>
            <div><p className="font-display text-sm font-semibold text-white sm:text-xl">New ritual.<br />Same you.</p><div className="mt-2 h-1 w-3/4 rounded bg-gradient-to-r from-primary to-transparent" /></div>
            <div className="flex gap-1"><span className="h-3 w-3 rounded-full bg-[#ed9e65]" /><span className="h-3 w-3 rounded-full bg-[#b45d4e]" /><span className="h-3 w-3 rounded-full bg-[#c8f53b]" /></div>
          </div>
          <div className="flex h-10 items-center justify-between rounded-lg bg-[#272125] px-3 sm:h-12"><span className="text-[8px] text-white/55">PACKAGING KIT</span><span className="text-[8px] text-primary">04 ASSETS</span></div>
        </div>
      </div>
    </div>
  );
}

function KinetixMockup() {
  return (
    <div className="relative h-full overflow-hidden bg-[#101217] p-5 sm:p-7">
      <div className="absolute left-1/2 top-0 h-48 w-72 -translate-x-1/2 rounded-full bg-violet-500/15 blur-3xl" />
      <div className="relative flex h-full flex-col overflow-hidden rounded-xl border border-white/10 bg-[#181a21]">
        <div className="flex h-7 items-center justify-between border-b border-white/10 px-3"><span className="text-[8px] font-semibold text-white/70">KINETIX — BRAND FILM / 00:42</span><span className="rounded bg-primary/15 px-1.5 py-0.5 text-[7px] text-primary">4K · 24 FPS</span></div>
        <div className="relative m-2 flex flex-1 items-center justify-center overflow-hidden rounded-lg bg-gradient-to-br from-[#302647] via-[#161a25] to-[#253d39]">
          <div className="absolute -left-10 top-2 h-24 w-24 rotate-45 rounded-3xl bg-violet-400/30 blur-sm sm:h-36 sm:w-36" />
          <div className="absolute -right-8 bottom-0 h-24 w-24 rounded-full bg-primary/35 blur-xl sm:h-36 sm:w-36" />
          <div className="absolute inset-x-4 bottom-3 flex items-end justify-between"><span className="font-display text-xl font-bold tracking-widest text-white sm:text-3xl">MOVE<br />BEYOND</span><span className="text-[8px] tracking-widest text-white/55">KINETIX STUDIO</span></div>
          <span aria-hidden="true" className="relative flex h-8 w-8 items-center justify-center rounded-full border border-white/40 bg-black/20 text-white backdrop-blur"><Play className="ml-0.5 h-3.5 w-3.5 fill-current" /></span>
        </div>
        <div className="space-y-1.5 px-3 pb-3">
          {[["VIDEO", "w-3/4 bg-violet-400/70"], ["MUSIC", "w-1/2 bg-primary/70"], ["TITLES", "w-2/3 bg-sky-400/70"]].map(([label, width]) => (
            <div key={label} className="flex items-center gap-2"><span className="w-8 text-[6px] text-white/35">{label}</span><div className="h-1.5 flex-1 rounded bg-white/5"><div className={`h-full rounded ${width}`} /></div></div>
          ))}
          <div className="relative ml-10 h-1"><span className="absolute left-[42%] top-[-7px] h-3 w-px bg-white" /></div>
        </div>
      </div>
    </div>
  );
}

export function WorkMockup({ project }: { project: WorkProjectName }) {
  switch (project) {
    case "Nexora": return <NexoraMockup />;
    case "Orbit": return <OrbitMockup />;
    case "Pulse": return <PulseMockup />;
    case "Cloudly": return <CloudlyMockup />;
    case "Rise": return <RiseMockup />;
    case "Trace": return <TraceMockup />;
    case "Veloce": return <VeloceMockup />;
    case "Kinetix": return <KinetixMockup />;
  }
}
