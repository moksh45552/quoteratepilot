"use client";
import { useState, type FormEvent } from "react";
import {
  increase,
  installments,
  deductible,
  bundle,
  normalize,
} from "@/lib/calculations";
import { track } from "@/lib/analytics";
import { AffiliateCTA } from "./interactive";
const money = (n: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(
    n,
  );
const configs: Record<
  string,
  { fields: [string, string, string][]; note: string }
> = {
  "premium-increase-calculator": {
    fields: [
      ["previous", "Previous policy premium ($)", "600"],
      ["current", "Current policy premium ($)", "720"],
      ["months", "Policy duration (months)", "6"],
    ],
    note: "Compare premiums covering the same policy duration. Annualization assumes the same cost continues for 12 months.",
  },
  "monthly-vs-annual-calculator": {
    fields: [
      ["payment", "Monthly payment ($)", "100"],
      ["count", "Number of payments in one year", "12"],
      ["fee", "Fee per payment ($)", "3"],
      ["annual", "Annual payment option ($)", "1150"],
    ],
    note: "Compare payment options for the same annual coverage period. Include fees once per payment.",
  },
  "deductible-calculator": {
    fields: [
      ["claim", "Covered claim amount ($)", "4000"],
      ["deductible", "Deductible ($)", "500"],
    ],
    note: "A simplified single-loss illustration. Excludes policy limits, exclusions, depreciation and percentage deductibles. Your actual settlement may differ.",
  },
  "bundle-calculator": {
    fields: [
      ["auto", "Separate annual auto premium ($)", "1500"],
      ["home", "Separate annual home premium ($)", "1800"],
      ["combined", "Combined annual bundle premium ($)", "3000"],
    ],
    note: "Use real quotes with equivalent limits and deductibles. A bundle is not necessarily less expensive or better suited to you.",
  },
};
type Quote = {
  provider: string;
  premium: string;
  months: string;
  deductible: string;
  limits: string;
  fees: string;
};
const blank = (): Quote => ({
  provider: "",
  premium: "",
  months: "12",
  deductible: "",
  limits: "",
  fees: "0",
});
export function Calculator({ type }: { type: string }) {
  const [result, setResult] = useState<[string, string][] | null>(null);
  const [error, setError] = useState("");
  const [quotes, setQuotes] = useState<Quote[]>([blank(), blank()]);
  const config = configs[type];
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    const data = new FormData(e.currentTarget);
    const n = (key: string) => Number(data.get(key));
    try {
      let rows: [string, string][] = [];
      if (type === "premium-increase-calculator") {
        const r = increase(n("previous"), n("current"), n("months"));
        rows = [
          ["Policy premium change", money(r.difference)],
          ["Percentage change", `${r.percent.toFixed(2)}%`],
          ["Monthly equivalent change", money(r.monthly)],
          ["Annualized change", money(r.annual)],
        ];
      } else if (type === "monthly-vs-annual-calculator") {
        const r = installments(n("payment"), n("count"), n("fee"), n("annual"));
        rows = [
          ["Total installment cost", money(r.total)],
          ["Annual payment cost", money(r.annual)],
          ["Installments minus annual option", money(r.difference)],
        ];
      } else if (type === "deductible-calculator") {
        const r = deductible(n("claim"), n("deductible"));
        rows = [
          ["Your illustrative contribution", money(r.contribution)],
          ["Remaining covered amount", money(r.remaining)],
        ];
      } else if (type === "bundle-calculator") {
        const r = bundle(n("auto"), n("home"), n("combined"));
        rows = [
          ["Separate annual total", money(r.separate)],
          ["Bundle annual total", money(r.combined)],
          ["Separate minus bundle", money(r.difference)],
          [
            "Difference as percentage of separate cost",
            `${r.percent.toFixed(2)}%`,
          ],
        ];
      } else {
        rows = quotes.map((q, i) => {
          const r = normalize(
            Number(q.premium),
            Number(q.months),
            Number(q.fees),
          );
          return [
            q.provider || `Quote ${i + 1}`,
            `${money(r.monthly)}/month · ${money(r.annual)}/year`,
          ];
        });
        track("comparison_completed", { content_type: type });
      }
      setResult(rows);
      track("calculator_completed", { content_type: type });
    } catch (err) {
      setResult(null);
      setError((err as Error).message);
    }
  }
  return (
    <div className="calculator">
      <div className="calculator-top">
        <span className="eyebrow">YOUR NUMBERS. A CLEARER PICTURE.</span>
        <p>No sign-up. Your inputs stay in this tab.</p>
      </div>
      <form
        onSubmit={submit}
        onFocusCapture={() =>
          track("calculator_started", { content_type: type })
        }
      >
        {config ? (
          <div className="input-grid">
            {config.fields.map(([name, label, placeholder]) => (
              <label key={name}>
                {label}
                <input
                  name={name}
                  type="number"
                  min={name === "months" ? "1" : "0"}
                  max={name === "count" ? "12" : undefined}
                  step={name === "months" || name === "count" ? "1" : "0.01"}
                  placeholder={placeholder}
                  required
                />
              </label>
            ))}
          </div>
        ) : (
          <>
            <div className="quote-inputs">
              {quotes.map((q, i) => (
                <fieldset key={i}>
                  <legend>Quote {i + 1}</legend>
                  {(
                    [
                      "provider",
                      "premium",
                      "months",
                      "deductible",
                      "limits",
                      "fees",
                    ] as const
                  ).map((field) => (
                    <label key={field}>
                      {
                        {
                          provider: "Provider name",
                          premium: "Policy premium ($)",
                          months: "Policy duration (months)",
                          deductible: "Deductible ($)",
                          limits: "Coverage limits and notes",
                          fees: "Total policy fees ($)",
                        }[field]
                      }
                      <input
                        type={
                          ["provider", "limits"].includes(field)
                            ? "text"
                            : "number"
                        }
                        min={field === "months" ? "1" : "0"}
                        step={field === "months" ? "1" : "0.01"}
                        maxLength={field === "provider" ? 80 : 300}
                        value={q[field]}
                        required
                        onChange={(e) =>
                          setQuotes(
                            quotes.map((x, j) =>
                              j === i ? { ...x, [field]: e.target.value } : x,
                            ),
                          )
                        }
                      />
                    </label>
                  ))}
                </fieldset>
              ))}
            </div>
            <div className="row">
              <button
                type="button"
                className="secondary"
                disabled={quotes.length === 4}
                onClick={() => setQuotes([...quotes, blank()])}
              >
                Add quote (up to 4)
              </button>
              {quotes.length > 2 && (
                <button
                  type="button"
                  className="secondary"
                  onClick={() => setQuotes(quotes.slice(0, -1))}
                >
                  Remove last quote
                </button>
              )}
            </div>
          </>
        )}
        <p className="muted">
          {config?.note ||
            "Enter existing quotes for the same protection. Costs include total fees once per policy period. Annualization is an equivalent, not a renewal prediction."}
        </p>
        <div className="row">
          <button className="button" type="submit">
            {type === "quote-comparison"
              ? "Compare my quotes"
              : "Calculate results"}
          </button>
          <button
            className="secondary"
            type="reset"
            onClick={() => {
              setResult(null);
              setError("");
              setQuotes([blank(), blank()]);
            }}
          >
            Reset
          </button>
        </div>
      </form>
      <div aria-live="polite" aria-atomic="true">
        {error && <p role="alert">{error}</p>}
        {result && (
          <div className="results">
            <h2>Your illustrative results</h2>
            <dl>
              {result.map(([label, value], i) => (
                <div key={i}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
            {type === "quote-comparison" && (
              <>
                <div className="table-scroll">
                  <table>
                    <caption>Coverage details supplied by you</caption>
                    <thead>
                      <tr>
                        <th>Provider</th>
                        <th>Deductible</th>
                        <th>Coverage limits / notes</th>
                      </tr>
                    </thead>
                    <tbody>
                      {quotes.map((q, i) => (
                        <tr key={i}>
                          <th>{q.provider}</th>
                          <td>{money(Number(q.deductible))}</td>
                          <td>{q.limits}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p>
                  Check the coverage differences. The lowest cost does not
                  automatically make a policy the best choice.
                </p>
                <button className="secondary" onClick={() => window.print()}>
                  Print comparison
                </button>
              </>
            )}
            <AffiliateCTA
              offer={
                type === "bundle-calculator"
                  ? "home"
                  : type === "premium-increase-calculator"
                    ? "renewal"
                    : "auto"
              }
              placement="calculator_result"
            />
          </div>
        )}
      </div>
    </div>
  );
}
