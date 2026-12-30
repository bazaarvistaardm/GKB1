import { ArrowUpRight, BadgeCheck, Calculator } from "lucide-react";
import growth from "./growth.webp";
export function Hero({ onSip }: { onSip: () => void }) {
  return (
    <section className="relative overflow-hidden pt-9 pb-[92px] max-[741px]:pt-[42px] max-[741px]:pb-[55px] bg-[radial-gradient(ellipse_at_80%_70%,#c9e4f5,transparent_49%),linear-gradient(110deg,#fbfdff,#edf5fb)]">
      <svg
        className="absolute bottom-0 w-full h-[76%] fill-none stroke-[#3689bc2c] [mask-image:linear-gradient(transparent,#000)]"
        strokeWidth={0.85}
        viewBox="0 0 1440 500"
        preserveAspectRatio="none"
        aria-hidden
      >
        {Array.from({ length: 34 }, (_, i) => (
          <path
            key={i}
            d={`M-20 ${280 + i * 7} C430 ${570 + i * 3} 870 ${560 - i * 12} 1470 ${80 + i * 9}`}
          />
        ))}
      </svg>
      <div className="wrap relative min-h-[clamp(485px,39vw,600px)] flex items-center max-[741px]:block">
        <div className="relative z-1 w-[56%] max-[971px]:w-[58%] max-[741px]:w-full max-[741px]:text-center">
          <div className="flex items-center gap-2 text-pine font-[750] text-[13px] rounded-full bg-[#e2eff9] border border-[#c5dff0] w-fit py-1.5 px-3.5 max-[741px]:mx-auto max-[741px]:text-[11px]">
            <BadgeCheck size={20} />
            AMFI Registered Mutual Fund Distributor
          </div>
          <h1 className="text-[clamp(52px,5.75vw,84px)] leading-[1.09] tracking-[-.068em] my-[23px] font-extrabold max-[971px]:text-[5.95vw] max-[741px]:text-[clamp(37px,10.35vw,63px)] max-[741px]:mt-5 max-[741px]:mb-4">
            Invest today.
            <br />
            <span className="text-pine">Own tomorrow.</span>
          </h1>
          <p className="text-[clamp(16px,1.3vw,20px)] max-w-[min(96%,525px)] max-[741px]:text-[15px] max-[741px]:mx-auto">
            From your first SIP to your retirement portfolio, explore mutual
            funds, fixed deposits and bonds with GKB Capital.
          </p>
          <div className="flex items-center gap-3.5 mt-8 max-[741px]:justify-center max-[741px]:gap-2 max-[741px]:mt-[22px] max-[741px]:*:text-[13px] max-[741px]:*:gap-[5px] max-[741px]:*:py-[13px] max-[741px]:*:px-2.5 max-[366px]:[&_svg]:hidden">
            <a className="primary" href="#products">
              Explore products <ArrowUpRight size={20} />
            </a>
            <a className="secondary" href="#tools" onClick={onSip}>
              <Calculator size={20} /> SIP Calculator
            </a>
          </div>
        </div>
        <div className="absolute w-[49%] -right-[2%] mix-blend-multiply animate-rise max-[971px]:w-[46%] max-[741px]:relative max-[741px]:right-auto max-[741px]:w-[min(85%,350px)] max-[741px]:mt-2.5 max-[741px]:mx-auto">
          <img
            className="w-full h-auto [mask-image:radial-gradient(ellipse_62%_61%,black_91%,transparent_100%)] hue-rotate-[9deg] saturate-[.88] transition-transform duration-600 hover:-translate-y-[5px]"
            src={growth}
            width={1254}
            height={1254}
            fetchPriority="high"
            alt="Glass columns rising behind a golden rupee coin"
          />
        </div>
      </div>
    </section>
  );
}
