import { useEffect, useState } from 'react';
import {
  ARTISTS,
  ArtistId,
  ArtistProfile,
  BookingRecord,
  PortfolioWork,
  PriceItem,
  ScreenRoute,
} from './data/studioData';
import { DesktopTopNav } from './components/DesktopTopNav';
import { BookingModal } from './components/BookingModal';
import { BookingsDrawer } from './components/BookingsDrawer';
import { CoverScreen } from './screens/CoverScreen';
import { DirectoryScreen } from './screens/DirectoryScreen';
import { SelectArtistScreen } from './screens/SelectArtistScreen';
import { ArtistPortfolioScreen } from './screens/ArtistPortfolioScreen';
import { PriceListScreen } from './screens/PriceListScreen';
import { ScheduleScreen } from './screens/ScheduleScreen';
import { LocationScreen } from './screens/LocationScreen';

const VALID_ROUTES: ScreenRoute[] = [
  'cover',
  'directory',
  'artists',
  'portfolio-claire',
  'portfolio-mina',
  'portfolio-yuna',
  'pricing',
  'schedule',
  'location',
];

function readInitialRoute(): ScreenRoute {
  const raw = window.location.hash.replace(/^#\/?/, '') as ScreenRoute;
  return VALID_ROUTES.includes(raw) ? raw : 'cover';
}

function loadJsonStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [route, setRoute] = useState<ScreenRoute>(readInitialRoute);
  const [likedWorkIds, setLikedWorkIds] = useState<string[]>(() =>
    loadJsonStorage<string[]>('sence_nail_likes', [])
  );
  const [bookmarkedArtistIds, setBookmarkedArtistIds] = useState<ArtistId[]>(() =>
    loadJsonStorage<ArtistId[]>('sence_nail_bookmarks', [])
  );
  const [bookings, setBookings] = useState<BookingRecord[]>(() =>
    loadJsonStorage<BookingRecord[]>('sence_nail_bookings', [])
  );

  // Schedule & pre-filled booking state
  const [selectedArtistName, setSelectedArtistName] = useState<string>('不指定美甲師');
  const [selectedDay, setSelectedDay] = useState<number>(8);
  const [selectedTime, setSelectedTime] = useState<string>('14:30');
  const [pendingService, setPendingService] = useState<{
    name: string;
    price: string;
  } | null>(null);

  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [isBookingsDrawerOpen, setIsBookingsDrawerOpen] = useState(false);

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(readInitialRoute());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem('sence_nail_likes', JSON.stringify(likedWorkIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [likedWorkIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        'sence_nail_bookmarks',
        JSON.stringify(bookmarkedArtistIds)
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [bookmarkedArtistIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem('sence_nail_bookings', JSON.stringify(bookings));
    } catch {
      // Ignore storage quota errors
    }
  }, [bookings]);

  const navigate = (nextRoute: ScreenRoute) => {
    setRoute(nextRoute);
    if (window.location.hash !== `#/${nextRoute}`) {
      window.location.hash = `#/${nextRoute}`;
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const handleSelectArtist = (artistId: ArtistId) => {
    navigate(`portfolio-${artistId}` as ScreenRoute);
  };

  const handleToggleLike = (workId: string) => {
    setLikedWorkIds((prev) =>
      prev.includes(workId) ? prev.filter((id) => id !== workId) : [...prev, workId]
    );
  };

  const handleToggleBookmark = (artistId: ArtistId) => {
    setBookmarkedArtistIds((prev) =>
      prev.includes(artistId)
        ? prev.filter((id) => id !== artistId)
        : [...prev, artistId]
    );
  };

  const handleBookArtist = (artist: ArtistProfile, work?: PortfolioWork) => {
    setSelectedArtistName(artist.name);
    if (work) {
      setPendingService({ name: work.title, price: work.price });
    } else {
      setPendingService(null);
    }
    navigate('schedule');
  };

  const handleBookWithService = (service?: PriceItem) => {
    if (service) {
      setPendingService({ name: service.name, price: service.price });
      navigate('schedule');
    } else {
      setPendingService(null);
      navigate('artists');
    }
  };

  const handleSubmitBooking = (
    draft: Omit<BookingRecord, 'id' | 'createdAt'>
  ): BookingRecord => {
    const newRecord: BookingRecord = {
      ...draft,
      id: `bk-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    setBookings((prev) => [newRecord, ...prev]);
    return newRecord;
  };

  const handleCancelBooking = (id: string) => {
    setBookings((prev) => prev.filter((b) => b.id !== id));
  };

  const activePortfolioArtist: ArtistProfile | undefined = route.startsWith('portfolio-')
    ? ARTISTS.find((a) => `portfolio-${a.id}` === route)
    : undefined;

  const formattedDate = `2027/01/${String(selectedDay).padStart(2, '0')}`;

  return (
    <div className="min-h-screen bg-light-surface text-light-on-surface">
      <DesktopTopNav
        currentRoute={route}
        onNavigate={navigate}
        bookingCount={bookings.length}
        onOpenBookings={() => setIsBookingsDrawerOpen(true)}
      />

      {route === 'cover' && (
        <CoverScreen
          onEnter={() => navigate('directory')}
          onDirectBook={() => navigate('schedule')}
        />
      )}

      {route === 'directory' && (
        <DirectoryScreen
          onNavigate={navigate}
          bookingCount={bookings.length}
          onOpenBookings={() => setIsBookingsDrawerOpen(true)}
        />
      )}

      {route === 'artists' && (
        <SelectArtistScreen
          onBack={() => navigate('directory')}
          onSelectArtist={handleSelectArtist}
          onNavigate={navigate}
        />
      )}

      {activePortfolioArtist && (
        <ArtistPortfolioScreen
          key={activePortfolioArtist.id}
          artist={activePortfolioArtist}
          isBookmarked={bookmarkedArtistIds.includes(activePortfolioArtist.id)}
          onToggleBookmark={handleToggleBookmark}
          likedWorkIds={likedWorkIds}
          onToggleLike={handleToggleLike}
          onBack={() => navigate('artists')}
          onBookArtist={handleBookArtist}
        />
      )}

      {route === 'pricing' && (
        <PriceListScreen
          onBack={() => navigate('directory')}
          onBookWithService={handleBookWithService}
        />
      )}

      {route === 'schedule' && (
        <ScheduleScreen
          selectedArtistName={selectedArtistName}
          onSelectArtistName={setSelectedArtistName}
          selectedDay={selectedDay}
          onSelectDay={setSelectedDay}
          selectedTime={selectedTime}
          onSelectTime={setSelectedTime}
          bookings={bookings}
          onBack={() => navigate('directory')}
          onConfirmSlot={() => setIsBookingModalOpen(true)}
          onOpenBookings={() => setIsBookingsDrawerOpen(true)}
        />
      )}

      {route === 'location' && (
        <LocationScreen
          onBack={() => navigate('directory')}
          onGoToSchedule={() => navigate('schedule')}
        />
      )}

      <BookingModal
        key={`${selectedArtistName}-${formattedDate}-${selectedTime}-${pendingService?.name ?? 'default'}-${isBookingModalOpen}`}
        isOpen={isBookingModalOpen}
        artistName={selectedArtistName}
        dateStr={formattedDate}
        timeStr={selectedTime}
        initialServiceName={pendingService?.name}
        initialServicePrice={pendingService?.price}
        onClose={() => setIsBookingModalOpen(false)}
        onSubmitBooking={handleSubmitBooking}
      />

      <BookingsDrawer
        isOpen={isBookingsDrawerOpen}
        bookings={bookings}
        onClose={() => setIsBookingsDrawerOpen(false)}
        onCancelBooking={handleCancelBooking}
      />
    </div>
  );
}
