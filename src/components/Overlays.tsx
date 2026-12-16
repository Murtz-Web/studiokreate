import { useEffect, useState } from 'react';
import { ArrowRight, Check, ChevronLeft, ChevronRight, Copy, X } from 'lucide-react';
import { STUDIO_DATA, type StudioProject } from '../data/studioData';

export interface ScopeState {
  propertyType: string;
  carpetArea: string;
  neighborhood: string;
}

interface ConsultationDrawerProps {
  open: boolean;
  context: string;
  scope: ScopeState;
  onUpdateScope: (next: ScopeState) => void;
  onClose: () => void;
}

export function buildWhatsAppUrl(scope: ScopeState, context?: string) {
  let msg = `Hi ${STUDIO_DATA.displayName} (${STUDIO_DATA.principalName}), I would like to book a consultation. Type: ${scope.propertyType}, Area: ${scope.carpetArea}, Location: ${scope.neighborhood}, Mumbai.`;
  if (context) {
    msg += ` Reference: ${context}.`;
  }
  return `https://wa.me/${STUDIO_DATA.whatsappNumber}?text=${encodeURIComponent(msg)}`;
}

export function ConsultationDrawer({
  open,
  context,
  scope,
  onUpdateScope,
  onClose,
}: ConsultationDrawerProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const briefText = `Project Brief for ${STUDIO_DATA.displayName} (${STUDIO_DATA.principalName}): ${scope.propertyType} · ${scope.carpetArea} · ${scope.neighborhood}, Mumbai${
    context ? ` · Reference: ${context}` : ''
  }`;

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(briefText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Ignore clipboard permission issues
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Book a Private Consultation"
      aria-hidden={!open}
      className={`fixed inset-0 z-60 flex items-end justify-center transition-opacity duration-300 sm:items-center sm:p-6 ${
        open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
      }`}
    >
      <div
        onClick={onClose}
        className="absolute inset-0 bg-[#151412]/55 backdrop-blur-xs"
      />
      <div
        className={`relative z-10 max-h-[90vh] w-full max-w-[600px] overflow-y-auto border-t border-[#151412]/10 bg-[#F8F7F4] p-6 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] sm:border sm:p-10 ${
          open ? 'translate-y-0' : 'translate-y-7'
        }`}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#151412]/10 pb-5">
          <div className="flex flex-col gap-1.5">
            <p className="text-[11px] font-medium tracking-[0.18em] text-[#8A6838]">
              {STUDIO_DATA.displayName} · {STUDIO_DATA.principalName}
            </p>
            <h2 className="text-2xl leading-tight text-[#151412]">
              Book a Private Consultation
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close consultation drawer"
            className="flex min-h-[44px] min-w-[44px] items-center justify-end text-[#4D4942] hover:text-[#151412]"
          >
            <X className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>

        {context && (
          <div className="mt-4 border-b border-[#151412]/8 pb-3.5 text-xs text-[#4D4942]">
            Reference Project:{' '}
            <strong className="font-semibold text-[#151412]">{context}</strong>
          </div>
        )}

        <div className="mt-6 flex flex-col gap-5">
          <div className="flex flex-col gap-2.5">
            <span className="text-xs font-medium tracking-[0.08em] text-[#4D4942]">
              01. Space Typology
            </span>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {STUDIO_DATA.scopeOptions.propertyTypes.map((opt) => {
                const selected = scope.propertyType === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => onUpdateScope({ ...scope, propertyType: opt })}
                    className={`min-h-[46px] border px-3.5 py-2.5 text-left text-[13px] transition-all duration-200 ${
                      selected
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

          <div className="flex flex-col gap-2.5">
            <span className="text-xs font-medium tracking-[0.08em] text-[#4D4942]">
              02. Approximate Area
            </span>
            <div className="tabular-nums grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {STUDIO_DATA.scopeOptions.carpetAreas.map((opt) => {
                const selected = scope.carpetArea === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => onUpdateScope({ ...scope, carpetArea: opt })}
                    className={`min-h-[46px] border px-3.5 py-2.5 text-left text-[13px] transition-all duration-200 ${
                      selected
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

          <div className="flex flex-col gap-2.5">
            <span className="text-xs font-medium tracking-[0.08em] text-[#4D4942]">
              03. Mumbai Neighborhood
            </span>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
              {STUDIO_DATA.scopeOptions.neighborhoods.map((opt) => {
                const selected = scope.neighborhood === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => onUpdateScope({ ...scope, neighborhood: opt })}
                    className={`min-h-[44px] border px-2 py-2 text-center text-xs transition-all duration-200 ${
                      selected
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
        </div>

        <div className="mt-7 flex flex-col gap-3 border-t border-[#151412]/10 pt-5">
          <a
            href={`mailto:${STUDIO_DATA.email}?subject=${encodeURIComponent(
              `Project Inquiry — ${scope.neighborhood} (${scope.carpetArea})`
            )}&body=${encodeURIComponent(briefText)}`}
            onClick={onClose}
            className="flex min-h-[52px] w-full items-center justify-center gap-3 bg-[#151412] px-6 text-sm font-medium tracking-[0.04em] text-[#F8F7F4] transition-colors duration-200 hover:bg-[#8A6838]"
          >
            <span>Send Studio Inquiry via Email</span>
            <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          </a>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <button
              type="button"
              onClick={handleCopyBrief}
              className="flex min-h-[44px] items-center justify-center gap-2 border border-[#151412]/15 bg-white px-4 text-xs font-medium text-[#151412] transition-colors hover:border-[#8A6838] hover:text-[#8A6838]"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#8A6838]" aria-hidden="true" />
                  <span>Brief Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy Scope Summary</span>
                </>
              )}
            </button>

            <a
              href={STUDIO_DATA.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[44px] items-center justify-center gap-2 border border-[#151412]/15 bg-white px-4 text-xs font-medium text-[#151412] transition-colors hover:border-[#8A6838] hover:text-[#8A6838]"
            >
              <span>Message {STUDIO_DATA.instagramHandle}</span>
            </a>
          </div>

          <p className="text-center text-xs text-[#4D4942]">
            {STUDIO_DATA.email} · {STUDIO_DATA.studioHours}
          </p>
        </div>
      </div>
    </div>
  );
}

interface LightboxModalProps {
  lightbox: { project: StudioProject; index: number } | null;
  onStep: (delta: number) => void;
  onClose: () => void;
}

export function LightboxModal({ lightbox, onStep, onClose }: LightboxModalProps) {
  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight') onStep(1);
      else if (e.key === 'ArrowLeft') onStep(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightbox, onStep, onClose]);

  const item = lightbox ? lightbox.project.gallery[lightbox.index] : null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Architectural Photograph Viewer"
      aria-hidden={!lightbox}
      className={`fixed inset-0 z-70 flex flex-col justify-between bg-[#0C0C0E]/96 p-5 text-[#F4F1EA] backdrop-blur-md transition-opacity duration-250 sm:p-8 ${
        lightbox ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
      }`}
    >
      {lightbox && item && (
        <>
          <div className="flex items-center justify-between border-b border-[#DCD7C9]/14 pb-4">
            <div className="min-w-0">
              <p className="font-serif-display text-xl text-[#F4F1EA]">
                {lightbox.project.title}
              </p>
              <p className="tabular-nums mt-0.5 text-xs text-[#A5A096]">
                {item.space} · {String(lightbox.index + 1).padStart(2, '0')} /{' '}
                {String(lightbox.project.gallery.length).padStart(2, '0')}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close gallery"
              className="flex min-h-[46px] min-w-[46px] items-center justify-center border border-[#DCD7C9]/24 bg-[#0C0C0E]/85 text-[#F4F1EA] transition-colors hover:border-[#C7AA73] hover:text-[#C7AA73]"
            >
              <X className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>

          <div className="relative my-6 flex flex-1 items-center justify-center overflow-hidden">
            <img
              src={item.url}
              alt={`${lightbox.project.title} — ${item.space}`}
              referrerPolicy="no-referrer"
              className="max-h-[72vh] max-w-full border border-[#DCD7C9]/14 object-contain"
            />
            {lightbox.project.gallery.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => onStep(-1)}
                  aria-label="Previous photograph"
                  className="absolute left-2 flex min-h-[46px] min-w-[46px] items-center justify-center border border-[#DCD7C9]/24 bg-[#0C0C0E]/85 text-[#F4F1EA] transition-colors hover:border-[#C7AA73] hover:text-[#C7AA73]"
                >
                  <ChevronLeft className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onStep(1)}
                  aria-label="Next photograph"
                  className="absolute right-2 flex min-h-[46px] min-w-[46px] items-center justify-center border border-[#DCD7C9]/24 bg-[#0C0C0E]/85 text-[#F4F1EA] transition-colors hover:border-[#C7AA73] hover:text-[#C7AA73]"
                >
                  <ChevronRight className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                </button>
              </>
            )}
          </div>

          <div className="mx-auto max-w-[680px] text-center">
            <p className="text-sm text-[#F4F1EA]/85">{item.caption}</p>
          </div>
        </>
      )}
    </div>
  );
}
