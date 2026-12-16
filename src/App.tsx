import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header, type PageKey } from './components/Header';
import { HomeView } from './components/HomeView';
import {
  ConsultationDrawer,
  LightboxModal,
  type ScopeState,
} from './components/Overlays';
import { ProcessView, StudioView } from './components/ProcessAndStudioViews';
import { CaseStudiesView, WorksView } from './components/WorksAndCasesViews';
import { STUDIO_DATA, type StudioProject } from './data/studioData';

const STORAGE_KEY = 'studio_kreate_scope_v1';

const DEFAULT_SCOPE: ScopeState = {
  propertyType: STUDIO_DATA.scopeOptions.propertyTypes[0],
  carpetArea: STUDIO_DATA.scopeOptions.carpetAreas[1],
  neighborhood: STUDIO_DATA.scopeOptions.neighborhoods[0],
};

function loadScope(): ScopeState {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SCOPE;
    return { ...DEFAULT_SCOPE, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_SCOPE;
  }
}

export default function App() {
  const [page, setPage] = useState<PageKey>('home');
  const [selectedSlug, setSelectedSlug] = useState<string | undefined>(undefined);
  const [worksZone, setWorksZone] = useState<string | undefined>(undefined);
  const [scope, setScope] = useState<ScopeState>(loadScope);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerContext, setDrawerContext] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [funnelVisible, setFunnelVisible] = useState(false);
  const [lightbox, setLightbox] = useState<{
    project: StudioProject;
    index: number;
  } | null>(null);

  const handleUpdateScope = useCallback((next: ScopeState) => {
    setScope(next);
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage restriction
    }
  }, []);

  const handleNavigate = useCallback(
    (nextPage: PageKey, slug?: string, zone?: string) => {
      setPage(nextPage);
      setSelectedSlug(slug);
      setWorksZone(zone);
      setMobileMenuOpen(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    []
  );

  const handleOpenConsultation = useCallback((context?: string) => {
    setDrawerContext(context || '');
    setMobileMenuOpen(false);
    setDrawerOpen(true);
  }, []);

  const handleOpenLightbox = useCallback((project: StudioProject, index = 0) => {
    setLightbox({ project, index });
  }, []);

  const handleStepLightbox = useCallback((delta: number) => {
    setLightbox((prev) => {
      if (!prev) return null;
      const len = prev.project.gallery.length;
      return {
        ...prev,
        index: (prev.index + delta + len) % len,
      };
    });
  }, []);

  useEffect(() => {
    const locked = drawerOpen || mobileMenuOpen || Boolean(lightbox);
    document.body.style.overflow = locked ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [drawerOpen, mobileMenuOpen, lightbox]);

  useEffect(() => {
    if (page === 'case-studies' && selectedSlug) {
      const p = STUDIO_DATA.projects.find((item) => item.slug === selectedSlug);
      if (p) {
        document.title = `${p.title}, ${p.zone} (${p.area}) | ${STUDIO_DATA.displayName} by ${STUDIO_DATA.principalName}`;
        return;
      }
    }
    document.title = `${STUDIO_DATA.displayName} by Sejal Shah — Interior Architecture & Design, Mumbai`;
  }, [page, selectedSlug]);

  return (
    <div className="flex min-h-screen flex-col bg-[#F8F7F4] text-[#151412]">
      <Header
        currentPage={page}
        onNavigate={handleNavigate}
        onOpenConsultation={handleOpenConsultation}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
        hideMobileBar={mobileMenuOpen || drawerOpen || funnelVisible}
      />

      <main className="flex-1">
        {page === 'home' && (
          <HomeView
            scope={scope}
            onUpdateScope={handleUpdateScope}
            onNavigate={handleNavigate}
            onOpenConsultation={handleOpenConsultation}
            onOpenLightbox={handleOpenLightbox}
            onFunnelVisibilityChange={setFunnelVisible}
          />
        )}

        {page === 'works' && (
          <WorksView
            key={worksZone || 'all'}
            initialZone={worksZone || 'All Zones'}
            onNavigate={handleNavigate}
            onOpenConsultation={handleOpenConsultation}
            onOpenLightbox={handleOpenLightbox}
          />
        )}

        {page === 'case-studies' && (
          <CaseStudiesView
            selectedSlug={selectedSlug}
            onNavigate={handleNavigate}
            onOpenConsultation={handleOpenConsultation}
            onOpenLightbox={handleOpenLightbox}
          />
        )}

        {page === 'process' && (
          <ProcessView onOpenConsultation={handleOpenConsultation} />
        )}

        {page === 'studio' && (
          <StudioView
            onNavigate={handleNavigate}
            onOpenConsultation={handleOpenConsultation}
            onOpenLightbox={handleOpenLightbox}
          />
        )}
      </main>

      <Footer onNavigate={handleNavigate} />

      <ConsultationDrawer
        open={drawerOpen}
        context={drawerContext}
        scope={scope}
        onUpdateScope={handleUpdateScope}
        onClose={() => setDrawerOpen(false)}
      />

      <LightboxModal
        lightbox={lightbox}
        onStep={handleStepLightbox}
        onClose={() => setLightbox(null)}
      />
    </div>
  );
}
