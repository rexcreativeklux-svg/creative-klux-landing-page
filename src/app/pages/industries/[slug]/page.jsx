import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, CircleDollarSign, Clock, UserRoundX } from "lucide-react";
import SiteShell from "@/app/components/landing/SiteShell";
import FinalCta from "@/app/components/landing/FinalCta";
import Faq from "@/app/components/landing/Faq";
import { AppsRow, DetailHero, LinkCard, Section, SectionHead } from "@/app/components/landing/DetailPage";
import { INDUSTRIES, INDUSTRIES_PATH } from "@/app/components/landing/industries";
import { INDUSTRY_DETAILS } from "@/app/components/landing/industryDetails";
import { USE_CASES, USE_CASES_PATH } from "@/app/components/landing/useCaseData";
import { sharedOpenGraph } from "@/app/site";

const byId = Object.fromEntries(INDUSTRIES.map((i) => [i.id, i]));
const useCaseById = Object.fromEntries(USE_CASES.map((u) => [u.id, u]));
const PAIN_ICONS = [Clock, CircleDollarSign, UserRoundX];

export function generateStaticParams() {
  return INDUSTRIES.map((i) => ({ slug: i.id }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const ind = byId[slug];
  if (!ind) return {};
  const url = `${INDUSTRIES_PATH}/${slug}`;
  return {
    title: `AI Marketing for ${ind.title}`,
    description: INDUSTRY_DETAILS[slug].sub,
    alternates: { canonical: url },
    openGraph: { ...sharedOpenGraph, url, title: `Creativeklux for ${ind.title}` },
  };
}

export default async function IndustryPage({ params }) {
  const { slug } = await params;
  const ind = byId[slug];
  const d = INDUSTRY_DETAILS[slug];
  if (!ind || !d) notFound();

  // "SaaS and tech" keeps its capitals; "Real estate" becomes "real estate"
  const name = /^[A-Z]{2}/.test(ind.title) ? ind.title : ind.title[0].toLowerCase() + ind.title.slice(1);
  // Every use case this industry's week or card points to, in order
  const firstHires = [...new Set([...ind.uses, ...d.week.map((w) => w.use)])].map((id) => useCaseById[id]);
  const others = INDUSTRIES.filter((i) => i.id !== slug);

  const faq = [
    {
      q: `What does Klux make for ${name}?`,
      a: `${ind.makes.join(", ")}. All in your brand, sized for each network, and ready to post or run as ads.`,
    },
    {
      q: "Will it post or spend without asking me?",
      a: "Only if you let it. Posts wait for your approval until you switch on autopilot, new campaigns start paused, and ad spend never goes past the limit you set.",
    },
    {
      q: "What if a customer asks something Klux can't answer?",
      a: "Money questions, refunds and complaints go to Needs you with a short summary, so you can step in fast.",
    },
  ];

  return (
    <SiteShell>
      <DetailHero
        crumb="Industries"
        crumbHref={INDUSTRIES_PATH}
        current={ind.title}
        title={`Your AI marketing team for ${name}.`}
        sub={d.sub}
      />

      <Section>
        <SectionHead title={`What ${d.who} hands to Klux first`} sub="The jobs that fill the week, done by Klux." />
        <div className="mt-10 grid grid-cols-[repeat(auto-fill,minmax(min(300px,100%),1fr))] gap-5">
          {firstHires.map((uc) => (
            <LinkCard key={uc.id} href={`${USE_CASES_PATH}/${uc.id}`} icon={uc.icon} title={uc.title} text={uc.body} />
          ))}
        </div>
      </Section>

      <Section className="!pt-0">
        <SectionHead title="A week with Klux" sub="What gets done while you run the business. Each day opens the job it belongs to." />
        <div className="mt-10 grid gap-4 rounded-3xl bg-[#faf4ef] p-6 sm:grid-cols-2 lg:grid-cols-5 max-sm:p-3">
          {d.week.map((w) => {
            const uc = useCaseById[w.use];
            const Icon = uc.icon;
            return (
              <Link
                key={w.day}
                href={`${USE_CASES_PATH}/${uc.id}`}
                className="lp-reveal lp-lift group flex flex-col rounded-2xl bg-white p-5 text-[#0b1220] hover:text-[#0b1220]"
              >
                <span className="text-[13px] font-semibold text-[#1447e6]">{w.day}</span>
                <span className="mt-2 text-[16px] leading-[1.45] font-semibold">{w.text}</span>
                <span className="mt-auto flex items-center justify-between gap-2 border-t border-[#f0ebe5] pt-3 text-[13px] text-[#576470]">
                  <span className="flex min-w-0 items-center gap-1.5">
                    <Icon size={14} strokeWidth={2} className="shrink-0" />
                    <span className="truncate">{uc.title}</span>
                  </span>
                  <ChevronRight size={15} className="shrink-0 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            );
          })}
        </div>
      </Section>

      <Section className="!pt-0">
        <SectionHead title={`Where ${d.who} loses customers`} />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {d.pains.map((p, i) => {
            const Icon = PAIN_ICONS[i % PAIN_ICONS.length];
            return (
              <div key={p.title} className="lp-reveal rounded-2xl bg-[#faf4ef] p-7">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white">
                  <Icon size={22} strokeWidth={1.8} />
                </span>
                <h3 className="font-display mt-5 text-[21px] leading-[1.25] font-medium tracking-[-.02em]">{p.title}</h3>
                <p className="mt-2 text-[15px] leading-[1.65] text-[#576470]">{p.body}</p>
              </div>
            );
          })}
        </div>
      </Section>

      <Section className="!pt-0">
        <SectionHead title="The apps of the trade" sub="Connect your accounts once. Klux works in them from then on." />
        <AppsRow apps={d.apps} />
      </Section>

      <Faq items={faq} title="Questions" subtitle="What people ask before they start." />

      <Section>
        <SectionHead title="Other industries" />
        <div className="mt-8 flex flex-wrap gap-2.5">
          {others.map((o) => {
            const Icon = o.icon;
            return (
              <Link
                key={o.id}
                href={`${INDUSTRIES_PATH}/${o.id}`}
                className="inline-flex items-center gap-2 rounded-full bg-[#faf4ef] px-4 py-2.5 text-[14px] font-medium text-[#0b1220] hover:bg-[#eef3ff] hover:text-[#1447e6]"
              >
                <Icon size={16} strokeWidth={1.8} />
                {o.title}
              </Link>
            );
          })}
        </div>
      </Section>

      <FinalCta />
    </SiteShell>
  );
}
