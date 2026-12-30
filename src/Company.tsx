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
import { ArrowDown } from "lucide-react";
export function About() {
  return (
    <section className="wrap section-pad split overflow-hidden" id="about">
      <style>{`@keyframes gkb-phone-float{50%{transform:translateY(-12px) rotate(-2deg)}} @keyframes gkb-app-orbit{to{transform:rotate(360deg)}} @keyframes gkb-app-counter{to{transform:rotate(-360deg)}} .gkb-phone{animation:gkb-phone-float 6s ease-in-out infinite} .gkb-app-orbit{animation:gkb-app-orbit 22s linear infinite} .gkb-app-coin{animation:gkb-app-counter 22s linear infinite} @media(prefers-reduced-motion:reduce){.gkb-phone,.gkb-app-orbit,.gkb-app-coin{animation:none}}`}</style>
      <div>
        <div className="label">About GKB Capital</div>
        <h2>
          Local roots. A broader financial vision.
        </h2>
        <p>
          We help individuals and businesses compare investment options, set up
          regular contributions and keep track of their holdings. Talk to our
          team about your timeline, how much risk you can take and when you’ll
          need access to your money.
        </p>
        <div className="mb-6 border-l-2 border-[#b5d3e8] pl-5"><strong className="block text-5xl text-[#24648f] tracking-tight">2010</strong><span className="text-sm text-[#526575]">Where our journey began · Lucknow</span></div>
        <a href="#contact" className="primary">
          Talk to our team <ArrowDown size={20} strokeWidth={1.8} />
        </a>
      </div>
      <div className="relative text-center py-6 [&_a]:font-extrabold">
        <div className="relative mx-auto h-[340px] max-w-[460px] isolate">
<div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,#b6d9ef_0%,#eaf3f9_42%,transparent_72%)]"/>
<div className="gkb-app-orbit absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 size-[260px] rounded-full border border-[#c4a55b]/40"><div className="gkb-app-coin absolute -top-5 left-1/2 size-14 rounded-full border-4 border-[#e9cc83] bg-gradient-to-br from-[#fff1ba] to-[#a67a2e] shadow-lg grid place-items-center text-2xl font-bold text-[#76521b]">₹</div><div className="gkb-app-coin absolute bottom-2 left-0 size-12 rounded-full border-4 border-[#e9cc83] bg-gradient-to-br from-[#fff1ba] to-[#a67a2e] shadow-lg grid place-items-center text-xl font-bold text-[#76521b]">₹</div></div>
<div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"><div className="gkb-phone w-[158px] h-[300px] rounded-[29px] border-[6px] border-[#153e60] bg-white shadow-[15px_25px_45px_#164c7345] overflow-hidden text-left"><div className="bg-[#174e77] text-white px-3 pt-6 pb-4"><div className="text-[10px] tracking-widest">GKB CAPITAL</div><div className="mt-4 text-lg font-bold">Your portfolio</div><div className="text-[10px] opacity-80">Investments at a glance</div></div><div className="p-3"><div className="text-[10px] font-bold text-[#24648f]">Portfolio overview</div><svg viewBox="0 0 120 55" className="w-full mt-3" aria-hidden="true"><path d="M0 48 L20 37 L38 42 L58 25 L78 30 L98 12 L120 5 V55 H0Z" fill="#d9eaf7"/><path d="M0 48 L20 37 L38 42 L58 25 L78 30 L98 12 L120 5" fill="none" stroke="#24648f" strokeWidth="2"/></svg><div className="mt-3 grid gap-2 text-[10px] font-bold"><span className="rounded-md bg-[#edf5fb] p-2">Explore mutual funds</span><span className="rounded-md bg-[#edf5fb] p-2">Track investments</span></div></div></div></div><span className="absolute bottom-0 right-2 text-[10px] text-[#526575]">Illustrative app preview</span></div>
        <h3>Your investments. Wherever you go.</h3>
        <p>Browse mutual funds, invest and track your portfolio in the app.</p>
        <div className="flex flex-wrap justify-center gap-3 mt-5">
          {[
            ["Google Play","https://play.google.com/store/apps/details?id=com.gkbcapital.gkbcapital","GET IT ON"],
            ["App Store","https://apps.apple.com/app/gkb-capital/id6769322393","Download on the"]
          ].map(([name,href,caption],i)=>(
            <a key={name} href={href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-3 min-h-[56px] px-5 py-3 rounded-xl bg-[#24648f] !text-white border border-[#24648f] shadow-md hover:bg-[#174e77] hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#24648f] transition-all">
              {i===0 ? <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true" className="!bg-transparent"><path fill="#fff" d="M4 3v18l10-9z"/><path fill="#b7ddf5" d="m5 2 13 7-3 3z"/><path fill="#e8c66d" d="m5 22 13-7-3-3z"/><path fill="#fff" d="m16 12 3-2 3 2-3 2z"/></svg> : <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true" className="!bg-transparent" fill="currentColor"><path d="M17.1 12.2c0-2 1.7-3 1.8-3.1-1-1.5-2.6-1.7-3.2-1.7-1.4-.2-2.7.8-3.4.8-.7 0-1.8-.8-3-.8-1.5 0-2.9.9-3.7 2.2-1.6 2.7-.4 6.7 1.1 8.9.8 1.1 1.6 2.2 2.8 2.1 1.1 0 1.6-.7 3-.7s1.8.7 3 .7 2-1.1 2.7-2.1c.9-1.2 1.2-2.4 1.2-2.5-.1 0-2.3-.9-2.3-3.8ZM14.8 5.9c.6-.8 1.1-1.9 1-3-.9 0-2 .6-2.7 1.4-.6.7-1.2 1.8-1 2.9 1 .1 2.1-.5 2.7-1.3Z"/></svg>}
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
      className="bg-[#092638] text-white [&_a:hover]:text-[#84c7ed] [&_small]:text-[#bdd5e6] [&_h3]:mt-0 [&_h3]:mb-2.5"
      id="contact"
    >
      <div className="wrap pt-12 pb-24">
        <div className="grid gap-9 sm:grid-cols-2 xl:grid-cols-[1.05fr_.75fr_1.65fr_1.3fr_.85fr] text-sm leading-6 [&_h3]:text-lg [&_h3]:text-[#abd8f1]">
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
            <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs mt-4 text-[#abd8f1]">{socials.map(([name,url]) => <a key={name} href={url} target="_blank" rel="noopener">{name}</a>)}</div>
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
        <section aria-label="Important disclosures and risk disclaimer" className="w-full border-t border-white/20 mt-8 pt-6 text-center text-[13px] leading-relaxed text-[#d2e5f2] [&_p]:!max-w-none [&_p]:!w-full [&_p]:!mx-auto [&_p]:break-words">
          <h3 className="text-base font-bold text-white !text-center">Important Disclosures &amp; Risk Disclaimer</h3>
          <p className="!text-white font-semibold !text-[14px] !mb-4 !text-center">Mutual Fund investments are subject to market risks, read all scheme related documents carefully.</p>
          <div className="flex flex-col gap-3 [&_p]:!mb-0"><p className="!text-[#d2e5f2] !text-[13px] !mb-3">GKB Capital is an AMFI Registered Mutual Fund Distributor (ARN-356075). AMFI registration does not constitute an endorsement or guarantee of investment performance. Distribution services should not be construed as independent investment advisory services. The distributor may receive commissions from asset management companies for distribution of regular plans. Investors should review the applicable commission disclosures and understand the differences between regular and direct plans.</p>
          <p className="!text-[#d2e5f2] !text-[13px] !mb-3">Past performance is not indicative of future results. Investment values and income may rise or fall, and investors may lose part or all of their invested capital. Returns are not assured or guaranteed. Please review the Scheme Information Document (SID), Statement of Additional Information (SAI), Key Information Memorandum (KIM), Riskometer, applicable expenses and exit loads before investing.</p>
          <p className="!text-[#d2e5f2] !text-[13px] !mb-3">Information, calculators and illustrations on this website are for general information and educational purposes only. Illustrative projections are hypothetical, are based on assumptions and do not represent actual or guaranteed returns. Nothing on this website constitutes a personalised investment, legal or tax recommendation. Investors should consider their objectives, risk tolerance and financial circumstances and seek appropriately qualified professional advice where necessary.</p>
          <p className="!text-[#d2e5f2] !text-[13px] !mb-3">Other financial products are subject to their respective issuer or provider terms, eligibility requirements and applicable regulations. Fixed deposits and bonds may involve credit, liquidity and interest-rate risks; equities, commodities and international investments may involve market and currency risks. Insurance, pension and loan products are subject to applicable policy or contractual terms. Tax treatment depends on individual circumstances and prevailing law.</p>
          </div><p className="!text-[#d2e5f2] !text-[13px] !mb-0 mt-4 !text-center">For further information, please refer to our <a className="underline" href="https://gkbcapital.in/disclaimer/">Disclaimer</a>, <a className="underline" href="https://gkbcapital.in/disclosure/">Disclosures</a> and <a className="underline" href="https://gkbcapital.in/privacy-policy/">Privacy Policy</a>.</p>
        </section>
        <div className="mt-6 border-t border-white/20 pt-5">
          <nav aria-label="Legal and investor resources">
        <div className="flex flex-wrap items-center justify-start gap-x-0 gap-y-2 text-[13px] [&_a]:px-3 [&_a]:py-1 [&_a]:border-r [&_a]:border-white/20 [&_a:last-child]:border-0 [&_a:first-child]:pl-0">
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
          </nav>
          <div className="mt-5 border-t border-white/15 pt-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between text-xs text-[#bdd5e6]">
            <span>© {new Date().getFullYear()} GKB Capital Pvt Ltd. All rights reserved.</span>
            <span>AMFI Registered Mutual Fund Distributor · ARN-356075</span>
          </div>
        </div>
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
          className="bg-[#25D366] !text-white hover:bg-[#128C7E] px-4 max-sm:px-3 border border-white/40"
        >
          <WhatsApp />
          <span className="max-sm:sr-only">Chat with us</span>
        </a>
      </div>
    </footer>
  );
}
