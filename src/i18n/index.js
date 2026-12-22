import {branches} from './branches'
import en from './en';
import hi from './hi';
import ne from './ne';
import { journey } from './journey';

export const TRANSLATIONS = { en, hi, ne };

export const LANGUAGES = [
  { code: 'en', label: 'English', native: 'English' },
  { code: 'ne', label: 'Nepali', native: 'नेपाली' },
  { code: 'hi', label: 'Hindi', native: 'हिन्दी' },
];

export function t(lang, key, fallback = '') {
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
  return dict[key] ?? (journey[key]??branches[key])?.[{en:0,hi:1,ne:2}[lang] ?? 0] ?? TRANSLATIONS.en[key] ?? fallback ?? key;
}
