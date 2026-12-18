import { useEffect, useMemo, useRef, useState } from 'react';
import { getAllVocabForLanguage, getVocabMap, LANGUAGE_PACKS } from '../data';
import { getOptionArtwork } from '../lib/artwork';
import { evaluateAnswer } from '../lib/evaluate';
import { getTutorMediaPhotoUrl } from '../lib/figmaAssets';
import {
  playCorrectChime,
  playTapPop,
  playVictoryChord,
  playWrongThud
} from '../lib/soundFx';
import { speakText, stopSpeech } from '../lib/speech';
import {
  isSpeechRecognitionSupported,
  scoreSpokenSentence,
  startListening
} from '../lib/speechRecognition';
import { buildSrsChallenge, computeLevel, recordVocabOutcome } from '../lib/storage';
import type {
  LanguageCode,
  Lesson,
  LessonChallenge,
  SrsRecord,
  VocabItem
} from '../types/curriculum';
import {
  BookmarkIcon,
  CheckMarkIcon,
  CircleCheckIcon,
  CircleXIcon,
  CloseMarkIcon,
  HeartIcon,
  MicIcon,
  PlayTriangleIcon,
  RepeatCycleIcon,
  SpeakerIcon
} from './Icons';
import {
  CharacterAvatar,
  HexMasteryBadge,
  TopicArtwork,
  VolarisCompanion
} from './Illustrations';

interface SessionRunnerProps {
  language: LanguageCode;
  lesson: Lesson | null;
  customDrill?: {
    title: string;
    subtitle: string;
    challenges: LessonChallenge[];
    xpReward: number;
  } | null;
  currentLangXp: number;
  srsQueueForSession: SrsRecord[];
  initialSrsMap: Record<string, SrsRecord>;
  onComplete: (result: {
    lessonId: string | null;
    earnedXp: number;
    updatedSrs: Record<string, SrsRecord>;
  }) => void;
  onExit: () => void;
}

interface CheckedFeedback {
  isCorrect: boolean;
  minorAccentNote?: string;
  mismatchHint?: string;
  userAnswer: string;
}

const WAVEFORM_BARS = [24, 46, 72, 38, 86, 54, 92, 42, 76, 30, 66, 84, 48, 62, 34, 52];

function renderLineWithHighlights(
  text: string,
  vocabList: VocabItem[],
  activeVocabId: string | null,
  onInspect: (vocab: VocabItem) => void
) {
  if (vocabList.length === 0) return text;

  type Segment = { text: string; vocab?: VocabItem };
  let segments: Segment[] = [{ text }];

  for (const vocab of vocabList) {
    const escaped = vocab.term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(`(${escaped})`, 'gi');
    const nextSegments: Segment[] = [];

    for (const seg of segments) {
      if (seg.vocab) {
        nextSegments.push(seg);
        continue;
      }
      const parts = seg.text.split(regex);
      for (const part of parts) {
        if (!part) continue;
        if (part.toLowerCase() === vocab.term.toLowerCase()) {
          nextSegments.push({ text: part, vocab });
        } else {
          nextSegments.push({ text: part });
        }
      }
    }
    segments = nextSegments;
  }

  return segments.map((seg, idx) => {
    if (!seg.vocab) {
      return <span key={idx}>{seg.text}</span>;
    }
    const item = seg.vocab;
    const isOpen = activeVocabId === item.id;
    return (
      <button
        key={`${item.id}-${idx}`}
        type="button"
        className={`i1-highlight-word${isOpen ? ' is-open' : ''}`}
        aria-expanded={isOpen}
        onClick={() => {
          playTapPop();
          onInspect(item);
        }}
      >
        {seg.text}
      </button>
    );
  });
}

function deterministicShuffle<T>(items: T[], salt: number): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = (i * 7 + salt) % (i + 1);
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy;
}

const OPTION_CHALLENGE_KINDS = new Set([
  'mcq',
  'listen',
  'fill-blank',
  'spot-mistake',
  'micro-story',
  'boss-review'
]);

const CHALLENGE_KIND_LABEL: Record<string, string> = {
  match: 'Cocokkan Pasangan',
  listen: 'Latihan Dengar',
  mcq: 'Pilihan Konteks',
  'fill-blank': 'Isi Bagian Kosong',
  'spot-mistake': 'Temukan Kesalahan',
  'micro-story': 'Cerita Mikro',
  'boss-review': 'Boss Review',
  build: 'Susun Kalimat',
  type: 'Tulis Jawaban'
};

export function SessionRunner({
  language,
  lesson,
  customDrill = null,
  currentLangXp,
  srsQueueForSession,
  initialSrsMap,
  onComplete,
  onExit
}: SessionRunnerProps) {
  const pack = LANGUAGE_PACKS[language];
  const vocabMap = useMemo(() => getVocabMap(language), [language]);
  const allVocab = useMemo(() => getAllVocabForLanguage(language), [language]);
  const allMeanings = useMemo(() => allVocab.map((v) => v.meaningId), [allVocab]);

  // Use v3 handcrafted scaffolded challenges directly when authored;
  // fallback to synthetic match/listen only for legacy lessons without them.
  const initialQueue = useMemo<LessonChallenge[]>(() => {
    if (customDrill && customDrill.challenges.length > 0) {
      return customDrill.challenges;
    }

    if (!lesson) {
      return srsQueueForSession
        .slice(0, 5)
        .map((rec) => buildSrsChallenge(rec, allMeanings));
    }

    const lessonVocabIds = new Set(lesson.newVocab.map((v) => v.id));
    const injectedReviews = srsQueueForSession
      .filter((rec) => !lessonVocabIds.has(rec.vocabId))
      .slice(0, 1)
      .map((rec) => buildSrsChallenge(rec, allMeanings));

    const hasNativeScaffold =
      lesson.isBossReview ||
      lesson.newVocab.length === 0 ||
      lesson.challenges.some((c) => c.kind === 'match' || c.kind === 'listen');

    if (hasNativeScaffold) {
      return [...lesson.challenges, ...injectedReviews];
    }

    const matchPairs = lesson.newVocab.map((v) => ({
      id: v.id,
      left: v.term,
      right: v.meaningId
    }));

    const matchChallenge: LessonChallenge = {
      id: `${lesson.id}-match`,
      kind: 'match',
      promptId: 'Cocokkan setiap ungkapan baru dengan artinya yang tepat.',
      targetVocabId: lesson.newVocab[0].id,
      matchPairs,
      acceptedAnswers: ['matched'],
      naturalAnswer: lesson.newVocab.map((v) => `${v.term} = ${v.meaningId}`).join(', '),
      conciseExplanationId: 'Semua pasangan cocok! Memasangkan kata dan arti mempercepat pengenalan visual sebelum menyusun kalimat.'
    };

    const listenTarget = lesson.newVocab[1] ?? lesson.newVocab[0];
    const listenDistractors = allMeanings
      .filter((m) => m.toLowerCase() !== listenTarget.meaningId.toLowerCase())
      .slice(0, 3);
    const listenOptions = deterministicShuffle(
      [listenTarget.meaningId, ...listenDistractors],
      lesson.order + 3
    );

    const listenChallenge: LessonChallenge = {
      id: `${lesson.id}-listen`,
      kind: 'listen',
      promptId: 'Dengarkan audio penutur asli, lalu pilih arti yang paling sesuai.',
      audioText: listenTarget.exampleSentence,
      targetVocabId: listenTarget.id,
      options: listenOptions,
      acceptedAnswers: [listenTarget.meaningId],
      naturalAnswer: `${listenTarget.term} (${listenTarget.meaningId})`,
      conciseExplanationId: `Kalimat yang diputar tadi adalah "${listenTarget.exampleSentence}" yang artinya "${listenTarget.exampleTranslationId}".`
    };

    return [matchChallenge, listenChallenge, ...lesson.challenges, ...injectedReviews];
  }, [lesson, customDrill, srsQueueForSession, allMeanings]);

  const speakTarget = lesson?.newVocab[0] ?? null;
  const hasIntroStage = lesson !== null && lesson.newVocab.length > 0;

  const [phase, setPhase] = useState<'intro' | 'input' | 'challenge' | 'speak' | 'summary'>(
    lesson ? (hasIntroStage ? 'intro' : 'input') : 'challenge'
  );
  const [queue, setQueue] = useState<LessonChallenge[]>(initialQueue);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [hearts, setHearts] = useState(5);

  // Intro cards reveal state
  const [introRevealedIds, setIntroRevealedIds] = useState<Record<string, boolean>>({});

  // Passage (i + 1) interactive state
  const [inspectedVocab, setInspectedVocab] = useState<VocabItem | null>(null);
  const [revealedMeaningIds, setRevealedMeaningIds] = useState<Record<string, boolean>>({});
  const [showFullTranslation, setShowFullTranslation] = useState(false);

  // Audio playback state
  const [speechRate, setSpeechRate] = useState<number>(0.96);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speechError, setSpeechError] = useState<string | null>(null);

  // Match Pairs tactile state
  const [selectedLeftId, setSelectedLeftId] = useState<string | null>(null);
  const [selectedRightId, setSelectedRightId] = useState<string | null>(null);
  const [matchedPairIds, setMatchedPairIds] = useState<string[]>([]);
  const [wrongPairFlash, setWrongPairFlash] = useState<string | null>(null);

  // Speaking practice state
  const [isListeningMic, setIsListeningMic] = useState(false);
  const [spokenTranscript, setSpokenTranscript] = useState('');
  const [speakError, setSpeakError] = useState<string | null>(null);
  const stopListeningRef = useRef<(() => void) | null>(null);

  // Standard challenge input state
  const [selectedMcq, setSelectedMcq] = useState<string>('');
  const [builtIndices, setBuiltIndices] = useState<number[]>([]);
  const [typedValue, setTypedValue] = useState<string>('');
  const [hintOpen, setHintOpen] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<CheckedFeedback | null>(null);

  // Live session metrics & SRS updates
  const [srsState, setSrsState] = useState<Record<string, SrsRecord>>(initialSrsMap);
  const [missedVocabIds, setMissedVocabIds] = useState<string[]>([]);
  const [totalAttempts, setTotalAttempts] = useState(0);
  const [correctAttempts, setCorrectAttempts] = useState(0);
  const [completionSaved, setCompletionSaved] = useState(false);

  const textInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    return () => {
      stopSpeech();
      stopListeningRef.current?.();
    };
  }, []);

  const currentChallenge = queue[currentIdx];

  const shuffledRightPairs = useMemo(() => {
    if (!currentChallenge?.matchPairs) return [];
    return deterministicShuffle(currentChallenge.matchPairs, currentIdx + 5);
  }, [currentChallenge, currentIdx]);

  const hasSpeakStage = lesson !== null && speakTarget !== null;
  const preChallengeSteps = lesson ? (hasIntroStage ? 2 : 1) : 0;
  const totalSteps = preChallengeSteps + queue.length + (hasSpeakStage ? 1 : 0);
  const completedSteps =
    phase === 'summary'
      ? totalSteps
      : phase === 'intro'
      ? 0
      : phase === 'input'
      ? (hasIntroStage ? 1 : 0)
      : phase === 'speak'
      ? preChallengeSteps + queue.length
      : preChallengeSteps + currentIdx + (feedback ? 1 : 0);
  const progressPct = totalSteps > 0 ? Math.round((completedSteps / totalSteps) * 100) : 100;

  const speakScore = useMemo(() => {
    if (!speakTarget || !spokenTranscript) {
      return { matchedIndices: [] as number[], scorePct: 0, passed: false };
    }
    return scoreSpokenSentence(spokenTranscript, speakTarget.exampleSentence);
  }, [speakTarget, spokenTranscript]);

  function playAudio(text: string, customRate?: number) {
    setSpeechError(null);
    speakText(text, pack.speechLocale, customRate ?? speechRate, {
      onStart: () => setIsSpeaking(true),
      onEnd: () => setIsSpeaking(false),
      onError: (msg) => {
        setIsSpeaking(false);
        setSpeechError(msg);
      }
    });
  }

  function playWholePassage() {
    if (!lesson) return;
    const combined = lesson.lines.map((l) => l.text).join(' ');
    playAudio(combined);
  }

  function resetChallengeInputs() {
    setSelectedMcq('');
    setBuiltIndices([]);
    setTypedValue('');
    setHintOpen(false);
    setSelectedLeftId(null);
    setSelectedRightId(null);
    setMatchedPairIds([]);
    setWrongPairFlash(null);
    setValidationError(null);
    setFeedback(null);
  }

  function getSubmittedAnswer(): string {
    if (!currentChallenge) return '';
    if (OPTION_CHALLENGE_KINDS.has(currentChallenge.kind)) return selectedMcq;
    if (currentChallenge.kind === 'build') {
      const bank = currentChallenge.wordBank ?? [];
      return builtIndices.map((idx) => bank[idx]).join(' ');
    }
    return typedValue;
  }

  function finalizeSession() {
    stopSpeech();
    stopListeningRef.current?.();

    let finalSrs = srsState;
    if (lesson) {
      for (const vocab of lesson.newVocab) {
        if (!finalSrs[vocab.id]) {
          finalSrs = recordVocabOutcome(finalSrs, vocab, true);
        }
      }
      setSrsState(finalSrs);
    }

    const accuracyRatio = totalAttempts > 0 ? correctAttempts / totalAttempts : 1;
    const baseXp = lesson
      ? lesson.xpReward
      : customDrill
      ? customDrill.xpReward
      : Math.max(20, queue.length * 10);
    const earnedXp = Math.max(15, Math.round(baseXp * (0.65 + 0.35 * accuracyRatio)));

    if (!completionSaved) {
      setCompletionSaved(true);
      onComplete({
        lessonId: lesson ? lesson.id : null,
        earnedXp,
        updatedSrs: finalSrs
      });
    }

    playVictoryChord();
    setPhase('summary');
  }

  function tryMatchPair(leftId: string, rightId: string) {
    if (!currentChallenge?.matchPairs) return;
    setWrongPairFlash(null);

    if (leftId === rightId) {
      playCorrectChime();
      const nextMatched = [...matchedPairIds, leftId];
      setMatchedPairIds(nextMatched);
      setSelectedLeftId(null);
      setSelectedRightId(null);

      if (nextMatched.length === currentChallenge.matchPairs.length) {
        setTotalAttempts((n) => n + 1);
        setCorrectAttempts((n) => n + 1);
        setFeedback({
          isCorrect: true,
          userAnswer: 'matched'
        });
      }
      return;
    }

    playWrongThud();
    setWrongPairFlash(`${leftId}:${rightId}`);
    setSelectedLeftId(null);
    setSelectedRightId(null);
  }

  function handleSelectMatchLeft(id: string, term: string) {
    if (matchedPairIds.includes(id) || feedback) return;
    playAudio(term);
    if (selectedRightId) {
      tryMatchPair(id, selectedRightId);
    } else {
      playTapPop();
      setSelectedLeftId(id);
    }
  }

  function handleSelectMatchRight(id: string) {
    if (matchedPairIds.includes(id) || feedback) return;
    if (selectedLeftId) {
      tryMatchPair(selectedLeftId, id);
    } else {
      playTapPop();
      setSelectedRightId(id);
    }
  }

  function handleCheckAnswer() {
    if (!currentChallenge || feedback || currentChallenge.kind === 'match') return;

    const rawAnswer = getSubmittedAnswer().trim();
    if (!rawAnswer) {
      setValidationError(
        OPTION_CHALLENGE_KINDS.has(currentChallenge.kind)
          ? 'Pilih salah satu kartu jawaban terlebih dahulu.'
          : currentChallenge.kind === 'build'
          ? 'Susun minimal satu kata ke kotak jawaban terlebih dahulu.'
          : 'Ketik jawabanmu dulu sebelum memeriksa.'
      );
      return;
    }

    setValidationError(null);
    const result = evaluateAnswer(
      rawAnswer,
      currentChallenge.acceptedAnswers,
      currentChallenge.naturalAnswer
    );

    setTotalAttempts((n) => n + 1);
    if (result.isCorrect) {
      setCorrectAttempts((n) => n + 1);
      playCorrectChime();
    } else {
      playWrongThud();
      setHearts((h) => Math.max(0, h - 1));
      setMissedVocabIds((prev) =>
        prev.includes(currentChallenge.targetVocabId)
          ? prev
          : [...prev, currentChallenge.targetVocabId]
      );
    }

    const targetVocab = vocabMap[currentChallenge.targetVocabId];
    if (targetVocab) {
      const alreadyMissedInLesson =
        lesson !== null && missedVocabIds.includes(currentChallenge.targetVocabId);
      if (!result.isCorrect || !alreadyMissedInLesson) {
        setSrsState((prev) => recordVocabOutcome(prev, targetVocab, result.isCorrect));
      }
    }

    if (!result.isCorrect && !currentChallenge.id.endsWith('-retry')) {
      setQueue((prev) => [
        ...prev,
        {
          ...currentChallenge,
          id: `${currentChallenge.id}-retry`,
          isReviewCard: true,
          sourceLessonTitle: 'Coba Lagi (Active Recall)'
        }
      ]);
    }

    setFeedback({
      isCorrect: result.isCorrect,
      minorAccentNote: result.minorAccentNote,
      mismatchHint: result.mismatchHint,
      userAnswer: rawAnswer
    });
  }

  function handleContinueAfterFeedback() {
    stopSpeech();
    playTapPop();

    if (currentIdx + 1 < queue.length) {
      setCurrentIdx((idx) => idx + 1);
      resetChallengeInputs();
      return;
    }

    if (hasSpeakStage) {
      setPhase('speak');
      return;
    }

    finalizeSession();
  }

  function toggleMicListening() {
    if (isListeningMic) {
      stopListeningRef.current?.();
      setIsListeningMic(false);
      return;
    }
    setSpeakError(null);
    setSpokenTranscript('');
    playTapPop();
    stopListeningRef.current = startListening(pack.speechLocale, {
      onStart: () => setIsListeningMic(true),
      onTranscript: (text) => {
        setSpokenTranscript(text);
        if (speakTarget && scoreSpokenSentence(text, speakTarget.exampleSentence).passed) {
          playCorrectChime();
        }
      },
      onEnd: () => setIsListeningMic(false),
      onError: (msg) => {
        setIsListeningMic(false);
        setSpeakError(msg);
      }
    });
  }

  function insertDiacritic(char: string) {
    playTapPop();
    setTypedValue((prev) => prev + char);
    setValidationError(null);
    textInputRef.current?.focus();
  }

  const accuracyPct =
    totalAttempts > 0 ? Math.round((correctAttempts / totalAttempts) * 100) : 100;
  const computedXp = (() => {
    const baseXp = lesson
      ? lesson.xpReward
      : customDrill
      ? customDrill.xpReward
      : Math.max(20, queue.length * 10);
    const ratio = totalAttempts > 0 ? correctAttempts / totalAttempts : 1;
    return Math.max(15, Math.round(baseXp * (0.65 + 0.35 * ratio)));
  })();

  const updatedLevelInfo = computeLevel(currentLangXp + (completionSaved ? 0 : computedXp));
  const levelBarPct = Math.round((updatedLevelInfo.currentXp / updatedLevelInfo.nextLevelXp) * 100);

  return (
    <div className="session-shell">
      <header className="session-topbar">
        <div className="session-topbar-inner">
          <button
            type="button"
            className="icon-btn"
            onClick={() => {
              stopSpeech();
              stopListeningRef.current?.();
              onExit();
            }}
            aria-label="Keluar dari sesi belajar"
          >
            <CloseMarkIcon size={18} />
          </button>

          <div className="session-progress-wrap">
            <div className="session-step-meta">
              <span>
                {lesson
                  ? lesson.title
                  : customDrill
                  ? customDrill.title
                  : `Ulangan Spaced Repetition (${pack.nativeName})`}
              </span>
              <span>{progressPct}%</span>
            </div>
            <div
              className="progress-track is-chunky"
              role="progressbar"
              aria-valuenow={progressPct}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Progres sesi belajar"
            >
              <div className="progress-fill" style={{ width: `${progressPct}%` }} />
            </div>
          </div>

          <div className="hearts-hud" aria-label={`Sisa nyawa ${hearts} dari 5`}>
            <HeartIcon filled={hearts > 0} size={20} />
            <span>{hearts}</span>
          </div>

          <button
            type="button"
            className="btn-secondary"
            style={{ minHeight: '40px', padding: '6px 12px', fontSize: '0.82rem' }}
            aria-pressed={speechRate < 0.85}
            onClick={() => {
              playTapPop();
              setSpeechRate((r) => (r < 0.85 ? 0.96 : 0.72));
            }}
          >
            {speechRate < 0.85 ? '0.72x' : '1.0x'}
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

        {hearts === 0 && phase !== 'summary' && (
          <div className="status-banner is-error" role="status">
            <span>
              Nyawa sesi habis. Kamu tetap bisa lanjut belajar tanpa batasan dengan mengisi ulang
              nyawa sekarang.
            </span>
            <button
              type="button"
              className="btn-success"
              onClick={() => {
                playCorrectChime();
                setHearts(5);
              }}
            >
              Isi Ulang 5 Nyawa
            </button>
          </div>
        )}

        {/* STAGE 0: BUSUU-STYLE INTRO FLASHCARDS + CULTURAL TIP */}
        {phase === 'intro' && lesson && (
          <section className="passage-card" aria-labelledby="intro-heading">
            <div className="passage-header">
              <div>
                <p className="passage-kicker">Tahap 1: Kenalan Kata & Suara (Pemula Ramah)</p>
                <h1 id="intro-heading" className="passage-title">
                  {lesson.newVocab.length} Ungkapan Inti Sesi Ini
                </h1>
              </div>
              <VolarisCompanion mood="happy" size={58} />
            </div>

            <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--ink-muted)' }}>
              Dengarkan lafal penutur asli dan coba tebak maknanya dari petunjuk konteks sebelum
              masuk ke dialog utuh.
            </p>

            <div className="intro-cards-grid">
              {lesson.newVocab.map((item) => {
                const isRevealed = Boolean(introRevealedIds[item.id]);
                return (
                  <article key={item.id} className="intro-vocab-card">
                    <div className="intro-card-top">
                      <div>
                        <h2 className="intro-card-term">{item.term}</h2>
                        <span className="vocab-pronunciation">Lafal: {item.pronunciation}</span>
                      </div>
                      <button
                        type="button"
                        className="icon-btn is-compact"
                        aria-label={`Dengarkan ${item.term}`}
                        onClick={() => playAudio(item.term)}
                      >
                        <SpeakerIcon size={17} />
                      </button>
                    </div>

                    <p className="intro-card-clue">{item.contextClue}</p>

                    {!isRevealed ? (
                      <button
                        type="button"
                        className="btn-secondary"
                        style={{ width: '100%' }}
                        onClick={() => {
                          playTapPop();
                          setIntroRevealedIds((prev) => ({ ...prev, [item.id]: true }));
                        }}
                      >
                        Lihat Arti & Contoh
                      </button>
                    ) : (
                      <div className="intro-card-meaning">
                        <strong>{item.meaningId}</strong>
                        <span>{item.exampleSentence}</span>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>

            {lesson.culturalTip && (
              <aside className="culture-tip-box">
                <strong className="culture-tip-label">Tips Penutur Asli & Budaya</strong>
                <p style={{ margin: 0, fontSize: '0.92rem' }}>{lesson.culturalTip}</p>
              </aside>
            )}

            <div className="session-actions">
              <span style={{ fontSize: '0.84rem', color: 'var(--ink-muted)' }}>
                Sudah akrab dengan suaranya? Mari lihat dalam dialog nyata.
              </span>
              <button
                type="button"
                className="btn-primary"
                onClick={() => {
                  stopSpeech();
                  playTapPop();
                  setPhase('input');
                }}
              >
                Lanjut ke Dialog i+1
              </button>
            </div>
          </section>
        )}

        {/* STAGE 1: COMPREHENSIBLE INPUT (i + 1) WITH CHARACTER DIALOGUE BUBBLES */}
        {phase === 'input' && lesson && (
          <section className="passage-card" aria-labelledby="passage-heading">
            <div className="passage-header">
              <div>
                <p className="passage-kicker">Tahap 2: Comprehensible Input (i + 1)</p>
                <h1 id="passage-heading" className="passage-title">
                  {lesson.passageTitle}
                </h1>
              </div>

              <div className="audio-controls-row">
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={playWholePassage}
                >
                  <SpeakerIcon size={18} />
                  <span>{isSpeaking ? 'Memutar audio...' : 'Dengarkan Semua'}</span>
                </button>
              </div>
            </div>

            <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--ink-muted)' }}>
              Baca {lesson.passageType} alami ini lebih dulu. Ketuk ungkapan bergaris titik untuk
              melihat petunjuk konteks sebelum membuka artinya.
            </p>

            {/* Figma Lesson Media Card with Tutor Photo + Bookmark Badge + Crisp Blue Audio Bar */}
            <div className="figma-media-card">
              <img
                src={getTutorMediaPhotoUrl(lesson.order)}
                alt={`Tutor membacakan dialog ${lesson.passageTitle}`}
                width={640}
                height={360}
                fetchPriority="high"
                className="figma-media-photo"
              />
              <span className="figma-media-bookmark" aria-hidden="true">
                <BookmarkIcon size={18} />
              </span>
              <div className="figma-media-bar">
                <button
                  type="button"
                  className="figma-media-play-btn"
                  aria-label={isSpeaking ? 'Audio sedang diputar' : 'Putar seluruh dialog'}
                  onClick={playWholePassage}
                >
                  <PlayTriangleIcon size={20} />
                </button>
                <div className="figma-media-track" aria-hidden="true">
                  <span
                    className={`figma-media-thumb${isSpeaking ? ' is-playing' : ''}`}
                  />
                </div>
                <button
                  type="button"
                  className="figma-media-speed-btn"
                  onClick={() => {
                    playTapPop();
                    setSpeechRate((r) => (r < 0.85 ? 0.96 : 0.72));
                  }}
                >
                  {speechRate < 0.85 ? '0.72x' : '1.0x'}
                </button>
              </div>
            </div>

            <div className="dialogue-list">
              {lesson.lines.map((line, index) => {
                const isSecondSpeaker = index % 2 === 1 && lesson.passageType === 'dialog';
                return (
                  <div
                    key={index}
                    className={`dialogue-bubble-row${isSecondSpeaker ? ' is-right' : ''}`}
                  >
                    <CharacterAvatar
                      speaker={line.speaker}
                      mood={index === lesson.lines.length - 1 ? 'happy' : 'neutral'}
                      size={48}
                    />
                    <div className="dialogue-bubble">
                      <div className="dialogue-bubble-top">
                        <span className="dialogue-speaker">{line.speaker}</span>
                        <button
                          type="button"
                          className="icon-btn is-compact"
                          aria-label={`Putar kalimat ${index + 1}`}
                          onClick={() => playAudio(line.text)}
                        >
                          <SpeakerIcon size={16} />
                        </button>
                      </div>
                      <p className="dialogue-text">
                        {renderLineWithHighlights(
                          line.text,
                          lesson.newVocab,
                          inspectedVocab?.id ?? null,
                          (vocab) => setInspectedVocab(vocab)
                        )}
                      </p>
                      {showFullTranslation && (
                        <p className="dialogue-translation">{line.translationId}</p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {inspectedVocab && (
              <aside className="vocab-inspector" aria-live="polite">
                <div className="vocab-inspector-top">
                  <div>
                    <span className="vocab-inspector-term">{inspectedVocab.term}</span>{' '}
                    <span className="vocab-pronunciation">
                      (lafal: {inspectedVocab.pronunciation})
                    </span>
                  </div>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button
                      type="button"
                      className="icon-btn"
                      aria-label={`Dengarkan ${inspectedVocab.term}`}
                      onClick={() => playAudio(inspectedVocab.term)}
                    >
                      <SpeakerIcon size={16} />
                    </button>
                    <button
                      type="button"
                      className="icon-btn"
                      aria-label="Tutup catatan kata"
                      onClick={() => setInspectedVocab(null)}
                    >
                      <CloseMarkIcon size={16} />
                    </button>
                  </div>
                </div>

                <p className="vocab-clue-text">
                  <strong>Petunjuk konteks:</strong> {inspectedVocab.contextClue}
                </p>

                {!revealedMeaningIds[inspectedVocab.id] ? (
                  <div>
                    <button
                      type="button"
                      className="btn-secondary"
                      onClick={() => {
                        playTapPop();
                        setRevealedMeaningIds((prev) => ({
                          ...prev,
                          [inspectedVocab.id]: true
                        }));
                      }}
                    >
                      Sudah menebak? Buka arti & contoh
                    </button>
                  </div>
                ) : (
                  <div className="vocab-meaning-reveal">
                    <div>
                      <strong>Arti:</strong> {inspectedVocab.meaningId}
                    </div>
                    <div style={{ marginTop: '4px', color: 'var(--ink-muted)' }}>
                      Contoh: <em>{inspectedVocab.exampleSentence}</em> (
                      {inspectedVocab.exampleTranslationId})
                    </div>
                  </div>
                )}
              </aside>
            )}

            <div className="session-actions">
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {hasIntroStage && (
                  <button
                    type="button"
                    className="btn-ghost"
                    onClick={() => setPhase('intro')}
                  >
                    Kembali ke Kartu Kata
                  </button>
                )}
                <button
                  type="button"
                  className="btn-secondary"
                  aria-expanded={showFullTranslation}
                  onClick={() => {
                    playTapPop();
                    setShowFullTranslation((prev) => !prev);
                  }}
                >
                  {showFullTranslation
                    ? 'Sembunyikan Terjemahan'
                    : 'Buka Terjemahan (jika buntu)'}
                </button>
              </div>

              <button
                type="button"
                className="btn-primary"
                onClick={() => {
                  stopSpeech();
                  playTapPop();
                  setPhase('challenge');
                }}
              >
                Lanjut ke Latihan Interaktif
              </button>
            </div>
          </section>
        )}

        {/* STAGE 2: SCAFFOLDED INTERACTIVE CHALLENGES */}
        {phase === 'challenge' && currentChallenge && (
          <section className="challenge-card" aria-labelledby="challenge-heading">
            <div className="challenge-top-row">
              <span className="passage-kicker" style={{ margin: 0 }}>
                {currentChallenge.isReviewCard
                  ? currentChallenge.sourceLessonTitle ?? 'Ulangan Memori'
                  : `Latihan ${currentIdx + 1} dari ${queue.length}: ${
                      CHALLENGE_KIND_LABEL[currentChallenge.kind] ?? 'Latihan'
                    }`}
              </span>
              {currentChallenge.isReviewCard && (
                <span className="review-tag">
                  <RepeatCycleIcon size={14} />
                  <span>Spaced Repetition</span>
                </span>
              )}
            </div>

            <div className="challenge-prompt-row">
              <VolarisCompanion
                mood={
                  feedback
                    ? feedback.isCorrect
                      ? 'cheering'
                      : 'thinking'
                    : 'neutral'
                }
                size={62}
              />
              <h1 id="challenge-heading" className="challenge-prompt">
                {currentChallenge.promptId}
              </h1>
            </div>

            {currentChallenge.contextSnippet && (
              <div className="challenge-context-box">
                <span>{currentChallenge.contextSnippet}</span>
                <button
                  type="button"
                  className="icon-btn"
                  aria-label="Putar audio konteks kalimat"
                  onClick={() =>
                    playAudio(currentChallenge.contextSnippet!.replace(/_____/g, ''))
                  }
                >
                  <SpeakerIcon size={18} />
                </button>
              </div>
            )}

            {/* TYPE A: MATCH PAIRS (Duolingo tactile pair game) */}
            {currentChallenge.kind === 'match' && currentChallenge.matchPairs && (
              <div className="match-pairs-grid" aria-label="Cocokkan pasangan kata dan arti">
                <div className="match-col">
                  <span className="match-col-label">{pack.nameId}</span>
                  {currentChallenge.matchPairs.map((pair) => {
                    const matched = matchedPairIds.includes(pair.id);
                    const selected = selectedLeftId === pair.id;
                    const isWrongFlash = wrongPairFlash?.startsWith(`${pair.id}:`);
                    return (
                      <button
                        key={pair.id}
                        type="button"
                        disabled={matched}
                        aria-pressed={selected}
                        className={`match-tile${matched ? ' is-matched' : ''}${
                          selected ? ' is-selected' : ''
                        }${isWrongFlash ? ' is-wrong' : ''}`}
                        onClick={() => handleSelectMatchLeft(pair.id, pair.left)}
                      >
                        <span>{pair.left}</span>
                        {matched && <CheckMarkIcon size={16} />}
                      </button>
                    );
                  })}
                </div>

                <div className="match-col">
                  <span className="match-col-label">Bahasa Indonesia</span>
                  {shuffledRightPairs.map((pair) => {
                    const matched = matchedPairIds.includes(pair.id);
                    const selected = selectedRightId === pair.id;
                    const isWrongFlash = wrongPairFlash?.endsWith(`:${pair.id}`);
                    return (
                      <button
                        key={pair.id}
                        type="button"
                        disabled={matched}
                        aria-pressed={selected}
                        className={`match-tile${matched ? ' is-matched' : ''}${
                          selected ? ' is-selected' : ''
                        }${isWrongFlash ? ' is-wrong' : ''}`}
                        onClick={() => handleSelectMatchRight(pair.id)}
                      >
                        <span>{pair.right}</span>
                        {matched && <CheckMarkIcon size={16} />}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* TYPE B: LISTENING DRILL (Figma Tutor Media Card + Blue Audio Bar) */}
            {currentChallenge.kind === 'listen' && currentChallenge.audioText && (
              <>
                <div className="figma-media-card is-compact">
                  <img
                    src={getTutorMediaPhotoUrl((lesson?.order ?? 1) + 1)}
                    alt="Tutor membacakan kalimat latihan dengar"
                    width={640}
                    height={320}
                    className="figma-media-photo"
                  />
                  <div className="figma-media-bar">
                    <button
                      type="button"
                      className="figma-media-play-btn"
                      aria-label="Putar suara kecepatan normal"
                      onClick={() => playAudio(currentChallenge.audioText!, 0.96)}
                    >
                      <PlayTriangleIcon size={20} />
                    </button>
                    <div className="figma-media-track" aria-hidden="true">
                      <span
                        className={`figma-media-thumb${isSpeaking ? ' is-playing' : ''}`}
                      />
                    </div>
                    <button
                      type="button"
                      className="figma-media-speed-btn"
                      onClick={() => playAudio(currentChallenge.audioText!, 0.68)}
                    >
                      Lambat 0.68x
                    </button>
                  </div>
                </div>

                {currentChallenge.options && (
                  <div className="listen-options-grid" role="radiogroup" aria-label="Pilihan hasil dengar">
                    {currentChallenge.options.map((opt, idx) => {
                      const isSelected = selectedMcq === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          role="radio"
                          aria-checked={isSelected}
                          disabled={feedback !== null}
                          className={`listen-option-btn${isSelected ? ' is-selected' : ''}`}
                          onClick={() => {
                            playTapPop();
                            setSelectedMcq(opt);
                            setValidationError(null);
                          }}
                        >
                          <span className="mcq-card-index is-inline">{idx + 1}</span>
                          <span>{opt}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </>
            )}

            {/* TYPE C: 2x2 ILLUSTRATED VISUAL CHOICE CARDS */}
            {currentChallenge.kind === 'mcq' && currentChallenge.options && (
              <div className="mcq-visual-grid" role="radiogroup" aria-label="Pilihan jawaban">
                {currentChallenge.options.map((opt, idx) => {
                  const isSelected = selectedMcq === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      disabled={feedback !== null}
                      className={`mcq-visual-card${isSelected ? ' is-selected' : ''}`}
                      onClick={() => {
                        playTapPop();
                        setSelectedMcq(opt);
                        setValidationError(null);
                      }}
                    >
                      <span className="mcq-card-index">{idx + 1}</span>
                      <div className="mcq-card-art">
                        <TopicArtwork id={getOptionArtwork(opt, idx)} size={50} />
                      </div>
                      <span className="mcq-card-label">{opt}</span>
                    </button>
                  );
                })}
              </div>
            )}

            {/* TYPE C2: FILL-BLANK / SPOT-MISTAKE / MICRO-STORY / BOSS-REVIEW OPTIONS */}
            {(currentChallenge.kind === 'fill-blank' ||
              currentChallenge.kind === 'spot-mistake' ||
              currentChallenge.kind === 'micro-story' ||
              currentChallenge.kind === 'boss-review') &&
              currentChallenge.options && (
                <div
                  className="listen-options-grid"
                  role="radiogroup"
                  aria-label="Pilihan jawaban"
                >
                  {currentChallenge.options.map((opt, idx) => {
                    const isSelected = selectedMcq === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        disabled={feedback !== null}
                        className={`listen-option-btn${isSelected ? ' is-selected' : ''}`}
                        onClick={() => {
                          playTapPop();
                          setSelectedMcq(opt);
                          setValidationError(null);
                        }}
                      >
                        <span className="mcq-card-index is-inline">{idx + 1}</span>
                        <span>{opt}</span>
                      </button>
                    );
                  })}
                </div>
              )}

            {/* TYPE D: SENTENCE BUILDER */}
            {currentChallenge.kind === 'build' && currentChallenge.wordBank && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div className="answer-tray" aria-label="Susunan kalimat pilihanmu">
                  {builtIndices.length === 0 ? (
                    <span className="answer-tray-placeholder">
                      Ketuk potongan kata di bawah untuk menyusun kalimat alami...
                    </span>
                  ) : (
                    builtIndices.map((bankIdx, pos) => (
                      <button
                        key={`${bankIdx}-${pos}`}
                        type="button"
                        disabled={feedback !== null}
                        className="word-chip-btn is-in-tray"
                        onClick={() => {
                          playTapPop();
                          setBuiltIndices((prev) => prev.filter((_, i) => i !== pos));
                        }}
                      >
                        {currentChallenge.wordBank![bankIdx]}
                      </button>
                    ))
                  )}
                </div>

                <div className="word-bank" aria-label="Bank kata">
                  {currentChallenge.wordBank.map((word, idx) => {
                    const used = builtIndices.includes(idx);
                    return (
                      <button
                        key={`${word}-${idx}`}
                        type="button"
                        disabled={used || feedback !== null}
                        className={`word-chip-btn${used ? ' is-used' : ''}`}
                        onClick={() => {
                          playTapPop();
                          setBuiltIndices((prev) => [...prev, idx]);
                          setValidationError(null);
                        }}
                      >
                        {word}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* TYPE E: TYPED PRODUCTION + DIACRITIC BAR */}
            {currentChallenge.kind === 'type' && (
              <div className="field-group">
                <label htmlFor="typed-answer-input" className="field-label">
                  Jawabanmu ({pack.nameId})
                </label>
                <input
                  ref={textInputRef}
                  id="typed-answer-input"
                  type="text"
                  className="text-input"
                  value={typedValue}
                  disabled={feedback !== null}
                  autoComplete="off"
                  placeholder={`Ketik jawaban dalam ${pack.nameId}...`}
                  onChange={(e) => {
                    setTypedValue(e.target.value);
                    setValidationError(null);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !feedback) {
                      e.preventDefault();
                      handleCheckAnswer();
                    }
                  }}
                />
                {pack.diacritics.length > 0 && (
                  <div className="diacritic-row" aria-label="Bantuan huruf khusus">
                    {pack.diacritics.map((ch) => (
                      <button
                        key={ch}
                        type="button"
                        disabled={feedback !== null}
                        className="diacritic-key"
                        aria-label={`Sisipkan huruf ${ch}`}
                        onClick={() => insertDiacritic(ch)}
                      >
                        {ch}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {currentChallenge.hint && !feedback && (
              <div className="hint-toggle-wrap">
                <button
                  type="button"
                  className="btn-ghost hint-toggle-btn"
                  aria-expanded={hintOpen}
                  onClick={() => {
                    playTapPop();
                    setHintOpen((v) => !v);
                  }}
                >
                  {hintOpen ? 'Sembunyikan Petunjuk' : 'Butuh Petunjuk?'}
                </button>
                {hintOpen && (
                  <p className="hint-box" role="note">
                    <strong>Petunjuk:</strong> {currentChallenge.hint}
                  </p>
                )}
              </div>
            )}

            {validationError && (
              <p className="field-error" role="alert">
                {validationError}
              </p>
            )}

            {/* Constructive & Concise Feedback: True Figma Overlay Bottom Sheet (rounded-t-[28px]) */}
            {feedback && (
              <div className="figma-sheet-overlay" role="status" aria-live="polite">
                <div className={`figma-bottom-sheet${feedback.isCorrect ? '' : ' is-wrong'}`}>
                  <h2 className="figma-sheet-heading">
                    {feedback.isCorrect ? (
                      <>
                        <CircleCheckIcon size={24} />
                        <span>Tepat</span>
                      </>
                    ) : (
                      <>
                        <CircleXIcon size={24} />
                        <span>Hampir tepat</span>
                      </>
                    )}
                  </h2>

                  <div className="figma-sheet-note">
                    <span className="figma-sheet-note-label">Catatan:</span>

                    {!feedback.isCorrect && feedback.mismatchHint && (
                      <p className="feedback-body">
                        <strong>Bagian keliru:</strong> {feedback.mismatchHint}
                      </p>
                    )}

                    {feedback.minorAccentNote && (
                      <p className="feedback-body">{feedback.minorAccentNote}</p>
                    )}

                    {!feedback.isCorrect && (
                      <div className="feedback-native-box">
                        <div>
                          <span
                            style={{
                              display: 'block',
                              fontSize: '0.76rem',
                              color: 'var(--ink-muted)',
                              fontWeight: 600
                            }}
                          >
                            Versi alami penutur asli
                          </span>
                          <strong style={{ fontSize: '1.06rem' }}>
                            {currentChallenge.naturalAnswer}
                          </strong>
                        </div>
                        <button
                          type="button"
                          className="icon-btn is-compact"
                          aria-label="Dengarkan versi penutur asli"
                          onClick={() =>
                            playAudio(currentChallenge.audioText ?? currentChallenge.naturalAnswer)
                          }
                        >
                          <SpeakerIcon size={18} />
                        </button>
                      </div>
                    )}

                    <p className="figma-sheet-explanation">
                      {currentChallenge.conciseExplanationId}
                    </p>

                    {!feedback.isCorrect && (
                      <p className="feedback-srs-note">
                        Ditandai ke antrean Ulangi (SRS) dan akan diuji lagi di akhir sesi.
                      </p>
                    )}
                  </div>

                  <button
                    type="button"
                    className={`figma-sheet-cta${feedback.isCorrect ? ' is-success' : ' is-danger'}`}
                    onClick={handleContinueAfterFeedback}
                  >
                    {currentIdx + 1 < queue.length
                      ? 'Lanjutkan'
                      : hasSpeakStage
                      ? 'Lanjut ke Latihan Bicara'
                      : 'Lihat Ringkasan'}
                  </button>
                </div>
              </div>
            )}

            <div className="session-actions">
              {lesson && currentIdx === 0 && !feedback ? (
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => setPhase('input')}
                >
                  Baca Ulang Dialog
                </button>
              ) : (
                <span style={{ fontSize: '0.84rem', color: 'var(--ink-muted)' }}>
                  {currentChallenge.kind === 'match' && !feedback
                    ? `Pasangan cocok: ${matchedPairIds.length} dari ${
                        currentChallenge.matchPairs?.length ?? 0
                      }`
                    : 'Coba jawab dulu sebelum melihat kunci.'}
                </span>
              )}

              {currentChallenge.kind !== 'match' && !feedback && (
                <button
                  type="button"
                  className="btn-primary"
                  onClick={handleCheckAnswer}
                >
                  Periksa Jawaban
                </button>
              )}
            </div>
          </section>
        )}

        {/* STAGE 2.5: SPEAK THIS SENTENCE (WAVEFORM + MICROPHONE) */}
        {phase === 'speak' && speakTarget && (
          <section className="speak-card" aria-labelledby="speak-heading">
            <span className="passage-kicker">Latihan Pengucapan (Speak This Sentence)</span>
            <h1 id="speak-heading" className="challenge-prompt">
              Ucapkan kalimat alami ini dengan suara lantang
            </h1>

            <div className="speak-sentence-box">
              <p className="speak-sentence-text">
                {speakTarget.exampleSentence.split(/\s+/).map((word, idx) => {
                  const isMatched = speakScore.matchedIndices.includes(idx);
                  return (
                    <span
                      key={`${word}-${idx}`}
                      className={`speak-word${isMatched ? ' is-matched' : ''}`}
                    >
                      {word}{' '}
                    </span>
                  );
                })}
              </p>
              <p className="speak-translation-sub">
                Arti: {speakTarget.exampleTranslationId}
              </p>
            </div>

            <div className={`waveform-dock${isListeningMic || isSpeaking ? ' is-active' : ''}`}>
              <div className="waveform-bars" aria-hidden="true">
                {WAVEFORM_BARS.map((heightPct, idx) => (
                  <span
                    key={idx}
                    className="waveform-bar"
                    style={{
                      height: `${heightPct}%`,
                      animationDelay: `${idx * 65}ms`
                    }}
                  />
                ))}
              </div>

              <button
                type="button"
                className={`mic-circle-btn${isListeningMic ? ' is-recording' : ''}`}
                aria-pressed={isListeningMic}
                aria-label={isListeningMic ? 'Hentikan rekaman suara' : 'Tekan untuk mulai bicara'}
                onClick={toggleMicListening}
              >
                <MicIcon size={24} />
              </button>
            </div>

            <div className="speak-helper-row">
              <button
                type="button"
                className="btn-secondary"
                onClick={() => playAudio(speakTarget.exampleSentence)}
              >
                <SpeakerIcon size={18} />
                <span>{isSpeaking ? 'Memutar contoh...' : 'Dengarkan Contoh'}</span>
              </button>

              <span style={{ fontSize: '0.85rem', color: 'var(--ink-muted)' }}>
                {isListeningMic
                  ? 'Sedang mendengarkan suaramu...'
                  : isSpeechRecognitionSupported()
                  ? 'Tekan tombol mikrofon lalu ucapkan kalimat di atas.'
                  : 'Browser ini belum mendukung mikrofon. Dengarkan contoh lalu lanjut.'}
              </span>
            </div>

            {spokenTranscript && (
              <div
                className={`feedback-panel${speakScore.passed ? '' : ' is-wrong'}`}
                role="status"
                aria-live="polite"
              >
                <h2 className="feedback-heading">
                  {speakScore.passed ? (
                    <>
                      <CheckMarkIcon size={20} />
                      <span>Lafal terbaca jelas ({speakScore.scorePct}% cocok)</span>
                    </>
                  ) : (
                    <span>Terbaca: "{spokenTranscript}". Coba ucapkan sekali lagi!</span>
                  )}
                </h2>
              </div>
            )}

            {speakError && (
              <p className="field-error" role="alert">
                {speakError}
              </p>
            )}

            <div className="speak-companion-footer">
              <VolarisCompanion
                mood={speakScore.passed ? 'cheering' : isListeningMic ? 'thinking' : 'happy'}
                size={76}
              />
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'flex-end' }}>
                <button
                  type="button"
                  className="btn-ghost"
                  onClick={finalizeSession}
                >
                  Lewati latihan bicara (tanpa mikrofon)
                </button>
                <button
                  type="button"
                  className="btn-primary"
                  onClick={finalizeSession}
                >
                  {speakScore.passed ? 'Selesaikan Sesi' : 'Lanjut ke Ringkasan'}
                </button>
              </div>
            </div>
          </section>
        )}

        {/* STAGE 3: CELEBRATORY SESSION SUMMARY */}
        {phase === 'summary' && (
          <section className="summary-celebration-card" aria-labelledby="summary-heading">
            <div className="summary-hero-visual">
              <HexMasteryBadge level={updatedLevelInfo.level} />
              <VolarisCompanion mood="cheering" size={88} />
            </div>

            <div style={{ textAlign: 'center' }}>
              <p className="passage-kicker">Sesi Selesai</p>
              <h1 id="summary-heading" className="page-title">
                {lesson
                  ? `Tuntas: ${lesson.title}`
                  : customDrill
                  ? `Tuntas: ${customDrill.title}`
                  : 'Ulangan Memori Selesai'}
              </h1>
              <p className="page-subtitle" style={{ marginInline: 'auto' }}>
                {lesson
                  ? lesson.newVocab.length > 0
                    ? `${lesson.newVocab.length} ungkapan baru sudah masuk ke Kamus Kontekstual ${pack.nameId}.`
                    : `Ujian sintesis ${lesson.title} tuntas! Seluruh pola bab ini makin mantap di memori.`
                  : customDrill
                  ? 'Latihan kilat selesai! Setiap ungkapan yang keliru otomatis masuk ke antrean Ulangi (SRS).'
                  : 'Jadwal pengulangan Spaced Repetition untuk ungkapan tadi sudah diperbarui.'}
              </p>
            </div>

            <div className="summary-level-progress">
              <div className="goal-header">
                <span>Level {updatedLevelInfo.level} ({pack.nativeName})</span>
                <span>
                  {updatedLevelInfo.currentXp} / {updatedLevelInfo.nextLevelXp} XP
                </span>
              </div>
              <div className="progress-track is-chunky">
                <div className="progress-fill" style={{ width: `${levelBarPct}%` }} />
              </div>
            </div>

            <div className="summary-stats-grid">
              <div className="summary-stat-box is-gold">
                <div className="metric-label">XP Didapat</div>
                <div className="summary-stat-num">+{computedXp} XP</div>
              </div>
              <div className="summary-stat-box is-brand">
                <div className="metric-label">Akurasi Sesi</div>
                <div className="summary-stat-num">{accuracyPct}%</div>
              </div>
              <div className="summary-stat-box">
                <div className="metric-label">Masuk Antrean Ulangi</div>
                <div className="summary-stat-num">{missedVocabIds.length} kata</div>
              </div>
            </div>

            {lesson && lesson.newVocab.length > 0 && (
              <div style={{ width: '100%' }}>
                <h2 style={{ fontSize: '0.96rem', margin: '0 0 10px' }}>
                  Ringkasan Ungkapan Kontekstual
                </h2>
                <div className="glossary-grid">
                  {lesson.newVocab.map((v) => (
                    <div key={v.id} className="glossary-card">
                      <strong>{v.term}</strong>
                      <span style={{ fontSize: '0.88rem', color: 'var(--ink-muted)' }}>
                        {v.meaningId}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div style={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
              <button
                type="button"
                className="btn-primary"
                style={{ minWidth: '240px' }}
                onClick={() => {
                  playTapPop();
                  onExit();
                }}
              >
                Kembali ke Peta Belajar
              </button>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
