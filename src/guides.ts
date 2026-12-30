type Example = {
  title: string;
  input: string;
  range: [number, number, number, number];
  unit?: string;
  output: string;
  result: (value: number) => number;
  note: string;
};
export type Guide = {
  name: string;
  slug: string;
  intro: string;
  portal?: "funds" | "bonds" | "loan";
  checks: [string, string][];
  example: Example;
  question: string;
  answer: string;
};
export const guides: Guide[] = [
  {
    name: "Mutual Funds",
    slug: "mutual-funds",
    portal: "funds",
    intro:
      "Invest alongside other investors in a portfolio of shares, bonds or both. Start with a monthly SIP or invest a lump sum.",
    checks: [
      [
        "Choose a goal",
        "Write down when you need the money. A near-term expense leaves less time to recover from a fall in value.",
      ],
      [
        "Read the Riskometer",
        "Compare the scheme’s risk level with the loss you could tolerate. Look at the underlying investments as well.",
      ],
      [
        "Compare costs",
        "Check the expense ratio and any exit load. Compare plans of the same scheme before choosing one.",
      ],
    ],
    example: {
      title: "What do monthly SIPs add up to?",
      input: "Monthly SIP",
      range: [500, 50000, 500, 5000],
      output: "Contributions over 5 years",
      result: (v) => v * 60,
      note: "60 monthly payments. This shows the money you put in, excluding market gains, losses and fees.",
    },
    question: "Does a SIP protect me from losses?",
    answer:
      "No. A SIP schedules purchases at regular intervals. The value of your units still changes with the market.",
  },
  {
    name: "Fixed Deposits",
    slug: "fixed-deposits",
    intro:
      "Set aside a sum for a fixed period. Compare what you receive at maturity with the option of regular interest payouts.",
    checks: [
      [
        "Check the issuer",
        "Identify who owes you the money. Ask whether deposit insurance applies to that institution and deposit.",
      ],
      [
        "Pick a maturity date",
        "Match the term with a planned expense. Ask about renewal instructions and early closure penalties.",
      ],
      [
        "Choose a payout",
        "Compare receiving interest regularly with reinvesting it until maturity. Check the compounding frequency.",
      ],
    ],
    example: {
      title: "How much could mature in one year?",
      input: "Deposit amount",
      range: [10000, 1000000, 10000, 100000],
      output: "Illustrative maturity amount",
      result: (v) => v * (1 + 0.06 / 4) ** 4,
      note: "Assumes a hypothetical 6% annual rate compounded quarterly for one year, before tax. This is not a quoted deposit rate.",
    },
    question: "What if I need the money sooner?",
    answer:
      "Ask whether the deposit permits early withdrawal. The issuer may apply a lower rate for the actual term and deduct a penalty.",
  },
  {
    name: "Bonds",
    slug: "bonds",
    portal: "bonds",
    intro:
      "Lend to a government or company by buying a bond. Look at the repayment date, interest schedule and the price you pay.",
    checks: [
      [
        "Understand the issuer",
        "Read the credit rating rationale and repayment terms. A rating can change and does not guarantee repayment.",
      ],
      [
        "Compare yields",
        "The coupon is based on face value. Your yield also depends on the price you pay and time remaining.",
      ],
      [
        "Plan your exit",
        "Check trading activity before buying. If you sell early, you may receive less than your purchase price.",
      ],
    ],
    example: {
      title: "How does a coupon work?",
      input: "Total face value",
      range: [10000, 500000, 10000, 100000],
      output: "Annual coupon due",
      result: (v) => v * 0.07,
      note: "Hypothetical 7% fixed coupon before tax, assuming payment in full. Market price changes and default risk affect actual returns.",
    },
    question: "Is the coupon the same as my return?",
    answer:
      "Buying above or below face value changes the return you can earn. Compare yield to maturity and credit risk alongside the coupon.",
  },
  {
    name: "Tax Savings",
    slug: "tax-savings",
    intro:
      "Review the tax rules that apply to you before committing money. Compare eligible expenses you already pay with any new investment you are considering.",
    checks: [
      [
        "Identify your regime",
        "Check the current financial year and compare tax regimes using your income and eligible deductions.",
      ],
      [
        "Review existing payments",
        "Gather receipts and contribution statements. Confirm which payments qualify and avoid counting the same payment twice.",
      ],
      [
        "Check access to funds",
        "Compare lock-ins, investment risk and the tax treatment of withdrawals before committing cash.",
      ],
    ],
    example: {
      title: "Plan a yearly savings budget",
      input: "Monthly amount set aside",
      range: [500, 25000, 500, 4000],
      output: "Annual savings budget",
      result: (v) => v * 12,
      note: "12 monthly contributions. This is a budget illustration only. Your deduction and tax savings depend on eligibility and applicable law.",
    },
    question: "Does a ₹10,000 deduction save ₹10,000 in tax?",
    answer:
      "A deduction reduces eligible taxable income. The change in tax depends on your full calculation. Confirm eligibility with a tax professional.",
  },
  {
    name: "Loans",
    slug: "loans",
    portal: "loan",
    intro:
      "Explore borrowing against eligible mutual fund units. Understand how the lender values your security and what happens if fund prices fall.",
    checks: [
      [
        "Check eligibility",
        "Ask which schemes the lender accepts and how much of their current value can support borrowing.",
      ],
      [
        "Compare total costs",
        "Review interest, processing charges and renewal fees. Check when you must repay the principal.",
      ],
      [
        "Prepare for a fall",
        "Read the rules for adding security or repaying part of the loan. Ask when the lender can sell pledged units.",
      ],
    ],
    example: {
      title: "What would borrowing cost?",
      input: "Amount borrowed",
      range: [10000, 500000, 10000, 100000],
      output: "Simple interest for 3 months",
      result: (v) => (v * 0.1 * 3) / 12,
      note: "Hypothetical 10% annual simple interest on an unchanged balance. Fees and principal repayment are separate. This is not a loan offer.",
    },
    question: "Can I redeem pledged units?",
    answer:
      "Ask the lender about releasing the pledge first. Repayment or replacement security may be required before you can redeem units.",
  },
  {
    name: "National Pension Scheme",
    slug: "national-pension-scheme",
    intro:
      "Build a retirement fund through the National Pension System (NPS). Explore regular contributions, market-linked investments and your choices at retirement.",
    checks: [
      [
        "Set a timeline",
        "Estimate the years until retirement and the expenses you expect your retirement income to cover.",
      ],
      [
        "Review the investment mix",
        "Compare the available equity and debt allocations. The value of your retirement account can fluctuate.",
      ],
      [
        "Understand withdrawals",
        "Check the exit, partial withdrawal and annuity rules for your subscriber category before contributing.",
      ],
    ],
    example: {
      title: "Build a contribution schedule",
      input: "Monthly contribution",
      range: [500, 30000, 500, 3000],
      output: "Contributions over 20 years",
      result: (v) => v * 240,
      note: "Assumes 240 equal monthly contributions. Investment performance and charges are excluded. This is not a pension estimate.",
    },
    question: "Does NPS promise a fixed pension?",
    answer:
      "NPS investments are market-linked. Retirement income depends on the accumulated amount, applicable exit rules and the annuity terms you choose.",
  },
  {
    name: "Insurance Planning",
    slug: "insurance-planning",
    intro:
      "Estimate the expenses your family would need to cover if your income stopped. Review life and health policies separately.",
    checks: [
      [
        "List financial obligations",
        "Include household spending, outstanding loans and future commitments. Identify savings available to your family.",
      ],
      [
        "Read coverage limits",
        "Check exclusions, waiting periods, deductibles and any caps on specific treatments in health policies.",
      ],
      [
        "Prepare for a claim",
        "Keep nominee details current and make sure family members know where to find policy documents and claim contacts.",
      ],
    ],
    example: {
      title: "Estimate household expenses",
      input: "Monthly household spending",
      range: [5000, 150000, 5000, 30000],
      output: "Expenses for 3 years",
      result: (v) => v * 36,
      note: "36 months at today’s spending level. Inflation, debts, other income and savings are excluded. This is not a recommended coverage amount.",
    },
    question: "Should I compare premiums alone?",
    answer:
      "Compare policies on the same coverage amount, benefits, exclusions and out-of-pocket costs. A lower premium can come with narrower coverage.",
  },
  {
    name: "Global Investing",
    slug: "global-investing",
    intro:
      "Explore companies and markets outside India. Understand how the investment and the exchange rate can each affect your rupee value.",
    checks: [
      [
        "Map your exposure",
        "Review the countries, sectors and companies you already hold through existing funds.",
      ],
      [
        "Check currency impact",
        "A stronger rupee can reduce the rupee value of unhedged overseas holdings. A weaker rupee can increase it.",
      ],
      [
        "Review access and costs",
        "Check availability, conversion charges, fund costs and applicable reporting requirements for your investment route.",
      ],
    ],
    example: {
      title: "See the effect of exchange rates",
      input: "Assumed rupees per US dollar",
      range: [65, 110, 1, 85],
      output: "Value of US$1,000 in rupees",
      result: (v) => 1000 * v,
      note: "A constant US$1,000 holding converted at your selected hypothetical rate. This is not a live exchange quote. Costs and taxes excluded.",
    },
    question: "Can my rupee value change if the share price stays flat?",
    answer:
      "Yes. For an unhedged US dollar holding, the same dollar balance converts into fewer rupees when the rupee strengthens.",
  },
  {
    name: "Equities",
    slug: "equities",
    intro:
      "A share represents ownership in a company. Look beyond its daily price to the business, the price you pay and your exposure to a single stock.",
    checks: [
      [
        "Understand the business",
        "Look at how the company earns money, its cash flow and how it manages debt.",
      ],
      [
        "Compare valuations",
        "Review earnings and growth assumptions against similar businesses. A low share price alone says little about value.",
      ],
      [
        "Measure concentration",
        "Check how a decline in your largest holding would affect your portfolio and your planned withdrawals.",
      ],
    ],
    example: {
      title: "Test a price decline",
      input: "Fall in share price",
      range: [0, 60, 1, 15],
      unit: "%",
      output: "Value remaining from ₹1,00,000",
      result: (v) => 100000 * (1 - v / 100),
      note: "A hypothetical price drop on a single holding. Dividends, taxes and trading costs are excluded. Actual losses can be larger.",
    },
    question: "Does a profitable company guarantee a share price gain?",
    answer:
      "No. Expectations, valuations and market conditions can move the share price down even when a business reports a profit.",
  },
  {
    name: "Commodities",
    slug: "commodities",
    intro:
      "Explore exposure to assets such as gold. Compare physical ownership with market-linked products and understand the costs of each route.",
    checks: [
      [
        "Choose a format",
        "Compare storage and purity checks for physical gold with the expenses and tracking differences of a gold fund.",
      ],
      [
        "Compare buying costs",
        "Ask for a breakdown of the price, taxes, premiums and any charges that apply when selling.",
      ],
      [
        "Review price risk",
        "Commodity prices respond to supply, demand and currency movements. Plan for a decline as well as a gain.",
      ],
    ],
    example: {
      title: "Compare gold purchase budgets",
      input: "Weight in grams",
      range: [1, 50, 1, 10],
      unit: " g",
      output: "Illustrative metal value",
      result: (v) => v * 10000,
      note: "Uses a hypothetical ₹10,000 per gram for arithmetic only. This is not a live gold price. Making charges, premiums and taxes excluded.",
    },
    question: "Why might my resale price differ from my purchase price?",
    answer:
      "The market price may move, and a buyer may apply a spread or purity adjustment. Making charges may not be recovered when selling.",
  },
];
