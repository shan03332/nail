import { ScreenRoute } from '../data/studioData';

interface DesktopTopNavProps {
  currentRoute: ScreenRoute;
  onNavigate: (route: ScreenRoute) => void;
  bookingCount: number;
  onOpenBookings: () => void;
}

export function DesktopTopNav({
  currentRoute,
  onNavigate,
  bookingCount,
  onOpenBookings,
}: DesktopTopNavProps) {
  if (currentRoute === 'cover') {
    return null;
  }

  const navItems: { route: ScreenRoute; label: string; activeMatch?: ScreenRoute[] }[] = [
    { route: 'directory', label: '服務目錄' },
    {
      route: 'artists',
      label: '美甲師作品集',
      activeMatch: ['artists', 'portfolio-claire', 'portfolio-mina', 'portfolio-yuna'],
    },
    { route: 'pricing', label: '價目表' },
    { route: 'location', label: '店面地址' },
  ];

  return (
    <header className="hidden md:block sticky top-0 z-30 bg-light-surface/95 backdrop-blur-sm border-b border-light-outline-variant">
      <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between gap-8">
        <button
          type="button"
          onClick={() => onNavigate('cover')}
          className="font-headline italic text-2xl text-light-primary tracking-wide whitespace-nowrap shrink-0 hover:opacity-80 transition-opacity focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary rounded-sm"
        >
          Sence Nail
        </button>

        <nav aria-label="主要導覽" className="flex items-center gap-6">
          {navItems.map((item) => {
            const isActive = item.activeMatch
              ? item.activeMatch.includes(currentRoute)
              : currentRoute === item.route;
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => onNavigate(item.route)}
                className={`font-label text-label-lg whitespace-nowrap shrink-0 pb-0.5 transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary ${
                  isActive
                    ? 'text-light-primary border-b-2 border-light-primary'
                    : 'text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          {bookingCount > 0 && (
            <button
              type="button"
              onClick={onOpenBookings}
              className="font-label text-label-lg whitespace-nowrap shrink-0 text-light-on-surface-variant hover:text-light-primary transition-colors tabular-nums"
            >
              我的預約 ({bookingCount})
            </button>
          )}
        </nav>

        <button
          type="button"
          onClick={() => onNavigate('schedule')}
          className={`inline-flex items-center justify-center rounded-full px-5 py-2 font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary ${
            currentRoute === 'schedule'
              ? 'bg-light-primary-container text-light-on-primary'
              : 'bg-light-primary text-light-on-primary hover:bg-light-primary-container'
          }`}
        >
          預約時刻
        </button>
      </div>
    </header>
  );
}
