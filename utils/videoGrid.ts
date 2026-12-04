import { clsx } from 'clsx';

/** Responsive grid classes based on total participants (you + peers). */
export function getParticipantGridClass(totalParticipants: number): string {
  if (totalParticipants <= 1) {
    return 'grid-cols-1 place-items-center max-w-3xl mx-auto w-full';
  }
  if (totalParticipants === 2) {
    return 'grid-cols-1 xs:grid-cols-2 max-w-5xl mx-auto w-full';
  }
  if (totalParticipants <= 4) {
    return 'grid-cols-1 xs:grid-cols-2 lg:grid-cols-2 max-w-6xl mx-auto w-full';
  }
  if (totalParticipants <= 6) {
    return 'grid-cols-2 sm:grid-cols-2 lg:grid-cols-3';
  }
  return 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4';
}

export function gridContainerClass(totalParticipants: number, focused: boolean): string {
  return clsx(
    'video-main w-full min-h-0 p-1.5 xs:p-2 sm:p-3 md:p-4 grid gap-1.5 xs:gap-2 sm:gap-3 md:gap-4 transition-all duration-300',
    'overflow-y-auto overscroll-contain content-start items-start',
    'pb-[calc(4.75rem+env(safe-area-inset-bottom,0px))] sm:pb-[calc(5.25rem+env(safe-area-inset-bottom,0px))] md:pb-4',
    !focused && getParticipantGridClass(totalParticipants)
  );
}
