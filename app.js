const $ = (s) => document.querySelector(s);
const products = [
  [
    "Mutual Funds",
    "ChartPie",
    "Compare fund categories, costs and risk levels. Choose between a regular SIP and a one-time investment.",
    "funds",
  ],
  [
    "Fixed Deposits",
    "Vault",
    "Compare deposit terms, payout frequency and early withdrawal conditions. Ask about the issuer and its credit risk.",
  ],
  [
    "Bonds",
    "Landmark",
    "Review the issuer, maturity, credit rating and how easily you can sell before maturity.",
    "bonds",
  ],
  [
    "Tax Savings",
    "ReceiptIndianRupee",
    "Discuss eligible investments, lock-in periods and how your tax regime affects deductions.",
  ],
  [
    "Loans",
    "HandCoins",
    "Explore borrowing against eligible mutual fund units. Check interest, charges and what happens if the value of pledged units falls.",
    "loan",
  ],
  [
    "National Pension Scheme",
    "PiggyBank",
    "Explore retirement contributions, pension fund choices and withdrawal conditions under NPS.",
  ],
  [
    "Insurance Planning",
    "ShieldCheck",
    "Review family protection needs, premiums, waiting periods and exclusions.",
  ],
  [
    "Global Investing",
    "Globe",
    "Compare international market exposure and understand how currency movements can affect returns.",
  ],
  [
    "Equities",
    "ChartCandlestick",
    "Learn about listed shares, company performance and the risks of concentrating in a single stock.",
  ],
  [
    "Commodities",
    "Gem",
    "Explore exposure to commodities such as gold and understand price volatility and holding costs.",
  ],
];
const funds = ["Mutual funds login", "https://gkbcapital.investwell.app/"];
const bonds = [
  [
    "New bond account",
    "https://www.indiabonds.com/customer/register/?partner_code=IBP01363C00",
  ],
  [
    "Existing bond account",
    "https://www.indiabonds.com/customer/login/?next=/&partner_code=IBP01363C00",
  ],
];
const menus = {
  login: ["Investor Login", funds, ...bonds],
  funds: [
    "Mutual Funds",
    funds,
    ["Investor KYC", "https://gkbcapital.in/kyc/"],
  ],
  bonds: ["Bonds", ...bonds],
  loan: [
    "Loans",
    [
      "Loan against mutual funds",
      "https://partner.smallcase.com/launch/gkbcapital01gmailcom",
    ],
  ],
  investor: [
    "Investor Zone",
    ["Investment calculator", "#tools"],
    ["Learning Center", "https://gkbcapital.in/learning-center/"],
    ["Blog", "https://gkbcapital.in/blog/"],
  ],
};
const dialog = $("dialog");
function show([title, ...items], info = "") {
  $("#title").textContent = title;
  $("#options").innerHTML =
    info +
    items
      .map(([label, url]) => `<a href="${url}">${label} <span>↗</span></a>`)
      .join("");
  dialog.showModal();
}
$("#cards").innerHTML = products
  .map(
    ([name, icon], i) =>
      `<button data-product="${i}"><i data-i="${icon}"></i><span>${name}</span><i data-i="ArrowUpRight"></i></button>`,
  )
  .join("");
$("#close").onclick = () => dialog.close();
document.addEventListener("click", (e) => {
  const target = e.target.closest("a,button");
  if (target === $("#toggle")) {
    $("#toggle").setAttribute(
      "aria-expanded",
      $("nav").classList.toggle("open"),
    );
    return;
  }
  $("nav").classList.remove("open");
  $("#toggle").setAttribute("aria-expanded", "false");
  if (e.target === dialog || target?.closest("#options")) dialog.close();
  if (!target) return;
  const { menu, product, calc } = target.dataset;
  if (menu) show(menus[menu]);
  if (product !== undefined) {
    const [name, , detail, key] = products[product];
    show(
      [
        name,
        ...(key ? menus[key].slice(1) : []),
        ["Contact GKB Capital", "#contact"],
      ],
      "<p>" + detail + "</p>",
    );
  }
  if (calc !== undefined) {
    select(+calc);
    location.hash = "tools";
    $("#tools").scrollIntoView();
  }
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    $("nav").classList.remove("open");
    $("#toggle").setAttribute("aria-expanded", "false");
  }
});
function highlight() {
  let current = "home";
  for (const section of document.querySelectorAll("section[id],footer"))
    if (section.getBoundingClientRect().top < innerHeight * 0.4)
      current = section.id;
  if (scrollY + innerHeight >= document.body.scrollHeight - 2)
    current = "contact";
  document
    .querySelectorAll("nav a")
    .forEach((a) => a.classList.toggle("active", a.hash === "#" + current));
}
window.addEventListener("scroll", highlight, { passive: true });
highlight();
$(".waves").innerHTML = Array.from(
  { length: 34 },
  (_, i) =>
    `<path d="M-20 ${280 + i * 7} C430 ${570 + i * 3} 870 ${560 - i * 12} 1470 ${80 + i * 9}"/>`,
).join("");
const money = (n) => "₹" + Math.round(n).toLocaleString("en-IN");
const plans = ["SIP", "Lump sum", "Fixed deposit"];
const values = [
  [10000, 10, 10],
  [100000, 10, 10],
  [100000, 7, 5],
];
let selected = 0;
function select(index) {
  selected = index;
  $("#tabs").innerHTML = plans
    .map(
      (title, i) =>
        `<button aria-pressed="${i === index}" class="${i === index ? "chosen" : ""}">${title}</button>`,
    )
    .join("");
  $("#tabs")
    .querySelectorAll("button")
    .forEach(
      (button, i) =>
        (button.onclick = () => {
          select(i);
          $("#tabs").children[i].focus();
        }),
    );
  const fields = [
    index
      ? ["One-time investment", 1000, 10000000, 1000]
      : ["Monthly investment", 500, 200000, 500],
    [
      index === 2 ? "Annual interest" : "Expected annual return",
      0,
      index === 2 ? 12 : 30,
      0.1,
    ],
    ["Time period", 1, index === 2 ? 10 : 40, 1],
  ];
  $("#inputs").innerHTML = fields
    .map(
      ([label, min, max, step], i) =>
        `<label for="field${i}">${label}<output id="out${i}"></output></label><input id="field${i}" type="range" min="${min}" max="${max}" step="${step}" value="${values[index][i]}">`,
    )
    .join("");
  $("#method").textContent =
    [
      "Assumes payments at the start of each month and monthly compounding.",
      "Assumes annual compounding.",
      "Assumes quarterly compounding with interest reinvested.",
    ][index] +
    " Illustrations only. Actual returns may vary. Taxes and fees excluded.";
  calculate();
}
function calculate() {
  const [amount, rate, years] = (values[selected] = Array.from(
    document.querySelectorAll("#inputs input"),
    (el) => +el.value,
  ));
  $("#out0").textContent = money(amount);
  $("#out1").textContent = rate + "%";
  $("#out2").textContent = years + (years === 1 ? " year" : " years");
  const m = rate / 1200,
    n = years * 12,
    paid = selected ? amount : amount * n;
  const total =
    selected === 2
      ? amount * (1 + rate / 400) ** (4 * years)
      : selected
        ? amount * (1 + rate / 100) ** years
        : m
          ? (amount * (1 + m) * Math.expm1(n * Math.log1p(m))) / m
          : paid;
  $("#total").textContent = money(total);
  $("#paid").textContent = money(paid);
  $("#gain").textContent = money(total - paid);
  $("#ring").style.background =
    "conic-gradient(#89efbf " + (100 * paid) / total + "%,#e7c578 0)";
}
$("#inputs").oninput = calculate;
select(0);

// Lucide icons, see lucide-license.txt
const icons = {
  ChevronDown: '<path d="m6 9 6 6 6-6"/>',
  UserRound: '<circle cx="12" cy="8" r="5"/><path d="M20 21a8 8 0 0 0-16 0"/>',
  Menu: '<line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>',
  BadgeCheck:
    '<path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"/><path d="m9 12 2 2 4-4"/>',
  ArrowUpRight: '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',
  Calculator:
    '<rect width="16" height="20" x="4" y="2" rx="2"/><line x1="8" x2="16" y1="6" y2="6"/><line x1="16" x2="16" y1="14" y2="18"/><path d="M16 10h.01"/><path d="M12 10h.01"/><path d="M8 10h.01"/><path d="M12 14h.01"/><path d="M8 14h.01"/><path d="M12 18h.01"/><path d="M8 18h.01"/>',
  ChartPie:
    '<path d="M21 12c.552 0 1.005-.449.95-.998a10 10 0 0 0-8.953-8.951c-.55-.055-.998.398-.998.95v8a1 1 0 0 0 1 1z"/><path d="M21.21 15.89A10 10 0 1 1 8 2.83"/>',
  Landmark:
    '<line x1="3" x2="21" y1="22" y2="22"/><line x1="6" x2="6" y1="18" y2="11"/><line x1="10" x2="10" y1="18" y2="11"/><line x1="14" x2="14" y1="18" y2="11"/><line x1="18" x2="18" y1="18" y2="11"/><polygon points="12 2 20 7 4 7"/>',
  HandCoins:
    '<path d="M11 15h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 17"/><path d="m7 21 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9"/><path d="m2 16 6 6"/><circle cx="16" cy="9" r="2.9"/><circle cx="6" cy="5" r="3"/>',
  FileCheck2:
    '<path d="M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="m3 15 2 2 4-4"/>',
  ArrowDown: '<path d="M12 5v14"/><path d="m19 12-7 7-7-7"/>',
  Smartphone:
    '<rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/>',
  X: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  Vault:
    '<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/><path d="m7.9 7.9 2.7 2.7"/><circle cx="16.5" cy="7.5" r=".5" fill="currentColor"/><path d="m13.4 10.6 2.7-2.7"/><circle cx="7.5" cy="16.5" r=".5" fill="currentColor"/><path d="m7.9 16.1 2.7-2.7"/><circle cx="16.5" cy="16.5" r=".5" fill="currentColor"/><path d="m13.4 13.4 2.7 2.7"/><circle cx="12" cy="12" r="2"/>',
  ReceiptIndianRupee:
    '<path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M8 7h8"/><path d="M12 17.5 8 15h1a4 4 0 0 0 0-8"/><path d="M8 11h8"/>',
  PiggyBank:
    '<path d="M19 5c-1.5 0-2.8 1.4-3 2-3.5-1.5-11-.3-11 5 0 1.8 0 3 2 4.5V20h4v-2h3v2h4v-4c1-.5 1.7-1 2-2h2v-4h-2c0-1-.5-1.5-1-2V5z"/><path d="M2 9v1c0 1.1.9 2 2 2h1"/><path d="M16 11h.01"/>',
  ShieldCheck:
    '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
  Globe:
    '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
  ChartCandlestick:
    '<path d="M9 5v4"/><rect width="4" height="6" x="7" y="9" rx="1"/><path d="M9 15v2"/><path d="M17 3v2"/><rect width="4" height="8" x="15" y="5" rx="1"/><path d="M17 13v3"/><path d="M3 3v16a2 2 0 0 0 2 2h16"/>',
  Gem: '<path d="M6 3h12l4 6-10 13L2 9Z"/><path d="M11 3 8 9l4 13 4-13-3-6"/><path d="M2 9h20"/>',
};
document.querySelectorAll("[data-i]").forEach((el) => {
  const name = el.dataset.i,
    size = name === "ChevronDown" ? 15 : 20;
  el.outerHTML =
    '<svg aria-hidden="true" width="' +
    size +
    '" height="' +
    size +
    '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
    icons[name] +
    "</svg>";
});
