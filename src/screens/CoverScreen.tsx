import { ArrowRight } from 'lucide-react';
import { COVER_HERO_IMAGE, STUDIO_INFO } from '../data/studioData';
import { ResilientImage } from '../components/ResilientImage';

interface CoverScreenProps {
  onEnter: () => void;
  onDirectBook: () => void;
}

export function CoverScreen({ onEnter, onDirectBook }: CoverScreenProps) {
  return (
    <div className="relative min-h-screen bg-light-surface text-light-on-surface flex flex-col justify-between max-w-md md:max-w-5xl mx-auto px-page-margin md:px-10 py-gutter-xl md:py-10 overflow-hidden">
      {/* Soft Organic Background Shapes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 -right-14 w-64 h-64 md:w-96 md:h-96 bg-light-surface-container-low organic-blob-soft opacity-90"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-24 -left-16 w-56 h-56 md:w-80 md:h-80 bg-light-surface-variant organic-pebble opacity-60"
      />

      {/* Airy Top Header */}
      <header className="relative z-10 flex items-center justify-between pt-gutter-sm">
        <span className="font-label text-label-sm text-light-on-surface-variant tracking-widest uppercase">
          {STUDIO_INFO.established}
        </span>
        <span className="inline-flex items-center rounded-full bg-light-secondary-container text-light-on-secondary-container px-gutter-md py-gutter-xs font-label text-label-sm whitespace-nowrap shrink-0">
          全預約制
        </span>
      </header>

      {/* Free-Flowing Organic Hero (1-col mobile, 2-col editorial split on desktop) */}
      <main className="relative z-10 my-auto py-gutter-lg md:grid md:grid-cols-12 md:items-center md:gap-12">
        {/* Organic Pebble Hero Visual */}
        <div className="relative flex justify-center md:col-span-6 md:order-2">
          <div className="relative">
            <div className="w-72 md:w-96 aspect-[4/5] organic-pebble overflow-hidden bg-light-surface-variant">
              <ResilientImage
                src={COVER_HERO_IMAGE}
                alt="Sence Nail 奶油簡約美甲工作室視覺"
                fallbackLabel="Sence Nail · Creamy Minimal"
              />
            </div>

            {/* Floating Soft Accent */}
            <div className="absolute -bottom-3 right-3 rounded-full bg-light-surface-container-lowest border border-light-outline-variant px-gutter-lg py-gutter-sm flex items-center gap-gutter-xs">
              <span className="w-2 h-2 rounded-full bg-light-primary" aria-hidden="true" />
              <span className="font-label text-label-sm text-light-on-surface whitespace-nowrap">
                Creamy Minimal
              </span>
            </div>
          </div>
        </div>

        {/* Relaxed Editorial Title & Subtitle */}
        <div className="flex flex-col items-start gap-gutter-sm md:gap-5 pt-8 md:pt-0 pl-gutter-xs md:pl-0 md:col-span-6 md:order-1">
          <h1 className="font-headline italic text-display-lg-mobile md:text-5xl md:leading-[1.15] text-light-on-surface tracking-wide">
            {STUDIO_INFO.brand}
          </h1>

          <p className="font-body text-body-md md:text-base md:leading-relaxed text-light-on-surface-variant text-pretty max-w-xs md:max-w-md">
            {STUDIO_INFO.subtitle}
          </p>

          {/* Desktop Quick Actions */}
          <div className="hidden md:flex items-center gap-4 pt-4">
            <button
              type="button"
              onClick={onEnter}
              className="inline-flex items-center justify-between gap-6 rounded-full bg-light-primary text-light-on-primary pl-6 pr-2 py-2 font-label text-label-lg transition-colors duration-150 ease-out hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary whitespace-nowrap"
            >
              <span>進入 Sence Nail</span>
              <span
                className="w-10 h-10 rounded-full bg-light-surface text-light-primary inline-flex items-center justify-center"
                aria-hidden="true"
              >
                <ArrowRight className="w-4 h-4" />
              </span>
            </button>

            <button
              type="button"
              onClick={onDirectBook}
              className="inline-flex items-center justify-center rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-on-surface px-6 py-3 font-label text-label-lg transition-colors duration-150 ease-out hover:bg-light-surface-container whitespace-nowrap"
            >
              2027 / 1 月預約時刻
            </button>
          </div>
        </div>
      </main>

      {/* Smooth Floating Pill CTA (mobile bottom + desktop subtle footer) */}
      <footer className="relative z-10 flex flex-col md:flex-row items-center md:justify-between gap-gutter-md pb-gutter-sm">
        <button
          type="button"
          onClick={onEnter}
          className="md:hidden w-full inline-flex items-center justify-between rounded-full bg-light-primary text-light-on-primary pl-gutter-xl pr-gutter-sm py-gutter-sm font-label text-label-lg transition-colors duration-150 ease-out hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
        >
          <span>進入 Sence Nail</span>
          <span
            className="w-10 h-10 rounded-full bg-light-surface text-light-primary inline-flex items-center justify-center"
            aria-hidden="true"
          >
            <ArrowRight className="w-4 h-4" />
          </span>
        </button>

        <p className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
          {STUDIO_INFO.hours}
        </p>

        <p className="hidden md:block font-label text-label-sm text-light-on-surface-variant">
          {STUDIO_INFO.addressFull}
        </p>
      </footer>
    </div>
  );
}
