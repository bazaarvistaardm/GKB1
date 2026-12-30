import { useState } from "react";
const plans = ["SIP", "Lump sum", "Fixed deposit"] as const;
const methods = [
  "Assumes payments at the start of each month and monthly compounding.",
  "Assumes annual compounding.",
  "Assumes quarterly compounding with interest reinvested.",
];
const money = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");
export function Calculator({
  plan,
  select,
}: {
  plan: number;
  select: (index: number) => void;
}) {
  const [values, setValues] = useState([
    [10000, 10, 10],
    [100000, 10, 10],
    [100000, 7, 5],
  ]);
  const [amount, rate, years] = values[plan];
  const fields: [string, number, number, number, string][] = [
    plan
      ? ["One-time investment", 1000, 10000000, 1000, money(amount)]
      : ["Monthly investment", 500, 200000, 500, money(amount)],
    [
      plan === 2 ? "Annual interest" : "Expected annual return",
      0,
      plan === 2 ? 12 : 30,
      0.1,
      rate + "%",
    ],
    [
      "Time period",
      1,
      plan === 2 ? 10 : 40,
      1,
      years + (years === 1 ? " year" : " years"),
    ],
  ];
  const m = rate / 1200,
    n = years * 12,
    paid = plan ? amount : amount * n;
  const total =
    plan === 2
      ? amount * (1 + rate / 400) ** (4 * years)
      : plan
        ? amount * (1 + rate / 100) ** years
        : m
          ? (amount * (1 + m) * Math.expm1(n * Math.log1p(m))) / m
          : paid;
  function update(index: number, value: number) {
    setValues((previous) =>
      previous.map((row, i) =>
        i === plan ? row.map((v, j) => (j === index ? value : v)) : row,
      ),
    );
  }
  return (
    <section id="tools" className="bg-[#f4f8fc]">
      <div className="wrap section-pad">
        <div className="label">Investor zone</div>
        <h2>Investment calculator</h2>
        <div className="grid grid-cols-2 gap-[7%] max-[1101px]:gap-[3%] max-[741px]:grid-cols-1 max-[741px]:gap-8">
          <div>
            <div id="tabs" className="flex flex-wrap gap-1.5">
              {plans.map((name, i) => (
                <button
                  key={name}
                  aria-pressed={i === plan}
                  onClick={() => select(i)}
                  className="py-2 px-4 rounded-xl border border-line text-[14px] aria-pressed:bg-pine aria-pressed:text-white max-[741px]:px-3"
                >
                  {name}
                </button>
              ))}
            </div>
            {fields.map(([name, min, max, step, value], i) => (
              <div key={i}>
                <label
                  className="flex justify-between gap-2 mt-5 max-[741px]:text-[14px]"
                  htmlFor={"field" + i}
                >
                  {name}
                  <output>{value}</output>
                </label>
                <input
                  className="w-full accent-pine"
                  id={"field" + i}
                  type="range"
                  {...{ min, max, step }}
                  value={values[plan][i]}
                  onChange={(e) => update(i, e.currentTarget.valueAsNumber)}
                />
              </div>
            ))}
          </div>
          <div className="flex items-center bg-[#153e60] text-white justify-center gap-[7%] rounded-3xl p-7 max-[1101px]:flex-col max-[741px]:gap-4">
            <div
              className="w-[36%] aspect-square rounded-full [mask-image:radial-gradient(transparent_52%,black_53%)] max-[1101px]:w-[120px]"
              style={{
                background:
                  "conic-gradient(#89c9ef " +
                  (100 * paid) / total +
                  "%,#e7c578 0)",
              }}
            />
            <div aria-live="polite" className="max-[1101px]:w-full">
              <small>Estimated value</small>
              <strong className="text-[clamp(22px,2vw,34px)]" id="total">
                {money(total)}
              </strong>
              {["Invested amount", "Estimated gain"].map((name, i) => (
                <p
                  className="flex items-center gap-2 mt-5 text-[#c9e5f5] text-[14px]"
                  key={name}
                >
                  <span
                    className={
                      "size-[9px] rounded-full " +
                      (i ? "bg-[#e7c578]" : "bg-[#89c9ef]")
                    }
                  />
                  {name}
                  <b id={i ? "gain" : "paid"} className="ml-auto">
                    {money(i ? total - paid : paid)}
                  </b>
                </p>
              ))}
            </div>
          </div>
        </div>
        <p className="text-[13px] max-w-none mt-6 mb-2.5">
          {methods[plan]} Illustrations only. Actual returns may vary. Taxes and
          fees excluded.
        </p>
        <a
          className="text-pine font-extrabold"
          href="https://gkbcapital.in/financial-calculators/"
        >
          More financial calculators ↗
        </a>
      </div>
    </section>
  );
}
