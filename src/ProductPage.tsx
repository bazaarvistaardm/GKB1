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
  const grid = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = grid.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!element || reduced.matches || !("IntersectionObserver" in window))
      return;
    const cards = Array.from(element.querySelectorAll<HTMLAnchorElement>("a"));
    const animations: Animation[] = [];
    function reveal(card: HTMLAnchorElement, animate: boolean) {
      if (card.dataset.reveal !== "pending") return;
      delete card.dataset.reveal;
      observer.unobserve(card);
      if (!animate || reduced.matches) return;
      const index = cards.indexOf(card);
      const columns = getComputedStyle(element!).gridTemplateColumns.split(
        " ",
      ).length;
      const row = Math.floor(index / columns);
      const column = index % columns;
      // Alternate within each row and reverse the starting side on the next row.
      const direction = (column + row) % 2 === 0 ? 1 : -1;
      const distance = columns === 2 ? 40 : 84;
      animations.push(
        card.animate(
          [
            {
              opacity: 0,
              transform: "translateX(" + direction * distance + "px)",
            },
            { opacity: 1, transform: "translateX(0)" },
          ],
          {
            duration: 720,
            delay: column * 65,
            easing: "cubic-bezier(.22,1,.36,1)",
            fill: "backwards",
          },
        ),
      );
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting)
            reveal(entry.target as HTMLAnchorElement, true);
        }
      },
      { threshold: 0.15 },
    );
    function onFocus(event: FocusEvent) {
      const card = (event.target as HTMLElement).closest<HTMLAnchorElement>(
        "a",
      );
      if (card) {
        reveal(card, false);
        card.getAnimations().forEach((animation) => animation.finish());
      }
    }
    function onMotionChange() {
      if (reduced.matches) {
        cards.forEach((card) => reveal(card, false));
        animations.forEach((animation) => animation.cancel());
      }
    }
    cards.forEach((card) => {
      card.dataset.reveal = "pending";
      observer.observe(card);
    });
    element.addEventListener("focusin", onFocus);
    reduced.addEventListener("change", onMotionChange);
    return () => {
      observer.disconnect();
      element.removeEventListener("focusin", onFocus);
      reduced.removeEventListener("change", onMotionChange);
      cards.forEach((card) => delete card.dataset.reveal);
      animations.forEach((animation) => animation.cancel());
    };
  }, []);
  return (
    <section id="products" className="section-pad overflow-x-clip">
      <div className="wrap">
        <div className="label">Our products</div>
        <h2>Ways to invest and protect</h2>
        <div
          id="cards"
          ref={grid}
          className="grid grid-cols-2 min-[741px]:grid-cols-3 min-[1101px]:grid-cols-5 gap-3 md:gap-5"
        >
          {guides.map((g) => (
            <a
              href={url(g)}
              key={g.slug}
              className="group relative flex-col items-start justify-between rounded-3xl border border-line bg-linear-to-b from-[#f0faf5] to-white px-4 py-5 md:p-6 font-extrabold text-sm md:text-base hover:-translate-y-1 hover:shadow-lg hover:shadow-emerald-900/5"
            >
              <ArrowUpRight
                size={19}
                className="absolute top-4 right-4 text-pine"
              />
              <img
                src={picture(g)}
                width={110}
                height={110}
                loading="lazy"
                alt=""
                className="mix-blend-multiply size-20 md:size-26 mb-3 transition-transform duration-500 group-hover:scale-105"
              />
              {g.name}
            </a>
          ))}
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
