import type { MealWindow } from '@/types/content';

export const MEAL_WINDOWS: readonly MealWindow[] = [
  {
    id: 'breakfast',
    label: 'Breakfast',
    timeRangeDisplay: '8:30 AM – 10:30 AM',
    startMinutes: 8 * 60 + 30,
    endMinutes: 10 * 60 + 30,
    locationNote: 'Served in the designated dining area',
  },
  {
    id: 'lunch',
    label: 'Lunch',
    timeRangeDisplay: '1:00 PM – 3:00 PM',
    startMinutes: 13 * 60,
    endMinutes: 15 * 60,
    locationNote: 'Served in the designated dining area',
  },
  {
    id: 'dinner',
    label: 'Dinner',
    timeRangeDisplay: '8:30 PM – 10:00 PM',
    startMinutes: 20 * 60 + 30,
    endMinutes: 22 * 60,
    locationNote: 'Served in the designated dining area',
  },
] as const;

export const DINING_POLICY_NOTE =
  'Meals are served in the designated dining area. Please avoid carrying food into the rooms to prevent spills and stains.';
