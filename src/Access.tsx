import { useEffect, useState } from "react";
import {
  Menu,
  ChevronDown,
  UserRound,
  ChartPie,
  Landmark,
  HandCoins,
  FileCheck2,
  ArrowUpRight,
} from "lucide-react";
import { menus, type Panel } from "./catalog";
type Props = { show: (panel: Panel) => void };
export function Shortcuts({ show }: Props) {
  return (
    <div className="wrap shortcuts flex items-center relative mt-[-54px] bg-white border border-line rounded-[23px] shadow-[0_16px_45px_#114a3810] py-7 max-[971px]:flex-wrap max-[971px]:gap-y-6 max-[741px]:py-[18px] max-[741px]:gap-y-[18px]">
      <button onClick={() => show(menus.funds)}>
        <ChartPie size={20} strokeWidth={1.8} className="tile-icon" />
        <span>
          Mutual Funds<small>Access portfolio</small>
        </span>
        <ArrowUpRight size={20} strokeWidth={1.8} />
      </button>
      <button onClick={() => show(menus.bonds)}>
        <Landmark size={20} strokeWidth={1.8} className="tile-icon" />
        <span>
          Bonds<small>Register or log in</small>
        </span>
        <ArrowUpRight size={20} strokeWidth={1.8} />
      </button>
      <a href="https://partner.smallcase.com/launch/gkbcapital01gmailcom">
        <HandCoins size={20} strokeWidth={1.8} className="tile-icon" />
        <span>
          Get a loan<small>Against mutual funds</small>
        </span>
        <ArrowUpRight size={20} strokeWidth={1.8} />
      </a>
      <a href="https://gkbcapital.in/kyc/">
        <FileCheck2 size={20} strokeWidth={1.8} className="tile-icon" />
        <span>
          Investor KYC<small>Check KYC details</small>
        </span>
        <ArrowUpRight size={20} strokeWidth={1.8} />
      </a>
    </div>
  );
}
export function Header({ show, detail }: Props & { detail: boolean }) {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState("home");
  useEffect(() => {
    function onScroll() {
      let active = "home";
      for (const section of document.querySelectorAll("section[id],footer"))
        if (section.getBoundingClientRect().top < innerHeight * 0.4)
          active = section.id;
      setCurrent(
        scrollY + innerHeight >= document.body.scrollHeight - 2
          ? "contact"
          : active,
      );
    }
    function escape(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    function dismiss() {
      setOpen(false);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", escape);
    window.addEventListener("click", dismiss);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", escape);
      window.removeEventListener("click", dismiss);
    };
  }, []);
  const link = (id: string, label: string) => (
    <a
      href={
        id === "home"
          ? detail
            ? "../"
            : "./"
          : (detail && id !== "contact" ? "../" : "") + "#" + id
      }
      aria-current={
        (detail && current !== "contact" ? "products" : current) === id
          ? "location"
          : undefined
      }
      className="aria-[current=location]:text-pine min-[971px]:aria-[current=location]:shadow-[0_2px]"
    >
      {label}
    </a>
  );
  return (
    <>
      <div className="bg-[#07392f] text-white">
        <div
          role="group"
          aria-label="Investor shortcuts"
          className="wrap flex justify-end max-sm:justify-between items-stretch text-[13px] max-sm:text-[11px] font-bold [&>*]:justify-center [&>*]:text-center [&>*]:px-5 max-sm:[&>*]:px-1 [&>*]:min-h-11 [&>*]:leading-tight [&>*]:hover:bg-white/15 [&>*]:hover:text-white"
        >
          <button className="gap-1" onClick={() => show(menus.bonds)}>
            Bonds Login <ChevronDown size={14} />
          </button>
          <a
            className="bg-pine"
            href={menus.loan[1][1]}
            target="_blank"
            rel="noopener"
          >
            Loan Against Mutual Funds
          </a>
          <a href={menus.funds[1][1]}>Mutual Funds Login</a>
        </div>
      </div>
      <header className="sticky top-0 bg-white/95 backdrop-blur-lg border-b border-line z-10">
        <div className="wrap flex items-center h-[84px] max-[741px]:h-[68px] justify-between text-[14px] font-bold">
          <a
            className="text-[26px] tracking-[-1.4px] gap-1.5 font-extrabold [&_span]:font-semibold [&_span]:text-pine [&_svg]:text-pine max-[741px]:text-[20px] max-[741px]:gap-[3px] max-[741px]:[&_svg]:w-[31px] max-[366px]:text-[18px]"
            href={detail ? "../" : "./"}
            aria-label="GKB Capital home"
          >
            <svg width="44" height="44" viewBox="0 0 44 44" fill="currentColor">
              <path d="M2 21l10-6v21L2 42zm14-9 10-6v30l-10 6zM30 4l10-4v36l-10 6z" />
              <path d="M1 35L41 9v6L1 41z" fill="white" />
            </svg>
            GKB <span>Capital</span>
          </a>

          <nav
            id="nav"
            className={
              "items-center gap-[clamp(14px,2.2vw,40px)] min-[971px]:flex " +
              (open
                ? "max-[971px]:absolute max-[971px]:top-full max-[971px]:left-0 max-[971px]:w-full max-[971px]:bg-white max-[971px]:grid max-[971px]:py-6 max-[971px]:px-[5%] max-[971px]:shadow-xl"
                : "max-[971px]:hidden")
            }
          >
            {link("home", "Home")}
            {link("about", "About us")}
            {link("products", "Products")}
            <button
              className="gap-1"
              onClick={() =>
                show(
                  detail
                    ? [
                        menus.investor[0],
                        ["Investment calculator", "../#tools"],
                        menus.investor[2],
                        menus.investor[3],
                      ]
                    : menus.investor,
                )
              }
            >
              Investor Zone <ChevronDown size={15} />
            </button>
            <a href="https://gkbcapital.in/kyc/">KYC</a>
            {link("contact", "Contact")}
          </nav>
          <button
            className="primary py-[13px] px-[19px] text-[14px] max-[971px]:ml-auto max-[741px]:text-[12px] max-[741px]:p-2.5 max-[741px]:gap-1"
            onClick={() => show(menus.login)}
          >
            <UserRound size={20} className="max-[741px]:hidden" />
            Investor Login <ChevronDown size={15} />
          </button>
          <button
            id="toggle"
            aria-label="Menu"
            aria-controls="nav"
            aria-expanded={open}
            className="min-[971px]:hidden ml-3.5"
            onClick={(e) => {
              e.stopPropagation();
              setOpen(!open);
            }}
          >
            <Menu size={20} />
          </button>
        </div>
      </header>
    </>
  );
}
