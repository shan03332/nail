import { useState } from 'react';
import { Info } from 'lucide-react';
import { PRICE_CATEGORIES, PriceItem } from '../data/studioData';
import { MobileHeader } from '../components/MobileHeader';

interface PriceListScreenProps {
  onBack: () => void;
  onBookWithService: (service?: PriceItem) => void;
}

type GroupFilter = 'all' | 'gel' | 'repair' | 'care';

const PRICE_CHIPS: { key: GroupFilter; label: string }[] = [
  { key: 'all', label: '全部項目' },
  { key: 'gel', label: '凝膠造型' },
  { key: 'repair', label: '延甲與補甲' },
  { key: 'care', label: '保養與卸甲' },
];

export function PriceListScreen({ onBack, onBookWithService }: PriceListScreenProps) {
  const [selectedGroup, setSelectedGroup] = useState<GroupFilter>('all');
  const [selectedItem, setSelectedItem] = useState<PriceItem | null>(null);

  const visibleCategories = PRICE_CATEGORIES.filter(
    (cat) => selectedGroup === 'all' || cat.key === selectedGroup
  );

  return (
    <div className="min-h-screen bg-light-surface text-light-on-surface flex flex-col max-w-md md:max-w-5xl mx-auto pb-28 md:pb-12">
      <MobileHeader title="服務價目表" backLabel="返回服務目錄" onBack={onBack} />

      <main className="flex-1 px-page-margin md:px-6 pt-gutter-xl md:pt-10 flex flex-col gap-gutter-xl">
        {/* Page Intro */}
        <section className="flex flex-col gap-gutter-xs">
          <h2 className="font-headline text-display-lg-mobile md:text-display-lg text-light-on-surface">
            透明價目一覽
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty max-w-2xl">
            凝膠造型皆含基礎甘皮修護與單指微建構，提供無壓力的純粹美甲體驗
          </p>
        </section>

        {/* Category Filter Chips */}
        <section aria-label="價目分類篩選">
          <div className="flex items-center gap-gutter-sm overflow-x-auto no-scrollbar">
            {PRICE_CHIPS.map((chip) => {
              const isSelected = selectedGroup === chip.key;
              return (
                <button
                  key={chip.key}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedGroup(chip.key)}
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

        {/* Price Sections (1-col mobile, 2-col desktop when showing all) */}
        <div
          className={`grid grid-cols-1 ${
            selectedGroup === 'all' ? 'md:grid-cols-2' : 'md:grid-cols-1 max-w-2xl'
          } gap-gutter-xl items-start`}
        >
          {visibleCategories.map((category) => (
            <section key={category.key} className="flex flex-col gap-gutter-md">
              <div className="flex items-baseline justify-between">
                <h3 className="font-headline text-headline-md text-light-on-surface">
                  {category.title}
                </h3>
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  {category.subtitle}
                </span>
              </div>

              <div className="rounded-xl bg-light-surface-container-low border border-light-outline-variant divide-y divide-light-outline-variant overflow-hidden">
                {category.items.map((item) => {
                  const isPicked = selectedItem?.id === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedItem(isPicked ? null : item)}
                      className={`w-full text-left p-gutter-lg flex items-start justify-between gap-gutter-md transition-colors duration-150 ${
                        isPicked
                          ? 'bg-light-secondary-container/45'
                          : 'hover:bg-light-surface-container/70'
                      }`}
                    >
                      <div className="flex flex-col gap-gutter-xs">
                        <div className="flex items-center gap-gutter-sm flex-wrap">
                          <span className="font-title text-title-md text-light-on-surface">
                            {item.name}
                          </span>
                          {item.badge && (
                            <span className="inline-flex items-center rounded-full bg-light-secondary-container text-light-on-secondary-container px-gutter-sm py-gutter-xs font-label text-label-sm">
                              {item.badge}
                            </span>
                          )}
                          {isPicked && (
                            <span className="font-label text-label-sm text-light-primary">
                              · 已選擇
                            </span>
                          )}
                        </div>
                        <p className="font-body text-body-md text-light-on-surface-variant">
                          {item.description}
                        </p>
                      </div>
                      <span className="font-mono text-mono-sm text-light-primary tabular-nums shrink-0">
                        {item.price}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>
          ))}

          {/* Studio Notice + Desktop CTA */}
          <div className="flex flex-col gap-4">
            <section className="rounded-xl bg-light-surface-variant border border-light-outline-variant p-gutter-lg flex items-start gap-gutter-md">
              <Info className="w-4 h-4 text-light-primary shrink-0 mt-0.5" aria-hidden="true" />
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                所有凝膠項目皆享 7 日內非人為因素脫落免費補甲保固；自由設計款式歡迎於預約時提前傳圖報價。
              </p>
            </section>

            <div className="hidden md:flex items-center justify-between gap-4 rounded-xl bg-light-surface-container-low border border-light-outline-variant p-5">
              <div className="flex flex-col">
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  {selectedItem ? `已選擇：${selectedItem.name}` : '挑選喜愛風格與時段'}
                </span>
                <span className="font-mono text-mono-sm text-light-on-surface tabular-nums">
                  {selectedItem ? selectedItem.price : 'NT$ 650 起'}
                </span>
              </div>
              <button
                type="button"
                onClick={() => onBookWithService(selectedItem || undefined)}
                className="inline-flex items-center justify-center rounded-full bg-light-primary text-light-on-primary px-6 py-3 font-label text-label-lg whitespace-nowrap transition-colors duration-150 hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
              >
                {selectedItem ? '前往預約此時段' : '選擇美甲師預約'}
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Mobile Sticky Bottom CTA */}
      <footer className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-light-surface-container-low border-t border-light-outline-variant max-w-md mx-auto">
        <div className="px-page-margin py-gutter-md flex items-center justify-between gap-gutter-md">
          <div className="flex flex-col">
            <span className="font-label text-label-sm text-light-on-surface-variant">
              {selectedItem ? `已選 · ${selectedItem.name}` : '挑選喜愛風格與時段'}
            </span>
            <span className="font-mono text-mono-sm text-light-on-surface tabular-nums">
              {selectedItem ? selectedItem.price : 'NT$ 650 起'}
            </span>
          </div>
          <button
            type="button"
            onClick={() => onBookWithService(selectedItem || undefined)}
            className="inline-flex items-center justify-center rounded-full bg-light-primary text-light-on-primary px-gutter-xl py-gutter-md font-label text-label-lg whitespace-nowrap transition-colors duration-150 ease-out hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
          >
            {selectedItem ? '預約此項目' : '選擇美甲師預約'}
          </button>
        </div>
      </footer>
    </div>
  );
}
