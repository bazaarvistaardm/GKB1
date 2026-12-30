import {
  type LucideIcon,
  ChartPie,
  Vault,
  Landmark,
  ReceiptIndianRupee,
  HandCoins,
  PiggyBank,
  ShieldCheck,
  Globe,
  ChartCandlestick,
  Gem,
} from "lucide-react";
type Link = [string, string];
export type Panel = [string, ...Link[]];
export const products: [
  string,
  LucideIcon,
  string,
  ("loan" | "funds" | "bonds")?,
][] = [
  [
    "Mutual Funds",
    ChartPie,
    "Compare fund categories, costs and risk levels. Choose between a regular SIP and a one-time investment.",
    "funds",
  ],
  [
    "Fixed Deposits",
    Vault,
    "Compare deposit terms, payout frequency and early withdrawal conditions. Ask about the issuer and its credit risk.",
  ],
  [
    "Bonds",
    Landmark,
    "Review the issuer, maturity, credit rating and how easily you can sell before maturity.",
    "bonds",
  ],
  [
    "Tax Savings",
    ReceiptIndianRupee,
    "Discuss eligible investments, lock-in periods and how your tax regime affects deductions.",
  ],
  [
    "Loans",
    HandCoins,
    "Explore borrowing against eligible mutual fund units. Check interest, charges and what happens if the value of pledged units falls.",
    "loan",
  ],
  [
    "National Pension Scheme",
    PiggyBank,
    "Explore retirement contributions, pension fund choices and withdrawal conditions under NPS.",
  ],
  [
    "Insurance Planning",
    ShieldCheck,
    "Review family protection needs, premiums, waiting periods and exclusions.",
  ],
  [
    "Global Investing",
    Globe,
    "Compare international market exposure and understand how currency movements can affect returns.",
  ],
  [
    "Equities",
    ChartCandlestick,
    "Learn about listed shares, company performance and the risks of concentrating in a single stock.",
  ],
  [
    "Commodities",
    Gem,
    "Explore exposure to commodities such as gold and understand price volatility and holding costs.",
  ],
];
const funds: Link = [
  "Mutual funds login",
  "https://gkbcapital.investwell.app/",
];
const bonds: Link[] = [
  [
    "New bond account",
    "https://www.indiabonds.com/customer/register/?partner_code=IBP01363C00",
  ],
  [
    "Existing bond account",
    "https://www.indiabonds.com/customer/login/?next=/&partner_code=IBP01363C00",
  ],
];
export const menus: Record<
  "login" | "funds" | "loan" | "bonds" | "investor",
  Panel
> = {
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
