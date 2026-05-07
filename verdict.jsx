// Verdict Anatomy section — annotated card with callout labels

function MiniHistogram({ buckets, max }) {
  const m = max || Math.max(...buckets.map(b => b.v));
  return (
    <div className="flex items-end gap-1.5 h-[68px]">
      {buckets.map((b, i) => {
        const h = Math.max(8, (b.v / m) * 64);
        return (
          <div key={i} className="flex flex-col items-center gap-1">
            <div className="rounded-t-sm" style={{
              width: 22, height: h,
              background: `linear-gradient(180deg, #06B6D4 0%, #4F46E5 100%)`,
            }}/>
            <div className="mono text-[9.5px] text-[#64748B]">{b.label}</div>
          </div>
        );
      })}
    </div>
  );
}

function VerdictAnatomy() {
  const s = SAMPLES.stadium;
  const dist = [
    { label: '0.45', v: 4 },
    { label: '0.55', v: 5 },
    { label: '0.65', v: 4 },
    { label: '0.75', v: 38 },
    { label: '0.85', v: 96 },
    { label: '0.95', v: 100 },
  ];
  return (
    <section id="verdict" className="relative">
      <div className="max-w-[1240px] mx-auto px-5 lg:px-8 py-20 lg:py-24">
        <Reveal className="max-w-[720px]">
          <div className="mono text-[10.5px] text-[#4F46E5] tracking-[0.18em]">VERDICT ANATOMY</div>
          <h2 className="mt-2 text-[32px] sm:text-[42px] font-semibold text-[#0F172A]">Read the proof, not just the number.</h2>
          <p className="mt-3 text-[16px] text-[#475569]">
            Every count comes with a verdict — model used, confidence distribution, density cross-check,
            and a reproducible audit ID. No black box.
          </p>
        </Reveal>

        <div className="mt-10 grid lg:grid-cols-12 gap-6">
          {/* The verdict card */}
          <Reveal className="lg:col-span-8">
            <div className="rounded-2xl bg-white border border-[#E2E8F0] shadow-sm p-6 lg:p-7 relative">
              {/* HEAD */}
              <div className="flex flex-wrap items-end justify-between gap-3 pb-5 border-b border-[#E2E8F0]" data-callout="head">
                <div>
                  <div className="mono text-[10.5px] text-[#64748B] tracking-[0.16em]">PERSON COUNT</div>
                  <div className="mt-1 flex items-baseline gap-3">
                    <div className="mono text-[44px] font-semibold tracking-[-0.02em] text-[#0F172A] leading-none">
                      <CountUpOnView to={247}/>
                    </div>
                    <div className="text-[15px] text-[#475569]">people</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[12px]">
                    <Icon.Check size={12}/> 94.2% avg confidence
                  </span>
                  <span className="mono text-[11px] text-[#64748B]">DET-44821</span>
                </div>
              </div>

              <div className="grid sm:grid-cols-12 gap-5 pt-5">
                {/* Image strip */}
                <div className="sm:col-span-5" data-callout="strip">
                  <div className="relative rounded-xl overflow-hidden bg-[#0F172A] border border-[#1E293B] aspect-[4/3]">
                    <img src={s.url} alt="" className="absolute inset-0 w-full h-full object-cover"/>
                    <BBoxOverlay bboxes={s.bboxes} klass="person" keySalt="verdict" showLabels={false}/>
                    <div className="absolute top-2 left-2"><LiveDot label="ANALYZED"/></div>
                  </div>
                  <div className="mt-2 mono text-[11px] text-[#64748B]">stadium-feed-04.jpg · 1280×720</div>
                </div>

                {/* Reasoning + methodology */}
                <div className="sm:col-span-7 space-y-4">
                  <div data-callout="reasoning">
                    <div className="mono text-[10.5px] text-[#4F46E5] tracking-[0.16em]">REASONING</div>
                    <p className="mt-1.5 text-[13.5px] leading-[1.6] text-[#0F172A]">
                      Detected 247 person bounding boxes after non-maximum suppression.
                      234 detections exceeded the 0.7 high-confidence threshold; 13 fell between 0.45–0.7
                      and were retained as low-confidence. Density-map integration cross-validates the count within ±3.
                    </p>
                  </div>

                  <div data-callout="method">
                    <div className="mono text-[10.5px] text-[#4F46E5] tracking-[0.16em]">METHODOLOGY</div>
                    <div className="mt-1.5 grid grid-cols-2 gap-x-5 gap-y-1.5 mono text-[12px]">
                      <KV k="Model"     v="YOLOv8m"/>
                      <KV k="Backbone"  v="CSPDarknet"/>
                      <KV k="Params"    v="25.9M"/>
                      <KV k="Image"     v="1280×720 → 640×640"/>
                      <KV k="Conf"      v="0.45"/>
                      <KV k="NMS IoU"   v="0.50"/>
                      <KV k="Inference" v="78ms · T4 GPU"/>
                      <KV k="Density Δ" v="244 (−3)"/>
                    </div>
                  </div>
                </div>

                {/* Distribution + zones */}
                <div className="sm:col-span-7" data-callout="dist">
                  <div className="mono text-[10.5px] text-[#4F46E5] tracking-[0.16em]">CONFIDENCE DISTRIBUTION</div>
                  <div className="mt-2 flex items-end gap-6">
                    <MiniHistogram buckets={dist}/>
                    <div className="text-[12px] text-[#64748B] leading-[1.6]">
                      <div><span className="mono text-[#0F172A]">234</span> in 0.7–1.0</div>
                      <div><span className="mono text-[#0F172A]">13</span> in 0.45–0.7</div>
                      <div className="mono text-[10.5px] text-[#94A3B8] mt-1">bucketed by 0.1</div>
                    </div>
                  </div>
                </div>

                <div className="sm:col-span-5" data-callout="zones">
                  <div className="mono text-[10.5px] text-[#4F46E5] tracking-[0.16em]">PER-ZONE BREAKDOWN</div>
                  <div className="mt-2 space-y-1.5">
                    {[{n:'North stand',v:89,m:120},{n:'South stand',v:102,m:120},{n:'Center',v:56,m:80}].map((z,i) => (
                      <div key={i}>
                        <div className="flex items-center justify-between text-[12px]">
                          <span className="text-[#475569]">{z.n}</span>
                          <span className="mono text-[#0F172A]">{z.v}</span>
                        </div>
                        <div className="h-1.5 bg-slate-100 rounded-full mt-1 overflow-hidden">
                          <div className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400" style={{width: `${(z.v/z.m)*100}%`}}/>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="sm:col-span-12" data-callout="caveats">
                  <div className="rounded-lg bg-amber-50/60 border border-amber-200 px-3.5 py-2.5 flex gap-2.5">
                    <Icon.AlertTriangle size={15} className="mt-0.5 text-amber-600"/>
                    <div className="text-[12.5px] text-[#0F172A]">
                      <span className="font-medium">Known caveats.</span> 3 detections in heavily occluded regions may include duplicates.
                      Density-map integration recommended for highly dense crowds (&gt;500).
                    </div>
                  </div>
                </div>

                <div className="sm:col-span-12 mono text-[10.5px] text-[#94A3B8] flex flex-wrap items-center gap-x-3 gap-y-1 pt-3 border-t border-[#E2E8F0]"
                  data-callout="audit">
                  <span>Report ID <span className="text-[#475569]">DET-44821</span></span>
                  <span>·</span>
                  <span>Model <span className="text-[#475569]">v1.7.2</span></span>
                  <span>·</span>
                  <span>Generated <span className="text-[#475569]">78ms</span></span>
                  <span>·</span>
                  <span>2026-05-08 14:32:07</span>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Callouts list (right) */}
          <Reveal className="lg:col-span-4">
            <div className="space-y-3 lg:sticky lg:top-20">
              {[
                ['01', 'Total count + confidence', 'Big mono number, fast tick-up. Confidence is an average across retained detections.'],
                ['02', 'Methodology & model', 'Exact model, backbone, params, NMS — reproducible from the parameters alone.'],
                ['03', 'Confidence distribution', 'How many detections at each confidence bucket. Tail is where over-counting hides.'],
                ['04', 'Per-zone breakdown', 'Polygons defined once, then counted every frame. Used for capacity gating.'],
                ['05', 'Known caveats', 'Where the model struggled — occlusion, crowd density, or low-light. Honest by default.'],
                ['06', 'Reproducible audit ID', 'Pull the exact frame, model version, and decision trace from any audit ID.'],
              ].map(([n, t, d], i) => (
                <div key={i} className="rounded-xl bg-white border border-[#E2E8F0] p-3.5 card-lift">
                  <div className="flex items-center gap-2.5">
                    <span className="mono text-[10px] text-[#4F46E5] bg-indigo-50 border border-indigo-200 rounded px-1.5 py-0.5">{n}</span>
                    <div className="text-[13.5px] font-medium text-[#0F172A]">{t}</div>
                  </div>
                  <p className="mt-1.5 text-[12.5px] text-[#64748B] leading-[1.55]">{d}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
function KV({ k, v }) {
  return (
    <>
      <div className="text-[#64748B]">{k}</div>
      <div className="text-[#0F172A]">{v}</div>
    </>
  );
}

window.VerdictAnatomy = VerdictAnatomy;
