import type { GuestGuideline, QuickHouseRule } from '@/types/content';

export const QUICK_HOUSE_RULES: readonly QuickHouseRule[] = [
  { id: 'quiet-hours', label: 'Quiet Hours', value: '10:00 PM – 7:00 AM' },
  { id: 'food', label: 'Food', value: 'Served in dining area only' },
  { id: 'smoking', label: 'Smoking', value: 'Designated outdoor areas' },
  {
    id: 'save-energy',
    label: 'Save Energy',
    value: 'Turn off AC/geyser when leaving room',
  },
  { id: 'check-out', label: 'Check-out Time', value: '11:00 AM' },
] as const;

export const GUEST_GUIDELINES: readonly GuestGuideline[] = [
  {
    id: 'food-timings',
    title: 'Food Timings',
    summary: 'Breakfast 8:30–10:30 AM · Lunch 1:00–3:00 PM · Dinner 8:30–10:00 PM',
    detail:
      'Breakfast: 8:30 AM – 10:30 AM. Lunch: 1:00 PM – 3:00 PM. Dinner: 8:30 PM – 10:00 PM.',
  },
  {
    id: 'quiet-hours',
    title: 'Quiet Hours',
    summary: '10:00 PM to 7:00 AM',
    detail:
      'Please maintain silence from 10:00 PM to 7:00 AM and respect other guests and neighbours.',
  },
  {
    id: 'food',
    title: 'Food & Dining Area',
    summary: 'Served in the designated dining area',
    detail:
      'Meals are served in the designated dining area. Please avoid carrying food into the rooms to prevent spills and stains.',
  },
  {
    id: 'smoking',
    title: 'Smoking',
    summary: 'Designated outdoor areas only',
    detail:
      'Smoking is permitted only in designated areas. Please use the ashtray provided and dispose of cigarette butts properly.',
  },
  {
    id: 'cleanliness',
    title: 'Cleanliness',
    summary: 'Keep rooms and common areas clean',
    detail:
      'Please use the dustbins provided and help us keep the rooms and common areas clean.',
  },
  {
    id: 'towels-linen',
    title: 'Towels & Linen',
    summary: 'Keep homestay items on property',
    detail:
      'Please do not take towels, blankets, linen or other homestay items outside the property.',
  },
  {
    id: 'electricity',
    title: 'Electricity',
    summary: 'Switch off appliances when leaving',
    detail:
      'Please switch off lights, geyser/heater and electrical appliances when leaving the room.',
  },
  {
    id: 'care-of-property',
    title: 'Care of Property',
    summary: 'Damage or loss is chargeable',
    detail:
      'Please take care of the room and homestay property. Any damage, breakage, stains or loss caused during your stay will be chargeable.',
  },
  {
    id: 'privacy',
    title: 'Privacy',
    summary: 'Respect shared space and privacy',
    detail:
      'We respect the privacy of all our guests and employees. Kindly maintain everyone’s privacy and personal space.',
  },
  {
    id: 'assistance',
    title: 'Assistance',
    summary: 'Contact the host family anytime',
    detail:
      'If you need anything or notice any issue, please contact the management. We are happy to assist.',
  },
  {
    id: 'check-out',
    title: 'Check-out Time',
    summary: '11:00 AM',
    detail: 'Standard guest check-out time is 11:00 AM.',
  },
] as const;

export const GUIDELINES_CLOSING_NOTE =
  'Thank you for helping us keep The Mukhian Homestay clean, peaceful and comfortable for everyone.';
