// Bottom: API, Compliance, Testimonials, Pricing, FAQ, Final CTA, Footer, FAB

function APISection() {
  const code = `from tally import Client

t = Client(api_key="sk_live_...")

# Batch image processing
results = t.detect.batch([
    "frames/cam-04-001.jpg",
    "frames/cam-04-002.jpg",
    "frames/cam-04-003.jpg",
], model="yolov8m", conf=0.45)

for r in results:
    print(r.count, r.confidence, len(r.bboxes))
    print(r.density_url)
# 247 0.942 247 https://cdn.tally.dev/heat/...
# 251 0.939 251 https://cdn.tally.dev/heat/...
# 253 0.945 253 https://cdn.tally.dev/heat/...`;

  return (
    <section id="api" className="py-20 lg:py-24">
      <div className="max-w-[1240px] mx-auto px-5 lg:px-8">
        <Reveal>
          <SectionHeader
            kicker="API & INTEGRATION"
            title="Boring infrastructure that just works."
            sub="REST endpoint, native SDKs, and an edge runtime. The same response shape regardless of input source."
          />
        </Reveal>

        <div className="mt-10 grid lg:grid-cols-12 gap-5">
          <Reveal className="lg:col-span-5">
            <div className="grid sm:grid-cols-3 lg:grid-cols-1 gap-3">
              {[
                { icon: Icon.Globe, k: 'REST API', v: 'OpenAPI 3.1, JSON in/out, idempotency keys.' },
                { icon: Icon.Code,  k: 'Python SDK', v: 'pip install tally — typed, async, batch helpers.' },
                { icon: Icon.Server, k: 'Edge Runtime', v: 'Docker container, GPU-optional, on-prem ready.' },
              ].map((x, i) => (
                <div key={i} className="card-lift rounded-xl bg-white border border-[#E2E8F0] p-4 flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-indigo-50 border border-indigo-200 flex items-center justify-center text-[#4F46E5] shrink-0">
                    <x.icon size={16}/>
                  </div>
                  <div>
                    <div className="text-[14px] font-semibold text-[#0F172A]">{x.k}</div>
                    <div className="text-[12.5px] text-[#64748B] mt-0.5">{x.v}</div>
                  </div>
                </div>
              ))}
            </div>
            <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-1.5 text-[12.5px] text-[#475569]">
              {[
                '<100ms median inference',
                'Batch endpoint up to 64 images',
                'RTSP stream support',
                'On-prem Docker container',
                'OpenAPI 3.1 spec',
                'GPU optional (CPU fallback)',
              ].map((b,i) => (
                <li key={i} className="flex items-center gap-1.5"><Icon.Check size={13} className="text-emerald-600"/>{b}</li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="lg:col-span-7">
            <CodeBlock language="python" code={code}/>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Compliance() {
  const badges = [
    { icon: Icon.Shield, label: 'GDPR' },
    { icon: Icon.Lock,   label: 'SOC 2 Type II' },
    { icon: Icon.Shield, label: 'ISO 27001' },
    { icon: Icon.EyeOff, label: 'Faces blurred by default' },
    { icon: Icon.Server, label: 'On-prem option' },
    { icon: Icon.Database, label: 'Audit logs included' },
  ];
  return (
    <section className="py-12">
      <div className="max-w-[1240px] mx-auto px-5 lg:px-8">
        <Reveal>
          <div className="rounded-2xl bg-white border border-[#E2E8F0] p-5 lg:p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="mono text-[10.5px] text-[#4F46E5] tracking-[0.18em]">PRIVACY & COMPLIANCE</div>
                <div className="mt-1.5 text-[14px] text-[#475569] max-w-[680px]">
                  We detect people, not identities. Faces are blurred at ingestion unless explicitly opted in for re-ID workflows.
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {badges.map((b, i) => (
                  <span key={i} className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-[12px] text-[#0F172A]">
                    <b.icon size={13} className="text-[#475569]"/> {b.label}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Testimonials() {
  const quotes = [
    {
      q: 'We replaced four spotters per match with one camera per section. The verdict cards killed the audit complaints overnight.',
      n: 'Operations Director', co: 'Northgate Stadium Group',
    },
    {
      q: 'The density-map cross-check is the reason we picked them. We can defend a number to our regulator and that\'s the whole game.',
      n: 'Smart Cities Lead', co: 'Municipality of Rotterdam',
    },
    {
      q: 'We integrated the SDK in an afternoon. RTSP in, JSON out, retries handled. It just runs.',
      n: 'VP Engineering', co: 'Greenleaf Retail',
    },
    {
      q: '99.4% uptime over 13 months across 612 cameras. We\'ve stopped thinking about it, which is the highest compliment.',
      n: 'Head of Platform', co: 'Pacific Transit Authority',
    },
    {
      q: 'Before Tally we had spreadsheets. Now we have a feed our COO checks at 7am.',
      n: 'Director of Analytics', co: 'Westmark Mall Holdings',
    },
    {
      q: 'The on-prem container was non-negotiable for us. Same model, same numbers, our hardware. Done.',
      n: 'Security Architect', co: 'Apex Manufacturing',
    },
  ];
  return (
    <section className="py-20 lg:py-24">
      <div className="max-w-[1240px] mx-auto px-5 lg:px-8">
        <Reveal>
          <SectionHeader
            kicker="CUSTOMERS"
            title="Operators who stopped thinking about counts."
            sub=""
          />
        </Reveal>
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
          {quotes.map((q, i) => (
            <Reveal key={i}>
              <div className="card-lift h-full rounded-2xl bg-white border border-[#E2E8F0] p-5 flex flex-col">
                <div className="text-[#4F46E5] text-[28px] leading-none font-serif">“</div>
                <p className="mt-1 text-[14px] leading-[1.6] text-[#0F172A]">{q.q}</p>
                <div className="mt-4 pt-4 border-t border-[#E2E8F0] flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-cyan-400"/>
                  <div>
                    <div className="text-[13px] font-medium text-[#0F172A]">{q.n}</div>
                    <div className="mono text-[11px] text-[#64748B]">{q.co}</div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  const plans = [
    {
      name: 'Free', price: '$0', sub: 'For exploring',
      features: ['500 images / month', 'Fast model only', 'Community support', '1 user', 'No RTSP streams'],
      cta: 'Start free', highlight: false,
    },
    {
      name: 'Pro', price: '$499', sub: 'per month',
      features: ['50,000 images / month', '5 RTSP streams', 'All models incl. Accurate', 'Density mode + heatmaps', 'Slack & webhook alerts', 'Priority support'],
      cta: 'Start 14-day trial', highlight: true,
    },
    {
      name: 'Enterprise', price: 'Custom', sub: 'For scale',
      features: ['Unlimited images & streams', 'On-prem / edge runtime', 'Custom-trained models', 'SOC 2 + DPA', 'SLA 99.95%', 'Solutions engineer'],
      cta: 'Talk to sales', highlight: false,
    },
  ];
  return (
    <section id="pricing" className="py-20 lg:py-24">
      <div className="max-w-[1240px] mx-auto px-5 lg:px-8">
        <Reveal>
          <SectionHeader
            kicker="PRICING"
            title="Pay for what you count."
            sub="No per-camera markups. No reservation fees. Bring your own GPU on Pro and Enterprise."
            align="center" max={640}
          />
        </Reveal>

        <div className="mt-10 grid md:grid-cols-3 gap-4 lg:gap-5">
          {plans.map((p, i) => (
            <Reveal key={i}>
              <div className={`relative h-full rounded-2xl border p-6 flex flex-col ${p.highlight ? 'bg-white border-transparent shadow-[0_0_0_1px_rgba(79,70,229,0.18),0_20px_40px_-20px_rgba(79,70,229,0.25)]' : 'bg-white border-[#E2E8F0]'}`}>
                {p.highlight && (
                  <>
                    <div className="absolute inset-0 rounded-2xl pointer-events-none" style={{
                      background: 'linear-gradient(180deg, rgba(79,70,229,0.06), rgba(6,182,212,0.04))'
                    }}/>
                    <div className="absolute -top-px left-0 right-0 h-px rounded-t-2xl bg-gradient-to-r from-[#4F46E5] via-[#06B6D4] to-[#4F46E5]"/>
                    <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 mono text-[10.5px] tracking-[0.14em] bg-[#4F46E5] text-white px-2 py-0.5 rounded-full">
                      MOST POPULAR
                    </span>
                  </>
                )}
                <div className="relative">
                  <div className="text-[14px] font-semibold text-[#0F172A]">{p.name}</div>
                  <div className="mt-3 flex items-baseline gap-1.5">
                    <div className="mono text-[36px] font-semibold text-[#0F172A] tracking-[-0.02em]">{p.price}</div>
                    <div className="text-[13px] text-[#64748B]">{p.sub}</div>
                  </div>
                  <ul className="mt-5 space-y-2">
                    {p.features.map((f, j) => (
                      <li key={j} className="flex items-start gap-2 text-[13px] text-[#0F172A]">
                        <Icon.Check size={14} className="mt-[3px] text-emerald-600 shrink-0"/>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <a href="#" className={`mt-6 inline-flex items-center justify-center gap-1.5 w-full text-[13.5px] font-medium px-4 py-2.5 rounded-lg transition-colors
                    ${p.highlight ? 'text-white bg-[#4F46E5] hover:bg-[#4338CA] shadow-sm shadow-indigo-600/25' : 'text-[#0F172A] bg-white border border-[#E2E8F0] hover:border-[#CBD5E1]'}`}>
                    {p.cta} <Icon.ArrowRight size={14}/>
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const items = [
    { q: 'How accurate is the count in very dense crowds (>500 people)?',
      a: 'Above ~500 we route to CSRNet density estimation by default and reconcile with bbox detections. Production accuracy is ±3% on stadium and platform feeds. Larger gaps are flagged on the verdict.' },
    { q: 'What\'s the difference between bbox count and density-map count?',
      a: 'Bbox count counts each detection box. Density-map count integrates a per-pixel density estimate. Bbox is precise per-individual; density is robust to occlusion. We always run both above 500.' },
    { q: 'Can I deploy on-prem or at the edge?',
      a: 'Yes. We ship a Docker container with the same model and verdict semantics. Runs CPU-only or with a single T4-class GPU. No outbound calls in offline mode.' },
    { q: 'Do you store the images we send?',
      a: 'By default we store the verdict and a hashed reference to the frame; the frame itself is dropped after 30 days. You can opt into zero-retention or BYO storage.' },
    { q: 'How do you handle privacy and faces?',
      a: 'Faces are blurred at ingestion. We detect people, not identities. Re-ID is opt-in and gated by a separate role; even then, identifiers are pseudonymized.' },
    { q: 'Can I train a custom model for my own object class?',
      a: 'Yes — upload 50+ labelled images and we fine-tune YOLOv8m or x. Training takes 20–40 minutes. The same verdict format applies.' },
    { q: 'What hardware do I need for live RTSP processing?',
      a: 'A single T4 handles ~12 streams at 1080p/15fps with the Balanced model. CPU-only is fine for 2-3 streams. We profile your workload during onboarding.' },
    { q: 'How do alerts and webhooks work?',
      a: 'Define a rule (zone count, density, dwell, line crossing). On breach we POST to your webhook with the verdict ID. Retries are exponential with a 5-minute ceiling and a dead-letter queue.' },
  ];
  const [open, setOpen] = React.useState(0);
  return (
    <section className="py-20 lg:py-24">
      <div className="max-w-[920px] mx-auto px-5 lg:px-8">
        <Reveal>
          <SectionHeader kicker="FAQ" title="Questions we get a lot." sub="" align="center" max={520}/>
        </Reveal>
        <div className="mt-8 rounded-2xl bg-white border border-[#E2E8F0] overflow-hidden">
          {items.map((it, i) => {
            const isOpen = open === i;
            return (
              <div key={i} className={`border-b border-[#E2E8F0] last:border-b-0`}>
                <button onClick={() => setOpen(isOpen ? -1 : i)}
                  className="w-full text-left px-5 py-4 flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors">
                  <span className="text-[14.5px] font-medium text-[#0F172A]">{it.q}</span>
                  <span className={`shrink-0 w-7 h-7 rounded-full border border-[#E2E8F0] flex items-center justify-center text-[#475569] transition-transform ${isOpen ? 'rotate-45' : ''}`}>
                    <Icon.Plus size={14}/>
                  </span>
                </button>
                <div className={`grid transition-all duration-300 ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                  <div className="overflow-hidden">
                    <div className="px-5 pb-4 text-[13.5px] text-[#475569] leading-[1.6]">{it.a}</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="px-5 lg:px-8 pb-20 lg:pb-24">
      <Reveal>
        <div className="max-w-[1240px] mx-auto rounded-3xl px-8 lg:px-14 py-14 lg:py-20 text-center relative overflow-hidden border border-indigo-200"
          style={{
            background: 'radial-gradient(700px 280px at 80% 0%, rgba(6,182,212,0.18), transparent 60%), radial-gradient(700px 320px at 0% 100%, rgba(79,70,229,0.18), transparent 60%), linear-gradient(180deg, #EEF2FF 0%, #F5F3FF 60%, #ECFEFF 100%)',
          }}>
          <div className="mono text-[10.5px] text-[#4F46E5] tracking-[0.18em]">LET'S COUNT</div>
          <h2 className="mt-2 text-[36px] sm:text-[52px] font-semibold text-[#0F172A] tracking-[-0.02em]">
            Stop counting. Start measuring.
          </h2>
          <p className="mt-3 text-[15.5px] text-[#475569] max-w-[560px] mx-auto">
            14-day trial, no credit card. Wire a camera in an hour.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a href="#" className="inline-flex items-center gap-2 text-[14px] font-medium text-white bg-[#4F46E5] hover:bg-[#4338CA] px-4 py-2.5 rounded-lg shadow-sm shadow-indigo-600/30">
              Start Free Trial <Icon.ArrowRight size={15}/>
            </a>
            <a href="#" className="inline-flex items-center gap-2 text-[14px] font-medium text-[#0F172A] bg-white border border-[#E2E8F0] px-4 py-2.5 rounded-lg">
              Talk to a solutions engineer
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function Footer() {
  const cols = [
    { h: 'Product', items: ['Live Demo','Use Cases','Models','Pricing','Changelog'] },
    { h: 'Solutions', items: ['Stadiums','Retail','Transportation','Smart Cities','Workplace'] },
    { h: 'Developers', items: ['API Docs','Python SDK','Edge Runtime','Webhooks','Status'] },
    { h: 'Company', items: ['About','Customers','Careers','Privacy','Contact'] },
  ];
  return (
    <footer className="border-t border-[#E2E8F0] bg-white">
      <div className="max-w-[1240px] mx-auto px-5 lg:px-8 py-14">
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-10">
          <div className="lg:col-span-1">
            <Logo/>
            <p className="mt-3 text-[12.5px] text-[#64748B] leading-[1.6] max-w-[220px]">
              Real-time multi-object counting. Boring infrastructure that just works.
            </p>
          </div>
          {cols.map((c, i) => (
            <div key={i}>
              <div className="mono text-[10.5px] text-[#94A3B8] tracking-[0.18em]">{c.h.toUpperCase()}</div>
              <ul className="mt-3 space-y-2">
                {c.items.map(x => (
                  <li key={x}><a href="#" className="text-[13px] text-[#475569] hover:text-[#0F172A]">{x}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-6 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="mono text-[11px] text-[#94A3B8]">© 2026 Tally Technologies, Inc.</div>
            <a href="#" className="text-[11px] text-[#64748B] hover:text-[#0F172A]">Privacy</a>
            <a href="#" className="text-[11px] text-[#64748B] hover:text-[#0F172A]">Terms</a>
            <a href="#" className="text-[11px] text-[#64748B] hover:text-[#0F172A]">DPA</a>
          </div>
          <div className="flex items-center gap-2 text-[#64748B]">
            <a href="#" className="w-7 h-7 rounded-md border border-[#E2E8F0] flex items-center justify-center hover:text-[#0F172A]"><Icon.Github size={14}/></a>
            <a href="#" className="w-7 h-7 rounded-md border border-[#E2E8F0] flex items-center justify-center hover:text-[#0F172A]"><Icon.Twitter size={14}/></a>
            <a href="#" className="w-7 h-7 rounded-md border border-[#E2E8F0] flex items-center justify-center hover:text-[#0F172A]"><Icon.Linkedin size={14}/></a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FloatingCTA() {
  const [shown, setShown] = React.useState(false);
  React.useEffect(() => {
    const onScroll = () => setShown(window.scrollY > 600);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <a href="#demo"
      className={`fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 px-3.5 py-2.5 rounded-full bg-[#0F172A] text-white text-[13px] font-medium shadow-lg shadow-slate-900/30 border border-white/10 transition-all duration-300
        ${shown ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3 pointer-events-none'}`}>
      <span aria-hidden>🎯</span> Try the demo <Icon.ArrowRight size={14}/>
    </a>
  );
}

window.APISection = APISection;
window.Compliance = Compliance;
window.Testimonials = Testimonials;
window.Pricing = Pricing;
window.FAQ = FAQ;
window.FinalCTA = FinalCTA;
window.Footer = Footer;
window.FloatingCTA = FloatingCTA;
