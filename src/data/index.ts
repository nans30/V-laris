import type { LanguageCode, LanguagePack, Lesson, VocabItem } from '../types/curriculum';
import { englishUnits } from './curriculumEn';
import { germanUnits } from './curriculumDe';
import { frenchUnits } from './curriculumFr';
import { spanishUnits } from './curriculumEs';

export const LANGUAGE_PACKS: Record<LanguageCode, LanguagePack> = {
  en: {
    code: 'en',
    nameId: 'Bahasa Inggris',
    nativeName: 'English',
    speechLocale: 'en-US',
    diacritics: [],
    tagline: 'Percakapan kafe, perkenalan, arah kota, dan komunikasi kerja sehari-hari.',
    units: englishUnits
  },
  de: {
    code: 'de',
    nameId: 'Bahasa Jerman',
    nativeName: 'Deutsch',
    speechLocale: 'de-DE',
    diacritics: ['ä', 'ö', 'ü', 'ß', 'Ä', 'Ö', 'Ü'],
    tagline: 'Pola sopan di toko roti, restoran, stasiun kereta, dan janji temu.',
    units: germanUnits
  },
  fr: {
    code: 'fr',
    nameId: 'Bahasa Prancis',
    nativeName: 'Français',
    speechLocale: 'fr-FR',
    diacritics: ['é', 'è', 'ê', 'à', 'ç', 'ô', 'û'],
    tagline: 'Sopan santun boulangerie, arah metro, rutinitas, dan ajakan santai.',
    units: frenchUnits
  },
  es: {
    code: 'es',
    nameId: 'Bahasa Spanyol',
    nativeName: 'Español',
    speechLocale: 'es-ES',
    diacritics: ['á', 'é', 'í', 'ó', 'ú', 'ñ', '¿', '¡'],
    tagline: 'Obrolan hangat di kafe, tiket kereta, dan rencana akhir pekan.',
    units: spanishUnits
  }
};

export const LANGUAGE_LIST: LanguagePack[] = [
  LANGUAGE_PACKS.en,
  LANGUAGE_PACKS.de,
  LANGUAGE_PACKS.fr,
  LANGUAGE_PACKS.es
];

export function getAllLessonsForLanguage(code: LanguageCode): Lesson[] {
  return LANGUAGE_PACKS[code].units.flatMap((u) => u.lessons);
}

export function getLessonById(code: LanguageCode, lessonId: string): Lesson | undefined {
  return getAllLessonsForLanguage(code).find((l) => l.id === lessonId);
}

export function getAllVocabForLanguage(code: LanguageCode): VocabItem[] {
  return getAllLessonsForLanguage(code).flatMap((l) => l.newVocab);
}

export function getVocabMap(code: LanguageCode): Record<string, VocabItem> {
  const map: Record<string, VocabItem> = {};
  for (const item of getAllVocabForLanguage(code)) {
    map[item.id] = item;
  }
  return map;
}
