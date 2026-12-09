import Link from "next/link";
import SiteShell, { PageHeader } from "@/app/components/landing/SiteShell";
import FinalCta from "@/app/components/landing/FinalCta";
import { RollButton } from "@/app/components/landing/ui";
import { ArrowRightIcon } from "@/app/components/landing/icons";
import { USE_CASE_GROUPS, USE_CASES_PATH } from "@/app/components/landing/useCaseData";
import { sharedOpenGraph } from "@/app/site";

export const metadata = {
  title: "Use Cases",
  description:
    "Everything Creativeklux does: AI ad and video creation, auto-posting, paid ads on autopilot, a smart inbox, SmartLinks and a copilot you can talk to.",
  alternates: { canonical: "/pages/use-cases" },
  openGraph: { ...sharedOpenGraph, url: "/pages/use-cases", title: "Use Cases | Creativeklux" },
};

function UseCaseCard({ id, title, body, icon: Icon }) {
  return (
    <article id={id} className="lp-reveal flex scroll-mt-[130px] flex-col gap-5 rounded-2xl bg-white p-8 max-sm:p-6">
      <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#f7f3ee] text-[#0b1220]">
        <Icon size={24} strokeWidth={1.8} />
      </span>
      <div className="flex flex-col gap-2">
        <h3 className="font-display text-[24px] font-medium tracking-[-.02em]">{title}</h3>
        <p className="text-[16px] leading-[1.7] text-[#576470]">{body}</p>
      </div>
      <Link
        href={`${USE_CASES_PATH}/${id}`}
        className="group mt-auto inline-flex items-center gap-1.5 self-start text-[14px] font-semibold text-[#1447e6]"
      >
        See how it works
        <span className="transition-transform duration-200 group-hover:translate-x-1">
          <ArrowRightIcon size={14} color="#1447e6" />
        </span>
      </Link>
    </article>
  );
}

// Copilot gets one wide card that shows the kind of thing you can ask it
function CopilotCard({ id, title, body, icon: Icon, examples }) {
  return (
    <article
      id={id}
      className="lp-reveal col-span-full flex scroll-mt-[130px] flex-wrap items-center justify-between gap-10 rounded-2xl bg-white p-10 max-sm:p-6"
    >
      <div className="flex max-w-[440px] flex-[1_1_320px] flex-col gap-5">
        <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#1447e6] text-white">
          <Icon size={24} strokeWidth={1.8} />
        </span>
        <div className="flex flex-col gap-2">
          <h3 className="font-display text-[24px] font-medium tracking-[-.02em]">{title}</h3>
          <p className="text-[16px] leading-[1.7] text-[#576470]">{body}</p>
        </div>
        <Link
          href={`${USE_CASES_PATH}/${id}`}
          className="group mt-auto inline-flex items-center gap-1.5 self-start text-[14px] font-semibold text-[#1447e6]"
        >
          See how it works
          <span className="transition-transform duration-200 group-hover:translate-x-1">
            <ArrowRightIcon size={14} color="#1447e6" />
          </span>
        </Link>
      </div>
      <div className="flex min-w-0 flex-[1_1_360px] flex-col gap-3">
        {examples.map((ex) => (
          <div key={ex} className="flex items-center justify-end gap-2">
            <span className="rounded-[14px] bg-[#f7f3ee] px-4 py-3 text-[15px]">{ex}</span>
          </div>
        ))}
        <div className="flex items-center gap-2">
          <span className="rounded-[14px] bg-[#eef3ff] px-4 py-3 text-[15px]">Done. Want to see them before they go live?</span>
        </div>
      </div>
    </article>
  );
}

export default function UseCasesPage() {
  return (
    <SiteShell>
      <PageHeader
        label="Use cases"
        title="Everything Klux does for you"
        subtitle="Make the ads, post them, run the budget and answer the customers. Here's every job Klux takes off your plate."
      />

      {/* Jump links to each group */}
      <nav aria-label="Use case groups" className="mt-10 flex flex-wrap justify-center gap-2 px-6">
        {USE_CASE_GROUPS.map((g) => (
          <a
            key={g.id}
            href={`#${g.id}`}
            className="rounded-full border border-[#e6eaf3] px-4 py-2 text-[14px] font-medium text-[#0b1220] hover:border-[#0b1220]"
          >
            {g.title}
          </a>
        ))}
      </nav>

      <div className="flex flex-col gap-6 px-[30px] pt-14 pb-[120px] max-sm:px-3 max-sm:pt-10 max-sm:pb-20">
        {USE_CASE_GROUPS.map((g, i) => (
          <section
            key={g.id}
            id={g.id}
            className="mx-auto w-full max-w-[1376px] scroll-mt-[110px] rounded-3xl bg-[#faf4ef] px-[60px] py-20 max-lg:px-8 max-lg:py-14 max-sm:px-4 max-sm:py-10"
          >
            <div className="lp-reveal mx-auto flex max-w-[1180px] flex-wrap items-end justify-between gap-6">
              <div className="flex max-w-[600px] flex-col gap-3">
                <span className="text-[14px] font-semibold text-[#1447e6]">{String(i + 1).padStart(2, "0")}</span>
                <h2 className="font-display text-[clamp(32px,3.6vw,48px)] leading-[1.15] font-semibold tracking-[-.02em]">
                  {g.title}
                </h2>
              </div>
              <p className="max-w-[400px] text-[17px] leading-[1.7] text-[#576470]">{g.intro}</p>
            </div>

            <div className="mx-auto mt-12 grid max-w-[1180px] grid-cols-[repeat(auto-fill,minmax(min(320px,100%),1fr))] gap-5 max-sm:mt-8">
              {g.items.map((uc) => (uc.examples ? <CopilotCard key={uc.id} {...uc} /> : <UseCaseCard key={uc.id} {...uc} />))}
            </div>
          </section>
        ))}

        <div className="lp-reveal mt-14 flex flex-col items-center gap-6 text-center">
          <p className="font-display max-w-[640px] text-[clamp(26px,2.8vw,36px)] leading-[1.2] font-semibold text-balance">
            See what Klux makes for businesses like yours.
          </p>
          <RollButton href="/pages/industries">Browse industries</RollButton>
        </div>
      </div>

      <FinalCta />
    </SiteShell>
  );
}
