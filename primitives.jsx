// Shared primitives: Reveal, CountUp, BBoxOverlay, Chip, etc.

function useReveal() {
  const ref = React.useRef(null);
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { el.classList.add('in'); io.unobserve(el); } });
    }, { threshold: 0.12 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}

function Reveal({ children, className = '', as: As = 'div', style }) {
  const ref = useReveal();
  return <As ref={ref} className={`reveal ${className}`} style={style}>{children}</As>;
}

function CountUp({ to, duration = 800, prefix = '', suffix = '', decimals = 0, trigger = true }) {
  const [v, setV] = React.useState(0);
  React.useEffect(() => {
    if (!trigger) return;
    let raf, start;
    const step = (t) => {
      if (!start) start = t;
      const p = Math.min(1, (t - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setV(eased * to);
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [to, duration, trigger]);
  const display = decimals ? v.toFixed(decimals) : Math.round(v).toLocaleString();
  return <span>{prefix}{display}{suffix}</span>;
}

function CountUpOnView({ to, ...rest }) {
  const ref = React.useRef(null);
  const [seen, setSeen] = React.useState(false);
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { setSeen(true); io.unobserve(el); } });
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <span ref={ref}><CountUp to={to} trigger={seen} {...rest} /></span>;
}

// BBoxOverlay — SVG overlay; bboxes in % space (0-100)
function BBoxOverlay({ bboxes, klass = 'person', keySalt = '', showLabels = true }) {
  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="none"
      className="absolute inset-0 w-full h-full pointer-events-none">
      {bboxes.map((b, i) => (
        <g key={`${keySalt}-${i}`} style={{ animationDelay: `${i * 30}ms` }}>
          <rect x={b.x} y={b.y} width={b.w} height={b.h}
            stroke="#22C55E" strokeWidth="0.35" fill="none"
            vectorEffect="non-scaling-stroke"
            className="bbox-rect"
            style={{ animationDelay: `${i * 25}ms` }} />
          {showLabels && (
            <g className="bbox-label" style={{ animationDelay: `${i * 25 + 200}ms` }}>
              <rect x={b.x} y={Math.max(0, b.y - 3)} width={Math.max(8, b.w)} height="2.6"
                fill="rgba(34,197,94,0.92)" rx="0.4" vectorEffect="non-scaling-stroke" />
              <text x={b.x + 0.5} y={b.y - 0.9} fontSize="1.7" fill="#0a1f12" fontFamily="JetBrains Mono"
                fontWeight="600">
                {klass} {b.c.toFixed(2)}
              </text>
            </g>
          )}
        </g>
      ))}
    </svg>
  );
}

function LiveDot({ label = 'LIVE' }) {
  return (
    <div className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-black/40 backdrop-blur-sm border border-white/10">
      <span className="relative inline-block w-1.5 h-1.5 rounded-full bg-rose-500 live-dot" />
      <span className="mono text-[10px] tracking-[0.18em] text-white/90">{label}</span>
    </div>
  );
}

function Chip({ children, className = '' }) {
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-xs ${className}`}>
      {children}
    </span>
  );
}

function CodeBlock({ language = 'python', code }) {
  const [copied, setCopied] = React.useState(false);
  const onCopy = () => {
    navigator.clipboard?.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1400);
  };
  return (
    <div className="rounded-xl overflow-hidden border border-[#1E293B] bg-[#0F172A] text-slate-200 shadow-sm">
      <div className="flex items-center justify-between px-3.5 py-2 border-b border-[#1E293B] bg-[#0b1220]">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-500/70"/>
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400/70"/>
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/70"/>
          <span className="mono text-[11px] text-slate-400 ml-2">{language}</span>
        </div>
        <button onClick={onCopy}
          className="mono text-[11px] text-slate-300 hover:text-white inline-flex items-center gap-1.5 px-2 py-1 rounded-md hover:bg-white/5">
          {copied ? <Icon.Check size={12}/> : <Icon.Copy size={12}/>}
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <pre className="mono text-[12.5px] leading-[1.65] px-4 py-3.5 overflow-x-auto">
        <code dangerouslySetInnerHTML={{ __html: highlight(code, language) }} />
      </pre>
    </div>
  );
}

// minimal token highlighter
function highlight(src, lang) {
  let s = src
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  if (lang === 'python') {
    s = s
      .replace(/(#[^\n]*)/g, '<span style="color:#64748B">$1</span>')
      .replace(/\b(import|from|def|return|class|for|in|if|else|with|as|print|open|True|False|None)\b/g,
        '<span style="color:#A5B4FC">$1</span>')
      .replace(/("[^"]*"|'[^']*')/g, '<span style="color:#86EFAC">$1</span>')
      .replace(/\b(\d+\.?\d*)\b/g, '<span style="color:#FCD34D">$1</span>');
  } else if (lang === 'bash') {
    s = s
      .replace(/(#[^\n]*)/g, '<span style="color:#64748B">$1</span>')
      .replace(/\b(curl|export|cat|echo)\b/g, '<span style="color:#A5B4FC">$1</span>')
      .replace(/(-[A-Za-z]+)/g, '<span style="color:#67E8F9">$1</span>')
      .replace(/("[^"]*"|'[^']*')/g, '<span style="color:#86EFAC">$1</span>');
  } else if (lang === 'json') {
    s = s
      .replace(/("[^"]*")(\s*:)/g, '<span style="color:#A5B4FC">$1</span>$2')
      .replace(/:\s*("[^"]*")/g, ': <span style="color:#86EFAC">$1</span>')
      .replace(/:\s*(\d+\.?\d*)/g, ': <span style="color:#FCD34D">$1</span>')
      .replace(/\b(true|false|null)\b/g, '<span style="color:#FB7185">$1</span>');
  }
  return s;
}

window.Reveal = Reveal;
window.CountUp = CountUp;
window.CountUpOnView = CountUpOnView;
window.BBoxOverlay = BBoxOverlay;
window.LiveDot = LiveDot;
window.Chip = Chip;
window.CodeBlock = CodeBlock;
