import { ArrowRightIcon } from "./icons";
import { ButtonLink, WarmPill } from "./ui";
import { TIERS } from "../../pricing";

// "One app instead of four": what a brand pays today for the separate tools
// Klux replaces. Prices are each tool's cheapest plan billed monthly, in USD,
// checked December 2026 — update CHECKED_ON and the numbers when they change.
const CHECKED_ON = "December 2026";

const STACK = [
  { job: "Ad creatives", tool: "AdCreative.ai", plan: "Starter", price: 39 },
  { job: "Scheduling & analytics", tool: "Metricool", plan: "Starter", price: 25 },
  { job: "DM & comment replies", tool: "ManyChat", plan: "Pro", price: 39 },
  { job: "Ads management", tool: "Madgicx", plan: "Pro Complete", price: 45 },
];

const KLUX_GETS = [
  "Designs posts, ads, product photos and videos",
  "Posts to every platform from one place",
  "Answers DMs and comments in your brand's voice",
  "Runs your ads with spend limits you set",
  "Checks ads against platform rules before they run",
  "Brand kits and a copilot you brief in plain words",
];

const fmt = (n) => `$${n.toLocaleString("en-US")}`;

export default function ReplacesTools() {
  const monthly = STACK.reduce((sum, s) => sum + s.price, 0);
  const yearly = monthly * 12;
  const lifetimeFrom = Math.min(...TIERS.map((t) => t.packages.lifetime.price));

  return (
    <section id="compare" className="scroll-mt-6 px-6 pb-[110px] max-sm:px-3 max-sm:pb-20">
      <div className="mx-auto max-w-[1180px]">
        <div className="lp-reveal mx-auto flex max-w-[760px] flex-col items-center gap-6 text-center">
          <WarmPill>Why switch</WarmPill>
          <h2 className="font-display text-[clamp(34px,4.4vw,58px)] leading-[1.1] font-semibold">
            One app instead of four
          </h2>
          <p className="max-w-[620px] text-[18px] leading-[1.7] text-[#3b4a63]">
            Most brands pay for a design tool, a scheduler, a DM bot and an ads manager, log into
            each one every day, and still get ads rejected. Klux does all four jobs and checks every
            ad before it runs.
          </p>
        </div>

        <div className="lp-reveal mt-14 grid gap-5 md:grid-cols-[1.1fr_1fr] max-sm:mt-10">
          {/* Today: the separate tools */}
          <div className="min-w-0 rounded-[28px] bg-[#f7f3ee] p-8 max-sm:p-5">
            <h3 className="font-display text-[22px] font-semibold">What you'd pay today</h3>
            <p className="mt-1 text-[15px] text-[#576470]">Four tools, four logins, four bills</p>

            <ul className="mt-7 divide-y divide-[#e7dfd4]">
              {STACK.map((s) => (
                <li key={s.tool} className="flex items-center justify-between gap-4 py-4">
                  <div className="min-w-0">
                    <div className="text-[16px] font-semibold">{s.job}</div>
                    <div className="text-[14px] text-[#576470]">
                      {s.tool} · {s.plan}
                    </div>
                  </div>
                  <div className="shrink-0 text-right text-[17px] font-semibold tabular-nums">
                    {fmt(s.price)}
                    <span className="text-[14px] font-medium text-[#576470]">/mo</span>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-2 flex items-end justify-between gap-4 border-t-2 border-[#0b1220] pt-5">
              <div className="text-[16px] font-semibold">Total</div>
              <div className="text-right">
                <div className="font-display text-[34px] leading-none font-bold tabular-nums">
                  {fmt(monthly)}
                  <span className="text-[18px] font-semibold text-[#576470]">/mo</span>
                </div>
                <div className="mt-1.5 text-[14px] text-[#576470]">{fmt(yearly)} every year</div>
              </div>
            </div>
          </div>

          {/* With Klux */}
          <div className="relative min-w-0 overflow-hidden rounded-[28px] bg-[#1447e6] p-8 text-white max-sm:p-5">
            <h3 className="font-display text-[22px] font-semibold">With Creativeklux</h3>
            <p className="mt-1 text-[15px] text-[#d6e0ff]">One app, one login, one payment</p>

            <ul className="mt-7 space-y-3.5">
              {KLUX_GETS.map((item) => (
                <li key={item} className="flex gap-3 text-[16px] leading-[1.45]">
                  <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true" className="mt-0.5 shrink-0">
                    <circle cx="10" cy="10" r="10" fill="#fff" />
                    <path d="M6 10.4l2.6 2.6L14 7.6" fill="none" stroke="#1447e6" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-end justify-between gap-5 border-t border-white/25 pt-6">
              <div>
                <div className="text-[14px] text-[#d6e0ff]">Lifetime deal from</div>
                <div className="font-display text-[44px] leading-none font-bold tabular-nums">
                  {fmt(lifetimeFrom)}
                  <span className="text-[18px] font-semibold text-[#d6e0ff]"> once</span>
                </div>
              </div>
              <ButtonLink href="#deal" variant="dark" className="px-[26px] py-[15px] text-[16px] font-bold">
                Get lifetime access
                <ArrowRightIcon />
              </ButtonLink>
            </div>
          </div>
        </div>

        <p className="mt-5 text-center text-[13px] text-[#6b7686]">
          Each tool's cheapest plan billed monthly, in US dollars, checked {CHECKED_ON}. Prices can change.
        </p>
      </div>
    </section>
  );
}
