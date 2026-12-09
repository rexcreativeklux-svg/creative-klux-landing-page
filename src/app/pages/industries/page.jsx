import Link from "next/link";
import SiteShell, { PageHeader } from "@/app/components/landing/SiteShell";
import FinalCta from "@/app/components/landing/FinalCta";
import { RollButton } from "@/app/components/landing/ui";
import { ArrowRightIcon, CheckIcon } from "@/app/components/landing/icons";
import { INDUSTRIES, INDUSTRIES_PATH } from "@/app/components/landing/industries";
import { USE_CASES, USE_CASES_PATH } from "@/app/components/landing/useCaseData";
import { sharedOpenGraph } from "@/app/site";

export const metadata = {
  title: "Industries",
  description:
    "How stores, restaurants, gyms, agencies, creators and 13 more industries use Creativeklux to make ads, post every day and win customers.",
  alternates: { canonical: "/pages/industries" },
  openGraph: { ...sharedOpenGraph, url: "/pages/industries", title: "Industries | Creativeklux" },
};

const USE_CASE_BY_ID = Object.fromEntries(USE_CASES.map((u) => [u.id, u]));

function IndustryCard({ id, title, makes, uses, icon: Icon }) {
  return (
    <article id={id} className="lp-reveal flex scroll-mt-[130px] flex-col rounded-2xl bg-white p-8 max-sm:p-6">
      <div className="flex items-center gap-4">
        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#f7f3ee] text-[#0b1220]">
          <Icon size={24} strokeWidth={1.8} />
        </span>
        <h2 className="font-display text-[22px] leading-[1.2] font-medium tracking-[-.02em]">{title}</h2>
      </div>

      <div className="mt-6 text-[13px] font-semibold tracking-[.04em] text-[#94a3b8] uppercase">What they make</div>
      <ul className="mt-3 flex flex-col gap-2.5">
        {makes.map((m) => (
          <li key={m} className="flex items-start gap-2.5 text-[15px] leading-[1.5] text-[#0b1220]">
            <span className="mt-px">
              <CheckIcon size={18} />
            </span>
            {m}
          </li>
        ))}
      </ul>

      <div className="mt-auto flex flex-wrap gap-2 pt-6">
        {uses.map((u) => {
          const uc = USE_CASE_BY_ID[u];
          const UIcon = uc.icon;
          return (
            <Link
              key={u}
              href={`${USE_CASES_PATH}/${u}`}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#faf4ef] px-3 py-1.5 text-[13px] font-medium text-[#0b1220] hover:bg-[#eef3ff] hover:text-[#1447e6]"
            >
              <UIcon size={14} strokeWidth={2} />
              {uc.title}
            </Link>
          );
        })}
      </div>
      <div className="mt-6 border-t border-[#f0ebe5] pt-5">
        <Link
          href={`${INDUSTRIES_PATH}/${id}`}
          className="group inline-flex items-center gap-1.5 self-start text-[14px] font-semibold text-[#1447e6]"
        >
          See how it works
          <span className="transition-transform duration-200 group-hover:translate-x-1">
            <ArrowRightIcon size={14} color="#1447e6" />
          </span>
        </Link>
      </div>
    </article>
  );
}

export default function IndustriesPage() {
  return (
    <SiteShell>
      <PageHeader
        label="Industries"
        title="Made for whatever you sell"
        subtitle="From product drops to open houses to class promos, Klux makes the ads and posts your industry runs on."
      />

      <section className="px-[30px] pt-14 pb-[120px] max-sm:px-3 max-sm:pt-10 max-sm:pb-20">
        <div className="mx-auto max-w-[1376px] rounded-3xl bg-[#faf4ef] px-[60px] py-20 max-lg:px-8 max-lg:py-14 max-sm:px-4 max-sm:py-10">
          <div className="mx-auto grid max-w-[1180px] grid-cols-[repeat(auto-fill,minmax(min(340px,100%),1fr))] gap-5">
            {INDUSTRIES.map((ind) => (
              <IndustryCard key={ind.id} {...ind} />
            ))}
          </div>
        </div>

        <div className="lp-reveal mt-20 flex flex-col items-center gap-6 text-center max-sm:mt-14">
          <p className="font-display max-w-[640px] text-[clamp(26px,2.8vw,36px)] leading-[1.2] font-semibold text-balance">
            Don&apos;t see your industry? If you sell it online, Klux can market it.
          </p>
          <RollButton href={USE_CASES_PATH}>See every use case</RollButton>
        </div>
      </section>

      <FinalCta />
    </SiteShell>
  );
}
