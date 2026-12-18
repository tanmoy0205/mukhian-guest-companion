import { MEAL_WINDOWS } from '@/content/meals';
import type { MealWindow, MealWindowId } from '@/types/content';

export type MealServicePhase =
  | 'during-service'
  | 'before-service'
  | 'after-service'
  | 'next-day';

export interface MealStatusResult {
  phase: MealServicePhase;
  isOpenNow: boolean;
  activeMeal: MealWindow | null;
  nextMeal: MealWindow;
  highlightedMealId: MealWindowId;
  currentTimeFormatted: string;
  timeRemainingLabel: string;
  statusHeadline: string;
  statusDetail: string;
}

export interface IndividualMealStatus {
  meal: MealWindow;
  state: 'open' | 'upcoming-next' | 'upcoming-later' | 'ended';
  isHighlighted: boolean;
  statusLabel: string;
  timingHint: string;
}

export function formatDurationMinutes(totalMins: number): string {
  const safe = Math.max(0, Math.round(totalMins));
  const hours = Math.floor(safe / 60);
  const mins = safe % 60;

  if (hours === 0) {
    return `${mins} min`;
  }
  if (mins === 0) {
    return `${hours} hr`;
  }
  return `${hours} hr ${mins} min`;
}

export function getKolkataTimeParts(now: Date = new Date()): {
  hours: number;
  minutes: number;
  totalMinutes: number;
  formattedTime: string;
} {
  const formatter = new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });

  const partsFormatter = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });

  const parts = partsFormatter.formatToParts(now);
  const hourPart = Number(parts.find((p) => p.type === 'hour')?.value ?? '0');
  const minutePart = Number(parts.find((p) => p.type === 'minute')?.value ?? '0');
  const safeHours = Number.isFinite(hourPart) ? hourPart % 24 : 0;
  const safeMinutes = Number.isFinite(minutePart) ? minutePart % 60 : 0;

  return {
    hours: safeHours,
    minutes: safeMinutes,
    totalMinutes: safeHours * 60 + safeMinutes,
    formattedTime: formatter.format(now),
  };
}

export function getMealStatus(now: Date = new Date()): MealStatusResult {
  const { totalMinutes, formattedTime } = getKolkataTimeParts(now);

  const activeMeal =
    MEAL_WINDOWS.find(
      (meal) =>
        totalMinutes >= meal.startMinutes && totalMinutes <= meal.endMinutes,
    ) ?? null;

  if (activeMeal) {
    const remainingMins = activeMeal.endMinutes - totalMinutes;
    const timeRemainingLabel =
      remainingMins <= 1
        ? 'Closing shortly'
        : `Ends in ${formatDurationMinutes(remainingMins)}`;

    return {
      phase: 'during-service',
      isOpenNow: true,
      activeMeal,
      nextMeal: activeMeal,
      highlightedMealId: activeMeal.id,
      currentTimeFormatted: formattedTime,
      timeRemainingLabel,
      statusHeadline: `${activeMeal.label} · ${activeMeal.timeRangeDisplay}`,
      statusDetail: `${timeRemainingLabel} · Dining area`,
    };
  }

  const upcomingToday = MEAL_WINDOWS.find(
    (meal) => meal.startMinutes > totalMinutes,
  );

  if (upcomingToday) {
    const minsUntil = upcomingToday.startMinutes - totalMinutes;
    const firstMeal = MEAL_WINDOWS[0];
    const phase: MealServicePhase =
      totalMinutes < firstMeal.startMinutes ? 'before-service' : 'after-service';
    const timeRemainingLabel = `Starts in ${formatDurationMinutes(minsUntil)}`;

    return {
      phase,
      isOpenNow: false,
      activeMeal: null,
      nextMeal: upcomingToday,
      highlightedMealId: upcomingToday.id,
      currentTimeFormatted: formattedTime,
      timeRemainingLabel,
      statusHeadline: `${upcomingToday.label} · ${upcomingToday.timeRangeDisplay}`,
      statusDetail: `Today · ${timeRemainingLabel} · Dining area`,
    };
  }

  const tomorrowBreakfast = MEAL_WINDOWS[0];
  const minsUntilTomorrow = 24 * 60 - totalMinutes + tomorrowBreakfast.startMinutes;
  const timeRemainingLabel = `Tomorrow · Starts in ${formatDurationMinutes(minsUntilTomorrow)}`;

  return {
    phase: 'next-day',
    isOpenNow: false,
    activeMeal: null,
    nextMeal: tomorrowBreakfast,
    highlightedMealId: tomorrowBreakfast.id,
    currentTimeFormatted: formattedTime,
    timeRemainingLabel,
    statusHeadline: `${tomorrowBreakfast.label} · ${tomorrowBreakfast.timeRangeDisplay}`,
    statusDetail: `${timeRemainingLabel} · Dining area`,
  };
}

export function getIndividualMealStatuses(
  now: Date = new Date(),
): readonly IndividualMealStatus[] {
  const { totalMinutes } = getKolkataTimeParts(now);
  const overall = getMealStatus(now);

  return MEAL_WINDOWS.map((meal) => {
    const isActive =
      totalMinutes >= meal.startMinutes && totalMinutes <= meal.endMinutes;

    if (isActive) {
      const remainingMins = meal.endMinutes - totalMinutes;
      return {
        meal,
        state: 'open',
        isHighlighted: true,
        statusLabel: 'Serving now',
        timingHint:
          remainingMins <= 1
            ? 'Closing shortly'
            : `Ends in ${formatDurationMinutes(remainingMins)}`,
      };
    }

    if (totalMinutes < meal.startMinutes) {
      const minsUntil = meal.startMinutes - totalMinutes;
      const isNext = overall.highlightedMealId === meal.id;
      return {
        meal,
        state: isNext ? 'upcoming-next' : 'upcoming-later',
        isHighlighted: isNext,
        statusLabel: isNext ? 'Next service' : 'Later today',
        timingHint: `Starts in ${formatDurationMinutes(minsUntil)}`,
      };
    }

    const isTomorrowNext =
      overall.phase === 'next-day' && overall.highlightedMealId === meal.id;

    return {
      meal,
      state: isTomorrowNext ? 'upcoming-next' : 'ended',
      isHighlighted: isTomorrowNext,
      statusLabel: isTomorrowNext ? 'Next service (Tomorrow)' : 'Service ended',
      timingHint: isTomorrowNext ? overall.timeRemainingLabel : 'Resumes tomorrow',
    };
  });
}
