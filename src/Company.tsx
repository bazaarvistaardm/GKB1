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
        <a href="https://play.google.com/store/apps/details?id=com.gkbcapital.gkbcapital">
          Google Play ↗
        </a>
        &nbsp;
        <a href="https://apps.apple.com/app/gkb-capital/id6769322393">
          App Store ↗
        </a>
      </div>
    </section>
  );
}
export function Footer() {
  return (
    <footer
      className="bg-[#092e27] text-white [&_a:hover]:text-[#84edbc] [&_small]:text-[#bdd8cf] [&_h3]:mt-0 [&_h3]:mb-2.5"
      id="contact"
    >
      <div className="wrap py-[52px]">
        <div className="split">
          <div>
            <h2>Get in touch</h2>
            <a href="tel:+919005800020">+91 90058 00020</a> ·
            <a href="https://wa.me/919005800020">WhatsApp ↗</a>
            <br />
            <a href="mailto:support@gkbcapital.in">support@gkbcapital.in</a>
          </div>
          <div>
            <h3>GKB Capital Pvt Ltd</h3>
            Shop B-16, 551 Jha/171, Guru Ram Das Complex,
            <br />
            Ram Nagar, Alambagh, Lucknow 226005
            <br />
            AMFI Registered Mutual Fund Distributor · ARN 356075
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 mt-9 mb-5 border-t border-white/20 pt-6 text-[14px]">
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
      </div>
    </footer>
  );
}
