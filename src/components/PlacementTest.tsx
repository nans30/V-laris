import { useEffect, useMemo, useState } from 'react';
import { LANGUAGE_PACKS } from '../data';
import { evaluateAnswer } from '../lib/evaluate';
import {
  buildPlacementPools,
  CEFR_ORDER,
  computeNextTier,
  computePlacementResult,
  pickNextPlacementQuestion,
  type PlacementAnswerRecord,
  type PlacementQuestion,
  type PlacementResult
} from '../lib/placement';
import {
  playCorrectChime,
  playTapPop,
  playVictoryChord,
  playWrongThud
} from '../lib/soundFx';
import { speakText, stopSpeech } from '../lib/speech';
import type { CefrLevel, LanguageCode } from '../types/curriculum';
import {
  CircleCheckIcon,
  CircleXIcon,
  CloseMarkIcon,
  SpeakerIcon
} from './Icons';
import { VolarisCompanion } from './Illustrations';

const TOTAL_PLACEMENT_QUESTIONS = 5;

interface PlacementTestProps {
  language: LanguageCode;
  onFinish: (result: {
    recommendedLevel: CefrLevel;
    recommendedUnitId: string;
    unlockBelowLevel: boolean;
    earnedXp: number;
  }) => void;
  onExit: () => void;
}

interface PlacementFeedback {
  isCorrect: boolean;
  skipped: boolean;
}

export function PlacementTest({ language, onFinish, onExit }: PlacementTestProps) {
  const pack = LANGUAGE_PACKS[language];
  const pools = useMemo(() => buildPlacementPools(language), [language]);

  const [phase, setPhase] = useState<'intro' | 'question' | 'result'>('intro');
  const [records, setRecords] = useState<PlacementAnswerRecord[]>([]);
  const [usedIds, setUsedIds] = useState<Set<string>>(() => new Set());
  const [currentQuestion, setCurrentQuestion] = useState<PlacementQuestion | null>(null);
  const [selectedOption, setSelectedOption] = useState<string>('');
  const [validationError, setValidationError] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<PlacementFeedback | null>(null);
  const [speechError, setSpeechError] = useState<string | null>(null);
  const [unlockBelow, setUnlockBelow] = useState(false);

  useEffect(() => {
    return () => {
      stopSpeech();
    };
  }, []);

  function playAudio(text: string) {
    setSpeechError(null);
    speakText(text, pack.speechLocale, 0.94, {
      onError: (msg) => setSpeechError(msg)
    });
  }

  function startTest() {
    playTapPop();
    const freshUsed = new Set<string>();
    // Start at tier 1 (A1.2) so both true beginners and intermediate learners converge quickly.
    const first = pickNextPlacementQuestion(pools, 1, freshUsed);
    if (!first) {
      onExit();
      return;
    }
    freshUsed.add(first.challenge.id);
    setRecords([]);
    setUsedIds(freshUsed);
    setCurrentQuestion(first);
    setSelectedOption('');
    setValidationError(null);
    setFeedback(null);
    setUnlockBelow(false);
    setPhase('question');
  }

  function recordOutcome(isCorrect: boolean, skipped: boolean) {
    if (!currentQuestion) return;
    if (isCorrect) {
      playCorrectChime();
    } else {
      playWrongThud();
    }
    setRecords((prev) => [...prev, { question: currentQuestion, isCorrect, skipped }]);
    setFeedback({ isCorrect, skipped });
  }

  function handleCheck() {
    if (!currentQuestion || feedback) return;
    if (!selectedOption) {
      setValidationError('Pilih salah satu jawaban dulu, atau ketuk "Belum tahu (Lewati)".');
      return;
    }
    setValidationError(null);
    const evalRes = evaluateAnswer(
      selectedOption,
      currentQuestion.challenge.acceptedAnswers,
      currentQuestion.challenge.naturalAnswer
    );
    recordOutcome(evalRes.isCorrect, false);
  }

  function handleSkip() {
    if (!currentQuestion || feedback) return;
    playTapPop();
    setValidationError(null);
    recordOutcome(false, true);
  }

  function handleContinue() {
    stopSpeech();
    playTapPop();
    if (!currentQuestion || !feedback) return;

    if (records.length >= TOTAL_PLACEMENT_QUESTIONS) {
      playVictoryChord();
      setPhase('result');
      return;
    }

    const nextTier = computeNextTier(currentQuestion.tierIndex, feedback.isCorrect);
    const nextUsed = new Set(usedIds);
    const nextQ = pickNextPlacementQuestion(pools, nextTier, nextUsed);
    if (!nextQ) {
      playVictoryChord();
      setPhase('result');
      return;
    }
    nextUsed.add(nextQ.challenge.id);
    setUsedIds(nextUsed);
    setCurrentQuestion(nextQ);
    setSelectedOption('');
    setValidationError(null);
    setFeedback(null);
  }

  const finalResult: PlacementResult | null = useMemo(() => {
    if (phase !== 'result') return null;
    return computePlacementResult(language, records);
  }, [phase, language, records]);

  const progressPct =
    phase === 'intro'
      ? 0
      : phase === 'result'
      ? 100
      : Math.round((records.length / TOTAL_PLACEMENT_QUESTIONS) * 100);

  const canUnlockBelow =
    finalResult !== null && CEFR_ORDER.indexOf(finalResult.recommendedLevel) > 0;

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
            aria-label="Keluar dari Tes Penempatan"
          >
            <CloseMarkIcon size={18} />
          </button>

          <div className="session-progress-wrap">
            <div className="session-step-meta">
              <span>Tes Penempatan {pack.nameId}</span>
              <span>{progressPct}%</span>
            </div>
            <div
              className="progress-track is-chunky"
              role="progressbar"
              aria-valuenow={progressPct}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Progres Tes Penempatan"
            >
              <div className="progress-fill" style={{ width: `${progressPct}%` }} />
            </div>
          </div>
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

        {phase === 'intro' && (
          <section className="passage-card" aria-labelledby="placement-intro-heading">
            <div className="passage-header">
              <div>
                <p className="passage-kicker">Tes Penempatan Adaptif (2 Menit)</p>
                <h1 id="placement-intro-heading" className="passage-title">
                  Cari Tingkat CEFR {pack.nameId} yang Paling Pas
                </h1>
              </div>
              <VolarisCompanion mood="happy" size={64} />
            </div>

            <p style={{ margin: 0, fontSize: '0.95rem', color: 'var(--ink-muted)' }}>
              Kamu akan menjawab 5 soal adaptif dari tingkat <strong>A1.1</strong> sampai{' '}
              <strong>B2</strong>. Tingkat kesulitan akan otomatis naik jika kamu benar dan turun
              jika belum tepat.
            </p>

            <div className="placement-info-list">
              <div className="placement-info-item">
                <strong>Tanpa tekanan menebak</strong>
                <span>Jika belum tahu jawabannya, cukup ketuk "Belum tahu (Lewati)".</span>
              </div>
              <div className="placement-info-item">
                <strong>Langsung lompat ke bab yang tepat</strong>
                <span>Di akhir tes, kamu bisa langsung mulai di level rekomendasimu (+30 XP).</span>
              </div>
            </div>

            <div className="session-actions">
              <button type="button" className="btn-ghost" onClick={onExit}>
                Nanti Saja
              </button>
              <button type="button" className="btn-primary" onClick={startTest}>
                Mulai Tes Penempatan
              </button>
            </div>
          </section>
        )}

        {phase === 'question' && currentQuestion && (
          <section className="challenge-card" aria-labelledby="placement-q-heading">
            <div className="challenge-top-row">
              <span className="passage-kicker" style={{ margin: 0 }}>
                Soal {Math.min(records.length + (feedback ? 0 : 1), TOTAL_PLACEMENT_QUESTIONS)} dari{' '}
                {TOTAL_PLACEMENT_QUESTIONS}
              </span>
              <span className="unit-level-tag" style={{ margin: 0 }}>
                Tingkat {currentQuestion.level}
              </span>
            </div>

            <div className="challenge-prompt-row">
              <VolarisCompanion
                mood={
                  feedback ? (feedback.isCorrect ? 'cheering' : 'thinking') : 'neutral'
                }
                size={58}
              />
              <h1 id="placement-q-heading" className="challenge-prompt">
                {currentQuestion.challenge.promptId}
              </h1>
            </div>

            {(currentQuestion.challenge.contextSnippet || currentQuestion.challenge.audioText) && (
              <div className="challenge-context-box">
                <span>
                  {currentQuestion.challenge.contextSnippet ??
                    'Ketuk ikon speaker untuk mendengar kalimat penutur asli.'}
                </span>
                <button
                  type="button"
                  className="icon-btn"
                  aria-label="Putar audio soal"
                  onClick={() =>
                    playAudio(
                      currentQuestion.challenge.audioText ??
                        currentQuestion.challenge.contextSnippet!.replace(/_____/g, '')
                    )
                  }
                >
                  <SpeakerIcon size={18} />
                </button>
              </div>
            )}

            {currentQuestion.challenge.options && (
              <div className="listen-options-grid" role="radiogroup" aria-label="Pilihan jawaban">
                {currentQuestion.challenge.options.map((opt, idx) => {
                  const isSelected = selectedOption === opt;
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
                        setSelectedOption(opt);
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

            {validationError && (
              <p className="field-error" role="alert">
                {validationError}
              </p>
            )}

            {feedback && (
              <div className="figma-sheet-overlay" role="status" aria-live="polite">
                <div className={`figma-bottom-sheet${feedback.isCorrect ? '' : ' is-wrong'}`}>
                  <h2 className="figma-sheet-heading">
                    {feedback.isCorrect ? (
                      <>
                        <CircleCheckIcon size={24} />
                        <span>Tepat! Level soal naik</span>
                      </>
                    ) : (
                      <>
                        <CircleXIcon size={24} />
                        <span>
                          {feedback.skipped
                            ? 'Dilewati (level disesuaikan)'
                            : 'Belum tepat (level disesuaikan)'}
                        </span>
                      </>
                    )}
                  </h2>

                  <div className="figma-sheet-note">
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
                            Jawaban alami penutur asli
                          </span>
                          <strong style={{ fontSize: '1.04rem' }}>
                            {currentQuestion.challenge.naturalAnswer}
                          </strong>
                        </div>
                        <button
                          type="button"
                          className="icon-btn is-compact"
                          aria-label="Dengarkan jawaban alami"
                          onClick={() =>
                            playAudio(
                              currentQuestion.challenge.audioText ??
                                currentQuestion.challenge.naturalAnswer
                            )
                          }
                        >
                          <SpeakerIcon size={18} />
                        </button>
                      </div>
                    )}

                    <p className="figma-sheet-explanation">
                      {currentQuestion.challenge.conciseExplanationId}
                    </p>
                  </div>

                  <button
                    type="button"
                    className={`figma-sheet-cta${feedback.isCorrect ? ' is-success' : ' is-danger'}`}
                    onClick={handleContinue}
                  >
                    {records.length >= TOTAL_PLACEMENT_QUESTIONS
                      ? 'Lihat Hasil Penempatan'
                      : 'Lanjut ke Soal Berikutnya'}
                  </button>
                </div>
              </div>
            )}

            {!feedback && (
              <div className="session-actions">
                <button type="button" className="btn-ghost" onClick={handleSkip}>
                  Belum tahu (Lewati)
                </button>
                <button type="button" className="btn-primary" onClick={handleCheck}>
                  Periksa Jawaban
                </button>
              </div>
            )}
          </section>
        )}

        {phase === 'result' && finalResult && (
          <section className="summary-celebration-card" aria-labelledby="placement-result-heading">
            <div className="summary-hero-visual">
              <div className="placement-cefr-badge" aria-label={`Rekomendasi CEFR ${finalResult.recommendedLevel}`}>
                <span>CEFR</span>
                <strong>{finalResult.recommendedLevel}</strong>
              </div>
              <VolarisCompanion mood="cheering" size={84} />
            </div>

            <div style={{ textAlign: 'center' }}>
              <p className="passage-kicker">Hasil Tes Penempatan</p>
              <h1 id="placement-result-heading" className="page-title">
                Rekomendasi: {finalResult.recommendedSectionTitle} ({finalResult.recommendedLevel})
              </h1>
              <p className="page-subtitle" style={{ marginInline: 'auto' }}>
                Kamu menjawab benar {finalResult.correctCount} dari {finalResult.totalQuestions}{' '}
                soal adaptif. Mulai belajar dari tingkat {finalResult.recommendedLevel} agar materi{' '}
                <strong>i + 1</strong> terasa pas dan menantang!
              </p>
            </div>

            <div className="placement-trail-grid" aria-label="Ringkasan perjalanan soal">
              {finalResult.records.map((rec, idx) => (
                <div
                  key={`${rec.question.challenge.id}-${idx}`}
                  className={`placement-trail-pill${rec.isCorrect ? ' is-pass' : ' is-miss'}`}
                >
                  <span>#{idx + 1}</span>
                  <strong>{rec.question.level}</strong>
                  <span>{rec.isCorrect ? 'Benar' : rec.skipped ? 'Lewat' : 'Belum'}</span>
                </div>
              ))}
            </div>

            {canUnlockBelow && (
              <label className="placement-unlock-option">
                <input
                  type="checkbox"
                  checked={unlockBelow}
                  onChange={(e) => setUnlockBelow(e.target.checked)}
                />
                <span>
                  Tandai pelajaran di bawah tingkat <strong>{finalResult.recommendedLevel}</strong>{' '}
                  sebagai selesai (opsional)
                </span>
              </label>
            )}

            <div className="session-actions" style={{ width: '100%', justifyContent: 'center' }}>
              <button type="button" className="btn-secondary" onClick={startTest}>
                Ulangi Tes
              </button>
              <button
                type="button"
                className="btn-primary"
                onClick={() => {
                  playTapPop();
                  onFinish({
                    recommendedLevel: finalResult.recommendedLevel,
                    recommendedUnitId: finalResult.recommendedUnitId,
                    unlockBelowLevel: unlockBelow,
                    earnedXp: 30
                  });
                }}
              >
                Mulai di {finalResult.recommendedLevel} (+30 XP)
              </button>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
