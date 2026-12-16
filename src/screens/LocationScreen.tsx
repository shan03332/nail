import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { STUDIO_INFO } from '../data/studioData';
import { MobileHeader } from '../components/MobileHeader';

interface LocationScreenProps {
  onBack: () => void;
  onGoToSchedule: () => void;
}

export function LocationScreen({ onBack, onGoToSchedule }: LocationScreenProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(STUDIO_INFO.addressFull).catch(() => {});
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="min-h-screen bg-light-surface text-light-on-surface flex flex-col max-w-md md:max-w-5xl mx-auto pb-28 md:pb-12">
      <MobileHeader title="店面地址與地圖" backLabel="返回服務目錄" onBack={onBack} />

      <main className="flex-1 px-page-margin md:px-6 pt-gutter-xl md:pt-10 flex flex-col gap-gutter-xl">
        {/* Page Intro */}
        <section className="flex flex-col gap-gutter-xs">
          <h2 className="font-headline text-display-lg-mobile md:text-display-lg text-light-on-surface">
            周邊平面示意圖
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            位於台北東區靜巷二樓，捷運忠孝敦化站步行約 4 分鐘即可抵達
          </p>
        </section>

        {/* Desktop 2-col split: Map Left, Info Right */}
        <div className="flex flex-col md:grid md:grid-cols-12 md:gap-8 items-start gap-gutter-xl">
          {/* Minimalist Creamy Neighborhood Floor / Street Map */}
          <section
            aria-label="店面周邊平面示意圖"
            className="w-full md:col-span-7 rounded-xl bg-light-surface-container-low border border-light-outline-variant p-gutter-md flex flex-col gap-gutter-md"
          >
            <div className="rounded-md overflow-hidden border border-light-outline-variant bg-light-surface">
              <svg
                viewBox="0 0 350 280"
                className="w-full h-auto block"
                role="img"
                aria-label="Sence Nail 台北市大安區敦化南路一段161巷18號2F 周邊街道平面圖"
              >
                <rect width="350" height="280" fill="#FDF9F3" />

                {/* City Blocks */}
                <rect x="82" y="16" width="118" height="92" rx="10" fill="#F1EDE7" stroke="#D3C4BB" strokeWidth="1" />
                <rect x="216" y="16" width="118" height="92" rx="10" fill="#F1EDE7" stroke="#D3C4BB" strokeWidth="1" />
                <rect x="82" y="138" width="118" height="72" rx="10" fill="#F1EDE7" stroke="#D3C4BB" strokeWidth="1" />
                <rect x="216" y="138" width="118" height="72" rx="10" fill="#F1EDE7" stroke="#D3C4BB" strokeWidth="1" />
                <rect x="14" y="16" width="38" height="194" rx="8" fill="#F7F3ED" stroke="#D3C4BB" strokeWidth="1" />

                {/* Main Roads */}
                <rect x="56" y="0" width="22" height="280" fill="#EBE8E2" />
                <line x1="67" y1="0" x2="67" y2="280" stroke="#D3C4BB" strokeWidth="1" strokeDasharray="4 4" />

                <rect x="0" y="216" width="350" height="26" fill="#EBE8E2" />
                <line x1="0" y1="229" x2="350" y2="229" stroke="#D3C4BB" strokeWidth="1" strokeDasharray="4 4" />

                {/* 敦化南路一段 161 巷 */}
                <rect x="78" y="114" width="272" height="18" fill="#FFFFFF" stroke="#D3C4BB" strokeWidth="1" />

                {/* Vertical Cross Alley */}
                <rect x="202" y="0" width="12" height="216" fill="#FFFFFF" stroke="#D3C4BB" strokeWidth="1" />

                {/* Street Labels */}
                <text
                  x="67"
                  y="128"
                  textAnchor="middle"
                  fill="#4F453E"
                  fontSize="9"
                  fontFamily="Lato, Noto Sans TC, sans-serif"
                  fontWeight="700"
                  transform="rotate(-90 67 128)"
                >
                  敦化南路一段
                </text>
                <text
                  x="214"
                  y="233"
                  textAnchor="middle"
                  fill="#4F453E"
                  fontSize="10"
                  fontFamily="Lato, Noto Sans TC, sans-serif"
                  fontWeight="700"
                >
                  忠孝東路四段
                </text>
                <text
                  x="268"
                  y="126"
                  textAnchor="middle"
                  fill="#715745"
                  fontSize="9"
                  fontFamily="Lato, Noto Sans TC, sans-serif"
                  fontWeight="700"
                >
                  161 巷
                </text>

                {/* Walking Route Path */}
                <path
                  d="M 46 250 L 67 250 L 67 123 L 154 123 L 154 102"
                  fill="none"
                  stroke="#715745"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeDasharray="5 4"
                />

                {/* Walking Time Tag */}
                <rect x="82" y="148" width="76" height="22" rx="11" fill="#FED8C3" />
                <text
                  x="120"
                  y="162"
                  textAnchor="middle"
                  fill="#795C4C"
                  fontSize="9.5"
                  fontFamily="Lato, Noto Sans TC, sans-serif"
                  fontWeight="700"
                >
                  步行約 4 分鐘
                </text>

                {/* MRT Station Marker */}
                <rect x="14" y="248" width="128" height="24" rx="12" fill="#FFFFFF" stroke="#81756D" strokeWidth="1" />
                <circle cx="27" cy="260" r="6" fill="#715745" />
                <text
                  x="27"
                  y="263"
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="8"
                  fontFamily="Lato, sans-serif"
                  fontWeight="700"
                >
                  M
                </text>
                <text
                  x="84"
                  y="263"
                  textAnchor="middle"
                  fill="#1C1C18"
                  fontSize="9.5"
                  fontFamily="Lato, Noto Sans TC, sans-serif"
                  fontWeight="700"
                >
                  忠孝敦化站 2 號出口
                </text>

                {/* Parking Lot Marker */}
                <rect x="224" y="176" width="96" height="24" rx="12" fill="#FFFFFF" stroke="#D3C4BB" strokeWidth="1" />
                <circle cx="237" cy="188" r="6" fill="#655B4D" />
                <text
                  x="237"
                  y="191"
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="8"
                  fontFamily="Lato, sans-serif"
                  fontWeight="700"
                >
                  P
                </text>
                <text
                  x="278"
                  y="191"
                  textAnchor="middle"
                  fill="#4F453E"
                  fontSize="9.5"
                  fontFamily="Lato, Noto Sans TC, sans-serif"
                  fontWeight="700"
                >
                  巷口收費停車場
                </text>

                {/* Sence Nail Destination Pin */}
                <circle cx="154" cy="94" r="22" fill="#FED8C3" opacity="0.65" />
                <circle cx="154" cy="94" r="12" fill="#715745" />
                <circle cx="154" cy="94" r="4" fill="#FFFFFF" />

                {/* Sence Nail Label Card */}
                <rect x="100" y="34" width="108" height="42" rx="10" fill="#715745" />
                <text
                  x="154"
                  y="52"
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="11.5"
                  fontFamily="Cormorant, serif"
                  fontStyle="italic"
                  fontWeight="600"
                >
                  Sence Nail
                </text>
                <text
                  x="154"
                  y="67"
                  textAnchor="middle"
                  fill="#FED8C3"
                  fontSize="9"
                  fontFamily="Lato, Noto Sans TC, sans-serif"
                  fontWeight="700"
                >
                  161 巷 18 號 2F
                </text>

                {/* North Compass */}
                <circle cx="318" cy="34" r="12" fill="#FFFFFF" stroke="#D3C4BB" strokeWidth="1" />
                <text
                  x="318"
                  y="37"
                  textAnchor="middle"
                  fill="#715745"
                  fontSize="9"
                  fontFamily="Lato, sans-serif"
                  fontWeight="700"
                >
                  N ↑
                </text>
              </svg>
            </div>

            {/* Map Legend */}
            <div className="flex items-center justify-between px-gutter-xs text-light-on-surface-variant">
              <span className="inline-flex items-center gap-gutter-xs font-label text-label-sm">
                <span className="w-2.5 h-2.5 rounded-full bg-light-primary" aria-hidden="true" />
                Sence Nail 工作室
              </span>
              <span className="inline-flex items-center gap-gutter-xs font-label text-label-sm">
                <span className="w-4 border-t-2 border-dashed border-light-primary" aria-hidden="true" />
                出口步行路線
              </span>
            </div>
          </section>

          {/* Address & Copy Card */}
          <div className="w-full md:col-span-5 flex flex-col gap-4">
            <section className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
              <div className="flex items-start justify-between gap-gutter-md">
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-light-on-surface-variant">
                    工作室地址
                  </span>
                  <p className="font-title text-title-md text-light-on-surface">
                    {STUDIO_INFO.addressFull}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="shrink-0 inline-flex items-center gap-gutter-xs rounded-full bg-light-surface-variant border border-light-outline-variant text-light-on-surface-variant px-gutter-md py-gutter-xs font-label text-label-sm whitespace-nowrap transition-colors duration-150 ease-out hover:bg-light-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
                >
                  {copied ? (
                    <Check className="w-3.5 h-3.5 text-light-primary" aria-hidden="true" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                  <span>{copied ? '已複製' : '複製'}</span>
                </button>
              </div>

              <div className="pt-gutter-md border-t border-light-outline-variant flex flex-col gap-gutter-sm">
                <div className="flex items-center justify-between gap-gutter-md">
                  <span className="font-body text-body-md text-light-on-surface-variant">大眾運輸</span>
                  <span className="font-body text-body-md text-light-on-surface text-right">
                    {STUDIO_INFO.transit}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-gutter-md">
                  <span className="font-body text-body-md text-light-on-surface-variant">營業時間</span>
                  <span className="font-mono text-mono-sm text-light-on-surface tabular-nums text-right">
                    {STUDIO_INFO.hoursFull}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-gutter-md">
                  <span className="font-body text-body-md text-light-on-surface-variant">聯絡電話</span>
                  <span className="font-mono text-mono-sm text-light-primary tabular-nums text-right">
                    {STUDIO_INFO.phone}
                  </span>
                </div>
              </div>
            </section>

            {/* Desktop CTA Card */}
            <div className="hidden md:flex flex-col gap-3 rounded-xl bg-light-surface-container-low border border-light-outline-variant p-5">
              <div className="flex items-center justify-between">
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  採全預約制 · 巷內 2 樓
                </span>
                <span className="font-mono text-mono-sm text-light-on-surface tabular-nums">
                  2027 / 1 月開放預約
                </span>
              </div>
              <button
                type="button"
                onClick={onGoToSchedule}
                className="w-full inline-flex items-center justify-center rounded-full bg-light-primary text-light-on-primary px-6 py-3 font-label text-label-lg transition-colors duration-150 hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
              >
                查看預約時刻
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
              採全預約制 · 巷內 2 樓
            </span>
            <span className="font-mono text-mono-sm text-light-on-surface tabular-nums">
              2027 / 1 月開放預約
            </span>
          </div>
          <button
            type="button"
            onClick={onGoToSchedule}
            className="inline-flex items-center justify-center rounded-full bg-light-primary text-light-on-primary px-gutter-xl py-gutter-md font-label text-label-lg whitespace-nowrap transition-colors duration-150 ease-out hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
          >
            查看預約時刻
          </button>
        </div>
      </footer>
    </div>
  );
}
