export type NavIconKey =
  | 'home'
  | 'kitchen'
  | 'explore'
  | 'wifi'
  | 'guide'
  | 'help';

export interface NavItem {
  id: NavIconKey;
  label: string;
  href: '/home' | '/kitchen' | '/explore' | '/wifi' | '/guide' | '/help';
}

export const GUEST_NAV_ITEMS: readonly NavItem[] = [
  { id: 'home', label: 'Home', href: '/home' },
  { id: 'kitchen', label: 'Kitchen', href: '/kitchen' },
  { id: 'explore', label: 'Explore', href: '/explore' },
  { id: 'wifi', label: 'Wi-Fi', href: '/wifi' },
  { id: 'guide', label: 'Guide', href: '/guide' },
  { id: 'help', label: 'Help', href: '/help' },
] as const;

export const DESKTOP_NAV_ITEMS: readonly NavItem[] = [
  { id: 'home', label: 'Home', href: '/home' },
  { id: 'kitchen', label: 'Kitchen', href: '/kitchen' },
  { id: 'explore', label: 'Explore', href: '/explore' },
  { id: 'wifi', label: 'Wi-Fi', href: '/wifi' },
  { id: 'guide', label: 'Guide', href: '/guide' },
  { id: 'help', label: 'Help', href: '/help' },
] as const;

export const GUEST_ENTRY_STORAGE_KEY = 'mukhian_guest_entered';

export const LEGACY_HASH_ROUTES: Record<string, string> = {
  '#home': '/home',
  '#dashboard': '/home',
  '#kitchen': '/kitchen',
  '#menu': '/kitchen',
  '#meals': '/kitchen',
  '#food': '/kitchen',
  '#food-timings': '/kitchen',
  '#explore': '/explore',
  '#wifi': '/wifi',
  '#wi-fi': '/wifi',
  '#guide': '/guide',
  '#guidelines': '/guide',
  '#rules': '/guide',
  '#house-rules': '/guide',
  '#help': '/help',
  '#contact': '/help',
  '#assistance': '/help',
};
