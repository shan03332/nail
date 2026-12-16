import { useState } from 'react';
import { Clock, Droplets, Heart, Sparkles, Star, X } from 'lucide-react';
import { ArtistProfile, PortfolioWork } from '../data/studioData';
import { MobileHeader } from '../components/MobileHeader';
import { ResilientImage } from '../components/ResilientImage';

interface ArtistPortfolioScreenProps {
  artist: ArtistProfile;
  isBookmarked: boolean;
  onToggleBookmark: (artistId: ArtistProfile['id']) => void;
  likedWorkIds: string[];
  onToggleLike: (workId: string) => void;
  onBack: () => void;
  onBookArtist: (artist: ArtistProfile, selectedWork?: PortfolioWork) => void;
}

export function ArtistPortfolioScreen({
  artist,
  isBookmarked,
  onToggleBookmark,
  likedWorkIds,
  onToggleLike,
  onBack,
  onBookArtist,
}: ArtistPortfolioScreenProps) {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [previewWork, setPreviewWork] = useState<PortfolioWork | null>(null);

  const visibleWorks = artist.works.filter(
    (work) => activeFilter === 'all' || work.category === activeFilter
  );

  const renderSpecialtyIcon = () => {
    if (artist.id === 'mina') {
      return <Droplets className="w-4 h-4 text-light-primary shrink-0" aria-hidden="true" />;
    }
    return <Sparkles className="w-4 h-4 text-light-primary shrink-0" aria-hidden="true" />;
  };

  return (
    <div className="min-h-screen bg-light-surface text-light-on-surface flex flex-col max-w-md md:max-w-5xl mx-auto pb-28 md:pb-12">
      <MobileHeader
        title="美甲師作品集"
        backLabel="返回選擇美甲師"
        onBack={onBack}
        showBookmark
        isBookmarked={isBookmarked}
        onToggleBookmark={() => onToggleBookmark(artist.id)}
      />

      <main className="flex-1 flex flex-col md:grid md:grid-cols-12 md:gap-8 md:px-6 md:pt-10">
        {/* Artist Profile Hero (Left column on desktop) */}
        <section className="px-page-margin md:px-0 pt-gutter-xl md:pt-0 pb-gutter-lg md:col-span-4 flex flex-col gap-gutter-lg">
          <div className="flex items-center gap-gutter-lg">
            <div
              role="img"
              aria-label={`${artist.name} 美甲師頭像`}
              className="w-20 h-20 rounded-full overflow-hidden border border-light-outline-variant bg-light-surface-variant shrink-0"
            >
              <ResilientImage src={artist.avatar} alt={`${artist.name} 美甲師`} />
            </div>

            <div className="flex flex-col gap-gutter-xs min-w-0">
              <div className="flex items-center gap-gutter-sm flex-wrap">
                <h2 className="font-headline text-display-lg-mobile text-light-on-surface">
                  {artist.name}
                </h2>
                <span className="inline-flex items-center rounded-full bg-light-secondary-container text-light-on-secondary-container px-gutter-md py-gutter-xs font-label text-label-sm">
                  {artist.experience}
                </span>
              </div>

              <p className="font-body text-body-md text-light-on-surface-variant">
                {artist.roleLocation}
              </p>

              <div className="flex items-center gap-gutter-md font-label text-label-sm text-light-on-surface-variant tabular-nums">
                <span className="inline-flex items-center gap-gutter-xs">
                  <Star
                    className="w-3.5 h-3.5 text-light-primary"
                    fill="currentColor"
                    aria-hidden="true"
                  />
                  <span>
                    {artist.rating} ({artist.reviewCount} 則評價)
                  </span>
                </span>
                <span className="text-light-outline-variant" aria-hidden="true">
                  |
                </span>
                <span>作品 {artist.worksCount} 款</span>
              </div>
            </div>
          </div>

          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            {artist.bio}
          </p>

          {/* Studio Quick Info Strip */}
          <div className="grid grid-cols-2 gap-gutter-md">
            <div className="rounded-md bg-light-surface-container-low border border-light-outline-variant p-gutter-md flex items-center gap-gutter-sm">
              <Clock className="w-4 h-4 text-light-primary shrink-0" aria-hidden="true" />
              <div className="flex flex-col min-w-0">
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  最快可約時段
                </span>
                <span className="font-mono text-mono-sm text-light-on-surface tabular-nums">
                  {artist.nextSlot}
                </span>
              </div>
            </div>

            <div className="rounded-md bg-light-surface-container-low border border-light-outline-variant p-gutter-md flex items-center gap-gutter-sm">
              {renderSpecialtyIcon()}
              <div className="flex flex-col min-w-0">
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  招牌擅長項目
                </span>
                <span className="font-label text-label-sm text-light-on-surface truncate">
                  {artist.signatureLabel}
                </span>
              </div>
            </div>
          </div>

          {/* Desktop Booking Card */}
          <div className="hidden md:flex flex-col gap-3 rounded-xl bg-light-surface-container-low border border-light-outline-variant p-5 mt-2">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-sm text-light-on-surface-variant">
                {artist.footerSummary}
              </span>
              <span className="font-mono text-mono-sm text-light-on-surface tabular-nums">
                {artist.startingPrice}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onBookArtist(artist)}
                className="flex-1 inline-flex items-center justify-center rounded-full bg-light-primary text-light-on-primary px-5 py-3 font-label text-label-lg transition-colors duration-150 hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
              >
                預約 {artist.name}
              </button>
              <button
                type="button"
                onClick={() => onToggleBookmark(artist.id)}
                aria-pressed={isBookmarked}
                aria-label={isBookmarked ? '取消收藏美甲師' : '收藏美甲師'}
                className="inline-flex items-center justify-center rounded-full bg-light-surface border border-light-outline-variant px-4 py-3 font-label text-label-sm text-light-on-surface hover:bg-light-surface-container transition-colors"
              >
                {isBookmarked ? '已收藏' : '收藏'}
              </button>
            </div>
          </div>
        </section>

        {/* Right column on desktop: Filters + Portfolio Grid */}
        <div className="md:col-span-8 flex flex-col">
          {/* Filter Chips */}
          <section aria-label="作品風格篩選" className="px-page-margin md:px-0 pb-gutter-lg">
            <div className="flex items-center gap-gutter-sm overflow-x-auto no-scrollbar">
              {artist.filterTabs.map((tab) => {
                const isSelected = activeFilter === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setActiveFilter(tab.key)}
                    className={`shrink-0 inline-flex items-center rounded-full px-gutter-lg py-gutter-sm font-label text-label-sm whitespace-nowrap transition-colors duration-150 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary ${
                      isSelected
                        ? 'bg-light-primary text-light-on-primary'
                        : 'bg-light-surface-container-low border border-light-outline-variant text-light-on-surface-variant hover:bg-light-surface-container'
                    }`}
                  >
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* 2-Column Portfolio Grid (3-col on lg desktop) */}
          <section aria-label="作品集列表" className="px-page-margin md:px-0">
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-gutter-md items-stretch">
              {visibleWorks.map((work) => {
                const isLiked = likedWorkIds.includes(work.id);
                return (
                  <article
                    key={work.id}
                    onClick={() => setPreviewWork(work)}
                    className="cursor-pointer h-full flex flex-col rounded-md bg-light-surface-container-low border border-light-outline-variant overflow-hidden transition-colors duration-150 hover:bg-light-surface-container/70"
                  >
                    <div className="relative w-full aspect-[3/4] bg-light-surface-variant overflow-hidden">
                      <ResilientImage
                        src={work.image}
                        alt={work.alt}
                        fallbackLabel={work.title}
                      />
                      <button
                        type="button"
                        aria-label={`收藏${work.title}`}
                        aria-pressed={isLiked}
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleLike(work.id);
                        }}
                        className={`absolute top-2 right-2 w-8 h-8 rounded-full bg-light-surface/90 flex items-center justify-center border border-light-outline-variant transition-colors ${
                          isLiked ? 'text-light-primary' : 'text-light-on-surface'
                        }`}
                      >
                        <Heart
                          className="w-4 h-4"
                          fill={isLiked ? 'currentColor' : 'none'}
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                    <div className="p-gutter-md flex flex-col gap-gutter-xs flex-1 justify-between">
                      <header>
                        <h3 className="font-title text-title-md text-light-on-surface">
                          {work.title}
                        </h3>
                        <p className="font-body text-body-md text-light-on-surface-variant">
                          {work.subtitle}
                        </p>
                      </header>
                      <span className="font-mono text-mono-sm text-light-primary tabular-nums">
                        {work.price}
                      </span>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        </div>
      </main>

      {/* Mobile Sticky Bottom Booking Bar */}
      <footer className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-light-surface-container-low border-t border-light-outline-variant max-w-md mx-auto">
        <div className="px-page-margin py-gutter-md flex items-center justify-between gap-gutter-md">
          <div className="flex flex-col">
            <span className="font-label text-label-sm text-light-on-surface-variant">
              {artist.footerSummary}
            </span>
            <span className="font-mono text-mono-sm text-light-on-surface tabular-nums">
              {artist.startingPrice.replace(/^(單色|暈染|貓眼)\s*/, '')}
            </span>
          </div>
          <button
            type="button"
            onClick={() => onBookArtist(artist)}
            className="inline-flex items-center justify-center rounded-full bg-light-primary text-light-on-primary px-gutter-xl py-gutter-md font-label text-label-lg whitespace-nowrap transition-colors duration-150 ease-out hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
          >
            預約 {artist.name}
          </button>
        </div>
      </footer>

      {/* Work Detail Preview Modal */}
      {previewWork && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={previewWork.title}
          onClick={() => setPreviewWork(null)}
          className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-end md:items-center justify-center p-0 md:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-t-3xl md:rounded-2xl bg-light-surface border border-light-outline-variant overflow-hidden shadow-lg"
          >
            <div className="relative aspect-[4/3] bg-light-surface-variant">
              <ResilientImage src={previewWork.image} alt={previewWork.alt} />
              <button
                type="button"
                aria-label="關閉作品預覽"
                onClick={() => setPreviewWork(null)}
                className="absolute top-3 right-3 w-10 h-10 rounded-full bg-light-surface/90 border border-light-outline-variant text-light-on-surface flex items-center justify-center hover:bg-light-surface"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            <div className="p-5 flex flex-col gap-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-label text-label-sm text-light-on-surface-variant">
                    {artist.name} · {previewWork.categoryLabel}
                  </span>
                  <h3 className="font-headline text-2xl font-semibold text-light-on-surface mt-0.5">
                    {previewWork.title}
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant mt-1">
                    {previewWork.subtitle} · 含基礎甘皮修護與建構
                  </p>
                </div>
                <span className="font-mono text-base font-medium text-light-primary tabular-nums shrink-0">
                  {previewWork.price}
                </span>
              </div>

              <div className="flex items-center gap-3 pt-2 border-t border-light-outline-variant">
                <button
                  type="button"
                  onClick={() => onToggleLike(previewWork.id)}
                  className="inline-flex items-center justify-center gap-1.5 rounded-full bg-light-surface-container-low border border-light-outline-variant px-4 py-2.5 font-label text-label-sm text-light-on-surface hover:bg-light-surface-container transition-colors"
                >
                  <Heart
                    className={`w-4 h-4 ${
                      likedWorkIds.includes(previewWork.id) ? 'text-light-primary' : ''
                    }`}
                    fill={likedWorkIds.includes(previewWork.id) ? 'currentColor' : 'none'}
                    aria-hidden="true"
                  />
                  <span>{likedWorkIds.includes(previewWork.id) ? '已收藏' : '收藏款式'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    const chosen = previewWork;
                    setPreviewWork(null);
                    onBookArtist(artist, chosen);
                  }}
                  className="flex-1 inline-flex items-center justify-center rounded-full bg-light-primary text-light-on-primary px-5 py-2.5 font-label text-label-lg hover:bg-light-primary-container transition-colors"
                >
                  以此款式預約時段
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
