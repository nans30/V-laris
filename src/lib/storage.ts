import type {
  CefrLevel,
  LanguageCode,
  LessonChallenge,
  SrsRecord,
  UserState,
  VocabItem
} from '../types/curriculum';

const STORAGE_KEY = 'volaris_language_app_v1';
const LEGACY_STORAGE_KEY = 'tutur_language_app_v1';
const DAY_MS = 24 * 60 * 60 * 1000;

export function getTodayKey(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getYesterdayKey(): string {
  const d = new Date(Date.now() - DAY_MS);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function createInitialUserState(): UserState {
  const prefersDark =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-color-scheme: dark)').matches;

  return {
    activeLanguage: 'en',
    dailyGoalXp: 50,
    todayXp: 0,
    todayDate: getTodayKey(),
    streakDays: 0,
    lastActiveDate: null,
    theme: prefersDark ? 'dark' : 'light',
    languages: {
      en: { completedLessonIds: [], xp: 0, preferredLevel: 'A1.1' },
      de: { completedLessonIds: [], xp: 0, preferredLevel: 'A1.1' },
      fr: { completedLessonIds: [], xp: 0, preferredLevel: 'A1.1' },
      es: { completedLessonIds: [], xp: 0, preferredLevel: 'A1.1' }
    },
    srs: {}
  };
}

export interface LoadStateResult {
  state: UserState;
  error: string | null;
}

function normalizeLevel(raw: unknown): CefrLevel {
  if (raw === 'A1.1' || raw === 'A1.2' || raw === 'A2' || raw === 'B1' || raw === 'B2') {
    return raw;
  }
  return 'A1.1';
}

export function loadUserState(): LoadStateResult {
  try {
    const raw =
      window.localStorage.getItem(STORAGE_KEY) ??
      window.localStorage.getItem(LEGACY_STORAGE_KEY);
    if (!raw) {
      return { state: createInitialUserState(), error: null };
    }
    const parsed = JSON.parse(raw) as Partial<UserState>;
    if (!parsed || typeof parsed !== 'object' || !parsed.languages) {
      throw new Error('Format data progres lokal tidak valid.');
    }

    const base = createInitialUserState();
    const today = getTodayKey();
    const sameDay = parsed.todayDate === today;

    let streakDays = typeof parsed.streakDays === 'number' ? parsed.streakDays : 0;
    if (
      parsed.lastActiveDate &&
      parsed.lastActiveDate !== today &&
      parsed.lastActiveDate !== getYesterdayKey()
    ) {
      streakDays = 0;
    }

    const merged: UserState = {
      activeLanguage: parsed.activeLanguage ?? base.activeLanguage,
      dailyGoalXp: typeof parsed.dailyGoalXp === 'number' ? parsed.dailyGoalXp : base.dailyGoalXp,
      todayXp: sameDay && typeof parsed.todayXp === 'number' ? parsed.todayXp : 0,
      todayDate: today,
      streakDays,
      lastActiveDate: parsed.lastActiveDate ?? null,
      theme: parsed.theme === 'dark' || parsed.theme === 'light' ? parsed.theme : base.theme,
      languages: {
        en: {
          ...base.languages.en,
          ...(parsed.languages.en ?? {}),
          preferredLevel: normalizeLevel(parsed.languages.en?.preferredLevel)
        },
        de: {
          ...base.languages.de,
          ...(parsed.languages.de ?? {}),
          preferredLevel: normalizeLevel(parsed.languages.de?.preferredLevel)
        },
        fr: {
          ...base.languages.fr,
          ...(parsed.languages.fr ?? {}),
          preferredLevel: normalizeLevel(parsed.languages.fr?.preferredLevel)
        },
        es: {
          ...base.languages.es,
          ...(parsed.languages.es ?? {}),
          preferredLevel: normalizeLevel(parsed.languages.es?.preferredLevel)
        }
      },
      srs: parsed.srs && typeof parsed.srs === 'object' ? parsed.srs : {}
    };

    return { state: merged, error: null };
  } catch {
    return {
      state: createInitialUserState(),
      error:
        'Data progres lokal gagal dibaca atau rusak. Kamu bisa lanjut dengan data baru atau reset penyimpanan lokal.'
    };
  }
}

export function saveUserState(state: UserState): string | null {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return null;
  } catch {
    return 'Progres tidak dapat disimpan ke penyimpanan browser. Pastikan ruang penyimpanan tidak penuh.';
  }
}

export function clearUserState(): UserState {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
    window.localStorage.removeItem(LEGACY_STORAGE_KEY);
  } catch {
    // Ignore storage removal errors when unavailable.
  }
  return createInitialUserState();
}

export function computeLevel(xp: number): { level: number; currentXp: number; nextLevelXp: number } {
  const xpPerLevel = 120;
  const level = Math.floor(xp / xpPerLevel) + 1;
  const currentXp = xp % xpPerLevel;
  return { level, currentXp, nextLevelXp: xpPerLevel };
}

export function recordVocabOutcome(
  srsMap: Record<string, SrsRecord>,
  vocab: VocabItem,
  wasCorrect: boolean
): Record<string, SrsRecord> {
  const now = Date.now();
  const existing = srsMap[vocab.id];

  if (!wasCorrect) {
    return {
      ...srsMap,
      [vocab.id]: {
        vocabId: vocab.id,
        language: vocab.language,
        term: vocab.term,
        meaningId: vocab.meaningId,
        exampleSentence: vocab.exampleSentence,
        exampleTranslationId: vocab.exampleTranslationId,
        mistakes: (existing?.mistakes ?? 0) + 1,
        correctStreak: 0,
        intervalDays: 0,
        // Make missed phrases immediately eligible for resurfacing in the next session.
        nextReviewAt: now,
        lastSeenAt: now
      }
    };
  }

  const nextStreak = (existing?.correctStreak ?? 0) + 1;
  const intervalSchedule = [1, 3, 7, 14, 30];
  const intervalDays = intervalSchedule[Math.min(nextStreak - 1, intervalSchedule.length - 1)];

  return {
    ...srsMap,
    [vocab.id]: {
      vocabId: vocab.id,
      language: vocab.language,
      term: vocab.term,
      meaningId: vocab.meaningId,
      exampleSentence: vocab.exampleSentence,
      exampleTranslationId: vocab.exampleTranslationId,
      mistakes: existing?.mistakes ?? 0,
      correctStreak: nextStreak,
      intervalDays,
      nextReviewAt: now + intervalDays * DAY_MS,
      lastSeenAt: now
    }
  };
}

export function applySessionCompletion(
  state: UserState,
  language: LanguageCode,
  lessonId: string | null,
  earnedXp: number,
  updatedSrs: Record<string, SrsRecord>
): UserState {
  const today = getTodayKey();
  const yesterday = getYesterdayKey();
  const prevLang = state.languages[language];
  const completedSet = new Set(prevLang.completedLessonIds);
  if (lessonId) {
    completedSet.add(lessonId);
  }

  let nextStreak = state.streakDays;
  if (state.lastActiveDate !== today) {
    nextStreak = state.lastActiveDate === yesterday ? state.streakDays + 1 : 1;
  }

  const nextTodayXp = state.todayDate === today ? state.todayXp + earnedXp : earnedXp;

  return {
    ...state,
    todayDate: today,
    todayXp: nextTodayXp,
    streakDays: nextStreak,
    lastActiveDate: today,
    srs: updatedSrs,
    languages: {
      ...state.languages,
      [language]: {
        ...prevLang,
        xp: prevLang.xp + earnedXp,
        completedLessonIds: Array.from(completedSet)
      }
    }
  };
}

export function getDueSrsRecords(
  srsMap: Record<string, SrsRecord>,
  language: LanguageCode
): SrsRecord[] {
  const now = Date.now();
  return Object.values(srsMap)
    .filter((rec) => rec.language === language && rec.nextReviewAt <= now)
    .sort((a, b) => {
      if (b.mistakes !== a.mistakes) return b.mistakes - a.mistakes;
      return a.nextReviewAt - b.nextReviewAt;
    });
}

export function buildSrsChallenge(record: SrsRecord, distractorMeanings: string[]): LessonChallenge {
  const cleanDistractors = distractorMeanings
    .filter((m) => m.toLowerCase() !== record.meaningId.toLowerCase())
    .slice(0, 3);

  const options = [record.meaningId, ...cleanDistractors].sort((a, b) => a.localeCompare(b));

  if (record.mistakes >= 2 && record.correctStreak === 0) {
    return {
      id: `srs-type-${record.vocabId}`,
      kind: 'type',
      promptId: `Ulangan Memori: Ketik ungkapan untuk "${record.meaningId}" yang melengkapi kalimat alami di bawah ini.`,
      contextSnippet: record.exampleSentence.replace(
        new RegExp(record.term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i'),
        '_____'
      ),
      targetVocabId: record.vocabId,
      acceptedAnswers: [record.term],
      naturalAnswer: record.term,
      conciseExplanationId: `Dalam konteks "${record.exampleSentence}", penutur asli memakai "${record.term}" untuk menyebut "${record.meaningId}".`,
      isReviewCard: true,
      sourceLessonTitle: 'Antrean Spaced Repetition'
    };
  }

  return {
    id: `srs-mcq-${record.vocabId}`,
    kind: 'mcq',
    promptId: `Ulangan Memori: Apa arti ungkapan "${record.term}" dalam kalimat ini?`,
    contextSnippet: record.exampleSentence,
    targetVocabId: record.vocabId,
    options,
    acceptedAnswers: [record.meaningId],
    naturalAnswer: record.meaningId,
    conciseExplanationId: `Kalimat lengkapnya berarti: "${record.exampleTranslationId}". Ungkapan "${record.term}" muncul lagi karena perlu diperkuat di memori.`,
    isReviewCard: true,
    sourceLessonTitle: 'Antrean Spaced Repetition'
  };
}

export function updatePreferredLevel(
  state: UserState,
  language: LanguageCode,
  level: CefrLevel
): UserState {
  return {
    ...state,
    languages: {
      ...state.languages,
      [language]: {
        ...state.languages[language],
        preferredLevel: level
      }
    }
  };
}

export function applyPlacementCompletion(
  state: UserState,
  language: LanguageCode,
  recommendedLevel: CefrLevel,
  earnedXp: number,
  unlockLessonIds: string[]
): UserState {
  const today = getTodayKey();
  const yesterday = getYesterdayKey();
  const prevLang = state.languages[language];
  const completedSet = new Set(prevLang.completedLessonIds);
  for (const id of unlockLessonIds) {
    completedSet.add(id);
  }

  let nextStreak = state.streakDays;
  if (state.lastActiveDate !== today) {
    nextStreak = state.lastActiveDate === yesterday ? state.streakDays + 1 : 1;
  }

  const nextTodayXp = state.todayDate === today ? state.todayXp + earnedXp : earnedXp;

  return {
    ...state,
    todayDate: today,
    todayXp: nextTodayXp,
    streakDays: nextStreak,
    lastActiveDate: today,
    languages: {
      ...state.languages,
      [language]: {
        ...prevLang,
        xp: prevLang.xp + earnedXp,
        preferredLevel: recommendedLevel,
        completedLessonIds: Array.from(completedSet)
      }
    }
  };
}
