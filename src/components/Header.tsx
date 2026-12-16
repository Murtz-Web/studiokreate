import { Menu, X } from 'lucide-react';
import { STUDIO_DATA } from '../data/studioData';

export type PageKey = 'home' | 'works' | 'case-studies' | 'process' | 'studio';

interface HeaderProps {
  currentPage: PageKey;
  onNavigate: (page: PageKey, slug?: string, zone?: string) => void;
  onOpenConsultation: (context?: string) => void;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
  hideMobileBar: boolean;
}

const NAV_ITEMS: { key: PageKey; label: string }[] = [
  { key: 'works', label: 'Works' },
  { key: 'case-studies', label: 'Case Studies' },
  { key: 'process', label: 'Process' },
  { key: 'studio', label: 'Studio' },
];

const MOBILE_ITEMS: { key: PageKey; label: string; idx: string }[] = [
  { key: 'home', label: 'Home', idx: '00' },
  { key: 'works', label: 'Selected Works', idx: '01' },
  { key: 'case-studies', label: 'Case Studies', idx: '02' },
  { key: 'process', label: 'Design Process', idx: '03' },
  { key: 'studio', label: 'Studio & @studio_kreate', idx: '04' },
];

export function Header({
  currentPage,
  onNavigate,
  onOpenConsultation,
  mobileMenuOpen,
  setMobileMenuOpen,
  hideMobileBar,
}: HeaderProps) {
  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#151412]/10 bg-[#F8F7F4]/95 backdrop-blur-md">
        <div className="mx-auto flex h-[52px] w-full max-w-[1320px] items-center justify-between gap-8 px-4 sm:px-6 md:h-[74px] lg:px-10">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="font-serif-display shrink-0 whitespace-nowrap text-left text-base font-medium tracking-[0.22em] text-[#151412] transition-colors duration-200 hover:text-[#8A6838] md:text-[1.1875rem]"
          >
            {STUDIO_DATA.name}
          </button>

          <nav
            className="hidden items-center gap-9 md:flex"
            aria-label="Primary studio navigation"
          >
            {NAV_ITEMS.map((item) => {
              const active = currentPage === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => onNavigate(item.key)}
                  aria-current={active ? 'page' : undefined}
                  className={`nav-underline shrink-0 whitespace-nowrap py-1 text-[0.8125rem] font-medium tracking-[0.03em] transition-colors duration-200 ${
                    active
                      ? 'is-active text-[#151412]'
                      : 'text-[#4D4942] hover:text-[#151412]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center">
            <button
              type="button"
              onClick={() => onOpenConsultation()}
              className="hidden shrink-0 whitespace-nowrap bg-[#151412] px-5 py-2.5 text-xs font-medium tracking-[0.05em] text-[#F8F7F4] transition-colors duration-200 hover:bg-[#8A6838] md:inline-flex"
            >
              Book Consultation
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileMenuOpen}
              className="flex min-h-[44px] min-w-[44px] items-center justify-end text-[#151412] md:hidden"
            >
              <Menu className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Over Drawer */}
      <div
        className={`fixed inset-0 z-50 transition-opacity duration-300 ${
          mobileMenuOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
        aria-hidden={!mobileMenuOpen}
      >
        <div
          onClick={() => setMobileMenuOpen(false)}
          className="absolute inset-0 bg-[#151412]/45 backdrop-blur-xs"
        />
        <aside
          aria-label="Mobile navigation drawer"
          className={`absolute top-0 right-0 flex h-full w-[86%] max-w-[360px] flex-col justify-between border-l border-[#151412]/10 bg-[#F8F7F4] p-6 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div>
            <div className="flex items-center justify-between border-b border-[#151412]/10 pb-4">
              <span className="font-serif-display text-base font-medium tracking-[0.22em] text-[#151412]">
                {STUDIO_DATA.name}
              </span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation menu"
                className="flex min-h-[44px] min-w-[44px] items-center justify-end text-[#151412]"
              >
                <X className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>

            <nav className="mt-6 flex flex-col" aria-label="Mobile navigation">
              {MOBILE_ITEMS.map((item) => {
                const active = currentPage === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onNavigate(item.key);
                    }}
                    className={`flex min-h-[52px] items-center justify-between border-b border-[#151412]/8 py-3 text-left transition-colors duration-200 ${
                      active ? 'text-[#8A6838]' : 'text-[#151412] hover:text-[#8A6838]'
                    }`}
                  >
                    <span className="font-serif-display text-xl tracking-[0.04em]">
                      {item.label}
                    </span>
                    <span className="tabular-nums text-xs text-[#4D4942]">{item.idx}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="flex flex-col gap-4 border-t border-[#151412]/10 pt-5">
            <div className="flex flex-col gap-1 text-xs text-[#4D4942]">
              <span className="font-semibold text-[#151412]">
                {STUDIO_DATA.principalName} · Mumbai
              </span>
              <span>{STUDIO_DATA.instagramHandle} · {STUDIO_DATA.email}</span>
            </div>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenConsultation();
              }}
              className="flex min-h-[48px] w-full items-center justify-center bg-[#151412] px-6 text-xs font-medium tracking-[0.04em] text-[#F8F7F4] transition-colors hover:bg-[#8A6838]"
            >
              Book a Private Consultation
            </button>
          </div>
        </aside>
      </div>

      {/* Slim Mobile Bottom Consultation Bar (<= 52px, respects 15% sticky cap) */}
      <div
        className={`fixed inset-x-0 bottom-0 z-30 border-t border-[#151412]/10 bg-[#F8F7F4]/96 backdrop-blur-md transition-transform duration-300 md:hidden ${
          hideMobileBar ? 'translate-y-full' : 'translate-y-0'
        }`}
      >
        <div className="flex h-[52px] items-center justify-between gap-3 px-4">
          <div className="min-w-0">
            <p className="truncate text-xs font-semibold text-[#151412]">
              Studio Kreate · Sejal Shah
            </p>
            <p className="truncate text-[11px] text-[#4D4942]">
              Mumbai residential &amp; commercial interiors
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenConsultation()}
            className="inline-flex min-h-[40px] shrink-0 items-center whitespace-nowrap bg-[#151412] px-4 text-xs font-medium text-[#F8F7F4] transition-colors hover:bg-[#8A6838]"
          >
            Book Consultation
          </button>
        </div>
      </div>
    </>
  );
}
