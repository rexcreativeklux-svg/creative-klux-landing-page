import Image from "next/image";
import { RollButton, WarmPill } from "./ui";

// Resell & white label: agencies sell Klux to their own clients under their
// own brand and keep every dollar. The window shows the real Resell page,
// white-labelled as "Brightside Studio". The cards around it are drawn here.

const POINTS = [
  {
    title: "Your name, logo and domain",
    text: "Clients sign in at your address and see your brand, your colours and your support email. Klux stays out of sight.",
    icon: (
      <path d="M4 7h16M4 12h10M4 17h7M17 14l2 2 3-4" />
    ),
  },
  {
    title: "Your plans, your prices",
    text: "Make your own plans with the price and limits you choose. Each client sees exactly what is left on theirs.",
    icon: (
      <path d="M12 3v18M17 7.5c0-1.9-2.2-3-5-3s-5 1.1-5 3 2 2.6 5 3.3 5 1.4 5 3.4-2.2 3.3-5 3.3-5-1.3-5-3.2" />
    ),
  },
  {
    title: "Clients pay you directly",
    text: "Connect Stripe, PayPal or Paystack. Money lands in your account and Creativeklux takes 0% of it.",
    icon: (
      <>
        <rect x="3" y="6" width="18" height="13" rx="2.5" />
        <path d="M3 10.5h18M7 15h4" />
      </>
    ),
  },
  {
    title: "Run it with your team",
    text: "Invite clients with a link, and let your admins manage plans and clients while payment keys stay with you.",
    icon: (
      <>
        <circle cx="9" cy="8.5" r="3.2" />
        <path d="M3.5 19c.7-3 2.9-4.6 5.5-4.6s4.8 1.6 5.5 4.6M16 5.6a3 3 0 0 1 0 5.8M18 14.6c1.4.6 2.3 2 2.6 4.4" />
      </>
    ),
  },
];

function PaidCard() {
  return (
    <div className="w-[270px] rounded-[18px] bg-white p-4 shadow-[0_24px_50px_rgba(11,18,32,.18),0_0_0_1px_#e3e8f2]">
      <div className="flex items-center justify-between">
        <span className="text-[13px] font-semibold text-[#0b1220]">Getting paid</span>
        <span className="rounded-full bg-[#e8f8ee] px-2 py-0.5 text-[11px] font-semibold text-[#15803d]">0% fee</span>
      </div>
      <ul className="mt-3 space-y-2">
        {[
          ["Stripe", "Connected", "#15803d", "#e8f8ee"],
          ["PayPal", "Connected", "#15803d", "#e8f8ee"],
          ["Paystack", "Ready", "#1447e6", "#e8eeff"],
        ].map(([name, state, fg, bg]) => (
          <li key={name} className="flex items-center justify-between rounded-[12px] bg-[#f5f7fb] px-3 py-2">
            <span className="text-[13px] font-medium text-[#0b1220]">{name}</span>
            <span className="rounded-full px-2 py-0.5 text-[11px] font-semibold" style={{ color: fg, background: bg }}>
              {state}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function PaymentToast() {
  return (
    <div className="flex w-[268px] items-center gap-3 rounded-[16px] bg-[#0b1220] p-3 pr-4 text-white shadow-[0_24px_50px_rgba(11,18,32,.3)]">
      <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#22c55e]">
        <span className="lp-ring absolute inset-0 rounded-full bg-[#22c55e]" />
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="relative">
          <path d="m5 12.5 4.5 4.5L19 7.5" />
        </svg>
      </span>
      <div className="min-w-0">
        <p className="text-[13px] font-semibold">Harbor Coffee Co. paid you</p>
        <p className="text-[12px] text-white/65">$99.00 · Growth plan · just now</p>
      </div>
    </div>
  );
}

export default function ResellWhiteLabel() {
  return (
    <section id="resell" className="scroll-mt-6 px-3 py-6">
      <div className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[36px] bg-[#0a1230] px-6 pt-[90px] pb-[100px] text-white max-sm:rounded-[26px] max-sm:px-4 max-sm:pt-14 max-sm:pb-16">
        <div
          aria-hidden="true"
          className="absolute inset-0 [mask-image:radial-gradient(60%_60%_at_70%_40%,#000_20%,transparent_100%)]"
          style={{ backgroundImage: "radial-gradient(rgba(255,255,255,.13) 1.2px,transparent 1.2px)", backgroundSize: "16px 16px" }}
        />
        <div aria-hidden="true" className="absolute -top-40 right-[-10%] h-[520px] w-[620px] rounded-full bg-[#1447e6] opacity-50 blur-[140px]" />

        <div className="relative mx-auto max-w-[1220px]">
          <div className="lp-reveal max-w-[760px]">
            <WarmPill className="text-[#0b1220]">New for agencies: Resell &amp; white label</WarmPill>
            <h2 className="font-display mt-6 text-[clamp(36px,4.6vw,62px)] leading-[1.08] font-semibold">
              Sell Creativeklux as your own app, and keep every dollar.
            </h2>
            <p className="mt-5 max-w-[640px] text-[18px] leading-[1.7] text-white/75">
              Give each client their own space under your brand. You set the plans and prices, they
              pay you, and you run every account from one dashboard.
            </p>
          </div>

          <div className="mt-14 grid items-center gap-x-14 gap-y-14 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
            {/* The real Resell page, with floating cards */}
            <div data-m-skip className="lp-reveal relative pt-6 pb-16 max-sm:pb-8">
              <div className="overflow-hidden rounded-[18px] bg-white p-1.5 shadow-[0_40px_90px_rgba(0,0,0,.45),0_0_0_1px_rgba(255,255,255,.12)]">
                <Image
                  src="/images/landing/reseller-clients.jpg"
                  alt="The Resell page white-labelled as Brightside Studio, listing clients Harbor Coffee Co., Peak Fitness Austin, Lakeside Realty and Bloom Floral Design"
                  width={2200}
                  height={1375}
                  sizes="(min-width: 1280px) 680px, (min-width: 1024px) 55vw, 94vw"
                  className="h-auto w-full rounded-[13px]"
                />
              </div>
              <div className="lp-bob absolute -top-2 right-[-18px] max-md:right-2 max-sm:hidden">
                <PaymentToast />
              </div>
              <div className="lp-bob absolute -bottom-2 left-[-26px] max-xl:left-[-10px] max-md:left-2 max-sm:hidden" style={{ animationDelay: "1.4s" }}>
                <PaidCard />
              </div>
            </div>

            {/* Points */}
            <div className="lp-reveal">
              <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                {POINTS.map((p) => (
                  <li key={p.title} className="flex gap-4 rounded-[20px] bg-white/[.06] p-5 ring-1 ring-white/10">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] bg-[#1447e6]">
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        {p.icon}
                      </svg>
                    </span>
                    <div>
                      <h3 className="text-[17px] font-semibold">{p.title}</h3>
                      <p className="mt-1 text-[15px] leading-[1.6] text-white/70">{p.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                <RollButton href="#deal" className="bg-white !text-[#0b1220] hover:bg-[#e8eeff]">
                  See the Agency plan
                </RollButton>
                <span className="text-[14px] text-white/60">Included on plans with resell clients</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
