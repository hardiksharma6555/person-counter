// Mid sections: Use cases, Tutorial blocks, Pipeline, Capabilities, Heatmap showcase, Comparison, Industries, Alerts

function SectionHeader({ kicker, title, sub, id, align = 'left', max = 720 }) {
  return (
    <div id={id} className={align === 'center' ? 'text-center mx-auto' : ''} style={{ maxWidth: max }}>
      {kicker && <div className="mono text-[10.5px] text-[#4F46E5] tracking-[0.18em]">{kicker}</div>}
      <h2 className="mt-2 text-[30px] sm:text-[40px] font-semibold text-[#0F172A]">{title}</h2>
      {sub && <p className="mt-3 text-[15.5px] text-[#475569] leading-[1.6]">{sub}</p>}
    </div>
  );
}

function FeatureCard({ icon: Ico, color = 'indigo', title, bullets, link = 'See example →' }) {
  const tints = {
    indigo: 'bg-indigo-50 text-[#4F46E5] border-indigo-200',
    cyan:   'bg-cyan-50 text-cyan-700 border-cyan-200',
    emerald:'bg-emerald-50 text-emerald-700 border-emerald-200',
    amber:  'bg-amber-50 text-amber-700 border-amber-200',
    rose:   'bg-rose-50 text-rose-700 border-rose-200',
    slate:  'bg-slate-100 text-slate-700 border-slate-200',
  };
  return (
    <div className="card-lift rounded-2xl bg-white border border-[#E2E8F0] p-5 lg:p-6 flex flex-col h-full">
      <div className={`w-10 h-10 rounded-lg border flex items-center justify-center ${tints[color]}`}>
        <Ico size={18}/>
      </div>
      <div className="mt-4 text-[16px] font-semibold text-[#0F172A]">{title}</div>
      <ul className="mt-2.5 space-y-1.5 flex-1">
        {bullets.map((b, i) => (
          <li key={i} className="flex items-start gap-2 text-[13px] text-[#475569]">
            <span className="mt-[7px] block w-1 h-1 rounded-full bg-slate-400"/>
            <span>{b}</span>
          </li>
        ))}
      </ul>
      <a href="#" className="mt-4 text-[12.5px] text-[#4F46E5] hover:text-[#4338CA] inline-flex items-center gap-1">
        {link}
      </a>
    </div>
  );
}

function UseCases() {
  const cases = [
    { icon: Icon.Users, color: 'indigo', title: 'Crowd & Event Safety',
      bullets: ['Stadium occupancy across cameras', 'Festival density & flow analytics', 'Evacuation triggers via webhook', 'Real-time overcrowding alerts'] },
    { icon: Icon.ShoppingBag, color: 'cyan', title: 'Retail Foot Traffic',
      bullets: ['Entry / exit counts by hour', 'Dwell-time heatmaps per aisle', 'Conversion analytics', 'A/B layout testing'] },
    { icon: Icon.Clock, color: 'amber', title: 'Queue Monitoring',
      bullets: ['Live queue length per lane', 'Wait-time prediction', 'Staff-deployment alerts', 'SLA tracking & history'] },
    { icon: Icon.Building, color: 'emerald', title: 'Office & Workplace',
      bullets: ['Floor utilization metrics', 'Meeting-room occupancy', 'Hot-desk analytics', 'Hybrid-work insights'] },
    { icon: Icon.Car, color: 'rose', title: 'Traffic & Mobility',
      bullets: ['Vehicle counts by class', 'Pedestrian flow direction', 'Intersection analytics', 'Signal-timing optimization'] },
    { icon: Icon.MapPin, color: 'slate', title: 'Smart Cities',
      bullets: ['Park & plaza usage', 'Transit station flow', 'Public event attendance', 'Urban-planning datasets'] },
  ];
  return (
    <section id="use-cases" className="py-20 lg:py-24">
      <div className="max-w-[1240px] mx-auto px-5 lg:px-8">
        <Reveal>
          <SectionHeader
            kicker="USE CASES"
            title="Built for every counting scenario."
            sub="Same model, same API. Tune class, threshold, and zones for your domain."
          />
        </Reveal>
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
          {cases.map((c, i) => (
            <Reveal key={i}><FeatureCard {...c}/></Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function TutorialBlock({ id, idx, title, badge = '2 min', steps, code, language = 'python', screenshots }) {
  return (
    <section id={id} className="py-12 lg:py-14">
      <div className="max-w-[1240px] mx-auto px-5 lg:px-8">
        <Reveal>
          <div className="rounded-2xl border border-[#EADFC6] shadow-sm" style={{ background: '#FEFCF7' }}>
            <div className="flex flex-wrap items-center justify-between gap-3 px-6 lg:px-8 pt-6">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white border border-[#EADFC6] mono text-[10.5px] text-amber-800 tracking-[0.14em]">
                  TUTORIAL · {badge}
                </span>
                <span className="mono text-[11px] text-[#94A3B8]">#{String(idx).padStart(2,'0')}</span>
              </div>
              <a href="#" className="text-[12.5px] text-[#4F46E5] hover:text-[#4338CA] inline-flex items-center gap-1">
                Open in docs <Icon.ArrowUpRight size={13}/>
              </a>
            </div>

            <div className="px-6 lg:px-8 pt-3 pb-2">
              <h3 className="text-[24px] sm:text-[28px] font-semibold text-[#0F172A]">{title}</h3>
            </div>

            <div className="px-6 lg:px-8 pb-6 grid lg:grid-cols-3 gap-5">
              {steps.map((s, i) => (
                <div key={i} className="rounded-xl bg-white border border-[#EADFC6] overflow-hidden">
                  <div className="aspect-[5/3] relative bg-gradient-to-br from-[#FAF5E8] to-[#F4ECD8]">
                    {screenshots[i]}
                  </div>
                  <div className="p-4">
                    <div className="flex items-center gap-2">
                      <span className="mono text-[10.5px] font-semibold text-amber-800 bg-amber-100 border border-amber-200 px-1.5 py-0.5 rounded">
                        STEP {i+1}
                      </span>
                      <div className="text-[14px] font-semibold text-[#0F172A]">{s.title}</div>
                    </div>
                    <p className="mt-1.5 text-[12.5px] text-[#475569] leading-[1.55]">{s.body}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="px-6 lg:px-8 pb-6">
              <CodeBlock language={language} code={code}/>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// Tiny mocked UI screenshots inside tutorial cards
function MockUpload() {
  return (
    <div className="absolute inset-0 p-3.5">
      <div className="h-full rounded-lg border-2 border-dashed border-indigo-300 bg-white flex flex-col items-center justify-center text-center gap-1.5">
        <div className="w-8 h-8 rounded-md bg-indigo-50 border border-indigo-200 flex items-center justify-center text-[#4F46E5]">
          <Icon.Upload size={14}/>
        </div>
        <div className="text-[11px] font-medium text-[#0F172A]">Drop crowd.jpg here</div>
        <div className="mono text-[9.5px] text-[#94A3B8]">JPG · PNG · ≤ 10MB</div>
      </div>
    </div>
  );
}
function MockModelPicker() {
  return (
    <div className="absolute inset-0 p-3.5 flex items-center">
      <div className="w-full bg-white rounded-lg border border-[#E2E8F0] p-2.5">
        <div className="mono text-[9.5px] text-[#64748B] tracking-[0.14em] mb-1.5">MODEL</div>
        <div className="grid grid-cols-3 gap-1 p-1 bg-[#F1F5F9] rounded-md">
          <div className="text-center py-1 rounded text-[10px] text-[#64748B]">Fast</div>
          <div className="text-center py-1 rounded bg-white shadow-sm border border-[#E2E8F0] text-[10px] font-medium">Balanced</div>
          <div className="text-center py-1 rounded text-[10px] text-[#64748B]">Accurate</div>
        </div>
        <div className="mt-2 mono text-[9.5px] text-[#64748B] tracking-[0.14em]">CONF 0.45</div>
        <div className="mt-1 h-1 rounded-full bg-slate-200">
          <div className="h-full w-[45%] rounded-full bg-[#4F46E5]"/>
        </div>
      </div>
    </div>
  );
}
function MockVerdict() {
  return (
    <div className="absolute inset-0 p-3.5 flex flex-col gap-1.5">
      <div className="bg-white rounded-md border border-[#E2E8F0] px-2.5 py-1.5 flex items-center justify-between">
        <div className="mono text-[14px] font-semibold text-[#0F172A]">247</div>
        <div className="text-[9.5px] text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-full px-1.5 py-0.5">94.2%</div>
      </div>
      <div className="bg-white rounded-md border border-[#E2E8F0] px-2.5 py-1.5 flex items-end gap-1 h-10">
        {[10,18,14,40,52,46].map((h,i) => (
          <div key={i} className="flex-1 rounded-sm" style={{height: h, background: 'linear-gradient(180deg,#06B6D4,#4F46E5)'}}/>
        ))}
      </div>
      <div className="mono text-[9px] text-[#64748B]">density Δ −3 · OK</div>
    </div>
  );
}
function MockRTSP() {
  return (
    <div className="absolute inset-0 p-3.5">
      <div className="h-full rounded-lg bg-[#0F172A] border border-[#1E293B] p-2.5 mono text-[10px] text-slate-200 flex flex-col gap-1">
        <div className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"/>
          <span className="text-emerald-300">stream</span>
          <span className="text-slate-500">://</span>
        </div>
        <div className="text-cyan-300 break-all">rtsp://cam-04.dc1/live</div>
        <div className="text-slate-500">codec: H.265</div>
        <div className="text-slate-500">fps: 29.7</div>
        <div className="mt-auto text-emerald-300">connected ✓</div>
      </div>
    </div>
  );
}
function MockZones() {
  return (
    <div className="absolute inset-0 p-3.5">
      <div className="h-full rounded-lg bg-slate-200 relative overflow-hidden">
        <svg viewBox="0 0 100 60" preserveAspectRatio="none" className="absolute inset-0 w-full h-full">
          <polygon points="6,10 38,8 36,52 8,50" fill="rgba(79,70,229,0.18)" stroke="#4F46E5" strokeWidth="0.6" strokeDasharray="2 1.2"/>
          <polygon points="44,8 76,12 78,52 46,50" fill="rgba(6,182,212,0.18)" stroke="#06B6D4" strokeWidth="0.6" strokeDasharray="2 1.2"/>
          <polygon points="82,14 96,16 94,50 84,48" fill="rgba(244,63,94,0.18)" stroke="#F43F5E" strokeWidth="0.6" strokeDasharray="2 1.2"/>
          <text x="10" y="14" fontSize="3" fill="#4F46E5" fontFamily="JetBrains Mono">Z1</text>
          <text x="50" y="14" fontSize="3" fill="#06B6D4" fontFamily="JetBrains Mono">Z2</text>
          <text x="86" y="20" fontSize="3" fill="#F43F5E" fontFamily="JetBrains Mono">Z3</text>
        </svg>
      </div>
    </div>
  );
}
function MockWebhook() {
  return (
    <div className="absolute inset-0 p-3.5">
      <div className="h-full rounded-lg bg-white border border-[#E2E8F0] p-2.5 flex flex-col gap-1.5">
        <div className="flex items-center gap-1.5 text-[10.5px] font-medium text-[#0F172A]">
          <span className="w-4 h-4 rounded bg-rose-50 border border-rose-200 flex items-center justify-center text-rose-600">
            <Icon.AlertTriangle size={9}/>
          </span>
          Zone breach · #ops-alerts
        </div>
        <div className="text-[10px] text-[#475569]">South Stand &gt; 1500</div>
        <div className="mt-auto flex gap-1">
          <span className="text-[9px] px-1.5 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200">Slack</span>
          <span className="text-[9px] px-1.5 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200">PagerDuty</span>
        </div>
      </div>
    </div>
  );
}
function MockHeatmapMini() {
  return (
    <div className="absolute inset-0 p-3.5">
      <div className="h-full rounded-lg overflow-hidden bg-slate-300 relative">
        <div className="absolute inset-0 density-overlay opacity-90"/>
      </div>
    </div>
  );
}
function MockJSON() {
  return (
    <div className="absolute inset-0 p-3.5">
      <div className="h-full rounded-lg bg-[#0F172A] border border-[#1E293B] p-2.5 mono text-[9.5px] text-slate-300 leading-[1.5]">
        <span className="text-slate-500">{'{'}</span><br/>
        <span style={{paddingLeft:8}}/><span className="text-indigo-300">"count"</span>: <span className="text-amber-300">156</span>,<br/>
        <span style={{paddingLeft:8}}/><span className="text-indigo-300">"density"</span>: <span className="text-emerald-300">"…/heat.png"</span>,<br/>
        <span style={{paddingLeft:8}}/><span className="text-indigo-300">"zones"</span>: <span className="text-slate-500">[…]</span>,<br/>
        <span style={{paddingLeft:8}}/><span className="text-indigo-300">"alerts"</span>: <span className="text-rose-300">[1]</span><br/>
        <span className="text-slate-500">{'}'}</span>
      </div>
    </div>
  );
}

function Tutorials() {
  return null;
}

function Tutorial1() {
  return (
    <TutorialBlock
      id="tutorial-1"
      idx={1}
      title="Counting people in a single image"
      steps={[
        { title: 'Upload your image', body: 'Drag any JPG/PNG up to 10MB into the demo panel, or paste an image URL. Tally accepts everything from phone snaps to 4K stills.' },
        { title: 'Pick the right model', body: 'Use Fast for live preview, Balanced for production, Accurate for dense crowds (>200). Heuristics in the picker recommend one.' },
        { title: 'Read the verdict', body: 'Check both bbox count and density-map count. A gap larger than ±5% usually indicates occlusion — switch to Accurate.' },
      ]}
      screenshots={[<MockUpload/>, <MockModelPicker/>, <MockVerdict/>]}
      code={`import requests

r = requests.post("https://api.tally.dev/v1/detect",
  files={"image": open("crowd.jpg", "rb")},
  data={"model": "yolov8m", "conf": 0.45, "iou": 0.5})

print(r.json()["count"], r.json()["confidence"])
# 247 0.942`}
    />
  );
}

function Tutorial2() {
  return (
    <TutorialBlock
      id="tutorial-2"
      idx={2}
      badge="3 min"
      title="Setting up a live RTSP stream"
      language="bash"
      steps={[
        { title: 'Provide your stream URL', body: 'Paste any RTSP URL into the camera config panel. We support H.264 and H.265 with re-keying every 2s.' },
        { title: 'Define zones & thresholds', body: 'Draw polygons on the first frame. Set per-zone count limits — Tally watches each zone independently.' },
        { title: 'Connect a webhook', body: 'Pipe alerts into Slack, PagerDuty, or your own endpoint when zones breach thresholds. Retries with exponential backoff.' },
      ]}
      screenshots={[<MockRTSP/>, <MockZones/>, <MockWebhook/>]}
      code={`curl -X POST https://api.tally.dev/v1/streams \\
  -H "Authorization: Bearer $TALLY_API_KEY" \\
  -d '{
    "rtsp_url": "rtsp://cam-04.dc1/live",
    "zones": [{"id":"south","poly":[...]}],
    "webhook": "https://hooks.slack.com/..."
  }'`}
    />
  );
}

function Tutorial3() {
  return (
    <TutorialBlock
      id="tutorial-3"
      idx={3}
      badge="4 min"
      title="Building a density heatmap and zone alerts"
      language="json"
      steps={[
        { title: 'Upload a test frame', body: 'From your camera or an image file. Tally caches the frame as a reference for zone editing.' },
        { title: 'Toggle density mode', body: 'Switch from bbox to density estimation in the model picker. CSRNet kicks in automatically for crowds > 500.' },
        { title: 'Draw alert zones', body: 'Use the polygon tool to define areas. Set thresholds — e.g. density > 0.7 people/m² fires an alert.' },
      ]}
      screenshots={[<MockHeatmapMini/>, <MockZones/>, <MockJSON/>]}
      code={`{
  "count": 156,
  "confidence": 0.893,
  "density_map_url": "https://cdn.tally.dev/heat/abc123.png",
  "zones": [
    {"id": "platform", "count": 98, "density": 0.71, "alert": true},
    {"id": "stairs",   "count": 41, "density": 0.32, "alert": false},
    {"id": "exit",     "count": 17, "density": 0.18, "alert": false}
  ],
  "alerts": [
    {"zone": "platform", "rule": "density > 0.7", "fired_at": 1715180000}
  ]
}`}
    />
  );
}

// Pipeline — 6-step diagram
function Pipeline() {
  const ref = React.useRef(null);
  const [progress, setProgress] = React.useState(0);
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { setProgress(100); io.unobserve(el); } });
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const steps = [
    { icon: Icon.Camera, t: 'Ingest',       d: 'Image, video, RTSP, or live camera feed.' },
    { icon: Icon.Sliders, t: 'Pre-process', d: 'Resize, normalize, frame-sample if video.' },
    { icon: Icon.Target, t: 'Detect',       d: 'YOLOv8 returns bboxes + class probabilities.' },
    { icon: Icon.Filter, t: 'Filter (NMS)', d: 'Non-max suppression removes overlap by IoU.' },
    { icon: Icon.Layers, t: 'Cross-check',  d: 'CSRNet density map validates the count.' },
    { icon: Icon.Bell,   t: 'Report',       d: 'Counts, heatmap, zone breakdown, webhooks.' },
  ];
  return (
    <section className="py-20 lg:py-24">
      <div className="max-w-[1240px] mx-auto px-5 lg:px-8">
        <Reveal>
          <SectionHeader
            kicker="HOW IT WORKS"
            title="Six steps from pixel to count."
            sub="Each request runs the same pipeline. Per-step latency is in the verdict so you can tune what matters."
          />
        </Reveal>

        <div ref={ref} className="mt-12 relative">
          <div className="hidden lg:block absolute top-9 left-[7%] right-[7%] h-[2px] rounded-full bg-slate-200 overflow-hidden">
            <div className="pipe-fill h-full" style={{ width: `${progress}%` }}/>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-y-6 gap-x-3">
            {steps.map((s, i) => (
              <Reveal key={i} className="text-center px-2">
                <div className="mx-auto relative w-[72px] h-[72px] rounded-2xl bg-white border border-[#E2E8F0] shadow-sm flex items-center justify-center text-[#4F46E5]">
                  <s.icon size={26}/>
                  <span className="absolute -top-2 left-1/2 -translate-x-1/2 mono text-[10px] bg-[#4F46E5] text-white px-1.5 py-0.5 rounded">
                    {String(i+1).padStart(2,'0')}
                  </span>
                </div>
                <div className="mt-3 text-[14px] font-semibold text-[#0F172A]">{s.t}</div>
                <div className="mt-1 text-[12px] text-[#64748B] leading-[1.5]">{s.d}</div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Capabilities() {
  const caps = [
    { icon: Icon.Boxes,    color: 'indigo', title: 'Multi-class Detection',
      bullets: ['People, vehicles (car/truck/bike)', 'Animals, custom objects', 'Fine-tune on 50+ images', 'Class-aware confidence per box'] },
    { icon: Icon.Flame,    color: 'rose', title: 'Density Estimation',
      bullets: ['CSRNet-based heatmaps', 'Robust above 500 people', 'Handles motion blur', 'Per-m² density maps'] },
    { icon: Icon.Pin,      color: 'cyan', title: 'Multi-Object Tracking',
      bullets: ['ByteTrack persistent IDs', 'Re-ID after occlusion', 'Cross-camera identity', '60 FPS tracking on T4'] },
    { icon: Icon.Clock,    color: 'amber', title: 'Dwell Time Analytics',
      bullets: ['Per-person time-in-zone', 'Average loiter time', 'Hotspot identification', 'Time-of-day heat overlays'] },
    { icon: Icon.MapPin,   color: 'emerald', title: 'Zone & Line Counts',
      bullets: ['Polygon and line counters', 'Enter/exit deltas', 'Direction-aware flow', 'Per-zone thresholds'] },
    { icon: Icon.Zap,      color: 'slate', title: 'Real-time Alerts',
      bullets: ['Webhooks with retries', 'Overcrowding triggers', 'Queue threshold rules', 'Absence/abnormal-flow rules'] },
  ];
  return (
    <section id="capabilities" className="py-20 lg:py-24">
      <div className="max-w-[1240px] mx-auto px-5 lg:px-8">
        <Reveal>
          <SectionHeader
            kicker="CAPABILITIES"
            title="More than just counting."
            sub="The same pipeline produces tracking, dwell time, density, and alerts — no extra integration."
          />
        </Reveal>
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
          {caps.map((c, i) => <Reveal key={i}><FeatureCard {...c}/></Reveal>)}
        </div>
      </div>
    </section>
  );
}

// Density showcase
function HeatmapShowcase() {
  const s = SAMPLES.stadium;
  return (
    <section className="py-20 lg:py-24">
      <div className="max-w-[1240px] mx-auto px-5 lg:px-8">
        <Reveal>
          <SectionHeader
            kicker="DENSITY MAP"
            title="Bounding boxes break down. Density doesn't."
            sub="For dense crowds, density estimation outperforms object detection. We run both and reconcile the counts."
          />
        </Reveal>

        <div className="mt-10 grid lg:grid-cols-2 gap-5">
          <Reveal>
            <div className="dark-canvas rounded-2xl overflow-hidden">
              <div className="px-3.5 py-2 border-b border-[#1E293B] flex items-center justify-between bg-[#0b1220]">
                <div className="flex items-center gap-2"><LiveDot label="BBOX"/></div>
                <div className="mono text-[11px] text-slate-400">247 people · YOLOv8m</div>
              </div>
              <div className="aspect-[5/3] relative">
                <img src={s.url} className="absolute inset-0 w-full h-full object-cover" alt=""/>
                <BBoxOverlay bboxes={s.bboxes} klass="person" keySalt="hm-bbox" showLabels={false}/>
              </div>
            </div>
          </Reveal>
          <Reveal>
            <div className="dark-canvas rounded-2xl overflow-hidden">
              <div className="px-3.5 py-2 border-b border-[#1E293B] flex items-center justify-between bg-[#0b1220]">
                <div className="flex items-center gap-2"><LiveDot label="DENSITY"/></div>
                <div className="mono text-[11px] text-slate-400">244 people · CSRNet</div>
              </div>
              <div className="aspect-[5/3] relative">
                <img src={s.url} className="absolute inset-0 w-full h-full object-cover opacity-90" alt=""/>
                <div className="absolute inset-0 density-overlay"/>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal>
          <div className="mt-6 rounded-xl bg-white border border-[#E2E8F0] p-4 flex flex-wrap items-center gap-4">
            <div className="mono text-[11px] text-[#64748B] tracking-[0.16em]">DENSITY (people / m²)</div>
            <div className="flex items-center gap-2 flex-1 min-w-[280px]">
              <span className="mono text-[11px] text-[#64748B]">0</span>
              <div className="flex-1 h-2 rounded-full" style={{background: 'linear-gradient(90deg, #22C55E, #F59E0B, #EF4444)'}}/>
              <span className="mono text-[11px] text-[#64748B]">500+</span>
            </div>
            <div className="text-[12px] text-[#475569]">
              We reconcile bbox & density counts; large gaps (&gt;5%) are flagged on the verdict.
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// Comparison
function Comparison() {
  const ref = React.useRef(null);
  const [seen, setSeen] = React.useState(false);
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { setSeen(true); io.unobserve(el); } });
    }, { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const left = [
    { l: 'Spotter deployment', v: 100 },
    { l: 'Visual counting',    v: 100 },
    { l: 'Tally aggregation',  v: 100 },
    { l: 'Reporting',          v: 100 },
  ];
  return (
    <section ref={ref} className="py-20 lg:py-24">
      <div className="max-w-[1240px] mx-auto px-5 lg:px-8">
        <Reveal>
          <SectionHeader
            kicker="MANUAL VS TALLY"
            title="Stop deploying spotters. Stop tallying clipboards."
            sub="A single API replaces a clipboard, a Sharpie, and four hours of overtime."
          />
        </Reveal>

        <div className="mt-10 grid lg:grid-cols-2 gap-5">
          <Reveal>
            <div className="rounded-2xl bg-white border border-[#E2E8F0] p-6">
              <div className="flex items-center justify-between">
                <div className="text-[15px] font-semibold text-[#0F172A]">Manual counting</div>
                <span className="mono text-[10.5px] text-[#94A3B8] tracking-[0.14em]">LEGACY</span>
              </div>
              <div className="mt-5 space-y-3">
                {left.map((b, i) => (
                  <div key={i}>
                    <div className="flex items-center justify-between text-[12.5px] text-[#475569]">
                      <span>{b.l}</span>
                      <span className="mono text-[#0F172A]">100%</span>
                    </div>
                    <div className="mt-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full rounded-full bg-slate-400 transition-all duration-1000" style={{ width: seen ? `${b.v}%` : '0%', transitionDelay: `${i*100}ms` }}/>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 pt-5 border-t border-[#E2E8F0]">
                <div className="mono text-[20px] font-semibold text-[#0F172A]">~3 hours per venue</div>
                <div className="mono text-[12.5px] text-rose-600 mt-0.5">±15% error</div>
                <div className="mt-2 text-[13px] text-[#64748B]">Doesn't scale, doesn't run 24/7, doesn't argue with the result.</div>
              </div>
            </div>
          </Reveal>

          <Reveal>
            <div className="relative rounded-2xl bg-white border border-[#4F46E5]/30 p-6 shadow-[0_0_0_4px_rgba(79,70,229,0.06)]">
              <div className="absolute -top-px -left-px -right-px h-px bg-gradient-to-r from-[#4F46E5] via-[#06B6D4] to-[#4F46E5] rounded-t-2xl"/>
              <div className="flex items-center justify-between">
                <div className="text-[15px] font-semibold text-[#0F172A]">Tally cloud counting</div>
                <span className="mono text-[10.5px] text-[#4F46E5] tracking-[0.14em]">PRESENT</span>
              </div>

              <div className="mt-5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                <div className="mono text-[10.5px] text-[#64748B] tracking-[0.14em]">SINGLE API CALL</div>
                <pre className="mono text-[12px] text-[#0F172A] mt-1.5 leading-[1.6]">{`POST /v1/detect
↳ count: 247
↳ confidence: 0.942
↳ density_map_url: ...`}</pre>
                <div className="mt-3 h-2 rounded-full bg-slate-100 overflow-hidden">
                  <div className="h-full rounded-full bg-gradient-to-r from-[#4F46E5] to-[#06B6D4] transition-all duration-1000" style={{ width: seen ? '100%' : '0%' }}/>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-[#E2E8F0]">
                <div className="mono text-[20px] font-semibold text-[#0F172A]">&lt;100ms per frame</div>
                <div className="mono text-[12.5px] text-emerald-600 mt-0.5">±3% error</div>
                <div className="mt-2 text-[13px] text-[#64748B]">24/7 monitoring across unlimited cameras.</div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Industries() {
  const tabs = [
    {
      id: 'sports', label: 'Sports & Events',
      icon: Icon.Users,
      headline: 'Real-time stadium occupancy across 50,000-seat venues.',
      copy: '12-camera coverage, single dashboard, OSHA-compliant alerts.',
      metrics: [['12', 'cameras / venue'], ['50K', 'seat capacity'], ['<100ms', 'alert latency']],
      bullets: ['Per-section occupancy with capacity gating', 'Evacuation route flow validation', 'Concourse density during ingress'],
      img: SAMPLES.stadium.url, bboxes: SAMPLES.stadium.bboxes, klass: 'person',
    },
    {
      id: 'retail', label: 'Retail',
      icon: Icon.ShoppingBag,
      headline: 'Conversion-grade foot traffic across every store.',
      copy: 'Entry counts, dwell heatmaps, queue alerts — wired into your POS.',
      metrics: [['±2.1%', 'count error'], ['47s', 'avg dwell'], ['1,200', 'stores live']],
      bullets: ['Entry/exit by hour with weather overlays', 'A/B test merchandising layouts', 'Queue-aware staff scheduling'],
      img: SAMPLES.retail.url, bboxes: SAMPLES.retail.bboxes, klass: 'person',
    },
    {
      id: 'transport', label: 'Transportation',
      icon: Icon.Train,
      headline: 'Vehicle and pedestrian flow at every intersection.',
      copy: 'Class-aware counts feed signal timing and infrastructure planning.',
      metrics: [['96.1%', 'class accuracy'], ['24/7', 'continuous'], ['8', 'classes detected']],
      bullets: ['Multi-class: car, truck, bike, scooter, bus', 'Direction-aware turn movement counts', 'Pedestrian crossing analytics'],
      img: GALLERY[1].url, bboxes: GALLERY[1].bboxes, klass: 'vehicle',
    },
    {
      id: 'cities', label: 'Smart Cities',
      icon: Icon.MapPin,
      headline: 'Public-space usage you can actually plan against.',
      copy: 'Park visits, plaza density, transit station flow — privacy-preserving by default.',
      metrics: [['0', 'PII stored'], ['On-prem', 'option'], ['ISO 27001', 'certified']],
      bullets: ['Faces blurred at ingestion', 'Anonymous aggregate metrics only', 'Edge runtime for camera feeds'],
      img: GALLERY[5].url, bboxes: GALLERY[5].bboxes, klass: 'person',
    },
    {
      id: 'workplace', label: 'Workplace',
      icon: Icon.Building,
      headline: 'Floor-by-floor occupancy without proximity sensors.',
      copy: 'Existing security cameras turn into hybrid-work analytics overnight.',
      metrics: [['45%', 'avg utilization'], ['300+', 'meeting rooms'], ['1', 'install / floor']],
      bullets: ['Hot-desk free/busy detection', 'Meeting-room ghost detection', 'Floor heat overlays for HR planning'],
      img: GALLERY[4].url, bboxes: GALLERY[4].bboxes, klass: 'person',
    },
  ];
  const [active, setActive] = React.useState('sports');
  const tab = tabs.find(t => t.id === active);

  return (
    <section className="py-20 lg:py-24">
      <div className="max-w-[1240px] mx-auto px-5 lg:px-8">
        <Reveal>
          <SectionHeader kicker="INDUSTRIES" title="Built for your domain." sub="Same model, tuned defaults. Switch tabs to see the deployment shape."/>
        </Reveal>

        <Reveal>
          <div className="mt-8 flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
            {tabs.map(t => (
              <button key={t.id} onClick={() => setActive(t.id)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full border text-[13px] whitespace-nowrap transition
                  ${active === t.id ? 'bg-[#0F172A] text-white border-[#0F172A]' : 'bg-white text-[#475569] border-[#E2E8F0] hover:border-[#CBD5E1]'}`}>
                <t.icon size={14}/> {t.label}
              </button>
            ))}
          </div>
        </Reveal>

        <Reveal>
          <div className="mt-6 rounded-2xl bg-white border border-[#E2E8F0] shadow-sm overflow-hidden grid lg:grid-cols-12">
            <div className="lg:col-span-7 p-0">
              <div key={tab.id} className="dark-canvas rounded-none lg:rounded-l-2xl overflow-hidden h-full">
                <div className="aspect-[16/10] relative">
                  <img src={tab.img} alt="" className="absolute inset-0 w-full h-full object-cover"/>
                  <BBoxOverlay bboxes={tab.bboxes} klass={tab.klass} keySalt={'ind-'+tab.id} showLabels={false}/>
                  <div className="absolute top-3 left-3"><LiveDot/></div>
                  <div className="absolute top-3 right-3 px-2.5 py-1.5 rounded-md bg-black/55 backdrop-blur-sm border border-white/10 mono text-[12px] text-white">
                    {tab.label}
                  </div>
                </div>
              </div>
            </div>
            <div className="lg:col-span-5 p-6 lg:p-8">
              <div className="text-[24px] font-semibold text-[#0F172A] leading-[1.2]">{tab.headline}</div>
              <p className="mt-3 text-[14px] text-[#475569]">{tab.copy}</p>
              <div className="mt-5 grid grid-cols-3 gap-3">
                {tab.metrics.map(([v, l], i) => (
                  <div key={i} className="rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] p-3">
                    <div className="mono text-[18px] font-semibold text-[#0F172A]">{v}</div>
                    <div className="text-[11px] text-[#64748B] mt-0.5">{l}</div>
                  </div>
                ))}
              </div>
              <ul className="mt-5 space-y-1.5">
                {tab.bullets.map((b, i) => (
                  <li key={i} className="flex items-start gap-2 text-[13px] text-[#475569]">
                    <span className="mt-[6px] block w-1 h-1 rounded-full bg-[#4F46E5]"/>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// Real-time alerts
function Alerts() {
  return (
    <section className="py-20 lg:py-24">
      <div className="max-w-[1240px] mx-auto px-5 lg:px-8 grid lg:grid-cols-12 gap-10 items-center">
        <Reveal className="lg:col-span-6">
          <div className="mono text-[10.5px] text-[#4F46E5] tracking-[0.18em]">REAL-TIME ALERTS</div>
          <h2 className="mt-2 text-[32px] sm:text-[42px] font-semibold text-[#0F172A] leading-[1.1]" style={{fontFamily: 'Inter', fontWeight: 500}}>
            Get notified the moment a zone tips over.
          </h2>
          <ul className="mt-6 space-y-2.5">
            {[
              ['Webhooks', 'Delivered in <200ms with exponential-backoff retries.'],
              ['Slack', 'Per-zone channels, severity colors, threaded incident view.'],
              ['PagerDuty', 'Critical thresholds page on-call directly.'],
              ['Email', 'Daily digests, threshold breaches, audit trail.'],
            ].map(([k, v], i) => (
              <li key={i} className="flex gap-3">
                <div className="w-7 h-7 rounded-md bg-indigo-50 border border-indigo-200 flex items-center justify-center text-[#4F46E5] shrink-0">
                  <Icon.Bell size={14}/>
                </div>
                <div>
                  <div className="text-[14px] font-medium text-[#0F172A]">{k}</div>
                  <div className="text-[12.5px] text-[#64748B]">{v}</div>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="lg:col-span-6">
          <div className="rounded-2xl bg-white border border-[#E2E8F0] shadow-sm p-5">
            <div className="rounded-xl border border-rose-200 bg-rose-50/50 p-4">
              <div className="flex items-center justify-between">
                <div className="inline-flex items-center gap-2 mono text-[11px] text-rose-700">
                  <Icon.AlertTriangle size={14}/> ALERT · CRITICAL
                </div>
                <span className="mono text-[11px] text-[#64748B]">14:32:07</span>
              </div>
              <div className="mt-2 text-[15px] font-semibold text-[#0F172A]">
                Zone "South Stand" exceeded 1,500 person threshold
              </div>
              <div className="mt-1 text-[12.5px] text-[#475569]">
                Current count <span className="mono text-[#0F172A]">1,562</span> · density <span className="mono text-[#0F172A]">0.78</span> people/m²
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                <a href="#" className="text-[12px] inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md bg-white border border-[#E2E8F0]">
                  view detection <Icon.ArrowUpRight size={12}/>
                </a>
                <a href="#" className="text-[12px] inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md bg-white border border-[#E2E8F0]">
                  acknowledge
                </a>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2">
              {[['Slack','#ops-stadium'],['Webhook','/v1/notify'],['PagerDuty','P3']].map(([k,v],i) => (
                <div key={i} className="rounded-lg border border-[#E2E8F0] px-2.5 py-2">
                  <div className="mono text-[10px] text-[#94A3B8] tracking-[0.14em]">{k.toUpperCase()}</div>
                  <div className="mono text-[11.5px] text-[#0F172A] truncate">{v}</div>
                </div>
              ))}
            </div>

            <div className="mt-4 mono text-[11px] text-[#64748B] flex items-center justify-between">
              <span>Delivered to 4 channels</span>
              <span className="text-emerald-600">✓ acked in 2.1s</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

window.UseCases = UseCases;
window.Tutorial1 = Tutorial1;
window.Tutorial2 = Tutorial2;
window.Tutorial3 = Tutorial3;
window.Pipeline = Pipeline;
window.Capabilities = Capabilities;
window.HeatmapShowcase = HeatmapShowcase;
window.Comparison = Comparison;
window.Industries = Industries;
window.Alerts = Alerts;
