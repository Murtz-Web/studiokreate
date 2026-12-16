import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Instagram } from 'lucide-react';
import { STUDIO_DATA, type StudioProject } from '../data/studioData';
import { ArchImage } from './ArchImage';
import type { PageKey } from './Header';
import { QuietCommissionStrip } from './WorksAndCasesViews';

export function ProcessView({
  onOpenConsultation,
}: {
  onOpenConsultation: (context?: string) => void;
}) {
  return (
    <>
      <section className="py-18 sm:py-24">
        <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col gap-4.5 lg:col-span-7">
              <p className="text-xs font-medium tracking-[0.18em] text-[#8A6838]">
                Studio Methodology · {STUDIO_DATA.principalName}
              </p>
              <h1 className="font-serif-display text-[clamp(2.1rem,3.8vw,3.4rem)] leading-[1.12] text-[#151412]">
                From Lifestyle Discovery to Tactile Handover
              </h1>
              <p className="max-w-[600px] text-[15px] leading-[1.7] text-[#4D4942]">
                Every Studio Kreate commission moves through five transparent stages—curating
                physical wood, stone, cane, and textile boards alongside complete working drawings
                before civil transformation begins.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onOpenConsultation('Site Feasibility & Design Process')}
                  className="inline-flex min-h-[52px] items-center justify-center gap-3 whitespace-nowrap bg-[#151412] px-8 text-sm font-medium tracking-[0.04em] text-[#F8F7F4] transition-colors hover:bg-[#8A6838]"
                >
                  <span>Schedule a Studio Consultation</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <ArchImage
                src={STUDIO_DATA.craftImageUrl}
                alt="Studio Kreate physical material board with natural cane, fluted teak, limestone, brass, and lime plaster"
                aspectClass="aspect-[4/3]"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      <section
        className="border-t border-[#151412]/10 bg-[#F1EFEA]/65 py-18 sm:py-24"
        aria-labelledby="roadmap-heading"
      >
        <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <div className="mb-10 flex max-w-[680px] flex-col gap-2">
            <p className="text-xs font-medium tracking-[0.18em] text-[#8A6838]">
              Execution Sequence
            </p>
            <h2
              id="roadmap-heading"
              className="font-serif-display text-[clamp(1.75rem,3.2vw,2.5rem)] leading-[1.15] text-[#151412]"
            >
              Five Gated Design &amp; Build Phases
            </h2>
          </div>

          <ol className="border-t border-[#151412]/10">
            {STUDIO_DATA.processPhases.map((phase) => (
              <li
                key={phase.step}
                className="border-b border-[#151412]/10 py-8"
              >
                <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-12">
                  <div className="tabular-nums lg:col-span-3">
                    <p className="text-xs font-medium tracking-[0.18em] text-[#8A6838]">
                      {phase.step}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[#151412]">{phase.duration}</p>
                  </div>
                  <div className="flex flex-col gap-2 lg:col-span-5">
                    <h3 className="font-serif-display text-2xl text-[#151412]">{phase.title}</h3>
                    <p className="text-[15px] leading-[1.7] text-[#4D4942]">
                      {phase.description}
                    </p>
                  </div>
                  <div className="border border-[#151412]/10 bg-white p-4 lg:col-span-4">
                    <p className="text-[11px] tracking-[0.1em] text-[#4D4942]">
                      Client Approval Gate
                    </p>
                    <p className="mt-1 text-[13px] font-semibold text-[#151412]">
                      {phase.clientMilestone}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-t border-[#151412]/10 py-18 sm:py-24" aria-labelledby="benchmarks-heading">
        <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <div className="mb-10 flex max-w-[720px] flex-col gap-2.5">
            <p className="text-xs font-medium tracking-[0.18em] text-[#8A6838]">
              Mumbai Reference Matrix
            </p>
            <h2
              id="benchmarks-heading"
              className="font-serif-display text-[clamp(1.75rem,3.2vw,2.5rem)] leading-[1.15] text-[#151412]"
            >
              Investment &amp; Timeline Benchmarks
            </h2>
            <p className="text-[15px] leading-[1.7] text-[#4D4942]">
              Indicative project ranges across Juhu, Bandra West, BKC, and South Mumbai depending on
              structural scope, flooring, custom millwork, and curated furnishings.
            </p>
          </div>

          <div className="overflow-x-auto border border-[#151412]/10 bg-white">
            <table className="w-full min-w-[680px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[#151412]/10 bg-[#F1EFEA]/75 text-[11px] font-semibold tracking-[0.1em] text-[#4D4942]">
                  <th scope="col" className="p-5">Commission Tier</th>
                  <th scope="col" className="p-5">Typical Area</th>
                  <th scope="col" className="p-5">Indicative Band</th>
                  <th scope="col" className="p-5">Duration</th>
                  <th scope="col" className="p-5">Core Scope Included</th>
                </tr>
              </thead>
              <tbody>
                {STUDIO_DATA.benchmarks.map((row) => (
                  <tr
                    key={row.tier}
                    className="border-b border-[#151412]/8 text-sm last:border-b-0"
                  >
                    <td className="font-serif-display p-5 text-lg text-[#151412]">{row.tier}</td>
                    <td className="tabular-nums p-5 whitespace-nowrap text-[#151412]">
                      {row.typicalArea}
                    </td>
                    <td className="tabular-nums p-5 font-semibold whitespace-nowrap text-[#8A6838]">
                      {row.investmentPerSqFt}
                    </td>
                    <td className="tabular-nums p-5 whitespace-nowrap text-[#151412]">
                      {row.duration}
                    </td>
                    <td className="max-w-[300px] p-5 text-xs leading-relaxed text-[#4D4942]">
                      {row.includes}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <QuietCommissionStrip
        headline="Ready to Discuss Your Mumbai Residence or Studio?"
        onOpenConsultation={onOpenConsultation}
      />
    </>
  );
}

interface StudioViewProps {
  onNavigate: (page: PageKey, slug?: string, zone?: string) => void;
  onOpenConsultation: (context?: string) => void;
  onOpenLightbox: (project: StudioProject, index?: number) => void;
}

export function StudioView({
  onNavigate,
  onOpenConsultation,
  onOpenLightbox,
}: StudioViewProps) {
  const [faqCategory, setFaqCategory] = useState('All Topics');
  const [openFaqId, setOpenFaqId] = useState(STUDIO_DATA.faqs[0]?.id || '');

  const faqCategories = [
    'All Topics',
    'Investment & Cost',
    'Timelines & Execution',
    'Mumbai Society & Civil',
    'Materials & Warranty',
  ];

  const visibleFaqs =
    faqCategory === 'All Topics'
      ? STUDIO_DATA.faqs
      : STUDIO_DATA.faqs.filter((f) => f.category === faqCategory);

  return (
    <>
      {/* 1. PRINCIPAL ARCHITECT & PHILOSOPHY */}
      <section className="py-18 sm:py-24">
        <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col gap-4.5 lg:col-span-7">
              <p className="text-xs font-medium tracking-[0.18em] text-[#8A6838]">
                {STUDIO_DATA.displayName} · Led by {STUDIO_DATA.principalName}
              </p>
              <h1 className="font-serif-display text-[clamp(2.1rem,3.8vw,3.4rem)] leading-[1.12] text-[#151412]">
                Spaces Shaped Around Emotion, Texture &amp; Everyday Rituals
              </h1>
              <p className="max-w-[640px] text-[15px] leading-[1.7] text-[#4D4942]">
                {STUDIO_DATA.principalBio}
              </p>
              <p className="max-w-[640px] text-[15px] leading-[1.7] text-[#4D4942]">
                {STUDIO_DATA.principalNote}
              </p>

              <div className="mt-3 grid grid-cols-1 gap-5 border-t border-[#151412]/10 pt-5 text-xs sm:grid-cols-2">
                <div>
                  <p className="text-[#4D4942]">Alma Mater &amp; Academic Role</p>
                  <p className="mt-1 font-semibold text-[#151412]">
                    L.S. Raheja School of Architecture (’99) · Visiting Faculty
                  </p>
                </div>
                <div>
                  <p className="text-[#4D4942]">Instagram &amp; Studio Desk</p>
                  <div className="mt-1 flex flex-wrap items-center gap-4">
                    <a
                      href={STUDIO_DATA.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-[#8A6838] hover:text-[#70532B]"
                    >
                      <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{STUDIO_DATA.instagramHandle}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                    <span className="text-[#4D4942]">{STUDIO_DATA.email}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <ArchImage
                src={STUDIO_DATA.craftImageUrl}
                alt="Studio Kreate materiality desk — natural cane, fluted teak, limestone, solid brass, and lime plaster"
                aspectClass="aspect-[4/3]"
                priority
                onExpand={() => onOpenLightbox(STUDIO_DATA.projects[0], 2)}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. EXECUTION CAPABILITIES */}
      <section
        className="border-t border-[#151412]/10 bg-[#F1EFEA]/65 py-18 sm:py-24"
        aria-labelledby="capabilities-heading"
      >
        <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <div className="mb-12 flex max-w-[680px] flex-col gap-2">
            <p className="text-xs font-medium tracking-[0.18em] text-[#8A6838]">
              Integrated Practice
            </p>
            <h2
              id="capabilities-heading"
              className="font-serif-display text-[clamp(1.75rem,3.2vw,2.5rem)] leading-[1.15] text-[#151412]"
            >
              Architecture, Materiality &amp; Turnkey Oversight
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-px border border-[#151412]/10 bg-[#151412]/10 lg:grid-cols-3">
            {STUDIO_DATA.executionPillars.map((pillar) => (
              <div
                key={pillar.index}
                className="flex flex-col justify-between gap-7 bg-[#F8F7F4] p-8"
              >
                <div className="flex flex-col gap-3.5">
                  <span className="font-serif-display tabular-nums text-2xl text-[#8A6838]">
                    {pillar.index}
                  </span>
                  <h3 className="font-serif-display text-[1.4rem] leading-[1.25] text-[#151412]">
                    {pillar.title}
                  </h3>
                  <p className="text-[15px] leading-[1.7] text-[#4D4942]">{pillar.summary}</p>
                </div>
                <ul className="flex flex-col gap-2 border-t border-[#151412]/8 pt-4">
                  {pillar.deliverables.map((d) => (
                    <li key={d} className="flex items-start gap-2.5 text-xs text-[#151412]">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-[1px] w-3 shrink-0 bg-[#8A6838]"
                      />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. MUMBAI PRACTICE ZONES */}
      <section className="border-t border-[#151412]/10 py-18 sm:py-24" aria-labelledby="zones-heading">
        <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <div className="mb-10 flex max-w-[720px] flex-col gap-2.5">
            <p className="text-xs font-medium tracking-[0.18em] text-[#8A6838]">
              Mumbai Practice Directory
            </p>
            <h2
              id="zones-heading"
              className="font-serif-display text-[clamp(1.75rem,3.2vw,2.5rem)] leading-[1.15] text-[#151412]"
            >
              Neighborhoods &amp; Local Engineering Focus
            </h2>
            <p className="text-[15px] leading-[1.7] text-[#4D4942]">
              From coastal homes in Juhu and Bandra West to corporate workspaces in BKC, our material
              engineering and site workflows adapt to every Mumbai micro-market.
            </p>
          </div>

          <div className="border-t border-[#151412]/10">
            {STUDIO_DATA.mumbaiZones.map((z) => {
              const shortName = z.zone.split('&')[0].trim();
              return (
                <article key={z.id} className="border-b border-[#151412]/10 py-8">
                  <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-12">
                    <div className="flex flex-col gap-1.5 lg:col-span-4">
                      <h3 className="font-serif-display text-2xl text-[#151412]">{z.zone}</h3>
                      <p className="text-xs text-[#4D4942]">{z.subLocations}</p>
                      <p className="tabular-nums mt-1 text-xs font-semibold text-[#8A6838]">
                        Typical Scale: {z.typicalScale}
                      </p>
                    </div>
                    <div className="flex flex-col gap-3 text-sm text-[#4D4942] lg:col-span-5">
                      <p>
                        <strong className="text-[#151412]">Design Focus: </strong>
                        {z.architecturalFocus}
                      </p>
                      <p>
                        <strong className="text-[#151412]">Site &amp; Society Logistics: </strong>
                        {z.localLogistics}
                      </p>
                    </div>
                    <div className="flex flex-col items-start gap-2 lg:col-span-3">
                      <button
                        type="button"
                        onClick={() => onOpenConsultation(`${z.zone}, Mumbai`)}
                        className="arch-link text-[#8A6838] hover:text-[#70532B]"
                      >
                        <span>Inquire for {shortName}</span>
                      </button>
                      {(z.filterZone === 'Juhu' || z.filterZone === 'BKC') && (
                        <button
                          type="button"
                          onClick={() => onNavigate('works', undefined, z.filterZone)}
                          className="arch-link text-xs text-[#151412] hover:text-[#8A6838]"
                        >
                          <span>View Built Work</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. STRUCTURED FAQS */}
      <section
        className="border-t border-[#151412]/10 bg-[#F1EFEA]/65 py-18 sm:py-24"
        aria-labelledby="faq-heading"
      >
        <div className="mx-auto w-full max-w-[1100px] px-4 sm:px-6 lg:px-10">
          <div className="mb-8 flex max-w-[720px] flex-col gap-2.5">
            <p className="text-xs font-medium tracking-[0.18em] text-[#8A6838]">
              Client Advisory · Mumbai
            </p>
            <h2
              id="faq-heading"
              className="font-serif-display text-[clamp(1.75rem,3.2vw,2.5rem)] leading-[1.15] text-[#151412]"
            >
              Frequently Asked Questions
            </h2>
            <p className="text-[15px] leading-[1.7] text-[#4D4942]">
              Clear guidance on Studio Kreate’s design philosophy, project budgets, Mumbai society
              approvals, and coastal material longevity.
            </p>
          </div>

          <div
            className="mb-8 flex flex-wrap items-center gap-2"
            role="group"
            aria-label="Filter FAQs by topic"
          >
            {faqCategories.map((cat) => {
              const active = faqCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFaqCategory(cat)}
                  className={`min-h-[40px] whitespace-nowrap border px-3.5 text-xs transition-all duration-200 ${
                    active
                      ? 'border-[#8A6838] bg-white font-semibold text-[#151412]'
                      : 'border-[#151412]/10 text-[#4D4942] hover:border-[#151412]/25 hover:text-[#151412]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="border-y border-[#151412]/10">
            {visibleFaqs.map((faq) => {
              const open = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="border-b border-[#151412]/10 py-5 last:border-b-0"
                >
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setOpenFaqId(open ? '' : faq.id)}
                    className="flex min-h-[48px] w-full items-start justify-between gap-6 text-left"
                  >
                    <div>
                      <span className="mb-1 block text-[11px] font-medium tracking-[0.12em] text-[#8A6838]">
                        {faq.category}
                      </span>
                      <h3 className="font-serif-display text-xl leading-snug text-[#151412]">
                        {faq.question}
                      </h3>
                    </div>
                    <span
                      aria-hidden="true"
                      className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center border border-[#151412]/18 text-base leading-none text-[#151412]"
                    >
                      {open ? '−' : '+'}
                    </span>
                  </button>
                  <div className="mt-3 pr-6">
                    <p className="text-[15px] leading-[1.65] text-[#151412]">
                      {faq.directAnswer}
                    </p>
                    {open && (
                      <p className="mt-3 border-t border-[#151412]/8 pt-3 text-sm leading-[1.7] text-[#4D4942]">
                        {faq.detail}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <QuietCommissionStrip
        headline="Speak Directly with Ar. Sejal Shah & Studio Kreate"
        onOpenConsultation={onOpenConsultation}
      />
    </>
  );
}
