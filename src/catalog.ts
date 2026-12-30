type Link = [string, string];
export type Panel = [string, ...Link[]];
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
    ["Investment calculator", "index.html#tools"],
    ["Learning Center", "https://gkbcapital.in/learning-center/"],
    ["Blog", "https://gkbcapital.in/blog/"],
  ],
};
