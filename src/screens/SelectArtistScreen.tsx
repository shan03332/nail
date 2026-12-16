import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { ARTISTS, ArtistId, ScreenRoute } from '../data/studioData';
import { MobileHeader } from '../components/MobileHeader';
import { ResilientImage } from '../components/ResilientImage';

interface SelectArtistScreenProps {
  onBack: () => void;
  onSelectArtist: (artistId: ArtistId) => void;
  onNavigate: (route: ScreenRoute) => void;
}

type StyleFilter = 'all' | 'minimal' | 'syrup' | 'cateye';

const STYLE_CHIPS: { key: StyleFilter; label: string }[] = [
  { key: 'all', label: '全部風格 (3)' },
  { key: 'minimal', label: '奶油極簡' },
  { key: 'syrup', label: '日系透感' },
  { key: 'cateye', label: '復古貓眼' },
];

export function SelectArtistScreen({ onBack, onSelectArtist }: SelectArtistScreenProps) {
  const [selectedStyle, setSelectedStyle] = useState<StyleFilter>('all');

  const filteredArtists = ARTISTS.filter(
    (artist) => selectedStyle === 'all' || artist.styleKey === selectedStyle
  );

  return (
    <div className="min-h-screen bg-light-surface text-light-on-surface flex flex-col max-w-md md:max-w-5xl mx-auto pb-gutter-xl">
      <MobileHeader title="選擇美甲師" backLabel="返回服務目錄" onBack={onBack} />

      <main className="flex-1 px-page-margin md:px-6 pt-gutter-xl md:pt-10 flex flex-col gap-gutter-lg">
        {/* Section Heading */}
        <section className="flex flex-col gap-gutter-xs">
          <h2 className="font-headline text-display-lg-mobile md:text-display-lg text-light-on-surface">
            駐店美甲師
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            三位不同風格的專屬美甲師，點選即可查看完整作品集
          </p>
        </section>

        {/* Style Filter Chips */}
        <section aria-label="美甲師風格篩選">
          <div className="flex items-center gap-gutter-sm overflow-x-auto no-scrollbar">
            {STYLE_CHIPS.map((chip) => {
              const isSelected = selectedStyle === chip.key;
              return (
                <button
                  key={chip.key}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedStyle(chip.key)}
                  className={`shrink-0 inline-flex items-center rounded-full px-gutter-lg py-gutter-sm font-label text-label-sm whitespace-nowrap transition-colors duration-150 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary ${
                    isSelected
                      ? 'bg-light-primary text-light-on-primary'
                      : 'bg-light-surface-container-low border border-light-outline-variant text-light-on-surface-variant hover:bg-light-surface-container'
                  }`}
                >
                  <span>{chip.label}</span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Artist Cards List (1-col mobile, 3-col desktop when showing all) */}
        <section
          aria-label="美甲師列表"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg"
        >
          {filteredArtists.map((artist) => (
            <article
              key={artist.id}
              onClick={() => onSelectArtist(artist.id)}
              className="cursor-pointer rounded-xl bg-light-surface-container-low border border-light-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-md transition-colors duration-150 hover:bg-light-surface-container/70"
            >
              <div className="flex flex-col gap-gutter-md">
                <div className="flex items-center justify-between gap-gutter-md">
                  <div className="flex items-center gap-gutter-md min-w-0">
                    <div
                      role="img"
                      aria-label={`${artist.name} 頭像`}
                      className="w-14 h-14 rounded-full overflow-hidden border border-light-outline-variant bg-light-surface-variant shrink-0"
                    >
                      <ResilientImage src={artist.avatar} alt={artist.name} />
                    </div>

                    <div className="flex flex-col gap-gutter-xs min-w-0">
                      <div className="flex items-center gap-gutter-sm flex-wrap">
                        <h3 className="font-title text-title-md text-light-on-surface">
                          {artist.name}
                        </h3>
                        <span
                          className={`inline-flex items-center rounded-full px-gutter-sm py-gutter-xs font-label text-label-sm ${
                            artist.isPrimaryTag
                              ? 'bg-light-secondary-container text-light-on-secondary-container'
                              : 'bg-light-surface-variant text-light-on-surface-variant'
                          }`}
                        >
                          {artist.styleTag}
                        </span>
                      </div>
                      <p className="font-body text-body-md text-light-on-surface-variant tabular-nums">
                        {artist.experience} · {artist.rating} ★ ({artist.reviewCount})
                      </p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-gutter-sm">
                  <div className="col-span-2 flex flex-col justify-between gap-gutter-sm">
                    <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                      {artist.shortBio}
                    </p>
                    <span className="font-mono text-mono-sm text-light-primary tabular-nums">
                      {artist.nextSlot} 可約
                    </span>
                  </div>
                  <div className="aspect-[4/3] rounded-md overflow-hidden border border-light-outline-variant bg-light-surface-variant">
                    <ResilientImage
                      src={artist.featuredImage}
                      alt={`${artist.name} 代表作品`}
                    />
                  </div>
                </div>
              </div>

              <footer className="flex items-center justify-between pt-gutter-md border-t border-light-outline-variant">
                <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                  {artist.startingPrice}
                </span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectArtist(artist.id);
                  }}
                  className="inline-flex items-center gap-gutter-xs rounded-full bg-light-primary text-light-on-primary px-gutter-lg py-gutter-sm font-label text-label-sm whitespace-nowrap transition-colors duration-150 ease-out hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
                >
                  <span>查看作品集</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </footer>
            </article>
          ))}
        </section>
      </main>
    </div>
  );
}
