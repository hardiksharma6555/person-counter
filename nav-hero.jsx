// Navbar, Hero, StatsStrip, LiveMonitor

function Logo() {
  return (
    <div className="flex items-center gap-2">
      <div className="logo-mark relative w-8 h-8 rounded-lg flex items-center justify-center shadow-sm">
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <rect x="3" y="3" width="14" height="14" rx="2" stroke="white" strokeWidth="1.6" fill="none"/>
          <rect x="6.5" y="6.5" width="7" height="7" rx="0.5" stroke="white" strokeWidth="1.4" fill="none" strokeDasharray="1.2 1.2"/>
        </svg>
      </div>
      <div className="leading-tight">
        <div className="font-semibold text-[15px] tracking-tight text-[#0F172A]">Tally</div>
      </div>
    </div>
  );
}

function Navbar() {
  const [scrolled, setScrolled] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const links = [
    { label: 'Product', href: '#capabilities' },
    { label: 'Use Cases', href: '#use-cases' },
    { label: 'Live Demo', href: '#demo' },
    { label: 'Tutorials', href: '#tutorial-1' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'API Docs', href: '#api' },
  ];
  return (
    <header className={`sticky top-0 z-50 transition-colors ${scrolled ? 'bg-white/80 backdrop-blur-md border-b border-[#E2E8F0]' : 'bg-transparent'}`}>
      <div className="max-w-[1240px] mx-auto px-5 lg:px-8 h-16 flex items-center justify-between">
        <a href="#top" className="flex items-center"><Logo/></a>
        <nav className="hidden md:flex items-center gap-1">
          {links.map(l => (
            <a key={l.href} href={l.href}
              className="px-3 py-1.5 text-[13.5px] text-[#475569] hover:text-[#0F172A] rounded-md hover:bg-slate-100/80 transition-colors">
              {l.label}
            </a>
          ))}
        </nav>
        <div className="hidden md:flex items-center gap-2">
          <a href="#" className="text-[13.5px] text-[#475569] hover:text-[#0F172A] px-3 py-1.5 rounded-md">Sign in</a>
          <a href="#" className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-white bg-[#4F46E5] hover:bg-[#4338CA] px-3.5 py-2 rounded-lg shadow-sm shadow-indigo-600/20">
            Start Free Trial
          </a>
        </div>
        <button className="md:hidden p-2 -mr-2 text-[#0F172A]" onClick={() => setMobileOpen(o => !o)}>
          {mobileOpen ? <Icon.X size={20}/> : <Icon.Menu size={20}/>}
        </button>
      </div>
      {mobileOpen && (
        <div className="md:hidden border-t border-[#E2E8F0] bg-white">
          <div className="px-5 py-3 flex flex-col gap-1">
            {links.map(l => (
              <a key={l.href} href={l.href} onClick={() => setMobileOpen(false)}
                className="px-3 py-2 text-[14px] text-[#0F172A] rounded-md hover:bg-slate-100">{l.label}</a>
            ))}
            <div className="flex gap-2 pt-2">
              <a href="#" className="flex-1 text-center text-[14px] text-[#475569] px-3 py-2 rounded-md border border-[#E2E8F0]">Sign in</a>
              <a href="#" className="flex-1 text-center text-[14px] text-white bg-[#4F46E5] px-3 py-2 rounded-md">Start Free</a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

function LiveMonitor() {
  // Always-on dark preview using stadium sample
  const s = SAMPLES.stadium;
  return (
    <div className="dark-canvas rounded-2xl overflow-hidden relative">
      <div className="aspect-[4/3] relative">
        <img src={s.url} alt="" className="absolute inset-0 w-full h-full object-cover opacity-95" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#0F172A]/40" />
        <BBoxOverlay bboxes={s.bboxes} klass="person" keySalt="lm" />
        {/* top-left LIVE */}
        <div className="absolute top-3 left-3"><LiveDot/></div>
        {/* top-right count */}
        <div className="absolute top-3 right-3 px-2.5 py-1.5 rounded-md bg-black/55 backdrop-blur-sm border border-white/10 mono text-[12px] text-white">
          <span className="text-[#22C55E]">●</span> <CountUpOnView to={247}/> people
        </div>
        {/* bottom-left confidence + meta */}
        <div className="absolute bottom-3 left-3 flex flex-col gap-1.5">
          <div className="px-2.5 py-1 rounded-md bg-black/55 backdrop-blur-sm border border-white/10 mono text-[11px] text-white">
            conf <span className="text-emerald-300">94.2%</span> · NMS <span className="text-cyan-300">0.5</span>
          </div>
          <div className="px-2.5 py-1 rounded-md bg-black/55 backdrop-blur-sm border border-white/10 mono text-[11px] text-white">
            inference <span className="text-amber-300">78ms</span> · YOLOv8m
          </div>
        </div>
        {/* bottom-right cam id */}
        <div className="absolute bottom-3 right-3 mono text-[10px] text-white/60 tracking-[0.16em]">CAM-04 · 2026-05-08 14:32:07</div>
      </div>
      {/* small footer strip */}
      <div className="px-3.5 py-2.5 border-t border-[#1E293B] bg-[#0b1220] flex items-center justify-between">
        <div className="flex items-center gap-3 mono text-[11px] text-slate-400">
          <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-emerald-400"/>stream healthy</span>
          <span className="text-slate-600">|</span>
          <span>fps <span className="text-slate-200">29.7</span></span>
        </div>
        <div className="mono text-[11px] text-slate-400">queue <span className="text-slate-200">0</span></div>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section id="top" className="hero-mesh relative overflow-hidden">
      <div className="max-w-[1240px] mx-auto px-5 lg:px-8 pt-12 pb-16 lg:pt-16 lg:pb-24 grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <div className="lg:col-span-7">
          <Reveal>
            <a href="#demo" className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#E2E8F0] shadow-sm text-[12.5px]">
              <span aria-hidden>🎯</span>
              <span className="mono text-[10.5px] text-[#4F46E5] tracking-[0.16em]">NEW</span>
              <span className="text-[#475569]">·</span>
              <span className="text-[#0F172A]">Real-time multi-object counting at the edge</span>
            </a>
          </Reveal>
          <Reveal>
            <h1 className="mt-5 text-[44px] sm:text-[56px] lg:text-[64px] leading-[1.02] font-bold text-[#0F172A]">
              Count anything.<br/>
              Anywhere. <span className="text-[#4F46E5]">In real time.</span>
            </h1>
          </Reveal>
          <Reveal>
            <p className="mt-5 text-[17px] leading-[1.6] text-[#475569] max-w-[560px]">
              From stadium crowds to retail foot traffic to highway flow — get accurate counts, density maps, and zone alerts from any image, video, or live camera feed.
            </p>
          </Reveal>
          <Reveal>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a href="#demo" className="inline-flex items-center gap-2 text-[14px] font-medium text-white bg-[#4F46E5] hover:bg-[#4338CA] px-4 py-2.5 rounded-lg shadow-sm shadow-indigo-600/25">
                Try Live Demo <Icon.ArrowRight size={15}/>
              </a>
              <a href="#api" className="inline-flex items-center gap-2 text-[14px] font-medium text-[#0F172A] bg-white border border-[#E2E8F0] hover:border-[#CBD5E1] px-4 py-2.5 rounded-lg">
                Read the API Docs
              </a>
            </div>
          </Reveal>
          <Reveal>
            <div className="mt-10">
              <div className="mono text-[10.5px] text-[#94A3B8] tracking-[0.18em] mb-3">DEPLOYED AT</div>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-[#94A3B8]">
                {[
                  ['ACME', 'STADIUM'],
                  ['METRO', 'TRANSIT'],
                  ['WESTFIELD', 'RETAIL'],
                  ['CITY OF', 'SINGAPORE'],
                  ['RETAIL', 'NEXT'],
                ].map(([a, b], i) => (
                  <div key={i} className="flex items-center gap-1.5 grayscale opacity-80 hover:opacity-100 transition-opacity">
                    <div className="w-5 h-5 rounded-sm bg-slate-300/60 flex items-center justify-center">
                      <div className="w-2 h-2 rounded-sm bg-slate-500/70"/>
                    </div>
                    <span className="font-semibold text-[12px] tracking-[0.12em]">{a}</span>
                    <span className="text-[12px] tracking-[0.12em]">{b}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
        <div className="lg:col-span-5">
          <Reveal className="relative">
            <LiveMonitor/>
            {/* floating stat chips */}
            <div className="hidden lg:flex absolute -left-6 top-10 z-10 items-center gap-2 bg-white border border-[#E2E8F0] rounded-xl px-3 py-2 shadow-sm">
              <div className="w-7 h-7 rounded-md bg-emerald-50 flex items-center justify-center text-emerald-600">
                <Icon.Activity size={14}/>
              </div>
              <div>
                <div className="mono text-[15px] font-semibold text-[#0F172A]">78ms</div>
                <div className="text-[10.5px] text-[#64748B]">inference</div>
              </div>
            </div>
            <div className="hidden lg:flex absolute -right-4 -bottom-4 z-10 items-center gap-2 bg-white border border-[#E2E8F0] rounded-xl px-3 py-2 shadow-sm">
              <div className="w-7 h-7 rounded-md bg-indigo-50 flex items-center justify-center text-[#4F46E5]">
                <Icon.Cpu size={14}/>
              </div>
              <div>
                <div className="mono text-[15px] font-semibold text-[#0F172A]">YOLOv8m</div>
                <div className="text-[10.5px] text-[#64748B]">+ CSRNet</div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function StatsStrip() {
  const stats = [
    { v: '2.1M+', d: 'images analyzed' },
    { v: '<80ms', d: 'median inference time' },
    { v: '99.1%', d: 'accuracy on benchmark crowds' },
    { v: '60+', d: 'industries deployed' },
  ];
  return (
    <section className="border-y border-[#E2E8F0] bg-white/70 backdrop-blur-sm">
      <div className="max-w-[1240px] mx-auto px-5 lg:px-8 py-7 grid grid-cols-2 lg:grid-cols-4 gap-y-5 gap-x-8">
        {stats.map((s, i) => (
          <Reveal key={i} className="flex flex-col">
            <div className="mono text-[28px] sm:text-[32px] font-semibold text-[#0F172A] tracking-[-0.02em]">{s.v}</div>
            <div className="text-[12.5px] text-[#64748B] mt-0.5">{s.d}</div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

window.Navbar = Navbar;
window.Hero = Hero;
window.StatsStrip = StatsStrip;
window.Logo = Logo;
