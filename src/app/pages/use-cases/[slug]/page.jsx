import { notFound } from "next/navigation";
import SiteShell from "@/app/components/landing/SiteShell";
import FinalCta from "@/app/components/landing/FinalCta";
import Faq from "@/app/components/landing/Faq";
import { AppsRow, DetailHero, LinkCard, Section, SectionHead, Steps, UseCaseDemo } from "@/app/components/landing/DetailPage";
import { USE_CASES, USE_CASES_PATH } from "@/app/components/landing/useCaseData";
import { USE_CASE_DETAILS } from "@/app/components/landing/useCaseDetails";
import { INDUSTRIES, INDUSTRIES_PATH } from "@/app/components/landing/industries";
import { sharedOpenGraph } from "@/app/site";

const byId = Object.fromEntries(USE_CASES.map((u) => [u.id, u]));

export function generateStaticParams() {
  return USE_CASES.map((u) => ({ slug: u.id }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const uc = byId[slug];
  if (!uc) return {};
  const url = `${USE_CASES_PATH}/${slug}`;
  return {
    title: `${uc.title}: ${USE_CASE_DETAILS[slug].headline.replace(/\.$/, "")}`,
    description: USE_CASE_DETAILS[slug].sub,
    alternates: { canonical: url },
    openGraph: { ...sharedOpenGraph, url, title: `${uc.title} | Creativeklux` },
  };
}

export default async function UseCasePage({ params }) {
  const { slug } = await params;
  const uc = byId[slug];
  const d = USE_CASE_DETAILS[slug];
  if (!uc || !d) notFound();

  // Industries whose pages list this use case
  const industries = INDUSTRIES.filter((i) => i.uses.includes(slug));

  return (
    <SiteShell>
      <DetailHero crumb="Use cases" crumbHref={USE_CASES_PATH} current={uc.title} title={d.headline} sub={d.sub} />

      <Section>
        <SectionHead title="How it runs" sub="One run of the job, as it shows in Klux." />
        <div className="mt-12 grid items-start gap-8 rounded-3xl bg-[#faf4ef] p-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] max-sm:p-3">
          <UseCaseDemo demo={d.demo} />
          <Steps steps={d.steps} />
        </div>
      </Section>

      <Section className="!pt-0">
        <SectionHead title="Where it works" sub="Connect your accounts once. Klux works in them from then on." />
        <AppsRow apps={d.apps} />
      </Section>

      <Section className="!pt-0">
        <SectionHead title="Goes well with" sub="Other jobs Klux handles alongside this one." />
        <div className="mt-10 grid grid-cols-[repeat(auto-fill,minmax(min(300px,100%),1fr))] gap-5">
          {d.related.map((id) => (
            <LinkCard key={id} href={`${USE_CASES_PATH}/${id}`} icon={byId[id].icon} title={byId[id].title} text={byId[id].body} />
          ))}
        </div>
      </Section>

      {industries.length > 0 && (
        <Section className="!pt-0">
          <SectionHead title="Where it's common" sub="Businesses that lean on this most." />
          <div className="mt-10 grid grid-cols-[repeat(auto-fill,minmax(min(260px,100%),1fr))] gap-5">
            {industries.map((ind) => (
              <LinkCard key={ind.id} href={`${INDUSTRIES_PATH}/${ind.id}`} icon={ind.icon} title={ind.title} text={ind.short} />
            ))}
          </div>
        </Section>
      )}

      <Faq items={d.faq} title="Questions" subtitle="What people ask before they start." />
      <FinalCta />
    </SiteShell>
  );
}
