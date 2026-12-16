import { useMemo } from 'react';
import { CalendarCheck2 } from 'lucide-react';
import {
  BookingRecord,
  JANUARY_2027_DAYS,
  TIME_SLOTS,
} from '../data/studioData';
import { MobileHeader } from '../components/MobileHeader';

interface ScheduleScreenProps {
  selectedArtistName: string;
  onSelectArtistName: (name: string) => void;
  selectedDay: number;
  onSelectDay: (day: number) => void;
  selectedTime: string;
  onSelectTime: (time: string) => void;
  bookings: BookingRecord[];
  onBack: () => void;
  onConfirmSlot: () => void;
  onOpenBookings: () => void;
}

const WEEKDAYS = ['日', '一', '二', '三', '四', '五', '六'];
const ARTIST_CHIPS = ['不指定美甲師', 'Claire Lin', 'Mina Wu', 'Yuna Chen'];

export function ScheduleScreen({
  selectedArtistName,
  onSelectArtistName,
  selectedDay,
  onSelectDay,
  selectedTime,
  onSelectTime,
  bookings,
  onBack,
  onConfirmSlot,
  onOpenBookings,
}: ScheduleScreenProps) {
  const paddedDay = String(selectedDay).padStart(2, '0');
  const selectedDateStr = `2027/01/${paddedDay}`;
  const weekdayLabel = WEEKDAYS[new Date(2027, 0, selectedDay).getDay()];

  // Track which time slots on selected day are booked by user
  const bookedTimesForDay = useMemo(() => {
    return new Set(
      bookings
        .filter(
          (b) =>
            b.date === selectedDateStr &&
            (selectedArtistName === '不指定美甲師' ||
              b.artistName === selectedArtistName ||
              b.artistName === '不指定美甲師')
        )
        .map((b) => b.time)
    );
  }, [bookings, selectedDateStr, selectedArtistName]);

  // Also subtly vary availability on specific dates for Mina/Yuna realism while keeping Jan 8 matching the Stitch design
  const getSlotStatus = (time: string, defaultFull?: boolean) => {
    if (defaultFull) return 'full';
    if (bookedTimesForDay.has(time)) return 'booked-by-user';
    if (selectedDay % 7 === 0 && time === '11:00') return 'full';
    return 'available';
  };

  return (
    <div className="min-h-screen bg-light-surface text-light-on-surface flex flex-col max-w-md md:max-w-5xl mx-auto pb-28 md:pb-12">
      <MobileHeader title="預約時刻表" backLabel="返回服務目錄" onBack={onBack} />

      <main className="flex-1 px-page-margin md:px-6 pt-gutter-xl md:pt-10 flex flex-col gap-gutter-xl">
        {/* Month Intro */}
        <section className="flex items-end justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <h2 className="font-headline text-display-lg-mobile md:text-display-lg text-light-on-surface tabular-nums">
              2027 · 01 月
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              點選日期查看當日可預約空檔
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {bookings.length > 0 && (
              <button
                type="button"
                onClick={onOpenBookings}
                className="md:hidden inline-flex items-center gap-1 rounded-full bg-light-surface-container-low border border-light-outline-variant px-3 py-1 font-label text-label-sm text-light-primary tabular-nums"
              >
                <CalendarCheck2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{bookings.length} 筆預約</span>
              </button>
            )}
            <span className="inline-flex items-center rounded-full bg-light-secondary-container text-light-on-secondary-container px-gutter-md py-gutter-xs font-label text-label-sm shrink-0">
              週二公休
            </span>
          </div>
        </section>

        {/* Artist Filter Chips */}
        <section aria-label="篩選美甲師">
          <div className="flex items-center gap-gutter-sm overflow-x-auto no-scrollbar">
            {ARTIST_CHIPS.map((artist) => {
              const isSelected = selectedArtistName === artist;
              return (
                <button
                  key={artist}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => onSelectArtistName(artist)}
                  className={`shrink-0 inline-flex items-center rounded-full px-gutter-lg py-gutter-sm font-label text-label-sm whitespace-nowrap transition-colors duration-150 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary ${
                    isSelected
                      ? 'bg-light-primary text-light-on-primary'
                      : 'bg-light-surface-container-low border border-light-outline-variant text-light-on-surface-variant hover:bg-light-surface-container'
                  }`}
                >
                  <span>{artist}</span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Desktop 2-col split: Calendar Left, Time Slots & Summary Right */}
        <div className="flex flex-col md:grid md:grid-cols-12 md:gap-8 items-start gap-gutter-xl">
          {/* Calendar Card (January 2027: Jan 1 is Friday -> 5 leading blanks) */}
          <section
            aria-label="2027 年 1 月日曆"
            className="w-full md:col-span-7 rounded-xl bg-light-surface-container-low border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md"
          >
            {/* Weekday Labels */}
            <div className="grid grid-cols-7 text-center pb-gutter-xs border-b border-light-outline-variant">
              {WEEKDAYS.map((wd) => (
                <span key={wd} className="font-label text-label-sm text-light-on-surface-variant">
                  {wd}
                </span>
              ))}
            </div>

            {/* Days Grid */}
            <div className="grid grid-cols-7 gap-y-gutter-sm gap-x-gutter-xs text-center tabular-nums">
              {/* Leading blanks: Sun(27) Mon(28) Tue(29) Wed(30) Thu(31) */}
              <span aria-hidden="true" />
              <span aria-hidden="true" />
              <span aria-hidden="true" />
              <span aria-hidden="true" />
              <span aria-hidden="true" />

              {JANUARY_2027_DAYS.map((d) => {
                const isSelected = selectedDay === d.day;

                if (d.isClosed) {
                  return (
                    <button
                      key={d.day}
                      type="button"
                      disabled
                      aria-label={`1 月 ${d.day} 日 公休`}
                      className="h-10 rounded-full flex flex-col items-center justify-center opacity-40 cursor-not-allowed"
                    >
                      <span className="font-mono text-mono-sm text-light-on-surface-variant">
                        {d.day}
                      </span>
                    </button>
                  );
                }

                if (d.isFull) {
                  return (
                    <button
                      key={d.day}
                      type="button"
                      disabled
                      aria-label={`1 月 ${d.day} 日 已額滿`}
                      className="h-10 rounded-full bg-light-surface-container flex flex-col items-center justify-center opacity-50 cursor-not-allowed"
                    >
                      <span className="font-mono text-mono-sm text-light-on-surface-variant line-through">
                        {d.day}
                      </span>
                    </button>
                  );
                }

                return (
                  <button
                    key={d.day}
                    type="button"
                    aria-pressed={isSelected}
                    aria-label={`選擇 1 月 ${d.day} 日`}
                    onClick={() => onSelectDay(d.day)}
                    className={`h-10 rounded-full flex flex-col items-center justify-center transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary ${
                      isSelected
                        ? 'bg-light-primary text-light-on-primary'
                        : 'hover:bg-light-surface-container'
                    }`}
                  >
                    <span
                      className={`font-mono text-mono-sm ${
                        isSelected ? '' : 'text-light-on-surface'
                      }`}
                    >
                      {d.day}
                    </span>
                    <span
                      className={`w-1 h-1 rounded-full ${
                        isSelected ? 'bg-light-on-primary' : 'bg-light-primary'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>

            {/* Legend */}
            <div className="pt-gutter-sm border-t border-light-outline-variant flex items-center justify-between text-light-on-surface-variant flex-wrap gap-2">
              <span className="inline-flex items-center gap-gutter-xs font-label text-label-sm">
                <span className="w-2 h-2 rounded-full bg-light-primary" aria-hidden="true" />
                可預約
              </span>
              <span className="inline-flex items-center gap-gutter-xs font-label text-label-sm">
                <span className="w-2 h-2 rounded-full bg-light-outline-variant" aria-hidden="true" />
                已額滿
              </span>
              <span className="inline-flex items-center gap-gutter-xs font-label text-label-sm">
                1/1 元旦、週二公休
              </span>
            </div>
          </section>

          {/* Time Slots & Desktop Confirmation Column */}
          <section
            aria-label="當日可預約時段"
            className="w-full md:col-span-5 flex flex-col gap-gutter-md"
          >
            <div className="flex items-baseline justify-between">
              <h3 className="font-headline text-headline-md text-light-on-surface tabular-nums">
                1 月 {selectedDay} 日（{weekdayLabel}）可約時段
              </h3>
              <span className="font-label text-label-sm text-light-on-surface-variant">
                每次 60–90 分
              </span>
            </div>

            <div className="grid grid-cols-2 gap-gutter-md">
              {TIME_SLOTS.map((slot) => {
                const status = getSlotStatus(slot.time, slot.defaultFull);
                const isSelected = selectedTime === slot.time && status === 'available';

                if (status === 'full' || status === 'booked-by-user') {
                  return (
                    <button
                      key={slot.time}
                      type="button"
                      disabled
                      className="rounded-xl bg-light-surface-container border border-light-outline-variant p-gutter-md flex items-center justify-between opacity-55 cursor-not-allowed"
                    >
                      <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                        {slot.time}
                      </span>
                      <span className="font-label text-label-sm text-light-on-surface-variant">
                        {status === 'booked-by-user' ? '您已預約' : '已額滿'}
                      </span>
                    </button>
                  );
                }

                return (
                  <button
                    key={slot.time}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => onSelectTime(slot.time)}
                    className={`rounded-xl p-gutter-md flex items-center justify-between transition-colors duration-150 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary ${
                      isSelected
                        ? 'bg-light-primary text-light-on-primary'
                        : 'bg-light-surface-container-low border border-light-outline-variant hover:bg-light-surface-container'
                    }`}
                  >
                    <span
                      className={`font-mono text-mono-sm tabular-nums ${
                        isSelected ? '' : 'text-light-on-surface'
                      }`}
                    >
                      {slot.time}
                    </span>
                    <span
                      className={`font-label text-label-sm ${
                        isSelected ? '' : 'text-light-on-surface-variant'
                      }`}
                    >
                      {isSelected ? '已選取' : '可預約'}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Desktop Booking Summary Card */}
            <div className="hidden md:flex flex-col gap-4 rounded-xl bg-light-surface-container-low border border-light-outline-variant p-5 mt-2">
              <div className="flex items-center justify-between border-b border-light-outline-variant pb-3">
                <div className="flex flex-col gap-0.5">
                  <span className="font-label text-label-sm text-light-on-surface-variant">
                    預約美甲師
                  </span>
                  <span className="font-title text-title-md text-light-on-surface">
                    {selectedArtistName}
                  </span>
                </div>
                <div className="flex flex-col items-end gap-0.5">
                  <span className="font-label text-label-sm text-light-on-surface-variant">
                    預約日期與時間
                  </span>
                  <span className="font-mono text-mono-sm text-light-primary tabular-nums">
                    {selectedDateStr} · {selectedTime}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={onConfirmSlot}
                className="w-full inline-flex items-center justify-center rounded-full bg-light-primary text-light-on-primary px-6 py-3 font-label text-label-lg transition-colors duration-150 hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
              >
                確認此時段並填寫資料
              </button>
            </div>
          </section>
        </div>
      </main>

      {/* Mobile Sticky Bottom Booking Summary */}
      <footer className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-light-surface-container-low border-t border-light-outline-variant max-w-md mx-auto">
        <div className="px-page-margin py-gutter-md flex items-center justify-between gap-gutter-md">
          <div className="flex flex-col">
            <span className="font-label text-label-sm text-light-on-surface-variant">
              {selectedArtistName}
            </span>
            <span className="font-mono text-mono-sm text-light-on-surface tabular-nums">
              {selectedDateStr} · {selectedTime}
            </span>
          </div>
          <button
            type="button"
            onClick={onConfirmSlot}
            className="inline-flex items-center justify-center rounded-full bg-light-primary text-light-on-primary px-gutter-xl py-gutter-md font-label text-label-lg whitespace-nowrap transition-colors duration-150 ease-out hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
          >
            確認此時段
          </button>
        </div>
      </footer>
    </div>
  );
}
