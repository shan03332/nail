import { Calendar, Trash2, X } from 'lucide-react';
import { BookingRecord } from '../data/studioData';

interface BookingsDrawerProps {
  isOpen: boolean;
  bookings: BookingRecord[];
  onClose: () => void;
  onCancelBooking: (id: string) => void;
}

export function BookingsDrawer({
  isOpen,
  bookings,
  onClose,
  onCancelBooking,
}: BookingsDrawerProps) {
  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="我的預約紀錄"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-end md:items-center justify-center p-0 md:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-t-3xl md:rounded-2xl bg-light-surface border border-light-outline-variant p-6 flex flex-col gap-4 max-h-[85vh] overflow-y-auto"
      >
        <div className="flex items-center justify-between border-b border-light-outline-variant pb-3">
          <h3 className="font-headline text-2xl font-semibold text-light-on-surface">
            我的預約紀錄
          </h3>
          <button
            type="button"
            aria-label="關閉預約紀錄"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-light-surface-container-low border border-light-outline-variant flex items-center justify-center text-light-on-surface hover:bg-light-surface-container"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {bookings.length === 0 ? (
          <div className="py-10 flex flex-col items-center text-center gap-2 text-light-on-surface-variant">
            <Calendar className="w-7 h-7 text-light-outline" aria-hidden="true" />
            <p className="font-body text-body-md">目前尚無預約紀錄</p>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {bookings.map((booking) => (
              <div
                key={booking.id}
                className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-4 flex flex-col gap-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-mono-sm text-light-primary tabular-nums">
                    {booking.date} · {booking.time}
                  </span>
                  <button
                    type="button"
                    aria-label={`取消 ${booking.date} ${booking.time} 預約`}
                    onClick={() => onCancelBooking(booking.id)}
                    className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-label text-label-sm text-light-error hover:bg-light-error-container/60 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>取消</span>
                  </button>
                </div>
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-title text-title-md text-light-on-surface">
                    {booking.serviceName}
                  </span>
                  <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                    {booking.servicePrice}
                  </span>
                </div>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  美甲師：{booking.artistName} · {booking.customerName}
                  {booking.note ? `（${booking.note}）` : ''}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
