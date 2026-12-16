import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Camera,
  Clock,
  Images,
  MapPin,
  MessageCircle,
  ReceiptText,
  CalendarCheck2,
} from 'lucide-react';
import { ScreenRoute, STUDIO_INFO } from '../data/studioData';

interface DirectoryScreenProps {
  onNavigate: (route: ScreenRoute) => void;
  bookingCount: number;
  onOpenBookings: () => void;
}

export function DirectoryScreen({
  onNavigate,
  bookingCount,
  onOpenBookings,
}: DirectoryScreenProps) {
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleCopyChannel = (channel: string, handle: string) => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(handle).catch(() => {});
    }
    setToastMessage(`已複製 ${channel} ${handle}`);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === `已複製 ${channel} ${handle}` ? null : prev));
    }, 1800);
  };

  return (
    <div className="relative min-h-screen md:min-h-[calc(100vh-69px)] bg-light-surface text-light-on-surface flex flex-col max-w-md md:max-w-5xl mx-auto overflow-hidden">
      {/* Subtle Organic Background Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -right-16 w-64 h-64 bg-light-surface-container-low organic-blob-soft opacity-90"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-12 -left-20 w-56 h-56 bg-light-surface-variant organic-blob-soft opacity-50"
      />

      {/* Contextual Mobile Header */}
      <header className="md:hidden relative z-10 px-page-margin pt-gutter-xl pb-gutter-md flex items-center justify-between">
        <button
          type="button"
          onClick={() => onNavigate('cover')}
          aria-label="返回品牌封面"
          className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-on-surface transition-colors duration-150 ease-out hover:bg-light-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
        </button>

        <span className="font-headline italic text-headline-md text-light-on-surface tracking-wide">
          {STUDIO_INFO.brand}
        </span>

        <span className="inline-flex items-center rounded-full bg-light-secondary-container text-light-on-secondary-container px-gutter-md py-gutter-xs font-label text-label-sm">
          全預約制
        </span>
      </header>

      {/* Main Directory Content */}
      <main className="relative z-10 flex-1 px-page-margin md:px-6 pt-gutter-lg md:pt-10 pb-gutter-xl flex flex-col gap-gutter-xl">
        {/* Page Intro */}
        <section className="flex items-end justify-between gap-4">
          <div className="flex flex-col gap-gutter-xs">
            <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-light-on-surface">
              服務目錄
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              選擇想了解的項目，為自己預約一段柔和的指尖時光
            </p>
          </div>

          {bookingCount > 0 && (
            <button
              type="button"
              onClick={onOpenBookings}
              className="md:hidden shrink-0 inline-flex items-center gap-1.5 rounded-full bg-light-surface-container-low border border-light-outline-variant px-3 py-1.5 font-label text-label-sm text-light-primary tabular-nums hover:bg-light-surface-container transition-colors"
            >
              <CalendarCheck2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>我的預約 ({bookingCount})</span>
            </button>
          )}
        </section>

        {/* 4 Directory Menu Cards (1-col mobile, 2x2 grid desktop) */}
        <section aria-label="Sence Nail 服務項目目錄" className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md md:gap-4">
          {/* 1. 美甲師作品集 */}
          <button
            type="button"
            onClick={() => onNavigate('artists')}
            className="group text-left rounded-xl bg-light-surface-container-low border border-light-outline-variant p-gutter-lg flex items-center justify-between gap-gutter-md transition-colors duration-150 ease-out hover:bg-light-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
          >
            <div className="flex items-center gap-gutter-lg min-w-0">
              <div className="w-12 h-12 rounded-full bg-light-surface-variant border border-light-outline-variant flex items-center justify-center shrink-0 text-light-primary">
                <Images className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="flex flex-col gap-gutter-xs min-w-0">
                <div className="flex items-center gap-gutter-sm flex-wrap">
                  <h2 className="font-title text-title-md text-light-on-surface">美甲師作品集</h2>
                  <span className="inline-flex items-center rounded-full bg-light-secondary-container text-light-on-secondary-container px-gutter-sm py-gutter-xs font-label text-label-sm">
                    42 款作品
                  </span>
                </div>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Claire Lin · 奶油單色、微法式與極簡暈染
                </p>
              </div>
            </div>
            <span
              className="w-9 h-9 rounded-full bg-light-surface border border-light-outline-variant text-light-primary inline-flex items-center justify-center shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
              aria-hidden="true"
            >
              <ArrowRight className="w-4 h-4" />
            </span>
          </button>

          {/* 2. 價目表 */}
          <button
            type="button"
            onClick={() => onNavigate('pricing')}
            className="group text-left rounded-xl bg-light-surface-container-low border border-light-outline-variant p-gutter-lg flex items-center justify-between gap-gutter-md transition-colors duration-150 ease-out hover:bg-light-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
          >
            <div className="flex items-center gap-gutter-lg min-w-0">
              <div className="w-12 h-12 rounded-full bg-light-surface-variant border border-light-outline-variant flex items-center justify-center shrink-0 text-light-primary">
                <ReceiptText className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="flex flex-col gap-gutter-xs min-w-0">
                <h2 className="font-title text-title-md text-light-on-surface">價目表</h2>
                <p className="font-body text-body-md text-light-on-surface-variant tabular-nums">
                  單色 NT$ 1,280 起 · 含基礎保養
                </p>
              </div>
            </div>
            <span
              className="w-9 h-9 rounded-full bg-light-surface border border-light-outline-variant text-light-primary inline-flex items-center justify-center shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
              aria-hidden="true"
            >
              <ArrowRight className="w-4 h-4" />
            </span>
          </button>

          {/* 3. 預約時刻 */}
          <button
            type="button"
            onClick={() => onNavigate('schedule')}
            className="group text-left rounded-xl bg-light-surface-container-low border border-light-outline-variant p-gutter-lg flex items-center justify-between gap-gutter-md transition-colors duration-150 ease-out hover:bg-light-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
          >
            <div className="flex items-center gap-gutter-lg min-w-0">
              <div className="w-12 h-12 rounded-full bg-light-surface-variant border border-light-outline-variant flex items-center justify-center shrink-0 text-light-primary">
                <Clock className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="flex flex-col gap-gutter-xs min-w-0">
                <div className="flex items-center gap-gutter-sm flex-wrap">
                  <h2 className="font-title text-title-md text-light-on-surface">預約時刻</h2>
                  <span className="inline-flex items-center rounded-full bg-light-secondary-container text-light-on-secondary-container px-gutter-sm py-gutter-xs font-label text-label-sm tabular-nums">
                    2027 / 1 月開放
                  </span>
                </div>
                <p className="font-body text-body-md text-light-on-surface-variant tabular-nums">
                  {STUDIO_INFO.hours}
                </p>
              </div>
            </div>
            <span
              className="w-9 h-9 rounded-full bg-light-surface border border-light-outline-variant text-light-primary inline-flex items-center justify-center shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
              aria-hidden="true"
            >
              <ArrowRight className="w-4 h-4" />
            </span>
          </button>

          {/* 4. 店面地址 */}
          <button
            type="button"
            onClick={() => onNavigate('location')}
            className="group text-left rounded-xl bg-light-surface-container-low border border-light-outline-variant p-gutter-lg flex items-center justify-between gap-gutter-md transition-colors duration-150 ease-out hover:bg-light-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
          >
            <div className="flex items-center gap-gutter-lg min-w-0">
              <div className="w-12 h-12 rounded-full bg-light-surface-variant border border-light-outline-variant flex items-center justify-center shrink-0 text-light-primary">
                <MapPin className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="flex flex-col gap-gutter-xs min-w-0">
                <h2 className="font-title text-title-md text-light-on-surface">店面地址</h2>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {STUDIO_INFO.addressShort}
                </p>
              </div>
            </div>
            <span
              className="w-9 h-9 rounded-full bg-light-surface border border-light-outline-variant text-light-primary inline-flex items-center justify-center shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
              aria-hidden="true"
            >
              <ArrowRight className="w-4 h-4" />
            </span>
          </button>
        </section>

        {/* LINE & Instagram Contact / Social Channels */}
        <section aria-label="線上聯繫與社群" className="flex flex-col gap-gutter-sm">
          <span className="font-label text-label-sm text-light-on-surface-variant">
            線上聯繫與社群更新
          </span>

          <div className="grid grid-cols-2 gap-gutter-md items-stretch">
            <button
              type="button"
              onClick={() => handleCopyChannel('LINE 官方帳號', STUDIO_INFO.lineHandle)}
              className="h-full rounded-xl bg-light-surface-container-low border border-light-outline-variant p-gutter-md flex items-center gap-gutter-md text-left transition-colors duration-150 ease-out hover:bg-light-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
            >
              <div className="w-10 h-10 rounded-full bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center shrink-0">
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
              </div>
              <div className="flex flex-col min-w-0">
                <span className="font-title text-title-md text-light-on-surface">LINE 聯繫</span>
                <span className="font-mono text-mono-sm text-light-primary truncate">
                  {STUDIO_INFO.lineHandle}
                </span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => handleCopyChannel('Instagram 社群', STUDIO_INFO.igHandle)}
              className="h-full rounded-xl bg-light-surface-container-low border border-light-outline-variant p-gutter-md flex items-center gap-gutter-md text-left transition-colors duration-150 ease-out hover:bg-light-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
            >
              <div className="w-10 h-10 rounded-full bg-light-surface-variant border border-light-outline-variant text-light-primary flex items-center justify-center shrink-0">
                <Camera className="w-4 h-4" aria-hidden="true" />
              </div>
              <div className="flex flex-col min-w-0">
                <span className="font-title text-title-md text-light-on-surface">Instagram</span>
                <span className="font-mono text-mono-sm text-light-primary truncate">
                  {STUDIO_INFO.igHandle}
                </span>
              </div>
            </button>
          </div>
        </section>
      </main>

      {/* Bottom Quick Action */}
      <footer className="relative z-10 px-page-margin md:px-6 pb-gutter-xl pt-gutter-md">
        <button
          type="button"
          onClick={() => onNavigate('artists')}
          className="w-full md:w-auto md:min-w-[320px] inline-flex items-center justify-between gap-6 rounded-full bg-light-primary text-light-on-primary pl-gutter-xl pr-gutter-sm py-gutter-sm font-label text-label-lg transition-colors duration-150 ease-out hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
        >
          <span>前往瀏覽美甲師作品集</span>
          <span
            className="w-10 h-10 rounded-full bg-light-surface text-light-primary inline-flex items-center justify-center"
            aria-hidden="true"
          >
            <ArrowRight className="w-4 h-4" />
          </span>
        </button>
      </footer>

      {/* Feedback Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-24 left-1/2 -translate-x-1/2 z-40 rounded-full bg-light-inverse-surface text-light-inverse-on-surface px-gutter-lg py-gutter-sm font-label text-label-sm whitespace-nowrap shadow-sm"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
