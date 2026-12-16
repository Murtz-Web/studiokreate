import { useEffect, useRef } from 'react';
import { ArrowRight, ArrowUpRight, Instagram } from 'lucide-react';
import { STUDIO_DATA, type StudioProject } from '../data/studioData';
import { ArchImage } from './ArchImage';
import type { PageKey } from './Header';
import type { ScopeState } from './Overlays';

interface HomeViewProps {
  scope: ScopeState;
  onUpdateScope: (next: ScopeState) => void;
  onNavigate: (page: PageKey, slug?: string, zone?: string) => void;
  onOpenConsultation: (context?: string) => void;
  onOpenLightbox: (project: StudioProject, index?: number) => void;
  onFunnelVisibilityChange: (visible: boolean) => void;
}

export function HomeView({
  scope,
  onUpdateScope,
  onNavigate,
  onOpenConsultation,
  onOpenLightbox,
  onFunnelVisibilityChange,
}: HomeViewProps) {
  const funnelRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = funnelRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => onFunnelVisibilityChange(entry.isIntersecting));
      },
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => {
      obs.disconnect();
      onFunnelVisibilityChange(false);
    };
  }, [onFunnelVisibilityChange]);

  const [p1, p2, p3] = STUDIO_DATA.projects;

  const briefBody = `Hello Ar. Sejal Shah & Studio Kreate team, I would like to book a consultation. Typology: ${scope.propertyType} · Area: ${scope.carpetArea} · Location: ${scope.neighborhood}, Mumbai.`;

  return (
    <>
      {/* 1. FULL-BLEED CINEMATIC HERO */}
      <section
        aria-label="Featured Mumbai Residence by Studio Kreate"
        className="relative flex min-h-[78vh] w-full items-end overflow-hidden bg-[#151412] lg:min-h-[88vh]"
      >
        <img
          src={p1.imageUrl}
          alt={`${p1.title} in ${p1.location} — Studio Kreate by Ar. Sejal Shah`}
          referrerPolicy="no-referrer"
          loading="eager"
          decoding="sync"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#121110]/88 via-[#121110]/38 to-[#121110]/18"
        />
        <div className="relative z-10 w-full pt-28 pb-12 sm:pb-16 lg:pb-20">
          <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-10">
            <div className="flex max-w-[780px] flex-col gap-5">
              <p className="text-xs font-medium tracking-[0.2em] text-[#E6D6B8]">
                {STUDIO_DATA.hero.substatement}
              </p>
              <h1 className="font-serif-display text-[clamp(2.15rem,4.4vw,3.85rem)] leading-[1.12] tracking-[0.04em] text-[#F8F7F4]">
                {STUDIO_DATA.hero.statement}
              </h1>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => onOpenConsultation()}
                  className="inline-flex min-h-[52px] items-center justify-center gap-3 whitespace-nowrap bg-[#F8F7F4] px-8 py-3.5 text-sm font-semibold tracking-[0.05em] text-[#151412] transition-colors duration-200 hover:bg-[#C7AA73]"
                >
                  <span>{STUDIO_DATA.hero.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                </button>
                <a
                  href={STUDIO_DATA.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[52px] items-center gap-2.5 whitespace-nowrap border border-[#F8F7F4]/35 bg-[#151412]/40 px-6 py-3.5 text-xs font-medium tracking-[0.06em] text-[#F8F7F4] backdrop-blur-xs transition-colors duration-200 hover:border-[#C7AA73] hover:text-[#E6D6B8]"
                >
                  <Instagram className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                  <span>{STUDIO_DATA.instagramHandle}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SELECTED COMMISSIONS (3 ARCHITECTURAL PLATES) */}
      <section className="py-18 sm:py-26" aria-labelledby="selected-works-heading">
        <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col gap-4 pb-12 sm:flex-row sm:items-end sm:justify-between sm:pb-16">
            <div className="flex flex-col gap-2">
              <p className="text-xs font-medium tracking-[0.18em] text-[#8A6838]">
                Selected Commissions · Mumbai
              </p>
              <h2
                id="selected-works-heading"
                className="font-serif-display text-[clamp(1.75rem,3.2vw,2.5rem)] leading-[1.15] text-[#151412]"
              >
                Built Residences by Ar. Sejal Shah
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('works')}
              className="arch-link w-fit text-[#151412] hover:text-[#8A6838]"
            >
              <span>View All Works</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>

          <div className="flex flex-col gap-16 sm:gap-24">
            {/* Full-Width Plate 01 */}
            <article>
              <button
                type="button"
                onClick={() => onNavigate('case-studies', p1.slug)}
                aria-label={`Open case study for ${p1.title}`}
                className="block w-full text-left"
              >
                <ArchImage
                  src={p1.imageUrl}
                  alt={`${p1.title} — ${p1.location}`}
                  aspectClass="aspect-[16/9]"
                  onExpand={() => onOpenLightbox(p1, 0)}
                />
              </button>
              <div className="flex flex-col gap-1.5 pt-4 sm:flex-row sm:items-baseline sm:justify-between">
                <div className="flex items-baseline gap-3">
                  <span className="tabular-nums text-xs font-medium tracking-[0.14em] text-[#8A6838]">
                    {p1.id}
                  </span>
                  <h3 className="font-serif-display text-[1.35rem] text-[#151412] transition-colors hover:text-[#8A6838] sm:text-2xl">
                    <button
                      type="button"
                      onClick={() => onNavigate('case-studies', p1.slug)}
                      className="text-left"
                    >
                      {p1.title}
                    </button>
                  </h3>
                </div>
                <p className="tabular-nums text-xs text-[#4D4942]">
                  {p1.location} · {p1.area} · {p1.featuredIn}
                </p>
              </div>
            </article>

            {/* Asymmetric Duo: Plate 02 & Plate 03 */}
            <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12">
              <article className="lg:col-span-5">
                <button
                  type="button"
                  onClick={() => onNavigate('case-studies', p2.slug)}
                  aria-label={`Open case study for ${p2.title}`}
                  className="block w-full text-left"
                >
                  <ArchImage
                    src={p2.imageUrl}
                    alt={`${p2.title} — ${p2.location}`}
                    aspectClass="aspect-[4/3]"
                    onExpand={() => onOpenLightbox(p2, 0)}
                  />
                </button>
                <div className="flex flex-col gap-1.5 pt-4 sm:flex-row sm:items-baseline sm:justify-between">
                  <div className="flex items-baseline gap-3">
                    <span className="tabular-nums text-xs font-medium tracking-[0.14em] text-[#8A6838]">
                      {p2.id}
                    </span>
                    <h3 className="font-serif-display text-[1.35rem] text-[#151412] transition-colors hover:text-[#8A6838] sm:text-2xl">
                      <button
                        type="button"
                        onClick={() => onNavigate('case-studies', p2.slug)}
                        className="text-left"
                      >
                        {p2.title}
                      </button>
                    </h3>
                  </div>
                  <p className="tabular-nums text-xs text-[#4D4942]">
                    {p2.location} · {p2.area}
                  </p>
                </div>
              </article>

              <article className="lg:col-span-7 lg:pt-14">
                <button
                  type="button"
                  onClick={() => onNavigate('case-studies', p3.slug)}
                  aria-label={`Open case study for ${p3.title}`}
                  className="block w-full text-left"
                >
                  <ArchImage
                    src={p3.imageUrl}
                    alt={`${p3.title} — ${p3.location}`}
                    aspectClass="aspect-[16/10]"
                    onExpand={() => onOpenLightbox(p3, 0)}
                  />
                </button>
                <div className="flex flex-col gap-1.5 pt-4 sm:flex-row sm:items-baseline sm:justify-between">
                  <div className="flex items-baseline gap-3">
                    <span className="tabular-nums text-xs font-medium tracking-[0.14em] text-[#8A6838]">
                      {p3.id}
                    </span>
                    <h3 className="font-serif-display text-[1.35rem] text-[#151412] transition-colors hover:text-[#8A6838] sm:text-2xl">
                      <button
                        type="button"
                        onClick={() => onNavigate('case-studies', p3.slug)}
                        className="text-left"
                      >
                        {p3.title}
                      </button>
                    </h3>
                  </div>
                  <p className="tabular-nums text-xs text-[#4D4942]">
                    {p3.location} · {p3.area}
                  </p>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FROM @STUDIO_KREATE INSTAGRAM ARCHIVE & PRESS RECOGNITION */}
      <section
        className="border-t border-[#151412]/10 bg-[#F1EFEA]/65 py-18 sm:py-24"
        aria-labelledby="instagram-archive-heading"
      >
        <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col gap-4 pb-12 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex max-w-[680px] flex-col gap-2.5">
              <p className="text-xs font-medium tracking-[0.18em] text-[#8A6838]">
                Visual Journal · {STUDIO_DATA.instagramHandle}
              </p>
              <h2
                id="instagram-archive-heading"
                className="font-serif-display text-[clamp(1.75rem,3.2vw,2.5rem)] leading-[1.15] text-[#151412]"
              >
                From Our Instagram &amp; Press Features
              </h2>
              <p className="text-[15px] leading-[1.7] text-[#4D4942]">
                Curated architectural frames, material moodboards, and tactile corners shared on{' '}
                <a
                  href={STUDIO_DATA.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#151412] underline decoration-[#8A6838]/60 underline-offset-4 hover:text-[#8A6838]"
                >
                  {STUDIO_DATA.instagramHandle}
                </a>{' '}
                and featured across ELLE DECOR India, Luxebook, and Dress Your Home.
              </p>
            </div>
            <a
              href={STUDIO_DATA.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="arch-link w-fit text-[#151412] hover:text-[#8A6838]"
            >
              <Instagram className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
              <span>Follow {STUDIO_DATA.instagramHandle}</span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            </a>
          </div>

          {/* 6-Frame Curated Instagram Grid */}
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {STUDIO_DATA.instagramDispatches.map((post) => {
              const linked =
                STUDIO_DATA.projects.find((p) => p.slug === post.linkedProjectSlug) || p1;
              return (
                <article
                  key={post.id}
                  className="flex flex-col justify-between border border-[#151412]/10 bg-[#F8F7F4] p-4"
                >
                  <div>
                    <button
                      type="button"
                      onClick={() => onNavigate('case-studies', linked.slug)}
                      className="block w-full text-left"
                      aria-label={`View monograph for ${post.projectTitle}`}
                    >
                      <ArchImage
                        src={post.imageUrl}
                        alt={`${post.projectTitle} — ${post.location} (${post.handle})`}
                        aspectClass="aspect-[4/3]"
                        onExpand={() => onOpenLightbox(linked, 0)}
                      />
                    </button>

                    <div className="mt-4 flex flex-col gap-2">
                      <p className="text-xs text-[#4D4942]">
                        <span className="font-semibold text-[#8A6838]">{post.category}</span>
                        <span aria-hidden="true"> · </span>
                        <span>{post.location}</span>
                      </p>
                      <h3 className="font-serif-display text-lg leading-snug text-[#151412]">
                        <button
                          type="button"
                          onClick={() => onNavigate('case-studies', linked.slug)}
                          className="text-left transition-colors hover:text-[#8A6838]"
                        >
                          {post.projectTitle}
                        </button>
                      </h3>
                      <p className="text-[13px] leading-[1.65] text-[#4D4942]">{post.caption}</p>
                    </div>
                  </div>

                  <div className="mt-4 border-t border-[#151412]/8 pt-3 text-[11px] text-[#4D4942]">
                    <p className="font-medium text-[#151412]">{post.materialsNote}</p>
                    {post.pressCredit && <p className="mt-0.5">{post.pressCredit}</p>}
                  </div>
                </article>
              );
            })}
          </div>

          {/* Editorial Press Mentions Strip */}
          <div className="mt-12 grid grid-cols-1 gap-px border border-[#151412]/10 bg-[#151412]/10 md:grid-cols-3">
            {STUDIO_DATA.pressMentions.map((press) => (
              <div key={press.publication} className="bg-[#F8F7F4] p-6">
                <p className="tabular-nums text-xs font-medium tracking-[0.14em] text-[#8A6838]">
                  {press.publication} · {press.year}
                </p>
                <p className="font-serif-display mt-2 text-lg leading-snug text-[#151412]">
                  “{press.headline}”
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#4D4942]">{press.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CLIENT ENDORSEMENT */}
      <section className="border-t border-[#151412]/10 bg-[#F8F7F4] py-18 sm:py-24">
        <div className="mx-auto max-w-[900px] px-4 text-center sm:px-6 lg:px-10">
          <p className="text-xs font-medium tracking-[0.18em] text-[#8A6838]">
            Juhu · Bandra West · BKC · South Mumbai
          </p>
          <blockquote className="font-serif-display mt-7 text-[clamp(1.25rem,2.2vw,1.75rem)] leading-[1.58] tracking-[0.02em] text-[#151412]">
            “{STUDIO_DATA.clientTestimonial.quote}”
          </blockquote>
          <div className="mt-8 flex flex-col gap-1">
            <p className="text-sm font-semibold text-[#151412]">
              {STUDIO_DATA.clientTestimonial.clientName}
            </p>
            <p className="tabular-nums text-xs text-[#4D4942]">
              {STUDIO_DATA.clientTestimonial.residence} ·{' '}
              {STUDIO_DATA.clientTestimonial.scopeSummary}
            </p>
          </div>
          <div className="mt-8">
            <button
              type="button"
              onClick={() => onNavigate('studio')}
              className="arch-link text-[#8A6838] hover:text-[#70532B]"
            >
              <span>About Ar. Sejal Shah &amp; Studio Kreate</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* 5. CALM 3-CHOICE CONSULTATION FUNNEL */}
      <section
        ref={funnelRef}
        id="scope-builder"
        aria-labelledby="consultation-heading"
        className="border-t border-[#151412]/10 bg-[#F1EFEA] py-18 sm:py-24"
      >
        <div className="mx-auto w-full max-w-[1100px] px-4 sm:px-6 lg:px-10">
          <div className="mb-10 flex max-w-[660px] flex-col gap-2.5">
            <p className="text-xs font-medium tracking-[0.18em] text-[#8A6838]">
              Private Commission Desk
            </p>
            <h2
              id="consultation-heading"
              className="font-serif-display text-[clamp(1.75rem,3.2vw,2.5rem)] leading-[1.15] text-[#151412]"
            >
              Begin a Quiet Conversation
            </h2>
            <p className="text-[15px] leading-[1.7] text-[#4D4942]">
              Select three essentials below to prepare your project brief for{' '}
              {STUDIO_DATA.principalName} and the Studio Kreate team.
            </p>
          </div>

          <div className="flex flex-col gap-7 border border-[#151412]/10 bg-[#F8F7F4] p-6 sm:p-10 lg:p-12">
            <div className="grid grid-cols-1 gap-3 lg:grid-cols-12 lg:items-center">
              <span className="text-xs font-medium tracking-[0.08em] text-[#4D4942] lg:col-span-4">
                01 · Space Typology
              </span>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 lg:col-span-8">
                {STUDIO_DATA.scopeOptions.propertyTypes.map((opt) => {
                  const sel = scope.propertyType === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      aria-pressed={sel}
                      onClick={() => onUpdateScope({ ...scope, propertyType: opt })}
                      className={`min-h-[46px] border px-3.5 py-2.5 text-left text-[13px] transition-all duration-200 ${
                        sel
                          ? 'border-[#8A6838] bg-white font-semibold text-[#151412]'
                          : 'border-[#151412]/10 text-[#4D4942] hover:border-[#151412]/25 hover:text-[#151412]'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 border-t border-[#151412]/8 pt-7 lg:grid-cols-12 lg:items-center">
              <span className="text-xs font-medium tracking-[0.08em] text-[#4D4942] lg:col-span-4">
                02 · Approximate Scale
              </span>
              <div className="tabular-nums grid grid-cols-1 gap-2.5 sm:grid-cols-3 lg:col-span-8">
                {STUDIO_DATA.scopeOptions.carpetAreas.map((opt) => {
                  const sel = scope.carpetArea === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      aria-pressed={sel}
                      onClick={() => onUpdateScope({ ...scope, carpetArea: opt })}
                      className={`min-h-[46px] border px-3.5 py-2.5 text-left text-[13px] transition-all duration-200 ${
                        sel
                          ? 'border-[#8A6838] bg-white font-semibold text-[#151412]'
                          : 'border-[#151412]/10 text-[#4D4942] hover:border-[#151412]/25 hover:text-[#151412]'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 border-t border-[#151412]/8 pt-7 lg:grid-cols-12 lg:items-center">
              <span className="text-xs font-medium tracking-[0.08em] text-[#4D4942] lg:col-span-4">
                03 · Mumbai Neighborhood
              </span>
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5 lg:col-span-8">
                {STUDIO_DATA.scopeOptions.neighborhoods.map((opt) => {
                  const sel = scope.neighborhood === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      aria-pressed={sel}
                      onClick={() => onUpdateScope({ ...scope, neighborhood: opt })}
                      className={`min-h-[44px] border px-2 py-2 text-center text-xs transition-all duration-200 ${
                        sel
                          ? 'border-[#8A6838] bg-white font-semibold text-[#151412]'
                          : 'border-[#151412]/10 text-[#4D4942] hover:border-[#151412]/25 hover:text-[#151412]'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col items-center justify-between gap-4 border-t border-[#151412]/10 pt-8 sm:flex-row">
              <p className="text-xs text-[#4D4942]">
                {STUDIO_DATA.displayName} · Bespoke Residential &amp; Commercial Architecture
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenConsultation()}
                  className="inline-flex min-h-[52px] items-center justify-center gap-3 whitespace-nowrap bg-[#151412] px-8 text-sm font-medium tracking-[0.04em] text-[#F8F7F4] transition-colors duration-200 hover:bg-[#8A6838]"
                >
                  <span>Prepare Studio Brief</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                </button>
                <a
                  href={`mailto:${STUDIO_DATA.email}?subject=${encodeURIComponent(
                    `Studio Kreate Inquiry — ${scope.neighborhood} (${scope.carpetArea})`
                  )}&body=${encodeURIComponent(briefBody)}`}
                  className="inline-flex min-h-[52px] items-center justify-center whitespace-nowrap border border-[#151412]/20 bg-white px-6 text-xs font-medium tracking-[0.04em] text-[#151412] transition-colors hover:border-[#8A6838] hover:text-[#8A6838]"
                >
                  Email Studio
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
