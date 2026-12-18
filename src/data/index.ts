import type { LanguageCode, LanguagePack, Lesson, VocabItem } from '../types/curriculum';
import materiEn from './materiEn.json';
import materiDe from './materiDe.json';
import materiFr from './materiFr.json';
import materiEs from './materiEs.json';

export const LANGUAGE_PACKS: Record<LanguageCode, LanguagePack> = {
  en: materiEn as LanguagePack,
  de: materiDe as LanguagePack,
  fr: materiFr as LanguagePack,
  es: materiEs as LanguagePack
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
