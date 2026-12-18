import { LANGUAGE_PACKS } from '../data';
import { CEFR_ORDER } from './placement';
import type { CefrLevel, LanguageCode, LessonChallenge } from '../types/curriculum';

export type QuickDrillMode = 'listen' | 'spot-mistake' | 'build' | 'mixed';

export interface QuickDrillConfig {
  mode: QuickDrillMode;
  title: string;
  subtitle: string;
  xpReward: number;
  challenges: LessonChallenge[];
}

export interface QuickDrillMeta {
  mode: QuickDrillMode;
  title: string;
  description: string;
  badge: string;
  count: number;
}

export const QUICK_DRILL_MODES: QuickDrillMeta[] = [
  {
    mode: 'listen',
    title: 'Latihan Dengar Kilat',
    description: 'Asah telinga lewat 5 kalimat audio penutur asli (normal & lambat).',
    badge: 'Audio',
    count: 5
  },
  {
    mode: 'spot-mistake',
    title: 'Berburu Kesalahan',
    description: 'Temukan bagian kalimat yang tidak alami seperti penutur asli.',
    badge: 'Koreksi',
    count: 5
  },
  {
    mode: 'build',
    title: 'Susun Kalimat Cepat',
    description: 'Rangkai potongan kata menjadi struktur kalimat yang tepat.',
    badge: 'Struktur',
    count: 5
  },
  {
    mode: 'mixed',
    title: 'Campuran Kilat 2 Menit',
    description: 'Paket kilat acak: dengar, isi rumpang, koreksi, susun, dan ketik.',
    badge: 'Acak',
    count: 5
  }
];

function shuffleWithSeed<T>(items: T[], seed: number): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.abs((i * 13 + seed * 7 + 5) % (i + 1));
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy;
}

interface TaggedChallenge {
  challenge: LessonChallenge;
  tierDist: number;
}

export function buildQuickDrill(
  language: LanguageCode,
  preferredLevel: CefrLevel,
  mode: QuickDrillMode,
  seed: number = Date.now()
): QuickDrillConfig {
  const pack = LANGUAGE_PACKS[language];
  const prefIdx = Math.max(0, CEFR_ORDER.indexOf(preferredLevel));

  const allTagged: TaggedChallenge[] = [];
  for (const unit of pack.units) {
    const unitIdx = Math.max(0, CEFR_ORDER.indexOf(unit.level));
    const tierDist = Math.abs(unitIdx - prefIdx);
    for (const lesson of unit.lessons) {
      for (const challenge of lesson.challenges) {
        allTagged.push({ challenge, tierDist });
      }
    }
  }

  // Sort by proximity to user's preferred CEFR level while randomizing within each proximity bucket
  const randomized = shuffleWithSeed(allTagged, seed).sort((a, b) => a.tierDist - b.tierDist);

  const meta = QUICK_DRILL_MODES.find((m) => m.mode === mode) ?? QUICK_DRILL_MODES[3];
  const chosen: LessonChallenge[] = [];
  const usedIds = new Set<string>();

  function pickKind(kind: LessonChallenge['kind'], limit: number) {
    for (const item of randomized) {
      if (chosen.length >= meta.count) break;
      if (item.challenge.kind !== kind) continue;
      if (usedIds.has(item.challenge.id)) continue;
      usedIds.add(item.challenge.id);
      chosen.push(item.challenge);
      limit -= 1;
      if (limit <= 0) break;
    }
  }

  if (mode === 'listen') {
    pickKind('listen', 5);
  } else if (mode === 'spot-mistake') {
    pickKind('spot-mistake', 5);
  } else if (mode === 'build') {
    pickKind('build', 5);
  } else {
    pickKind('listen', 1);
    pickKind('spot-mistake', 1);
    pickKind('fill-blank', 1);
    pickKind('build', 1);
    pickKind('type', 1);
  }

  // Fill any shortfall (if ever < 5) with clean non-match challenges
  for (const item of randomized) {
    if (chosen.length >= meta.count) break;
    if (item.challenge.kind === 'match') continue;
    if (usedIds.has(item.challenge.id)) continue;
    usedIds.add(item.challenge.id);
    chosen.push(item.challenge);
  }

  return {
    mode,
    title: `${meta.title} (${pack.nativeName})`,
    subtitle: meta.description,
    xpReward: 25,
    challenges: chosen
  };
}
