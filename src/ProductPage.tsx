import logo from "./logo.webp";
import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  ArrowDown,
  ChevronRight,
  ChevronDown,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";
import { guides, type Guide } from "./guides";
import { menus, type Panel } from "./catalog";
const art = import.meta.glob<string>("./icons/*.webp", {
  eager: true,
  import: "default",
});
function picture(guide: Guide) {
  return art["./icons/" + guide.slug + ".webp"];
}
function url(guide: Guide) {
  return guide.slug + "/";
}

export function Products() {
  const [active, setActive] = useState<number | null>(null);
  const [entered, setEntered] = useState(false);
  const section = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!section.current || !("IntersectionObserver" in window)) { setEntered(true); return; }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setEntered(true); observer.disconnect(); }
    }, { threshold: .08 });
    observer.observe(section.current);
    return () => observer.disconnect();
  }, []);
  const points = guides.map((_, i) => {
    const angle = -Math.PI / 2 + i * Math.PI * 2 / guides.length;
    return { x: 50 + 36 * Math.cos(angle), y: 50 + 36 * Math.sin(angle) };
  });
  return (
    <section ref={section} id="products" className="section-pad overflow-hidden text-white bg-[radial-gradient(ellipse_at_center,#175b43_0%,#082e25_55%,#041d18_100%)]">
      <style>{`
        @keyframes gkb-float { 50% { translate: 0 -7px; } }
        @keyframes gkb-orbit { to { transform: rotate(360deg); } }
        @keyframes gkb-enter { from { opacity: 0; translate: var(--entry-x) 0; } }
        @keyframes gkb-pulse { to { stroke-dashoffset: -40; } }
        .gkb-planet { animation: gkb-float 4.5s ease-in-out infinite; }
        .gkb-entered .gkb-node { animation: gkb-enter .85s cubic-bezier(.22,1,.36,1) backwards; }
        .gkb-ring { animation: gkb-orbit 24s linear infinite; }
        @keyframes gkb-counter { to { transform: rotate(-360deg); } }
        @keyframes gkb-ellipse-wheel { from { transform:scaleY(.6666667) rotate(0deg); } to { transform:scaleY(.6666667) rotate(360deg); } }
        @keyframes gkb-ellipse-upright { from { transform:rotate(0deg) scaleY(1.5); } to { transform:rotate(-360deg) scaleY(1.5); } }
        @media (min-width:900px) { .gkb-product-wheel { position:absolute; inset:auto; top:50%; left:0; width:100%; height:auto; aspect-ratio:1; translate:0 -50%; transform:scaleY(.6666667); } .gkb-upright { transform:scaleY(1.5); } }
        @media (min-width:900px) and (prefers-reduced-motion:no-preference) {
          .gkb-wheel { animation:gkb-orbit 36s linear infinite; transform-origin:center; will-change:transform; }
          .gkb-product-wheel { animation:gkb-ellipse-wheel 36s linear infinite; }
          .gkb-upright { animation:gkb-ellipse-upright 36s linear infinite; will-change:transform; }
          .gkb-orbit-stage:has(.gkb-node:hover,.gkb-node:focus-visible) :is(.gkb-wheel,.gkb-upright) { animation-play-state:paused; }
        }
        @media (max-width:899px) {
          #products .gkb-orbit-stage { width:100%; max-width:640px; aspect-ratio:1.5; container-type:inline-size; margin-block:24px; }
          #products .gkb-orbit-stage > svg { display:block; }
          #products .gkb-core { position:absolute; left:50%; top:50%; translate:-50% -50%; width:20cqw; height:20cqw; margin:0; }
          #products .gkb-core > .gkb-ring { inset:-1.2cqw; }
          #products .gkb-core span:first-child { font-size:5cqw; }
          #products .gkb-core span:last-child { font-size:2cqw; }
          #products .gkb-product-wheel { display:block; position:absolute; inset:auto; top:50%; left:0; width:100%; height:auto; aspect-ratio:1; translate:0 -50%; transform:scaleY(.6666667); }
          #products .gkb-node { position:absolute; left:var(--node-x); top:var(--node-y); translate:-50% -50%; width:19cqw; min-height:0; padding:0; }
          #products .gkb-upright { transform:scaleY(1.5); gap:1cqw; width:100%; }
          #products .gkb-planet { width:10cqw; height:10cqw; padding:0.7cqw; }
          #products .gkb-node span { font-size:clamp(7px,2.15cqw,12px); line-height:1.1; overflow-wrap:normal; }
          #products .gkb-node span svg { width:1.8cqw; height:1.8cqw; }
        }
        @media (max-width:899px) and (prefers-reduced-motion:no-preference) {
          #products .gkb-wheel { animation:gkb-orbit 36s linear infinite; transform-origin:center; }
          #products .gkb-product-wheel { animation:gkb-ellipse-wheel 36s linear infinite; }
          #products .gkb-upright { animation:gkb-ellipse-upright 36s linear infinite; }
          #products .gkb-orbit-stage:has(.gkb-node:focus-visible) :is(.gkb-wheel,.gkb-upright) { animation-play-state:paused; }
        }
        .gkb-beam { animation: gkb-pulse 1s linear infinite; }
        @media (prefers-reduced-motion: reduce) { .gkb-planet,.gkb-node,.gkb-ring,.gkb-beam { animation:none!important; } }
      `}</style>
      <div className="wrap text-center">
        <div className="label justify-center text-[#a8d8bd]">The GKB Capital ecosystem</div>
        <h2 className="mb-3">One vision. Endless possibilities.</h2>
        <p className="mx-auto text-[#b9d8ca]">Explore your financial universe. Select a solution to discover more.</p>
        <div className={"gkb-orbit-stage relative mx-auto mt-8 max-w-[1100px] min-[900px]:aspect-[1.5] " + (entered ? "gkb-entered" : "")}>
          <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full hidden min-[900px]:block pointer-events-none">
            <ellipse cx="50" cy="50" rx="36" ry="36" fill="none" stroke="#d7b96b" strokeOpacity=".24" strokeWidth=".13"/>
            <ellipse cx="50" cy="50" rx="27" ry="27" fill="none" stroke="#d7b96b" strokeOpacity=".18" strokeWidth=".12" strokeDasharray=".4 1"/>
            <g className="gkb-wheel" style={{transformBox:"view-box"}}>{points.map((p,i)=><line key={i} data-orbit-line={i} x1="50" y1="50" x2={p.x} y2={p.y} stroke={active===i?"#f6d889":"#a6d6bd"} strokeOpacity={active===i?1:.17} strokeWidth={active===i?.28:.12} strokeDasharray={active===i?"1 1":undefined} className={active===i?"gkb-beam":""}/>)}</g>
          </svg>
          <div className="gkb-core relative mx-auto mb-8 size-[170px] min-[900px]:absolute min-[900px]:left-1/2 min-[900px]:top-1/2 min-[900px]:-translate-x-1/2 min-[900px]:-translate-y-1/2 min-[900px]:size-[210px]">
            <div className="gkb-ring absolute -inset-3 rounded-full border border-dashed border-[#d6b86b]/60"/>
            <div className="absolute inset-0 rounded-full border border-[#d6b86b]/50 bg-[radial-gradient(circle_at_32%_24%,#5aa983,#126044_40%,#05281e_78%)] shadow-[0_0_65px_#4ac78b35,inset_-15px_-18px_35px_#001c15] flex flex-col items-center justify-center">
              <img src={logo} alt="GKB Capital" className="block w-[82%] h-auto object-contain rounded-sm bg-white px-[4%] py-[3%]" />
            </div>
          </div>
          <div className="gkb-wheel gkb-product-wheel grid grid-cols-2 sm:grid-cols-3 gap-4 min-[900px]:block">
            {guides.map((g,i)=>(
              <a key={g.slug} data-orbit-node={i} href={url(g)} onMouseEnter={()=>setActive(i)} onMouseLeave={()=>setActive(null)} onFocus={()=>setActive(i)} onBlur={()=>setActive(null)}
                style={{"--entry-x":i%2===0?"60px":"-60px", "--node-x":points[i].x+"%", "--node-y":points[i].y+"%", animationDelay:i*65+"ms"} as React.CSSProperties}
                className="gkb-node group flex flex-col items-center justify-center gap-2 min-h-[145px] rounded-2xl focus-visible:outline-2 focus-visible:outline-[#f3d38b] hover:text-[#f3d38b] min-[900px]:absolute min-[900px]:left-[var(--node-x)] min-[900px]:top-[var(--node-y)] min-[900px]:-translate-x-1/2 min-[900px]:-translate-y-1/2 min-[900px]:w-[150px]">
                <div className="gkb-upright flex flex-col items-center gap-2"><div className="gkb-planet rounded-full size-[96px] md:size-[112px] bg-[#e8f5ec] p-2 shadow-[0_8px_30px_#001a17aa] border border-[#d6b86b]/70 group-hover:scale-110 group-hover:shadow-[0_0_32px_#d6b86b66] transition-all duration-500" style={{animationDelay:i*.37+"s"}}>
                  <img src={picture(g)} alt="" width={110} height={110} loading="lazy" className="size-full object-contain rounded-full mix-blend-multiply"/>
                </div>
                <span className="text-sm font-bold leading-tight">{g.name} <ArrowUpRight size={13} className="inline opacity-70"/></span></div>
              </a>
            ))}
          </div>
        </div>
        <div className="min-h-[76px] mt-4 text-[#c5e1d3]" aria-live="polite">
          {active===null ? "Ten solutions. One connected financial journey." : <><strong className="block text-[#f3d38b]">{guides[active].name}</strong><span className="block max-w-xl mx-auto text-sm">{guides[active].intro}</span></>}
        </div>
      </div>
    </section>
  );
}

const rupees = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");
function Amount({ value }: { value: number }) {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(false);
  const [amount, setAmount] = useState(value);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setActive(true);
        observer.disconnect();
      }
    });
    observer.observe(ref.current!);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!active || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setAmount(value);
      return;
    }
    const start = performance.now();
    let id = 0;
    function tick(t: number) {
      const progress = Math.min(1, Math.max(0, (t - start) / 800));
      setAmount(value * (1 - (1 - progress) ** 3));
      if (progress < 1) id = requestAnimationFrame(tick);
    }
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [active]);
  return (
    <strong
      ref={ref}
      className="block text-[clamp(30px,4vw,64px)] tracking-[-.05em] text-[#a7f3cd] tabular-nums"
    >
      {rupees(amount)}
    </strong>
  );
}

function Example({ example: e }: { example: Guide["example"] }) {
  const [min, max, step, initial] = e.range;
  const [value, setValue] = useState(initial);
  const [edited, setEdited] = useState(false);
  const formatted = e.unit ? value + e.unit : rupees(value);
  return (
    <section
      id="example"
      className="wrap bg-[#07392f] rounded-[28px] p-6 md:p-12 grid md:grid-cols-2 items-center gap-9 md:gap-[8%] text-white"
    >
      <div>
        <div className="label text-[#a7f3cd]">Interactive example</div>
        <h2 className="text-[clamp(26px,2.6vw,40px)]">{e.title}</h2>
        <label
          htmlFor="scenario"
          className="flex justify-between items-center gap-2 text-sm mb-4"
        >
          {e.input}
          <output className="text-lg font-bold whitespace-nowrap">
            {formatted}
          </output>
        </label>
        <input
          id="scenario"
          type="range"
          className="w-full accent-[#92efba] cursor-pointer"
          {...{ min, max, step, value }}
          aria-valuetext={formatted}
          onChange={(event) => {
            setEdited(true);
            setValue(event.currentTarget.valueAsNumber);
          }}
        />
      </div>
      <div className="md:border-l md:border-white/20 md:pl-[12%]">
        <span>{e.output}</span>
        {edited ? (
          <strong
            aria-live="polite"
            className="block text-[clamp(30px,4vw,64px)] tracking-[-.05em] text-[#a7f3cd] tabular-nums"
          >
            {rupees(e.result(value))}
          </strong>
        ) : (
          <Amount value={e.result(value)} />
        )}
        <p className="text-[#c8e0d9] text-sm mt-2">{e.note}</p>
      </div>
    </section>
  );
}
export function ProductPage({
  guide: g,
  show,
}: {
  guide: Guide;
  show: (p: Panel) => void;
}) {
  const index = guides.indexOf(g),
    prev = guides[(index + guides.length - 1) % guides.length],
    next = guides[(index + 1) % guides.length];
  const portal = g.portal;
  return (
    <>
      <section className="bg-[radial-gradient(ellipse_at_78%_66%,#d3f3e0,transparent_48%),linear-gradient(115deg,#fcfefb,#edf9f3)] overflow-hidden border-b border-line">
        <div className="wrap pt-7 pb-10 md:pb-14">
          <nav
            aria-label="Breadcrumb"
            className="flex gap-2 items-center flex-wrap text-xs md:text-sm text-[#587068]"
          >
            <a href="../">Home</a>
            <ChevronRight size={14} />
            <a href="../#products">Products</a>
            <ChevronRight size={14} />
            <span className="text-pine font-bold">{g.name}</span>
          </nav>
          <div className="grid md:grid-cols-[1.3fr_1fr] items-center pt-9 md:pt-4 gap-6">
            <div>
              <div className="label">
                Product guide &nbsp; {String(index + 1).padStart(2, "0")} /{" "}
                {guides.length}
              </div>
              <h1 className="text-[clamp(42px,6vw,92px)] leading-[1.05] font-extrabold tracking-[-.065em] my-6">
                {g.name.split(" ").map((word, i) => (
                  <span
                    key={word}
                    style={{ animationDelay: i * 100 + "ms" }}
                    className="inline-block animate-rise [animation-fill-mode:both] last:text-pine mr-[.22em]"
                  >
                    {word}
                  </span>
                ))}
              </h1>
              <p className="text-base md:text-lg animate-rise">{g.intro}</p>
              <div className="flex flex-wrap gap-3 mt-7">
                {portal ? (
                  <button
                    className="primary"
                    onClick={() => show(menus[portal])}
                  >
                    {portal === "loan"
                      ? "Explore loan options"
                      : portal === "funds"
                        ? "Mutual fund access"
                        : "Bond accounts"}
                    <ArrowUpRight size={18} />
                  </button>
                ) : (
                  <a className="primary" href="#contact">
                    Talk to our team <ArrowUpRight size={18} />
                  </a>
                )}
                <a className="secondary" href="#example">
                  Try the example <ArrowDown size={18} />
                </a>
              </div>
            </div>
            <div className="relative isolate flex justify-center mix-blend-multiply animate-rise">
              <div className="absolute inset-0 m-auto aspect-square w-[92%] max-w-[450px] rounded-full border border-pine/15 -z-10 ring-16 ring-pine/3" />
              <img
                className="mix-blend-multiply w-[68%] md:w-[80%] max-w-[395px] h-auto transition-transform duration-700 hover:-translate-y-2"
                width={512}
                height={512}
                src={picture(g)}
                alt=""
                fetchPriority="high"
              />
            </div>
          </div>
        </div>
      </section>
      <section className="wrap py-14 md:py-20">
        <div className="label">Before you decide</div>
        <h2>What to look for</h2>
        <div className="grid md:grid-cols-3 gap-7 md:gap-12">
          {g.checks.map(([title, detail], i) => (
            <article key={title} className="border-t border-line pt-5">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-pine font-extrabold text-xl">
                  0{i + 1}
                </span>
                <h3 className="m-0 text-xl leading-tight">{title}</h3>
              </div>
              <p className="text-base">{detail}</p>
            </article>
          ))}
        </div>
      </section>
      <Example example={g.example} />
      <div className="wrap py-14">
        <details className="group border-y border-line py-6">
          <summary className="flex cursor-pointer items-center justify-between gap-4 text-lg md:text-2xl font-bold tracking-tight">
            {g.question}
            <ChevronDown className="group-open:rotate-180 transition-transform" />
          </summary>
          <p className="mt-4 max-w-3xl">{g.answer}</p>
        </details>
        <div className="flex justify-between gap-5 pt-10 text-sm md:text-lg font-bold text-pine">
          <a href={"../" + url(prev)}>
            <ArrowLeft size={18} />
            {prev.name}
          </a>
          <a className="text-right" href={"../" + url(next)}>
            {next.name}
            <ArrowRight size={18} />
          </a>
        </div>
      </div>
    </>
  );
}
