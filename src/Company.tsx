import logo from "./logo.webp";
import { Phone, Mail, MapPin } from "lucide-react";
import { guides } from "./guides";
import qr from "./whatsapp-direct.svg";
const chat = "https://wa.me/919005800020?text=" + encodeURIComponent("Hello GKB Capital, I would like to explore your investment services. Please guide me further.");
const scan = "https://wa.me/919005800020";
const phone = "tel:+919005800020";
const socials = [
  ["Facebook", "https://www.facebook.com/gkbcapital/"],
  ["X", "https://x.com/InderSBagga"],
  ["Instagram", "https://www.instagram.com/gkbcapital"],
  [
    "LinkedIn",
    "https://www.linkedin.com/in/inder-singh-ba513b32?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  ],
  ["Pinterest", "https://pin.it/4O4TUhQcd"],
];
function WhatsApp({ size = 22 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        d="M12 1a11 11 0 0 0-9.6 16.3L1 23l5.8-1.4A11 11 0 1 0 12 1Zm0 2a9 9 0 1 1-4.9 16.55l-3.4.85.85-3.35A9 9 0 0 1 12 3Z"
      />
      <path d="M8.2 6.5c-.6 0-1.9 1.3-1.9 2.9 0 3.1 4.7 8.1 8.8 8.1 1.4 0 2.6-1 2.7-2.5 0-.4-2.7-1.7-3-1.6l-1.3 1.5a8 8 0 0 1-4.2-4l1.1-1.5-1.3-2.9Z" />
    </svg>
  );
}
import { ArrowDown, Smartphone } from "lucide-react";
export function About() {
  return (
    <section className="wrap section-pad split" id="about">
      <div>
        <div className="label">About GKB Capital</div>
        <h2>
          Based in Lucknow.
          <br />
          Serving investors since 2010.
        </h2>
        <p>
          We help individuals and businesses compare investment options, set up
          regular contributions and keep track of their holdings. Talk to our
          team about your timeline, how much risk you can take and when you’ll
          need access to your money.
        </p>
        <a href="#contact" className="primary">
          Talk to our team <ArrowDown size={20} strokeWidth={1.8} />
        </a>
      </div>
      <div className="rounded-3xl bg-[#eef9f3] p-[10%] max-[741px]:p-6 [&_a]:font-extrabold [&_svg]:bg-white">
        <Smartphone size={20} strokeWidth={1.8} className="tile-icon" />
        <h3>GKB Capital on mobile</h3>
        <p>Browse mutual funds, invest and track your portfolio in the app.</p>
        <div className="flex flex-wrap gap-3 mt-5">
          {[
            ["Google Play","https://play.google.com/store/apps/details?id=com.gkbcapital.gkbcapital","GET IT ON"],
            ["App Store","https://apps.apple.com/app/gkb-capital/id6769322393","Download on the"]
          ].map(([name,href,caption],i)=>(
            <a key={name} href={href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-3 min-h-[56px] px-5 py-3 rounded-xl bg-[#087e5a] !text-white border border-[#087e5a] shadow-md hover:bg-[#06583f] hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#087e5a] transition-all">
              {i===0 ? <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true" className="!bg-transparent"><path fill="#fff" d="M4 3v18l10-9z"/><path fill="#b7efd2" d="m5 2 13 7-3 3z"/><path fill="#e8c66d" d="m5 22 13-7-3-3z"/><path fill="#fff" d="m16 12 3-2 3 2-3 2z"/></svg> : <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true" className="!bg-transparent" fill="currentColor"><path d="M17.1 12.2c0-2 1.7-3 1.8-3.1-1-1.5-2.6-1.7-3.2-1.7-1.4-.2-2.7.8-3.4.8-.7 0-1.8-.8-3-.8-1.5 0-2.9.9-3.7 2.2-1.6 2.7-.4 6.7 1.1 8.9.8 1.1 1.6 2.2 2.8 2.1 1.1 0 1.6-.7 3-.7s1.8.7 3 .7 2-1.1 2.7-2.1c.9-1.2 1.2-2.4 1.2-2.5-.1 0-2.3-.9-2.3-3.8ZM14.8 5.9c.6-.8 1.1-1.9 1-3-.9 0-2 .6-2.7 1.4-.6.7-1.2 1.8-1 2.9 1 .1 2.1-.5 2.7-1.3Z"/></svg>}
              <span className="flex flex-col items-start leading-tight"><span className="text-[10px] font-medium opacity-90">{caption}</span><span className="text-base font-bold">{name}</span></span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
export function Footer({ detail }: { detail: boolean }) {
  const root = detail ? "../" : "./";
  return (
    <footer
      className="bg-[#092e27] text-white [&_a:hover]:text-[#84edbc] [&_small]:text-[#bdd8cf] [&_h3]:mt-0 [&_h3]:mb-2.5"
      id="contact"
    >
      <div className="wrap pt-12 pb-24">
        <div className="grid gap-9 sm:grid-cols-2 xl:grid-cols-[1.05fr_.75fr_1.65fr_1.3fr_.85fr] text-sm leading-6 [&_h3]:text-lg [&_h3]:text-[#abedcc]">
          <div>
            <a href={root} aria-label="GKB Capital home" className="mb-5">
              <img
                src={logo}
                width={254}
                height={75}
                alt="GKB Capital – AMFI Registered Mutual Fund Distributor"
                className="w-[220px] h-auto rounded-md"
                loading="lazy"
              />
            </a>
            <div className="text-sm leading-6 font-bold">AMFI Registered Mutual Fund Distributor<br />ARN No. 356075</div>
            <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs mt-4 text-[#abedcc]">{socials.map(([name,url]) => <a key={name} href={url} target="_blank" rel="noopener">{name}</a>)}</div>
          </div>
          <div>
            <h3>Quick links</h3>
            <div className="grid gap-2 justify-items-start">
              <a href={root}>Home</a>
              <a href={root + "#about"}>About us</a>
              <a href={root + "#products"}>Products</a>
              <a href="https://gkbcapital.in/kyc/">KYC</a>
              <a href="#contact">Contact us</a>
            </div>
          </div>
          <div>
            <h3>Products</h3>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2 justify-items-start">
              {guides.map((g) => (
                <a key={g.slug} href={root + g.slug + "/"}>
                  {g.name}
                </a>
              ))}
            </div>
          </div>
          <div>
            <h3>Contact us</h3>
            <address className="not-italic grid gap-4 justify-items-start">
              <div className="flex gap-2">
                <MapPin size={17} className="mt-1" />
                <span>Shop No. B-16, 551 Jha/171
                <br />
                Guru Ram Das Complex,
                <br />
                Ram Nagar Alambagh,
                <br />
                Lucknow - 226005</span>
              </div>
              <a href={phone}>
                <Phone size={17} />
                +91-9005800020
              </a>
              <a
                href={chat}
                target="_blank"
                rel="noopener"
                aria-label="WhatsApp +91-9005800020"
              >
                <WhatsApp size={17} />
                +91-9005800020
              </a>
              <a href="mailto:support@gkbcapital.in">
                <Mail size={17} />
                support@gkbcapital.in
              </a>
            </address>
          </div>
          <div>
            <h3>Scan for WhatsApp</h3>
            <a href={scan} target="_blank" rel="noopener">
              <img
                src={qr}
                width="176"
                height="176"
                alt="Open GKB Capital on WhatsApp"
                loading="lazy"
                className="rounded-xl bg-white w-[150px] h-auto"
              />
            </a>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 mt-8 mb-4 border-t border-white/20 pt-6 text-[14px]">
          <a href="https://gkbcapital.in/learning-center/">Learning Center</a>
          <a href="https://gkbcapital.in/blog/">Blog</a>
          <a href="https://gkbcapital.in/disclaimer/">Disclaimer</a>
          <a href="https://gkbcapital.in/disclosure/">Disclosure</a>
          <a href="https://gkbcapital.in/privacy-policy/">Privacy Policy</a>
          <a href="https://www.sebi.gov.in/filings/mutual-funds.html">
            SID / SAI / KIM
          </a>
          <a href="https://resources.investwellonline.com/due-diligence/AMFI_Code-of-Conduct.pdf">
            Code of Conduct
          </a>
          <a href="https://www.sebi.gov.in/sebiweb/home/HomeAction.do?doListing=yes&amp;sid=1&amp;ssid=7&amp;smid=0">
            SEBI Circulars
          </a>
          <a href="https://www.amfiindia.com/investor-corner/knowledge-center/risks-in-mutual-funds.html">
            AMFI Risk Factors
          </a>
        </div>
        <small>
          Mutual Fund investments are subject to market risks, read all scheme
          related documents carefully. Returns are not guaranteed. Past
          performance may not continue. Review exit loads and total expense
          ratios before investing.
        </small>
        <small className="mt-5">
          © {new Date().getFullYear()} GKB Capital Pvt Ltd
        </small>
      </div>
      <div className="fixed inset-x-0 bottom-[max(16px,env(safe-area-inset-bottom))] px-4 md:px-7 flex justify-between z-20 pointer-events-none text-white font-bold text-sm [&_a]:pointer-events-auto [&_a]:rounded-full [&_a]:shadow-lg [&_a]:hover:text-white [&_a]:hover:-translate-y-1">
        <a
          href={phone}
          aria-label="Call GKB Capital"
          className="size-12 justify-center bg-pine border border-white/40"
        >
          <Phone size={21} fill="currentColor" />
        </a>
        <a
          href={chat}
          target="_blank"
          rel="noopener"
          aria-label="Chat with us on WhatsApp"
          className="bg-[#098548] px-4 max-sm:px-3 border border-white/40"
        >
          <WhatsApp />
          <span className="max-sm:sr-only">Chat with us</span>
        </a>
      </div>
    </footer>
  );
}
