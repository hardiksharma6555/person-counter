// Live Examples Gallery — 6 detailed cards with bbox SVG overlays

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'crowds', label: 'Crowds' },
  { id: 'retail', label: 'Retail' },
  { id: 'traffic', label: 'Traffic' },
  { id: 'office', label: 'Office' },
  { id: 'custom', label: 'Custom' },
];

function GalleryCard({ item }) {
  return (
    <div className="card-lift rounded-2xl bg-white border border-[#E2E8F0] overflow-hidden flex flex-col group">
      <div className="dark-canvas rounded-none m-0 border-x-0 border-t-0 relative">
        <div className="aspect-[4/3] relative">
          <img src={item.url} alt="" className="absolute inset-0 w-full h-full object-cover"/>
          <BBoxOverlay bboxes={item.bboxes} klass={item.klass} keySalt={'g-'+item.id} showLabels={false}/>
          <div className="absolute top-2 left-2"><LiveDot label="ANALYZED"/></div>
          <div className="absolute top-2 right-2 px-2 py-1 rounded-md bg-black/55 backdrop-blur-sm border border-white/10 mono text-[11px] text-white">
            <CountUpOnView to={item.count}/> {item.klass === 'vehicle' ? 'vehicles' : 'people'}
          </div>
          <div className="absolute bottom-2 left-2 mono text-[10px] text-white/80">{item.scenario}</div>
        </div>
      </div>
      <div className="p-4 flex-1 flex flex-col">
        <div className="flex items-center justify-between gap-2">
          <div className="text-[14px] font-semibold text-[#0F172A]">{item.scenario}</div>
          <span className="mono text-[10.5px] text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-full px-2 py-0.5">
            {item.confidence.toFixed(1)}%
          </span>
        </div>
        <div className="mt-1 mono text-[11px] text-[#64748B]">{item.model}</div>
        <p className="mt-2.5 text-[12.5px] text-[#475569] leading-[1.5] flex-1">"{item.note}"</p>
        <div className="mt-3 pt-3 border-t border-[#E2E8F0] flex items-center justify-between">
          <span className="mono text-[10.5px] text-[#94A3B8] tracking-[0.14em]">{item.klass.toUpperCase()}</span>
          <a href="#verdict" className="text-[12px] text-[#4F46E5] hover:text-[#4338CA] inline-flex items-center gap-1 opacity-80 group-hover:opacity-100">
            Open full verdict <Icon.ArrowUpRight size={12}/>
          </a>
        </div>
      </div>
    </div>
  );
}

function Gallery() {
  const [filter, setFilter] = React.useState('all');
  const items = filter === 'all' ? GALLERY : GALLERY.filter(g => g.cat === filter);
  return (
    <section className="py-20 lg:py-24">
      <div className="max-w-[1240px] mx-auto px-5 lg:px-8">
        <Reveal>
          <SectionHeader
            kicker="EXAMPLES GALLERY"
            title="Real detections, real verdicts."
            sub="Six examples from production. Each card is a complete verdict — count, model, confidence, and reasoning."
          />
        </Reveal>

        <Reveal>
          <div className="mt-7 flex flex-wrap items-center gap-2">
            {FILTERS.map(f => (
              <button key={f.id} onClick={() => setFilter(f.id)}
                className={`text-[12.5px] px-3 py-1.5 rounded-full border transition
                  ${filter === f.id ? 'bg-[#0F172A] text-white border-[#0F172A]' : 'bg-white text-[#475569] border-[#E2E8F0] hover:border-[#CBD5E1]'}`}>
                {f.label}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
          {items.map(item => (
            <Reveal key={item.id}><GalleryCard item={item}/></Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

window.Gallery = Gallery;
