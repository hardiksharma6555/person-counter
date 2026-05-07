// Live Demo section — the centerpiece

const SAMPLE_KEYS = ['stadium', 'retail', 'street', 'conference'];
const MODELS = [
  { id: 'fast', label: 'Fast', sub: 'YOLOv8n', infer: 38 },
  { id: 'balanced', label: 'Balanced', sub: 'YOLOv8m', infer: 78 },
  { id: 'accurate', label: 'Accurate', sub: 'YOLOv8x', infer: 142 },
];
const CLASSES = ['People', 'Vehicles', 'People + Vehicles', 'Custom'];

function ResultCanvas({ sample, running, tab, onTab, settings }) {
  const tabs = ['Detections', 'Density Heatmap', 'Zone Counts', 'Verdict'];
  const showBoxes = tab === 0;
  const showHeat = tab === 1;
  const showZones = tab === 2;
  const showVerdict = tab === 3;

  return (
    <div className="dark-canvas rounded-2xl overflow-hidden">
      <div className="relative aspect-[16/10]">
        <img src={sample.url} alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/30" />

        {running && (
          <div className="absolute inset-0 shimmer opacity-60 mix-blend-overlay" />
        )}

        {!running && showBoxes && (
          <BBoxOverlay key={sample.id + '-boxes-' + settings.conf} bboxes={sample.bboxes} klass={sample.klass} keySalt={sample.id} />
        )}
        {!running && showHeat && (
          <div key={sample.id + '-heat'} className="absolute inset-0 density-overlay" />
        )}
        {!running && showZones && (
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 w-full h-full pointer-events-none">
            {sample.zones.map((z, i) => {
              const xs = [10, 36, 64];
              const ws = [22, 24, 28];
              const x = xs[i] || 10 + i * 26;
              const w = ws[i] || 22;
              const colour = z.status === 'warn' ? '#F59E0B' : '#22C55E';
              return (
                <g key={i}>
                  <rect x={x} y={30} width={w} height={50}
                    stroke={colour} strokeWidth="0.5" fill={`${colour}22`}
                    vectorEffect="non-scaling-stroke"
                    strokeDasharray="2 1" rx="0.5"/>
                  <rect x={x} y={28} width={Math.max(w, 18)} height="3.4"
                    fill={colour} rx="0.4" />
                  <text x={x + 0.6} y={30.6} fontSize="2" fill="#0a1f12" fontFamily="JetBrains Mono" fontWeight="700">
                    {z.name} · {z.count}
                  </text>
                </g>
              );
            })}
          </svg>
        )}

        {/* status pill top-left */}
        <div className="absolute top-3 left-3">
          {running
            ? <LiveDot label="ANALYZING"/>
            : <div className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-black/45 backdrop-blur-sm border border-white/10">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"/>
                <span className="mono text-[10px] tracking-[0.18em] text-white/90">ANALYZED</span>
              </div>}
        </div>

        {/* count chip top-right */}
        {!running && (
          <div className="absolute top-3 right-3 px-3 py-1.5 rounded-md bg-black/55 backdrop-blur-sm border border-white/10 mono text-[12.5px] text-white">
            <CountUp to={sample.count} duration={420}/> detected · <span className="text-emerald-300">{sample.confidence.toFixed(1)}%</span> avg conf
          </div>
        )}

        {/* meta bottom-left */}
        {!running && (
          <div className="absolute bottom-3 left-3 px-2.5 py-1.5 rounded-md bg-black/55 backdrop-blur-sm border border-white/10 mono text-[11px] text-white">
            inference <span className="text-amber-300">{sample.inference}ms</span> · {sample.model} · NMS {settings.iou.toFixed(2)}
          </div>
        )}

        {/* heatmap legend */}
        {!running && showHeat && (
          <div className="absolute bottom-3 right-3 flex items-center gap-2 px-2.5 py-1.5 rounded-md bg-black/55 backdrop-blur-sm border border-white/10">
            <span className="mono text-[10px] text-white/80">density</span>
            <span className="block w-24 h-1.5 rounded-full" style={{background: 'linear-gradient(90deg,#22C55E,#F59E0B,#EF4444)'}}/>
            <span className="mono text-[10px] text-white/80">0 → 500+</span>
          </div>
        )}
      </div>

      {/* Tab strip */}
      <div className="border-t border-[#1E293B] bg-[#0b1220]">
        <div className="flex items-center gap-0.5 px-2.5 pt-2.5 overflow-x-auto no-scrollbar">
          {tabs.map((t, i) => (
            <button key={t} onClick={() => onTab(i)}
              className={`mono text-[11.5px] tracking-[0.04em] px-3 py-2 rounded-t-md whitespace-nowrap transition-colors
                ${tab === i ? 'bg-[#0F172A] text-white border-x border-t border-[#1E293B]' : 'text-slate-400 hover:text-slate-200'}`}>
              {t}
            </button>
          ))}
        </div>

        <div className="px-4 pt-3 pb-4 border-t border-[#1E293B] bg-[#0F172A]">
          {tab === 0 && <DetectionsTab sample={sample}/>}
          {tab === 1 && <HeatmapTab sample={sample}/>}
          {tab === 2 && <ZoneTab sample={sample}/>}
          {tab === 3 && <VerdictTab sample={sample}/>}
        </div>
      </div>
    </div>
  );
}

function DetectionsTab({ sample }) {
  const list = sample.bboxes.slice(0, 10);
  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <div className="mono text-[11px] text-slate-400">Top 10 of {sample.bboxes.length} detections</div>
        <div className="mono text-[11px] text-slate-400">class · conf · bbox(x,y,w,h)</div>
      </div>
      <div className="max-h-[180px] overflow-y-auto space-y-1 pr-1">
        {list.map((b, i) => (
          <div key={i} className="flex items-center justify-between gap-3 px-2.5 py-1.5 rounded-md bg-[#0b1220] border border-[#1E293B]">
            <div className="flex items-center gap-2 min-w-0">
              <span className="mono text-[10.5px] text-slate-500 w-6 tabular-nums">#{String(i+1).padStart(2,'0')}</span>
              <span className="mono text-[11.5px] text-white">{sample.klass}</span>
              <span className="mono text-[11px] text-emerald-300">{b.c.toFixed(3)}</span>
            </div>
            <div className="mono text-[11px] text-slate-400 truncate">
              ({b.x.toFixed(1)}, {b.y.toFixed(1)}, {b.w.toFixed(1)}, {b.h.toFixed(1)})
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function HeatmapTab({ sample }) {
  return (
    <div className="grid grid-cols-3 gap-3">
      {[
        { k: 'Density count', v: sample.densityCount, sub: 'CSRNet integration' },
        { k: 'Δ vs bbox', v: (sample.densityCount - sample.count), sub: 'within ±3 = healthy' },
        { k: 'Peak density', v: '0.74', sub: 'people / m² (estimate)' },
      ].map((s, i) => (
        <div key={i} className="rounded-md border border-[#1E293B] bg-[#0b1220] p-3">
          <div className="mono text-[10px] text-slate-500 tracking-[0.16em]">{s.k.toUpperCase()}</div>
          <div className="mono text-[18px] text-white mt-1">{typeof s.v === 'number' && s.v > 0 ? `+${s.v}` : s.v}</div>
          <div className="text-[11px] text-slate-400 mt-0.5">{s.sub}</div>
        </div>
      ))}
    </div>
  );
}

function ZoneTab({ sample }) {
  return (
    <div className="space-y-2">
      {sample.zones.map((z, i) => {
        const pct = Math.min(100, Math.round((z.count / z.threshold) * 100));
        const warn = z.status === 'warn' || pct >= 85;
        return (
          <div key={i} className="rounded-md border border-[#1E293B] bg-[#0b1220] p-3">
            <div className="flex items-center justify-between mb-1.5">
              <div className="flex items-center gap-2">
                <span className={`w-1.5 h-1.5 rounded-full ${warn ? 'bg-amber-400' : 'bg-emerald-400'}`}/>
                <span className="mono text-[12px] text-white">{z.name}</span>
              </div>
              <div className="mono text-[12px] text-slate-300">
                <span className="text-white">{z.count}</span><span className="text-slate-500"> / {z.threshold}</span>
              </div>
            </div>
            <div className="h-1.5 rounded-full bg-[#1E293B] overflow-hidden">
              <div className={`h-full rounded-full ${warn ? 'bg-amber-400' : 'bg-emerald-400'}`} style={{width: `${pct}%`}}/>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function VerdictTab({ sample }) {
  return (
    <div className="grid sm:grid-cols-2 gap-3">
      <div className="rounded-md border border-[#1E293B] bg-[#0b1220] p-3">
        <div className="mono text-[10px] text-slate-500 tracking-[0.16em]">REASONING</div>
        <p className="mt-1.5 text-[12px] leading-[1.55] text-slate-300">
          Detected {sample.count} {sample.klass} bounding boxes after NMS at IoU 0.5.
          {' '}{Math.round(sample.bboxes.length * 0.92)} exceeded the 0.7 high-conf threshold;
          {' '}{Math.max(1, Math.round(sample.bboxes.length * 0.08))} fell between 0.45–0.7 and were retained as low-confidence.
          Density-map cross-check returned {sample.densityCount} (Δ {sample.densityCount - sample.count}).
        </p>
      </div>
      <div className="rounded-md border border-[#1E293B] bg-[#0b1220] p-3 mono text-[11.5px] text-slate-300 space-y-1">
        <Row k="Model"     v={sample.model}/>
        <Row k="Backbone"  v="CSPDarknet · 25.9M params"/>
        <Row k="Image"     v="1280×720 → 640×640"/>
        <Row k="Conf"      v="0.45"/>
        <Row k="NMS IoU"   v="0.50"/>
        <Row k="Inference" v={`${sample.inference}ms · T4 GPU`}/>
        <Row k="Report ID" v="DET-44821"/>
      </div>
    </div>
  );
}
function Row({ k, v }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-slate-500">{k}</span>
      <span className="text-white">{v}</span>
    </div>
  );
}

function LiveDemo() {
  const [sampleKey, setSampleKey] = React.useState('stadium');
  const sample = SAMPLES[sampleKey];
  const [klass, setKlass] = React.useState('People');
  const [model, setModel] = React.useState('balanced');
  const [conf, setConf] = React.useState(0.45);
  const [iou, setIou] = React.useState(0.50);
  const [heatmap, setHeatmap] = React.useState(false);
  const [zones, setZones] = React.useState(false);
  const [tab, setTab] = React.useState(0);
  const [running, setRunning] = React.useState(false);
  const [runKey, setRunKey] = React.useState(0);

  // when toggles change, switch tabs visually
  React.useEffect(() => {
    if (heatmap) setTab(1);
    else if (zones) setTab(2);
    else setTab(0);
  }, [heatmap, zones]);

  const runDetection = () => {
    setRunning(true);
    setTimeout(() => {
      setRunning(false);
      setRunKey(k => k + 1);
    }, 1500);
  };

  return (
    <section id="demo" className="relative">
      <div className="max-w-[1240px] mx-auto px-5 lg:px-8 py-20 lg:py-24">
        <Reveal className="text-center max-w-[640px] mx-auto mb-10">
          <div className="mono text-[10.5px] text-[#4F46E5] tracking-[0.18em]">LIVE DEMO</div>
          <h2 className="mt-2 text-[34px] sm:text-[44px] font-semibold text-[#0F172A]">Try it on a real image.</h2>
          <p className="mt-3 text-[16px] text-[#475569]">
            Pick a sample, tweak the model, run detection. The verdict explains how we got the number.
          </p>
        </Reveal>

        <Reveal>
          <div className="rounded-2xl bg-white border border-[#E2E8F0] shadow-sm overflow-hidden">
            <div className="grid lg:grid-cols-12 gap-0">
              {/* LEFT — controls */}
              <div className="lg:col-span-5 p-5 lg:p-7 lg:border-r border-[#E2E8F0]">
                <h3 className="text-[18px] font-semibold text-[#0F172A]">Pick a sample, or upload your own</h3>

                {/* upload zone */}
                <label className="mt-4 block cursor-pointer">
                  <div className="rounded-xl border-2 border-dashed border-indigo-300 bg-indigo-50/40 hover:bg-indigo-50/70 transition-colors p-5 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-white border border-indigo-200 flex items-center justify-center text-[#4F46E5]">
                      <Icon.Upload size={18}/>
                    </div>
                    <div>
                      <div className="text-[13.5px] font-medium text-[#0F172A]">Drop an image here, or click to browse</div>
                      <div className="text-[12px] text-[#64748B]">JPG, PNG up to 10MB · or paste a URL</div>
                    </div>
                  </div>
                </label>

                {/* sample grid */}
                <div className="mt-4 grid grid-cols-2 gap-2.5">
                  {SAMPLE_KEYS.map(k => {
                    const s = SAMPLES[k];
                    const active = sampleKey === k;
                    return (
                      <button key={k} onClick={() => { setSampleKey(k); setRunKey(x => x + 1); }}
                        className={`group relative rounded-lg overflow-hidden border-2 text-left transition
                          ${active ? 'border-[#4F46E5] ring-2 ring-indigo-100' : 'border-[#E2E8F0] hover:border-[#CBD5E1]'}`}>
                        <div className="aspect-[4/3] bg-slate-200 relative">
                          <img src={s.url} alt="" className="absolute inset-0 w-full h-full object-cover"/>
                          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-transparent"/>
                          <div className="absolute bottom-1.5 left-1.5 right-1.5 mono text-[10.5px] text-white leading-[1.3]">
                            {s.label}
                          </div>
                          {active && (
                            <div className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-[#4F46E5] text-white flex items-center justify-center">
                              <Icon.Check size={12}/>
                            </div>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* settings */}
                <div className="mt-6 space-y-4">
                  <div>
                    <label className="mono text-[10.5px] text-[#64748B] tracking-[0.14em]">OBJECT CLASS</label>
                    <div className="mt-1.5 relative">
                      <select value={klass} onChange={e => setKlass(e.target.value)}
                        className="w-full appearance-none bg-white border border-[#E2E8F0] hover:border-[#CBD5E1] rounded-lg px-3 py-2 text-[13.5px] text-[#0F172A] pr-9">
                        {CLASSES.map(c => <option key={c}>{c}</option>)}
                      </select>
                      <Icon.ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#64748B] pointer-events-none"/>
                    </div>
                  </div>

                  <div>
                    <label className="mono text-[10.5px] text-[#64748B] tracking-[0.14em]">MODEL</label>
                    <div className="mt-1.5 grid grid-cols-3 gap-1.5 p-1 bg-[#F1F5F9] rounded-lg border border-[#E2E8F0]">
                      {MODELS.map(m => (
                        <button key={m.id} onClick={() => setModel(m.id)}
                          className={`text-center py-1.5 rounded-md text-[12px] transition
                            ${model === m.id ? 'bg-white shadow-sm border border-[#E2E8F0]' : 'text-[#64748B] hover:text-[#0F172A]'}`}>
                          <div className={`font-medium ${model === m.id ? 'text-[#0F172A]' : ''}`}>{m.label}</div>
                          <div className="mono text-[10px] text-[#64748B]">{m.sub}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <SliderRow label="CONFIDENCE THRESHOLD" value={conf} onChange={setConf}/>
                  <SliderRow label="NMS IoU" value={iou} onChange={setIou}/>

                  <div className="grid grid-cols-2 gap-2">
                    <Toggle label="Show density heatmap" value={heatmap} onChange={setHeatmap}/>
                    <Toggle label="Show zone overlay" value={zones} onChange={setZones}/>
                  </div>

                  <button onClick={runDetection} disabled={running}
                    className="w-full inline-flex items-center justify-center gap-2 text-[14px] font-medium text-white bg-[#4F46E5] hover:bg-[#4338CA] disabled:opacity-70 px-4 py-2.5 rounded-lg shadow-sm shadow-indigo-600/25 transition-colors">
                    {running ? (
                      <><Icon.RefreshCw size={15} className="animate-spin"/> Analyzing…</>
                    ) : (
                      <>Run Detection <Icon.ArrowRight size={15}/></>
                    )}
                  </button>
                </div>
              </div>

              {/* RIGHT — result canvas */}
              <div className="lg:col-span-7 p-5 lg:p-7 bg-[#F8FAFC]">
                <div key={sample.id + '-' + runKey + '-' + tab}>
                  <ResultCanvas sample={sample} running={running} tab={tab} onTab={setTab}
                    settings={{ conf, iou }}/>
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <div className="mono text-[11px] text-[#64748B]">
                    Report ID <span className="text-[#0F172A]">DET-44821</span> · Model v1.7.2
                  </div>
                  <a href="#verdict" className="text-[12.5px] text-[#4F46E5] hover:text-[#4338CA] inline-flex items-center gap-1">
                    Open full verdict <Icon.ArrowUpRight size={13}/>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function SliderRow({ label, value, onChange }) {
  const pct = Math.round(value * 100);
  return (
    <div>
      <div className="flex items-center justify-between">
        <label className="mono text-[10.5px] text-[#64748B] tracking-[0.14em]">{label}</label>
        <span className="mono text-[12px] text-[#0F172A]">{value.toFixed(2)}</span>
      </div>
      <input type="range" min="0" max="1" step="0.01" value={value}
        onChange={e => onChange(parseFloat(e.target.value))}
        className="tally-range w-full mt-1.5"
        style={{ '--val': pct + '%' }}/>
    </div>
  );
}

function Toggle({ label, value, onChange }) {
  return (
    <button type="button" onClick={() => onChange(!value)}
      className={`group flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg border transition
        ${value ? 'bg-indigo-50 border-indigo-200' : 'bg-white border-[#E2E8F0]'}`}>
      <span className="text-[12px] text-[#0F172A] text-left leading-tight">{label}</span>
      <span className={`relative w-8 h-[18px] rounded-full transition ${value ? 'bg-[#4F46E5]' : 'bg-slate-300'}`}>
        <span className={`absolute top-[2px] w-[14px] h-[14px] rounded-full bg-white shadow transition-all ${value ? 'left-[16px]' : 'left-[2px]'}`}/>
      </span>
    </button>
  );
}

window.LiveDemo = LiveDemo;
