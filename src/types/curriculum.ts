export type LanguageCode = 'en' | 'de' | 'fr' | 'es';

export type CefrLevel = 'A1.1' | 'A1.2' | 'A2' | 'B1' | 'B2';

export type SectionId = 'rookie' | 'explorer' | 'traveler' | 'trailblazer' | 'vanguard';

export interface SectionMeta {
  id: SectionId;
  order: number;
  title: string;
  subtitleId: string;
  cefrRange: string;
}

export interface VocabItem {
  id: string;
  language: LanguageCode;
  term: string;
  pronunciation: string;
  contextClue: string;
  meaningId: string;
  exampleSentence: string;
  exampleTranslationId: string;
  unitId: string;
  lessonId: string;
}

export interface DialogueLine {
  speaker: string;
  text: string;
  translationId: string;
  highlightTerms: string[];
}

export type ChallengeKind =
  | 'mcq'
  | 'build'
  | 'type'
  | 'listen'
  | 'match'
  | 'fill-blank'
  | 'spot-mistake'
  | 'micro-story'
  | 'boss-review';

export interface LessonChallenge {
  id: string;
  kind: ChallengeKind;
  promptId: string;
  contextSnippet?: string;
  audioText?: string;
  hint?: string;
  targetVocabId: string;
  options?: string[];
  wordBank?: string[];
  matchPairs?: Array<{ id: string; left: string; right: string }>;
  acceptedAnswers: string[];
  naturalAnswer: string;
  conciseExplanationId: string;
  isReviewCard?: boolean;
  sourceLessonTitle?: string;
}

export interface Lesson {
  id: string;
  unitId: string;
  language: LanguageCode;
  order: number;
  title: string;
  topicNote: string;
  culturalTip?: string;
  estimatedMinutes: number;
  xpReward: number;
  isBossReview?: boolean;
  passageTitle: string;
  passageType: 'dialog' | 'paragraf';
  lines: DialogueLine[];
  newVocab: VocabItem[];
  challenges: LessonChallenge[];
}

export interface CommonTrap {
  wrong: string;
  right: string;
  noteId: string;
}

export interface UnitGuidebook {
  grammarFocus: string;
  culturalNote: string;
  commonTraps?: CommonTrap[];
  keyPhrases: Array<{ phrase: string; meaningId: string }>;
}

export interface Unit {
  id: string;
  language: LanguageCode;
  level: CefrLevel;
  section?: SectionMeta;
  order: number;
  title: string;
  description: string;
  guidebook: UnitGuidebook;
  lessons: Lesson[];
}

export interface LanguagePack {
  code: LanguageCode;
  nameId: string;
  nativeName: string;
  speechLocale: string;
  diacritics: string[];
  tagline: string;
  units: Unit[];
}

export interface SrsRecord {
  vocabId: string;
  language: LanguageCode;
  term: string;
  meaningId: string;
  exampleSentence: string;
  exampleTranslationId: string;
  mistakes: number;
  correctStreak: number;
  intervalDays: number;
  nextReviewAt: number;
  lastSeenAt: number;
}

export interface LanguageProgress {
  completedLessonIds: string[];
  xp: number;
  preferredLevel: CefrLevel;
}

export interface UserState {
  activeLanguage: LanguageCode;
  dailyGoalXp: number;
  todayXp: number;
  todayDate: string;
  streakDays: number;
  lastActiveDate: string | null;
  theme: 'light' | 'dark';
  languages: Record<LanguageCode, LanguageProgress>;
  srs: Record<string, SrsRecord>;
}
