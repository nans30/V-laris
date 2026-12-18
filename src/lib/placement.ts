import { LANGUAGE_PACKS } from '../data';
import type { CefrLevel, LanguageCode, LessonChallenge } from '../types/curriculum';

export const CEFR_ORDER: CefrLevel[] = ['A1.1', 'A1.2', 'A2', 'B1', 'B2'];

export interface PlacementQuestion {
  challenge: LessonChallenge;
  level: CefrLevel;
  tierIndex: number;
  unitId: string;
  unitTitle: string;
}

export interface PlacementAnswerRecord {
  question: PlacementQuestion;
  isCorrect: boolean;
  skipped: boolean;
}

export interface PlacementResult {
  recommendedLevel: CefrLevel;
  recommendedUnitId: string;
  recommendedSectionTitle: string;
  correctCount: number;
  totalQuestions: number;
  records: PlacementAnswerRecord[];
}

const DIAGNOSTIC_KINDS = new Set([
  'mcq',
  'fill-blank',
  'spot-mistake',
  'boss-review',
  'micro-story',
  'listen'
]);

export function buildPlacementPools(language: LanguageCode): Record<number, PlacementQuestion[]> {
  const pack = LANGUAGE_PACKS[language];
  const pools: Record<number, PlacementQuestion[]> = { 0: [], 1: [], 2: [], 3: [], 4: [] };

  for (const unit of pack.units) {
    const tierIndex = CEFR_ORDER.indexOf(unit.level);
    if (tierIndex < 0) continue;

    // Prefer non-listen text-clear diagnostic questions first so users without audio still have crisp context.
    const candidates: PlacementQuestion[] = [];
    const listenFallbacks: PlacementQuestion[] = [];

    for (const lesson of unit.lessons) {
      for (const challenge of lesson.challenges) {
        if (!DIAGNOSTIC_KINDS.has(challenge.kind)) continue;
        if (!challenge.options || challenge.options.length < 2) continue;
        const item: PlacementQuestion = {
          challenge,
          level: unit.level,
          tierIndex,
          unitId: unit.id,
          unitTitle: unit.title
        };
        if (challenge.kind === 'listen') {
          listenFallbacks.push(item);
        } else {
          candidates.push(item);
        }
      }
    }

    pools[tierIndex] = [...candidates, ...listenFallbacks];
  }

  return pools;
}

export function pickNextPlacementQuestion(
  pools: Record<number, PlacementQuestion[]>,
  targetTier: number,
  usedChallengeIds: Set<string>
): PlacementQuestion | null {
  const clamped = Math.max(0, Math.min(4, targetTier));
  const searchOrder = [clamped];
  for (let delta = 1; delta <= 4; delta += 1) {
    if (clamped + delta <= 4) searchOrder.push(clamped + delta);
    if (clamped - delta >= 0) searchOrder.push(clamped - delta);
  }

  for (const tier of searchOrder) {
    const pool = pools[tier] ?? [];
    const found = pool.find((q) => !usedChallengeIds.has(q.challenge.id));
    if (found) return found;
  }

  return null;
}

export function computeNextTier(currentTier: number, isCorrect: boolean): number {
  if (isCorrect) {
    return Math.min(4, currentTier + 1);
  }
  return Math.max(0, currentTier - 1);
}

export function computePlacementResult(
  language: LanguageCode,
  records: PlacementAnswerRecord[]
): PlacementResult {
  const pack = LANGUAGE_PACKS[language];
  const correctCount = records.filter((r) => r.isCorrect).length;

  let highestPassedTier = -1;
  for (const rec of records) {
    if (rec.isCorrect && rec.question.tierIndex > highestPassedTier) {
      highestPassedTier = rec.question.tierIndex;
    }
  }

  // Conservative, realistic CEFR placement:
  // Passing a tier proves readiness for that tier (or next tier if strong overall).
  let recommendedTier = 0;
  if (correctCount === 0) {
    recommendedTier = 0;
  } else if (correctCount >= 4 && highestPassedTier >= 4) {
    recommendedTier = 4;
  } else if (correctCount >= 3 && highestPassedTier >= 3) {
    recommendedTier = 3;
  } else if (correctCount >= 2 && highestPassedTier >= 2) {
    recommendedTier = 2;
  } else if (correctCount >= 2 && highestPassedTier >= 1) {
    recommendedTier = 1;
  } else {
    recommendedTier = 0;
  }

  const recommendedLevel = CEFR_ORDER[recommendedTier];
  const unit =
    pack.units.find((u) => u.level === recommendedLevel) ?? pack.units[0];

  return {
    recommendedLevel,
    recommendedUnitId: unit.id,
    recommendedSectionTitle: unit.section?.title ?? `Tingkat ${recommendedLevel}`,
    correctCount,
    totalQuestions: records.length,
    records
  };
}

export function getLessonIdsBelowLevel(language: LanguageCode, targetLevel: CefrLevel): string[] {
  const pack = LANGUAGE_PACKS[language];
  const targetIdx = CEFR_ORDER.indexOf(targetLevel);
  if (targetIdx <= 0) return [];

  const ids: string[] = [];
  for (const unit of pack.units) {
    const unitIdx = CEFR_ORDER.indexOf(unit.level);
    if (unitIdx >= 0 && unitIdx < targetIdx) {
      for (const lesson of unit.lessons) {
        ids.push(lesson.id);
      }
    }
  }
  return ids;
}
