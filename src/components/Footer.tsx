import { ArrowUpRight } from 'lucide-react';
import { STUDIO_DATA } from '../data/studioData';
import type { PageKey } from './Header';

interface FooterProps {
  onNavigate: (page: PageKey, slug?: string, zone?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#151412]/10 bg-[#F8F7F4] pt-16 pb-24 md:pb-14">
      <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 pb-14 md:grid-cols-12">
          <div className="flex flex-col gap-3.5 md:col-span-5">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="font-serif-display w-fit text-left text-xl font-medium tracking-[0.22em] text-[#151412] transition-colors hover:text-[#8A6838]"
            >
              {STUDIO_DATA.name}
            </button>
            <p className="max-w-[360px] text-sm text-[#4D4942]">
              Mumbai interior architecture and design studio led by{' '}
              <span className="font-medium text-[#151412]">{STUDIO_DATA.principalName}</span>—crafting
              warm, texture-rich homes and workspaces.
            </p>
            <div className="tabular-nums flex flex-col gap-1 text-xs text-[#4D4942]">
              <span className="font-semibold text-[#151412]">{STUDIO_DATA.address}</span>
              <span>{STUDIO_DATA.studioHours}</span>
            </div>
          </div>

          <div className="md:col-span-2">
            <p className="mb-3 text-xs font-medium tracking-[0.14em] text-[#8A6838]">Practice</p>
            <ul className="flex flex-col gap-2.5 text-sm text-[#4D4942]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="hover:text-[#151412]"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('works')}
                  className="hover:text-[#151412]"
                >
                  Selected Works
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('case-studies')}
                  className="hover:text-[#151412]"
                >
                  Case Studies
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('process')}
                  className="hover:text-[#151412]"
                >
                  Design Process
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('studio')}
                  className="hover:text-[#151412]"
                >
                  Studio &amp; FAQs
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="mb-3 text-xs font-medium tracking-[0.14em] text-[#8A6838]">
              Mumbai Focus Zones
            </p>
            <ul className="flex flex-col gap-2.5 text-sm text-[#4D4942]">
              {STUDIO_DATA.mumbaiZones.map((z) => (
                <li key={z.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate('works', undefined, z.filterZone)}
                    className="text-left hover:text-[#151412]"
                  >
                    {z.zone}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="mb-3 text-xs font-medium tracking-[0.14em] text-[#8A6838]">Connect</p>
            <div className="flex flex-col gap-2.5 text-sm text-[#4D4942]">
              <a
                href={STUDIO_DATA.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="arch-link w-fit text-[#151412] hover:text-[#8A6838]"
              >
                <span>{STUDIO_DATA.instagramHandle}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${STUDIO_DATA.email}`}
                className="text-xs hover:text-[#151412]"
              >
                {STUDIO_DATA.email}
              </a>
              <a
                href={STUDIO_DATA.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs hover:text-[#151412]"
              >
                www.studiokreate.in
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-[#151412]/10 pt-6 text-xs text-[#4D4942] sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} {STUDIO_DATA.displayName} by {STUDIO_DATA.principalName}, Mumbai.
          </p>
          <p className="tabular-nums">Juhu · Bandra West · BKC · South Mumbai · Western Suburbs</p>
        </div>
      </div>
    </footer>
  );
}
