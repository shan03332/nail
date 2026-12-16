import { useState, FormEvent } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { BookingRecord, PRICE_CATEGORIES } from '../data/studioData';

interface BookingModalProps {
  isOpen: boolean;
  artistName: string;
  dateStr: string;
  timeStr: string;
  initialServiceName?: string;
  initialServicePrice?: string;
  onClose: () => void;
  onSubmitBooking: (record: Omit<BookingRecord, 'id' | 'createdAt'>) => BookingRecord;
}

const ALL_SERVICES = PRICE_CATEGORIES.flatMap((cat) =>
  cat.items.map((item) => ({
    name: item.name,
    price: item.price,
  }))
);

export function BookingModal({
  isOpen,
  artistName,
  dateStr,
  timeStr,
  initialServiceName,
  initialServicePrice,
  onClose,
  onSubmitBooking,
}: BookingModalProps) {
  const [selectedArtist, setSelectedArtist] = useState(artistName);
  const [serviceName, setServiceName] = useState(
    initialServiceName || ALL_SERVICES[0].name
  );
  const [servicePrice, setServicePrice] = useState(
    initialServicePrice || ALL_SERVICES[0].price
  );
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [note, setNote] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [confirmedRecord, setConfirmedRecord] = useState<BookingRecord | null>(null);

  if (!isOpen) return null;

  const handleServiceChange = (name: string) => {
    setServiceName(name);
    const matched = ALL_SERVICES.find((s) => s.name === name);
    if (matched) {
      setServicePrice(matched.price);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!customerName.trim()) {
      setErrorMsg('請填寫預約人姓名或暱稱');
      return;
    }
    if (!customerPhone.trim()) {
      setErrorMsg('請填寫聯絡手機號碼');
      return;
    }
    setErrorMsg('');
    const created = onSubmitBooking({
      artistName: selectedArtist,
      date: dateStr,
      time: timeStr,
      serviceName,
      servicePrice,
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      note: note.trim(),
    });
    setConfirmedRecord(created);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="確認預約資訊"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-end md:items-center justify-center p-0 md:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-t-3xl md:rounded-2xl bg-light-surface border border-light-outline-variant p-6 flex flex-col gap-5 max-h-[90vh] overflow-y-auto"
      >
        <div className="flex items-center justify-between border-b border-light-outline-variant pb-3">
          <h3 className="font-headline text-2xl font-semibold text-light-on-surface">
            {confirmedRecord ? '預約已成立' : '確認預約資訊'}
          </h3>
          <button
            type="button"
            aria-label="關閉預約視窗"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-light-surface-container-low border border-light-outline-variant flex items-center justify-center text-light-on-surface hover:bg-light-surface-container"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {confirmedRecord ? (
          <div className="flex flex-col gap-5">
            <div className="rounded-xl bg-light-secondary-container/45 border border-light-outline-variant p-4 flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-light-primary shrink-0 mt-0.5" aria-hidden="true" />
              <div className="flex flex-col gap-1">
                <p className="font-title text-title-md text-light-on-surface">
                  期待在 Sence Nail 與您相見
                </p>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  已為您保留此時段，如需調整時間請提前一日透過 LINE @sencenail 聯繫我們。
                </p>
              </div>
            </div>

            <div className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-4 flex flex-col gap-2.5 text-sm">
              <div className="flex justify-between">
                <span className="text-light-on-surface-variant">預約日期</span>
                <span className="font-mono text-light-on-surface tabular-nums">
                  {confirmedRecord.date} · {confirmedRecord.time}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-light-on-surface-variant">美甲師</span>
                <span className="font-title text-light-on-surface">{confirmedRecord.artistName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-light-on-surface-variant">預約項目</span>
                <span className="font-title text-light-on-surface">
                  {confirmedRecord.serviceName}（{confirmedRecord.servicePrice}）
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-light-on-surface-variant">預約人</span>
                <span className="text-light-on-surface">
                  {confirmedRecord.customerName} · {confirmedRecord.customerPhone}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="w-full rounded-full bg-light-primary text-light-on-primary py-3 font-label text-label-lg hover:bg-light-primary-container transition-colors"
            >
              完成
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {/* Selected Slot Summary */}
            <div className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-4 flex items-center justify-between">
              <div>
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  預約時段
                </span>
                <p className="font-mono text-mono-sm text-light-on-surface tabular-nums mt-0.5">
                  {dateStr} · {timeStr}
                </p>
              </div>
              <span className="inline-flex items-center rounded-full bg-light-secondary-container text-light-on-secondary-container px-3 py-1 font-label text-label-sm">
                全預約制
              </span>
            </div>

            {/* Artist Select */}
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-sm text-light-on-surface-variant">
                指定美甲師
              </span>
              <select
                value={selectedArtist}
                onChange={(e) => setSelectedArtist(e.target.value)}
                className="rounded-xl bg-light-surface-container-low border border-light-outline-variant px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary"
              >
                <option value="不指定美甲師">不指定美甲師</option>
                <option value="Claire Lin">Claire Lin（奶油極簡風）</option>
                <option value="Mina Wu">Mina Wu（日系透感暈染）</option>
                <option value="Yuna Chen">Yuna Chen（復古貓眼法式）</option>
              </select>
            </label>

            {/* Service Select */}
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-sm text-light-on-surface-variant">
                主要施作項目
              </span>
              <select
                value={serviceName}
                onChange={(e) => handleServiceChange(e.target.value)}
                className="rounded-xl bg-light-surface-container-low border border-light-outline-variant px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary"
              >
                {initialServiceName &&
                  !ALL_SERVICES.some((s) => s.name === initialServiceName) && (
                    <option value={initialServiceName}>
                      {initialServiceName}（{initialServicePrice}）
                    </option>
                  )}
                {ALL_SERVICES.map((svc) => (
                  <option key={svc.name} value={svc.name}>
                    {svc.name}（{svc.price}）
                  </option>
                ))}
              </select>
            </label>

            {/* Customer Name */}
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-sm text-light-on-surface-variant">
                您的稱呼
              </span>
              <input
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="例如：林小姐 / Claire"
                className="rounded-xl bg-light-surface-container-low border border-light-outline-variant px-3.5 py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:outline-none focus:border-light-primary"
              />
            </label>

            {/* Customer Phone */}
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-sm text-light-on-surface-variant">
                聯絡手機
              </span>
              <input
                type="tel"
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                placeholder="0912-345-678"
                className="rounded-xl bg-light-surface-container-low border border-light-outline-variant px-3.5 py-2.5 font-mono text-mono-sm text-light-on-surface placeholder:text-light-outline focus:outline-none focus:border-light-primary"
              />
            </label>

            {/* Optional Note */}
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-sm text-light-on-surface-variant">
                備註需求（是否需卸甲、延甲或款式說明）
              </span>
              <input
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="選填，例如：需本店卸甲續作"
                className="rounded-xl bg-light-surface-container-low border border-light-outline-variant px-3.5 py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:outline-none focus:border-light-primary"
              />
            </label>

            {errorMsg && (
              <p className="font-label text-label-sm text-light-error" role="alert">
                {errorMsg}
              </p>
            )}

            <button
              type="submit"
              className="w-full rounded-full bg-light-primary text-light-on-primary py-3 font-label text-label-lg hover:bg-light-primary-container transition-colors mt-1"
            >
              送出預約
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
