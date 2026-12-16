import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { STUDIO_DATA, type StudioProject } from '../data/studioData';
import { ArchImage } from './ArchImage';
import type { PageKey } from './Header';

export function QuietCommissionStrip({
  headline,
  onOpenConsultation,
}: {
  headline: string;
  onOpenConsultation: (context?: string) => void;
}) {
  return (
    <section className="border-t border-[#151412]/10 bg-[#F1EFEA] py-14">
      <div className="mx-auto flex w-full max-w-[1320px] flex-col gap-6 px-4 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-10">
        <div className="flex max-w-[560px] flex-col gap-1.5">
          <p className="text-xs font-medium tracking-[0.18em] text-[#8A6838]">
            Private Appointments · {STUDIO_DATA.principalName}
          </p>
          <h2 className="font-serif-display text-[clamp(1.5rem,2.6vw,2rem)] leading-[1.18] text-[#151412]">
            {headline}
          </h2>
        </div>
        <button
          type="button"
          onClick={() => onOpenConsultation()}
          className="inline-flex min-h-[52px] w-fit items-center justify-center gap-3 whitespace-nowrap bg-[#151412] px-8 text-sm font-medium tracking-[0.04em] text-[#F8F7F4] transition-colors duration-200 hover:bg-[#8A6838]"
        >
          <span>Book a Private Consultation</span>
          <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}

interface WorksViewProps {
  initialZone?: string;
  onNavigate: (page: PageKey, slug?: string, zone?: string) => void;
  onOpenConsultation: (context?: string) => void;
  onOpenLightbox: (project: StudioProject, index?: number) => void;
}

export function WorksView({
  initialZone = 'All Zones',
  onNavigate,
  onOpenConsultation,
  onOpenLightbox,
}: WorksViewProps) {
  const [zone, setZone] = useState(initialZone || 'All Zones');
  const [typology, setTypology] = useState('All Typologies');

  const zones = ['All Zones', 'Juhu', 'BKC'];
  const types = ['All Typologies', 'Apartment / Penthouse', 'Commercial / BKC Studio'];

  const filtered = STUDIO_DATA.projects.filter((p) => {
    const zOk = zone === 'All Zones' || p.zone === zone;
    const tOk = typology === 'All Typologies' || p.propertyType === typology;
    return zOk && tOk;
  });

  return (
    <>
      <section className="py-18 sm:py-24">
        <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <div className="flex max-w-[740px] flex-col gap-3.5">
            <p className="text-xs font-medium tracking-[0.18em] text-[#8A6838]">
              Built Portfolio · {STUDIO_DATA.displayName}
            </p>
            <h1 className="font-serif-display text-[clamp(2.1rem,3.8vw,3.4rem)] leading-[1.12] text-[#151412]">
              Selected Works
            </h1>
            <p className="text-[15px] leading-[1.7] text-[#4D4942]">
              Each space by Ar. Sejal Shah is conceived around its daylight, textures, and the
              people who live or work inside it—documented below with the custom stones, woods,
              weaves, and finishes curated for each project.
            </p>
          </div>

          <div className="mt-10 flex flex-col gap-5 border-y border-[#151412]/10 py-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by zone">
              <span className="mr-1.5 text-xs text-[#4D4942]">Zone:</span>
              {zones.map((z) => {
                const active = zone === z;
                return (
                  <button
                    key={z}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setZone(z)}
                    className={`min-h-[40px] whitespace-nowrap border px-3.5 text-xs transition-all duration-200 ${
                      active
                        ? 'border-[#8A6838] bg-white font-semibold text-[#151412]'
                        : 'border-[#151412]/10 text-[#4D4942] hover:border-[#151412]/25 hover:text-[#151412]'
                    }`}
                  >
                    {z}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by typology">
              <span className="mr-1.5 text-xs text-[#4D4942]">Typology:</span>
              {types.map((t) => {
                const active = typology === t;
                return (
                  <button
                    key={t}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setTypology(t)}
                    className={`min-h-[40px] whitespace-nowrap border px-3.5 text-xs transition-all duration-200 ${
                      active
                        ? 'border-[#8A6838] bg-white font-semibold text-[#151412]'
                        : 'border-[#151412]/10 text-[#4D4942] hover:border-[#151412]/25 hover:text-[#151412]'
                    }`}
                  >
                    {t}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-16">
            {filtered.length === 0 ? (
              <div className="border border-[#151412]/10 bg-[#F1EFEA] p-12 text-center">
                <p className="font-serif-display text-2xl text-[#151412]">
                  No projects match that filter combination.
                </p>
                <div className="mt-5">
                  <button
                    type="button"
                    onClick={() => {
                      setZone('All Zones');
                      setTypology('All Typologies');
                    }}
                    className="inline-flex min-h-[44px] items-center bg-[#151412] px-6 text-xs font-medium text-[#F8F7F4] hover:bg-[#8A6838]"
                  >
                    Reset Portfolio Filters
                  </button>
                </div>
              </div>
            ) : (
              filtered.map((p, idx) => {
                const reversed = idx % 2 === 1;
                return (
                  <article key={p.id} className="mb-22 last:mb-0">
                    <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-14">
                      <div className={reversed ? 'lg:order-2 lg:col-span-7' : 'lg:col-span-7'}>
                        <ArchImage
                          src={p.imageUrl}
                          alt={`${p.title} — ${p.location}`}
                          aspectClass="aspect-[16/10]"
                          priority={idx === 0}
                          onExpand={() => onOpenLightbox(p, 0)}
                        />
                      </div>

                      <div
                        className={`flex flex-col gap-4.5 ${
                          reversed ? 'lg:order-1 lg:col-span-5' : 'lg:col-span-5'
                        }`}
                      >
                        <div className="flex items-baseline justify-between border-b border-[#151412]/10 pb-3">
                          <span className="tabular-nums text-xs font-medium tracking-[0.14em] text-[#8A6838]">
                            {p.id}
                          </span>
                          <span className="text-xs text-[#4D4942]">{p.location}</span>
                        </div>

                        <h2 className="font-serif-display text-[clamp(1.6rem,2.6vw,2rem)] leading-[1.2] text-[#151412]">
                          <button
                            type="button"
                            onClick={() => onNavigate('case-studies', p.slug)}
                            className="text-left transition-colors hover:text-[#8A6838]"
                          >
                            {p.title}
                          </button>
                        </h2>

                        <p className="tabular-nums text-xs text-[#4D4942]">
                          <strong className="font-semibold text-[#151412]">{p.area}</strong> ·{' '}
                          {p.duration} · {p.featuredIn || `Completed ${p.completionYear}`}
                        </p>

                        <p className="text-[15px] leading-[1.7] text-[#4D4942]">{p.summary}</p>

                        <div className="flex flex-wrap gap-7 pt-1">
                          <button
                            type="button"
                            onClick={() => onNavigate('case-studies', p.slug)}
                            className="arch-link text-[#151412] hover:text-[#8A6838]"
                          >
                            <span>View Case Study</span>
                            <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onOpenConsultation(`${p.title} (${p.location})`)}
                            className="arch-link text-[#8A6838] hover:text-[#70532B]"
                          >
                            <span>Inquire About This Scope</span>
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="mt-8 border-t border-[#151412]/8 pt-6">
                      <p className="text-[11px] font-medium tracking-[0.16em] text-[#4D4942]">
                        Bespoke Palette Curated for {p.title}
                      </p>
                      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
                        {p.swatches.map((sw) => (
                          <div
                            key={sw.name}
                            className="flex items-center gap-4 border border-[#151412]/10 bg-white p-3"
                          >
                            <div
                              aria-hidden="true"
                              style={{ background: sw.swatchStyle }}
                              className="h-12 w-16 shrink-0 border border-[#151412]/10"
                            />
                            <div className="min-w-0">
                              <p className="truncate text-xs font-semibold text-[#151412]">
                                {sw.name}
                              </p>
                              <p className="truncate text-[11px] text-[#4D4942]">{sw.finish}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </article>
                );
              })
            )}
          </div>
        </div>
      </section>

      <QuietCommissionStrip
        headline="Commission a Bespoke Mumbai Residence or Workspace"
        onOpenConsultation={onOpenConsultation}
      />
    </>
  );
}

interface CaseStudiesViewProps {
  selectedSlug?: string;
  onNavigate: (page: PageKey, slug?: string, zone?: string) => void;
  onOpenConsultation: (context?: string) => void;
  onOpenLightbox: (project: StudioProject, index?: number) => void;
}

export function CaseStudiesView({
  selectedSlug,
  onNavigate,
  onOpenConsultation,
  onOpenLightbox,
}: CaseStudiesViewProps) {
  if (!selectedSlug) {
    return (
      <>
        <section className="py-18 sm:py-24">
          <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-10">
            <div className="flex max-w-[740px] flex-col gap-3.5 border-b border-[#151412]/10 pb-12">
              <p className="text-xs font-medium tracking-[0.18em] text-[#8A6838]">
                Architectural Monographs · {STUDIO_DATA.displayName}
              </p>
              <h1 className="font-serif-display text-[clamp(2.1rem,3.8vw,3.4rem)] leading-[1.12] text-[#151412]">
                Case Studies &amp; Material Schedules
              </h1>
              <p className="text-[15px] leading-[1.7] text-[#4D4942]">
                Detailed documentation of spatial challenges, curved plaster architecture, bespoke
                joinery, and curated materials across Ar. Sejal Shah’s Mumbai residential and
                commercial projects.
              </p>
            </div>

            <div>
              {STUDIO_DATA.projects.map((p, idx) => (
                <article
                  key={p.id}
                  className="border-b border-[#151412]/10 py-13"
                >
                  <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
                    <div className="lg:col-span-5">
                      <ArchImage
                        src={p.imageUrl}
                        alt={`${p.title} architectural monograph`}
                        aspectClass="aspect-[16/10]"
                        priority={idx === 0}
                        onExpand={() => onOpenLightbox(p, 0)}
                      />
                    </div>
                    <div className="flex flex-col gap-3.5 lg:col-span-7">
                      <p className="tabular-nums text-xs text-[#4D4942]">
                        <span className="font-semibold text-[#8A6838]">Monograph {p.id}</span> ·{' '}
                        {p.location} · <strong className="text-[#151412]">{p.area}</strong> ·{' '}
                        {p.duration}
                        {p.featuredIn ? ` · ${p.featuredIn}` : ''}
                      </p>
                      <h2 className="font-serif-display text-[clamp(1.6rem,2.6vw,2rem)] text-[#151412]">
                        <button
                          type="button"
                          onClick={() => onNavigate('case-studies', p.slug)}
                          className="text-left transition-colors hover:text-[#8A6838]"
                        >
                          {p.title}
                        </button>
                      </h2>
                      <p className="text-[15px] leading-[1.7] text-[#4D4942]">{p.challenge}</p>
                      <div className="flex flex-wrap gap-7 pt-1">
                        <button
                          type="button"
                          onClick={() => onNavigate('case-studies', p.slug)}
                          className="arch-link text-[#151412] hover:text-[#8A6838]"
                        >
                          <span>Read Full Monograph</span>
                          <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onOpenConsultation(`${p.title} (${p.location})`)}
                          className="arch-link text-[#8A6838] hover:text-[#70532B]"
                        >
                          <span>Inquire About This Scope</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <QuietCommissionStrip
          headline="Inquire Regarding a Residential or Commercial Commission"
          onOpenConsultation={onOpenConsultation}
        />
      </>
    );
  }

  const idx = STUDIO_DATA.projects.findIndex((p) => p.slug === selectedSlug);
  const project = idx >= 0 ? STUDIO_DATA.projects[idx] : STUDIO_DATA.projects[0];
  const nextProject = STUDIO_DATA.projects[(Math.max(idx, 0) + 1) % STUDIO_DATA.projects.length];

  return (
    <>
      <section className="py-16 sm:py-22">
        <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex items-center gap-2 text-xs text-[#4D4942]"
          >
            <button
              type="button"
              onClick={() => onNavigate('case-studies')}
              className="inline-flex min-h-[40px] items-center gap-1.5 hover:text-[#151412]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>All Case Studies</span>
            </button>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-[#151412]">{project.title}</span>
          </nav>

          <header className="grid grid-cols-1 items-end gap-8 pb-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col gap-3.5 lg:col-span-8">
              <p className="tabular-nums text-xs font-medium tracking-[0.18em] text-[#8A6838]">
                Case Study {project.id} · {project.location}
                {project.featuredIn ? ` · ${project.featuredIn}` : ''}
              </p>
              <h1 className="font-serif-display text-[clamp(2.1rem,3.8vw,3.4rem)] leading-[1.12] text-[#151412]">
                {project.title}
              </h1>
              <p className="max-w-[640px] text-[15px] leading-[1.7] text-[#4D4942]">
                {project.summary}
              </p>
            </div>
            <div className="lg:col-span-4 lg:flex lg:justify-end">
              <button
                type="button"
                onClick={() => onOpenConsultation(`${project.title} (${project.location})`)}
                className="inline-flex min-h-[52px] items-center justify-center gap-3 whitespace-nowrap bg-[#151412] px-7 text-sm font-medium tracking-[0.04em] text-[#F8F7F4] transition-colors hover:bg-[#8A6838]"
              >
                <span>Inquire About This Scope</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>
          </header>

          <ArchImage
            src={project.imageUrl}
            alt={`${project.title} in ${project.location}`}
            aspectClass="aspect-[16/9]"
            priority
            onExpand={() => onOpenLightbox(project, 0)}
          />

          <div className="mt-6 grid grid-cols-2 gap-px border border-[#151412]/10 bg-[#151412]/10 sm:grid-cols-4">
            <div className="bg-[#F8F7F4] p-5">
              <p className="text-[11px] tracking-[0.1em] text-[#4D4942]">Carpet Area</p>
              <p className="tabular-nums mt-1 text-sm font-semibold text-[#151412]">
                {project.area}
              </p>
            </div>
            <div className="bg-[#F8F7F4] p-5">
              <p className="text-[11px] tracking-[0.1em] text-[#4D4942]">Timeline</p>
              <p className="tabular-nums mt-1 text-sm font-semibold text-[#151412]">
                {project.duration}
              </p>
            </div>
            <div className="bg-[#F8F7F4] p-5">
              <p className="text-[11px] tracking-[0.1em] text-[#4D4942]">Lead Architect</p>
              <p className="mt-1 text-sm font-semibold text-[#151412]">
                {STUDIO_DATA.principalName}
              </p>
            </div>
            <div className="bg-[#F8F7F4] p-5">
              <p className="text-[11px] tracking-[0.1em] text-[#4D4942]">
                {project.photographer ? 'Photography' : 'Investment Band'}
              </p>
              <p className="tabular-nums mt-1 text-sm font-semibold text-[#151412]">
                {project.photographer || project.investmentBand}
              </p>
            </div>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-10 border-t border-[#151412]/10 pt-12 lg:grid-cols-2 lg:gap-14">
            <div className="flex flex-col gap-3">
              <p className="text-xs font-medium tracking-[0.18em] text-[#8A6838]">
                01. Brief &amp; Spatial Context
              </p>
              <h2 className="font-serif-display text-2xl text-[#151412] sm:text-[1.75rem]">
                Site &amp; Lifestyle Considerations
              </h2>
              <p className="text-[15px] leading-[1.7] text-[#4D4942]">{project.challenge}</p>
            </div>
            <div className="flex flex-col gap-3">
              <p className="text-xs font-medium tracking-[0.18em] text-[#8A6838]">
                02. Design Resolution
              </p>
              <h2 className="font-serif-display text-2xl text-[#151412] sm:text-[1.75rem]">
                Material &amp; Spatial Strategy
              </h2>
              <p className="text-[15px] leading-[1.7] text-[#4D4942]">
                {project.architecturalSolution}
              </p>
            </div>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-10 border-t border-[#151412]/10 pt-12 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col gap-5 lg:col-span-7">
              <p className="text-xs font-medium tracking-[0.18em] text-[#8A6838]">
                Executed Architecture &amp; Millwork Scope
              </p>
              <ul className="border-t border-[#151412]/8">
                {project.civilAndMillworkSpecs.map((spec, i) => (
                  <li
                    key={spec}
                    className="flex gap-4 border-b border-[#151412]/8 py-4 text-sm text-[#151412]"
                  >
                    <span className="tabular-nums pt-0.5 text-xs font-semibold text-[#8A6838]">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-5 lg:col-span-5">
              <p className="text-xs font-medium tracking-[0.18em] text-[#8A6838]">
                Bespoke Residence Material Palette
              </p>
              <div className="grid grid-cols-3 gap-2">
                {project.swatches.map((sw) => (
                  <div key={sw.name} className="border border-[#151412]/10 bg-white">
                    <div
                      aria-hidden="true"
                      style={{ background: sw.swatchStyle }}
                      className="h-14 border-b border-[#151412]/8"
                    />
                    <div className="p-2.5">
                      <p className="text-[11px] leading-tight font-semibold text-[#151412]">
                        {sw.name}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="border border-[#151412]/10 bg-white">
                {project.materialsPalette.map((m) => (
                  <div
                    key={m.material}
                    className="border-b border-[#151412]/8 p-4 last:border-b-0"
                  >
                    <p className="text-sm font-semibold text-[#151412]">{m.material}</p>
                    <p className="mt-0.5 text-xs text-[#4D4942]">{m.specification}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-16 border-t border-[#151412]/10 pt-12">
            <div className="mb-6 flex items-baseline justify-between">
              <p className="text-xs font-medium tracking-[0.18em] text-[#8A6838]">
                Photographic Plates
              </p>
              <p className="text-xs text-[#4D4942]">Select any frame to inspect fullscreen</p>
            </div>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-12">
              {project.gallery.map((plate, pIdx) => (
                <figure key={plate.space} className="flex flex-col gap-3">
                  <ArchImage
                    src={plate.url}
                    alt={`${project.title} — ${plate.space}`}
                    aspectClass="aspect-[4/3]"
                    onExpand={() => onOpenLightbox(project, pIdx)}
                  />
                  <figcaption className="text-xs">
                    <span className="block font-semibold text-[#151412]">{plate.space}</span>
                    <span className="text-[#4D4942]">{plate.caption}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>

          <div className="mt-16 border-t border-[#151412]/10 pt-10">
            <p className="text-xs text-[#4D4942]">Next Architectural Monograph</p>
            <button
              type="button"
              onClick={() => onNavigate('case-studies', nextProject.slug)}
              className="font-serif-display mt-1.5 inline-flex items-center gap-3 text-[clamp(1.5rem,2.6vw,2rem)] text-[#151412] transition-colors hover:text-[#8A6838]"
            >
              <span>
                {nextProject.id}. {nextProject.title}
              </span>
              <ArrowRight className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      <QuietCommissionStrip
        headline="Inquire Regarding a Residential or Commercial Commission"
        onOpenConsultation={onOpenConsultation}
      />
    </>
  );
}
