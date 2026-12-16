import { ArrowLeft, Bookmark } from 'lucide-react';

interface MobileHeaderProps {
  title: string;
  backLabel: string;
  onBack: () => void;
  showBookmark?: boolean;
  isBookmarked?: boolean;
  onToggleBookmark?: () => void;
  rightText?: string;
}

export function MobileHeader({
  title,
  backLabel,
  onBack,
  showBookmark = false,
  isBookmarked = false,
  onToggleBookmark,
  rightText = 'Sence Nail',
}: MobileHeaderProps) {
  return (
    <header className="md:hidden sticky top-0 z-20 bg-light-surface border-b border-light-outline-variant px-page-margin py-gutter-md flex items-center justify-between">
      <button
        type="button"
        onClick={onBack}
        aria-label={backLabel}
        className="inline-flex items-center justify-center w-10 h-10 min-w-[40px] min-h-[40px] rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-on-surface transition-colors duration-150 ease-out hover:bg-light-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
      >
        <ArrowLeft className="w-4 h-4" aria-hidden="true" />
      </button>

      <h1 className="font-title text-title-md text-light-on-surface truncate px-2">
        {title}
      </h1>

      {showBookmark ? (
        <button
          type="button"
          onClick={onToggleBookmark}
          aria-label="收藏美甲師"
          aria-pressed={isBookmarked}
          className={`inline-flex items-center justify-center w-10 h-10 min-w-[40px] min-h-[40px] rounded-full bg-light-surface-container-low border border-light-outline-variant transition-colors duration-150 ease-out hover:bg-light-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary ${
            isBookmarked ? 'text-light-primary' : 'text-light-on-surface'
          }`}
        >
          <Bookmark
            className="w-4 h-4"
            fill={isBookmarked ? 'currentColor' : 'none'}
            aria-hidden="true"
          />
        </button>
      ) : (
        <span className="font-headline italic text-title-md text-light-primary whitespace-nowrap shrink-0">
          {rightText}
        </span>
      )}
    </header>
  );
}
