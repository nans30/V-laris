import { useCallback, useEffect, useMemo, useState } from 'react';
import { LANGUAGE_PACKS } from '../data';
import { CEFR_ORDER } from '../lib/placement';
import {
  playCorrectChime,
  playTapPop,
  playVictoryChord,
  playWrongThud
} from '../lib/soundFx';
import { speakText, stopSpeech } from '../lib/speech';
import { recordVocabOutcome } from '../lib/storage';
import type { CefrLevel, LanguageCode, SrsRecord, VocabItem } from '../types/curriculum';
import {
  CheckMarkIcon,
  CloseMarkIcon,
  RepeatCycleIcon,
  SpeakerIcon
} from './Icons';
import { VolarisCompanion } from './Illustrations';

export type FlashcardFilterMode = 'due' | 'learned' | 'all' | CefrLevel;

interface FlashcardDeckProps {
  language: LanguageCode;
  initialMode: FlashcardFilterMode;
  completedLessonIds: string[];
  dueVocabIds: Set<string>;
  initialSrsMap: Record<string, SrsRecord>;
  onComplete: (result: {
    earnedXp: number;
    updatedSrs: Record<string, SrsRecord>;
  }) => void;
  onExit: () => void;
}

interface DeckCard {
  vocab: VocabItem;
  level: CefrLevel;
}

const ROUND_SIZE = 10;

function shuffleCards<T>(items: T[], seed: number): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = (i * 11 + seed * 7 + 3) % (i + 1);
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy;
}

export function FlashcardDeck({
  language,
  initialMode,
  completedLessonIds,
  dueVocabIds,
  initialSrsMap,
  onComplete,
  onExit
}: FlashcardDeckProps) {
  const pack = LANGUAGE_PACKS[language];
  const completedSet = useMemo(() => new Set(completedLessonIds), [completedLessonIds]);

  const allCards = useMemo<DeckCard[]>(
    () =>
      pack.units.flatMap((u) =>
        u.lessons.flatMap((l) => l.newVocab.map((vocab) => ({ vocab, level: u.level })))
      ),
    [pack]
  );

  const learnedCards = useMemo<DeckCard[]>(
    () =>
      pack.units.flatMap((u) =>
        u.lessons
          .filter((l) => completedSet.has(l.id))
          .flatMap((l) => l.newVocab.map((vocab) => ({ vocab, level: u.level })))
      ),
    [pack, completedSet]
  );

  const dueCards = useMemo<DeckCard[]>(
    () => allCards.filter((c) => dueVocabIds.has(c.vocab.id)),
    [allCards, dueVocabIds]
  );

  // Pick a valid initial filter mode that has cards available
  const resolvedInitialMode: FlashcardFilterMode = useMemo(() => {
    if (initialMode === 'due' && dueCards.length > 0) return 'due';
    if (initialMode === 'learned' && learnedCards.length > 0) return 'learned';
    return 'all';
  }, [initialMode, dueCards.length, learnedCards.length]);

  const [mode, setMode] = useState<FlashcardFilterMode>(resolvedInitialMode);
  const [reverseSide, setReverseSide] = useState(false);
  const [shuffleSeed, setShuffleSeed] = useState(1);
  const [roundOffset, setRoundOffset] = useState(0);

  const sourcePool = useMemo<DeckCard[]>(() => {
    if (mode === 'due') return dueCards;
    if (mode === 'learned') return learnedCards;
    if (mode === 'all') return allCards;
    return allCards.filter((c) => c.level === mode);
  }, [mode, dueCards, learnedCards, allCards]);

  const orderedPool = useMemo(
    () => shuffleCards(sourcePool, shuffleSeed),
    [sourcePool, shuffleSeed]
  );

  const buildDeckSlice = useCallback(
    (pool: DeckCard[], offset: number) => {
      if (pool.length === 0) return [];
      const start = offset % pool.length;
      const rotated = [...pool.slice(start), ...pool.slice(0, start)];
      return rotated.slice(0, Math.min(ROUND_SIZE, pool.length));
    },
    []
  );

  const [deck, setDeck] = useState<DeckCard[]>(() => buildDeckSlice(orderedPool, 0));
  const [cardIdx, setCardIdx] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [rememberedCount, setRememberedCount] = useState(0);
  const [missedCount, setMissedCount] = useState(0);
  const [srsState, setSrsState] = useState<Record<string, SrsRecord>>(initialSrsMap);
  const [finished, setFinished] = useState(false);
  const [savedRound, setSavedRound] = useState(false);
  const [speechError, setSpeechError] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      stopSpeech();
    };
  }, []);

  function resetDeck(nextMode: FlashcardFilterMode, nextSeed: number, nextOffset: number) {
    stopSpeech();
    const nextPool =
      nextMode === 'due'
        ? dueCards
        : nextMode === 'learned'
        ? learnedCards
        : nextMode === 'all'
        ? allCards
        : allCards.filter((c) => c.level === nextMode);
    const shuffled = shuffleCards(nextPool, nextSeed);
    setDeck(buildDeckSlice(shuffled, nextOffset));
    setCardIdx(0);
    setIsFlipped(false);
    setRememberedCount(0);
    setMissedCount(0);
    setFinished(false);
    setSavedRound(false);
  }

  function handleChangeMode(nextMode: FlashcardFilterMode) {
    playTapPop();
    setMode(nextMode);
    setRoundOffset(0);
    resetDeck(nextMode, shuffleSeed, 0);
  }

  function handleShuffle() {
    playTapPop();
    const nextSeed = shuffleSeed + 1;
    setShuffleSeed(nextSeed);
    setRoundOffset(0);
    resetDeck(mode, nextSeed, 0);
  }

  const currentCard = deck[cardIdx] ?? null;

  const playAudio = useCallback(
    (text: string, rate = 0.94) => {
      setSpeechError(null);
      speakText(text, pack.speechLocale, rate, {
        onError: (msg) => setSpeechError(msg)
      });
    },
    [pack.speechLocale]
  );

  const handleRate = useCallback(
    (known: boolean) => {
      if (!currentCard || !isFlipped) return;
      stopSpeech();

      const nextSrs = recordVocabOutcome(srsState, currentCard.vocab, known);
      setSrsState(nextSrs);

      if (known) {
        playCorrectChime();
        setRememberedCount((c) => c + 1);
      } else {
        playWrongThud();
        setMissedCount((c) => c + 1);
      }

      const nextDeck =
        !known && deck.length < ROUND_SIZE + 4
          ? [...deck, currentCard]
          : deck;

      if (!known && nextDeck !== deck) {
        setDeck(nextDeck);
      }

      if (cardIdx + 1 >= nextDeck.length) {
        playVictoryChord();
        setFinished(true);
        if (!savedRound) {
          setSavedRound(true);
          onComplete({
            earnedXp: 20,
            updatedSrs: nextSrs
          });
        }
      } else {
        setCardIdx((idx) => idx + 1);
        setIsFlipped(false);
      }
    },
    [currentCard, isFlipped, srsState, deck, cardIdx, savedRound, onComplete]
  );

  // Keyboard shortcuts: Space/Enter to flip, 1 = Belum Ingat, 2 = Sudah Ingat
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (finished || !currentCard) return;
      const target = event.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;

      if (event.code === 'Space') {
        event.preventDefault();
        playTapPop();
        setIsFlipped((v) => !v);
      } else if (isFlipped && event.key === '1') {
        event.preventDefault();
        handleRate(false);
      } else if (isFlipped && event.key === '2') {
        event.preventDefault();
        handleRate(true);
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [finished, currentCard, isFlipped, handleRate]);

  const progressPct =
    finished
      ? 100
      : deck.length > 0
      ? Math.round((cardIdx / deck.length) * 100)
      : 0;

  return (
    <div className="session-shell">
      <header className="session-topbar">
        <div className="session-topbar-inner">
          <button
            type="button"
            className="icon-btn"
            onClick={() => {
              stopSpeech();
              onExit();
            }}
            aria-label="Keluar dari mode Flashcard"
          >
            <CloseMarkIcon size={18} />
          </button>

          <div className="session-progress-wrap">
            <div className="session-step-meta">
              <span>Flashcard {pack.nameId}</span>
              <span>
                {finished
                  ? 'Selesai'
                  : deck.length > 0
                  ? `${cardIdx + 1} / ${deck.length}`
                  : '0 / 0'}
              </span>
            </div>
            <div
              className="progress-track is-chunky"
              role="progressbar"
              aria-valuenow={progressPct}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Progres Flashcard"
            >
              <div className="progress-fill" style={{ width: `${progressPct}%` }} />
            </div>
          </div>

          <button
            type="button"
            className="btn-secondary"
            style={{ minHeight: '40px', padding: '6px 12px', fontSize: '0.8rem' }}
            aria-pressed={reverseSide}
            onClick={() => {
              playTapPop();
              setReverseSide((v) => !v);
              setIsFlipped(false);
            }}
          >
            {reverseSide ? 'ID -> Asing' : 'Asing -> ID'}
          </button>
        </div>
      </header>

      <main className="session-content">
        {speechError && (
          <div className="status-banner is-error" role="alert">
            <span>{speechError}</span>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => setSpeechError(null)}
            >
              Tutup
            </button>
          </div>
        )}

        {/* Filter Chips & Shuffle Bar */}
        <div className="flashcard-toolbar" role="group" aria-label="Pilih dek flashcard">
          <div className="flashcard-chips">
            <button
              type="button"
              className={`flashcard-chip${mode === 'all' ? ' is-active' : ''}`}
              aria-pressed={mode === 'all'}
              onClick={() => handleChangeMode('all')}
            >
              Semua ({allCards.length})
            </button>
            {dueCards.length > 0 && (
              <button
                type="button"
                className={`flashcard-chip${mode === 'due' ? ' is-active' : ''}`}
                aria-pressed={mode === 'due'}
                onClick={() => handleChangeMode('due')}
              >
                Perlu Ulang ({dueCards.length})
              </button>
            )}
            {learnedCards.length > 0 && (
              <button
                type="button"
                className={`flashcard-chip${mode === 'learned' ? ' is-active' : ''}`}
                aria-pressed={mode === 'learned'}
                onClick={() => handleChangeMode('learned')}
              >
                Dipelajari ({learnedCards.length})
              </button>
            )}
            {CEFR_ORDER.map((lvl) => (
              <button
                key={lvl}
                type="button"
                className={`flashcard-chip${mode === lvl ? ' is-active' : ''}`}
                aria-pressed={mode === lvl}
                onClick={() => handleChangeMode(lvl)}
              >
                {lvl}
              </button>
            ))}
          </div>

          <button
            type="button"
            className="btn-ghost"
            style={{ minHeight: '36px', padding: '6px 10px', fontSize: '0.82rem' }}
            onClick={handleShuffle}
          >
            <RepeatCycleIcon size={15} />
            <span>Acak</span>
          </button>
        </div>

        {!finished && currentCard && (
          <section className="flashcard-stage" aria-label="Kartu flashcard aktif">
            <div className="flashcard-perspective">
              <div
                className={`flashcard-card${isFlipped ? ' is-flipped' : ''}`}
                role="button"
                tabIndex={0}
                aria-pressed={isFlipped}
                aria-label={
                  isFlipped
                    ? 'Sisi jawaban terbuka. Ketuk untuk kembali ke sisi depan.'
                    : 'Sisi depan kartu. Ketuk untuk membuka arti dan contoh kalimat.'
                }
                onClick={() => {
                  playTapPop();
                  setIsFlipped((v) => !v);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    playTapPop();
                    setIsFlipped((v) => !v);
                  }
                }}
              >
                {/* FRONT FACE */}
                <div className="flashcard-face is-front">
                  <div className="flashcard-face-top">
                    <span className="unit-level-tag" style={{ margin: 0 }}>
                      {currentCard.level}
                    </span>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      {!reverseSide && (
                        <>
                          <button
                            type="button"
                            className="icon-btn is-compact"
                            aria-label={`Putar pengucapan ${currentCard.vocab.term}`}
                            onClick={(e) => {
                              e.stopPropagation();
                              playAudio(currentCard.vocab.term, 0.94);
                            }}
                          >
                            <SpeakerIcon size={17} />
                          </button>
                          <button
                            type="button"
                            className="btn-secondary"
                            style={{ minHeight: '36px', padding: '4px 10px', fontSize: '0.76rem' }}
                            onClick={(e) => {
                              e.stopPropagation();
                              playAudio(currentCard.vocab.term, 0.68);
                            }}
                          >
                            0.68x
                          </button>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="flashcard-face-center">
                    <span className="flashcard-kicker">
                      {reverseSide ? 'Bahasa Indonesia' : pack.nameId}
                    </span>
                    <h1 className="flashcard-term">
                      {reverseSide ? currentCard.vocab.meaningId : currentCard.vocab.term}
                    </h1>
                    {!reverseSide && (
                      <p className="vocab-pronunciation" style={{ margin: 0 }}>
                        Lafal: {currentCard.vocab.pronunciation}
                      </p>
                    )}
                    <p className="flashcard-clue">{currentCard.vocab.contextClue}</p>
                  </div>

                  <span className="flashcard-tap-hint">
                    Ketuk kartu untuk balik & cek ingatan
                  </span>
                </div>

                {/* BACK FACE */}
                <div className="flashcard-face is-back">
                  <div className="flashcard-face-top">
                    <span className="unit-level-tag" style={{ margin: 0 }}>
                      Jawaban & Contoh
                    </span>
                    <button
                      type="button"
                      className="icon-btn is-compact"
                      aria-label="Putar contoh kalimat"
                      onClick={(e) => {
                        e.stopPropagation();
                        playAudio(currentCard.vocab.exampleSentence, 0.94);
                      }}
                    >
                      <SpeakerIcon size={17} />
                    </button>
                  </div>

                  <div className="flashcard-face-center">
                    <span className="flashcard-kicker">
                      {reverseSide ? pack.nameId : 'Arti dalam Bahasa Indonesia'}
                    </span>
                    <h2 className="flashcard-term">
                      {reverseSide ? currentCard.vocab.term : currentCard.vocab.meaningId}
                    </h2>
                    {reverseSide && (
                      <p className="vocab-pronunciation" style={{ margin: 0 }}>
                        Lafal: {currentCard.vocab.pronunciation}
                      </p>
                    )}

                    <div className="flashcard-example-box">
                      <strong>{currentCard.vocab.exampleSentence}</strong>
                      <span>{currentCard.vocab.exampleTranslationId}</span>
                    </div>
                  </div>

                  <span className="flashcard-tap-hint">
                    Nilai ingatanmu di tombol bawah (atau tekan 1 / 2)
                  </span>
                </div>
              </div>
            </div>

            {!isFlipped ? (
              <div className="flashcard-actions">
                <button
                  type="button"
                  className="btn-primary"
                  style={{ width: '100%' }}
                  onClick={() => {
                    playTapPop();
                    setIsFlipped(true);
                  }}
                >
                  Balik Kartu
                </button>
              </div>
            ) : (
              <div className="flashcard-rating-row">
                <button
                  type="button"
                  className="flashcard-rate-btn is-miss"
                  onClick={() => handleRate(false)}
                >
                  <strong>Belum Ingat</strong>
                  <span>Ulangi lagi & masuk SRS</span>
                </button>
                <button
                  type="button"
                  className="flashcard-rate-btn is-know"
                  onClick={() => handleRate(true)}
                >
                  <strong>
                    <CheckMarkIcon size={16} /> Sudah Ingat
                  </strong>
                  <span>Perpanjang jeda SRS</span>
                </button>
              </div>
            )}
          </section>
        )}

        {finished && (
          <section className="summary-celebration-card" aria-labelledby="flashcard-done-heading">
            <div className="summary-hero-visual">
              <VolarisCompanion mood="cheering" size={86} />
            </div>

            <div style={{ textAlign: 'center' }}>
              <p className="passage-kicker">Ronde Flashcard Selesai</p>
              <h1 id="flashcard-done-heading" className="page-title">
                Mantap! +20 XP Latihan Memori
              </h1>
              <p className="page-subtitle" style={{ marginInline: 'auto' }}>
                Setiap kartu yang kamu nilai sudah otomatis memperbarui jadwal Spaced Repetition
                di tab Ulangi.
              </p>
            </div>

            <div className="summary-stats-grid">
              <div className="summary-stat-box is-brand">
                <div className="metric-label">Sudah Ingat</div>
                <div className="summary-stat-num">{rememberedCount}</div>
              </div>
              <div className="summary-stat-box">
                <div className="metric-label">Diulang Lagi</div>
                <div className="summary-stat-num">{missedCount}</div>
              </div>
              <div className="summary-stat-box is-gold">
                <div className="metric-label">Bonus XP</div>
                <div className="summary-stat-num">+20 XP</div>
              </div>
            </div>

            <div className="session-actions" style={{ width: '100%', justifyContent: 'center' }}>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => {
                  playTapPop();
                  const nextOffset = roundOffset + ROUND_SIZE;
                  setRoundOffset(nextOffset);
                  resetDeck(mode, shuffleSeed, nextOffset);
                }}
              >
                Ronde Berikutnya
              </button>
              <button
                type="button"
                className="btn-primary"
                onClick={() => {
                  playTapPop();
                  onExit();
                }}
              >
                Selesai
              </button>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
