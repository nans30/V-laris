import { useMemo, useState } from 'react';
import { LANGUAGE_LIST, LANGUAGE_PACKS } from '../data';
import { getLessonArtwork } from '../lib/artwork';
import { playTapPop } from '../lib/soundFx';
import { computeLevel } from '../lib/storage';
import type { CefrLevel, LanguageCode, Lesson, UserState } from '../types/curriculum';
import { GuidebookModal } from './GuidebookModal';
import { BookPathIcon, CheckMarkIcon } from './Icons';
import { TopicArtwork, VolarisCompanion } from './Illustrations';

interface LearningPathProps {
  userState: UserState;
  dueReviewCount: number;
  onSelectLanguage: (code: LanguageCode) => void;
  onChangePreferredLevel: (level: CefrLevel) => void;
  onStartLesson: (lesson: Lesson) => void;
  onOpenReview: () => void;
  onOpenSettings: () => void;
  onSpeechError: (msg: string) => void;
}

const LEVEL_SHORT_LABEL: Record<CefrLevel, string> = {
  'A1.1': 'Fondasi',
  'A1.2': 'Kafe & Kota',
  A2: 'Rencana'
};

export function LearningPath({
  userState,
  dueReviewCount,
  onSelectLanguage,
  onChangePreferredLevel,
  onStartLesson,
  onOpenReview,
  onOpenSettings,
  onSpeechError
}: LearningPathProps) {
  const pack = LANGUAGE_PACKS[userState.activeLanguage];
  const langProgress = userState.languages[userState.activeLanguage];
  const completedSet = useMemo(
    () => new Set(langProgress.completedLessonIds),
    [langProgress.completedLessonIds]
  );
  const { level, currentXp, nextLevelXp } = computeLevel(langProgress.xp);
  const dailyPct = Math.min(100, Math.round((userState.todayXp / userState.dailyGoalXp) * 100));

  const activeUnit =
    pack.units.find((u) => u.level === langProgress.preferredLevel) ?? pack.units[0];

  const defaultSelectedLessonId =
    activeUnit.lessons.find((l) => !completedSet.has(l.id))?.id ?? activeUnit.lessons[0]?.id;

  const [selectedLessonId, setSelectedLessonId] = useState<string>(defaultSelectedLessonId);
  const [guidebookOpen, setGuidebookOpen] = useState(false);

  const selectedLesson =
    activeUnit.lessons.find((l) => l.id === selectedLessonId) ??
    activeUnit.lessons.find((l) => l.id === defaultSelectedLessonId) ??
    activeUnit.lessons[0];

  const worldClass =
    activeUnit.level === 'A1.1'
      ? 'is-world-zero'
      : activeUnit.level === 'A1.2'
      ? 'is-world-one'
      : 'is-world-two';

  const doneInUnit = activeUnit.lessons.filter((l) => completedSet.has(l.id)).length;
  const nextIncompleteInUnit = activeUnit.lessons.find((l) => !completedSet.has(l.id))?.id;

  return (
    <div className="learn-page">
      <header className="page-header">
        <div>
          <h1 className="page-title">{pack.nameId}</h1>
          <p className="page-subtitle">{pack.tagline}</p>
        </div>

        <div className="lang-switcher-row" role="tablist" aria-label="Pilih bahasa target">
          {LANGUAGE_LIST.map((item) => {
            const active = item.code === userState.activeLanguage;
            return (
              <button
                key={item.code}
                type="button"
                role="tab"
                aria-selected={active}
                className={`lang-tab${active ? ' is-active' : ''}`}
                onClick={() => {
                  playTapPop();
                  onSelectLanguage(item.code);
                }}
              >
                <span className="lang-code-tag">{item.code.toUpperCase()}</span>
                <span>{item.nameId.replace('Bahasa ', '')}</span>
              </button>
            );
          })}
        </div>
      </header>

      {/* Tactile HUD Progress Strip */}
      <section className="hud-strip" aria-label="Progres belajar saat ini">
        <div className="hud-pills">
          <div className="hud-pill is-streak">
            <span className="hud-pill-label">Rangkaian</span>
            <strong className="hud-pill-value">{userState.streakDays} hari</strong>
          </div>
          <div className="hud-pill is-gold">
            <span className="hud-pill-label">Level {pack.nativeName}</span>
            <strong className="hud-pill-value">
              Lv. {level} ({currentXp}/{nextLevelXp} XP)
            </strong>
          </div>
          <div className="hud-pill">
            <span className="hud-pill-label">Total XP</span>
            <strong className="hud-pill-value">{langProgress.xp} XP</strong>
          </div>
        </div>

        <div className="goal-block">
          <div className="goal-header">
            <span>
              Target hari ini: {userState.todayXp} / {userState.dailyGoalXp} XP
            </span>
            <button
              type="button"
              className="btn-ghost"
              style={{ minHeight: '34px', padding: '4px 10px', fontSize: '0.82rem' }}
              onClick={onOpenSettings}
            >
              Ubah
            </button>
          </div>
          <div
            className="progress-track"
            role="progressbar"
            aria-valuenow={dailyPct}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Kemajuan target XP harian"
          >
            <div
              className={`progress-fill${dailyPct >= 100 ? ' is-success' : ''}`}
              style={{ width: `${dailyPct}%` }}
            />
          </div>
        </div>
      </section>

      {dueReviewCount > 0 && (
        <div className="status-banner is-info" role="status">
          <span>
            Ada <strong>{dueReviewCount} ungkapan</strong> di antrean Spaced Repetition yang siap
            diulang agar makin menempel di ingatan.
          </span>
          <button type="button" className="btn-success" onClick={onOpenReview}>
            Buka Ulangan SRS
          </button>
        </div>
      )}

      {/* 3 CEFR Unit Floor Tabs (A1.1 -> A1.2 -> A2) */}
      <div className="world-tabs-bar is-three" role="tablist" aria-label="Pilih unit dan tingkat CEFR">
        {pack.units.map((unit) => {
          const isCurrent = unit.id === activeUnit.id;
          const unitDone = unit.lessons.filter((l) => completedSet.has(l.id)).length;
          return (
            <button
              key={unit.id}
              type="button"
              role="tab"
              aria-selected={isCurrent}
              className={`world-tab-btn${isCurrent ? ' is-active' : ''}`}
              onClick={() => {
                playTapPop();
                onChangePreferredLevel(unit.level);
                const firstForUnit =
                  unit.lessons.find((l) => !completedSet.has(l.id))?.id ?? unit.lessons[0]?.id;
                if (firstForUnit) setSelectedLessonId(firstForUnit);
              }}
            >
              <span className="world-tab-level">{unit.level}</span>
              <span className="world-tab-text">
                <strong>{LEVEL_SHORT_LABEL[unit.level]}</strong>
                <span>
                  {unitDone}/{unit.lessons.length} sesi
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Interactive Winding Illustrated Adventure Map */}
      <section
        className={`adventure-map-card ${worldClass}`}
        aria-labelledby="active-unit-title"
      >
        <div className="adventure-map-header">
          <div style={{ flex: 1, minWidth: '220px' }}>
            <span className="unit-level-tag">{activeUnit.level}</span>
            <h2 id="active-unit-title" className="unit-title">
              {activeUnit.title}
            </h2>
            <p className="unit-description">{activeUnit.description}</p>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px' }}>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => {
                playTapPop();
                setGuidebookOpen(true);
              }}
            >
              <BookPathIcon size={17} />
              <span>Panduan Unit</span>
            </button>
            <span className="map-progress-pill">
              {doneInUnit} / {activeUnit.lessons.length} tuntas
            </span>
          </div>
        </div>

        <div className="winding-map-stage">
          <svg
            className="winding-road-svg"
            viewBox="0 0 600 430"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M0 150 Q150 95 310 140 T600 130 L600 430 L0 430 Z"
              fill="var(--map-hill)"
              opacity="0.55"
            />
            <path
              d="M0 295 Q190 250 380 300 T600 275 L600 430 L0 430 Z"
              fill="var(--map-hill)"
              opacity="0.85"
            />
            <path
              d="M175 74 C330 74, 435 120, 425 208 C415 296, 175 280, 185 362"
              fill="none"
              stroke="var(--map-road)"
              strokeWidth="44"
              strokeLinecap="round"
            />
            <path
              d="M175 74 C330 74, 435 120, 425 208 C415 296, 175 280, 185 362"
              fill="none"
              stroke="var(--map-road-dash)"
              strokeWidth="4"
              strokeDasharray="10 12"
              strokeLinecap="round"
              opacity="0.65"
            />
            <g opacity="0.82">
              <circle cx="515" cy="96" r="18" fill="var(--brand)" />
              <rect x="511" y="108" width="8" height="16" rx="3" fill="var(--success)" />
              <circle cx="76" cy="222" r="16" fill="var(--success)" />
              <rect x="72" y="234" width="8" height="14" rx="3" fill="var(--brand)" />
              <circle cx="505" cy="348" r="20" fill="var(--brand)" />
              <rect x="501" y="362" width="8" height="16" rx="3" fill="var(--success)" />
            </g>
          </svg>

          <div className="winding-nodes-layer">
            {activeUnit.lessons.map((lesson, idx) => {
              const isCompleted = completedSet.has(lesson.id);
              const isSelected = selectedLesson?.id === lesson.id;
              const isNextUp = lesson.id === nextIncompleteInUnit;
              const alignClass = idx === 1 ? 'is-right' : 'is-left';

              return (
                <div key={lesson.id} className={`winding-node-row ${alignClass}`}>
                  {isNextUp && (
                    <div className="companion-anchor" aria-hidden="true">
                      <VolarisCompanion mood="happy" size={64} />
                    </div>
                  )}

                  <div className="node-wrapper">
                    {isNextUp && <span className="node-go-callout">MULAI</span>}

                    <button
                      type="button"
                      className={`map-node-btn${isCompleted ? ' is-completed' : ''}${
                        isSelected ? ' is-selected' : ''
                      }${isNextUp ? ' is-next' : ''}`}
                      aria-pressed={isSelected}
                      aria-label={`Sesi ${lesson.order}: ${lesson.title}${
                        isCompleted ? ' (Sudah selesai)' : ''
                      }`}
                      onClick={() => {
                        playTapPop();
                        setSelectedLessonId(lesson.id);
                      }}
                    >
                      <TopicArtwork id={getLessonArtwork(lesson.id)} size={48} />
                      {isCompleted && (
                        <span className="node-check-badge" aria-hidden="true">
                          <CheckMarkIcon size={14} />
                        </span>
                      )}
                    </button>

                    <div className="node-caption">
                      <span className="node-caption-step">0{lesson.order}</span>
                      <span className="node-caption-title">{lesson.title}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Selected Lesson Preview Dock */}
        {selectedLesson && (
          <article className="lesson-dock-card" aria-live="polite">
            <div className="lesson-dock-left">
              <div className="lesson-dock-art">
                <TopicArtwork id={getLessonArtwork(selectedLesson.id)} size={54} />
              </div>
              <div className="lesson-dock-body">
                <div className="lesson-dock-meta">
                  <span className="lesson-step-label">
                    {completedSet.has(selectedLesson.id)
                      ? `Sesi ${selectedLesson.order} selesai`
                      : `Sesi ${selectedLesson.order} siap dipelajari`}
                  </span>
                  <span>
                    {selectedLesson.estimatedMinutes} menit, +{selectedLesson.xpReward} XP
                  </span>
                </div>
                <h3 className="lesson-dock-title">{selectedLesson.title}</h3>
                <p className="lesson-dock-note">{selectedLesson.topicNote}</p>
                <div className="lesson-vocab-preview" aria-label="Pola baru i+1">
                  {selectedLesson.newVocab.map((v) => (
                    <span key={v.id} className="vocab-chip">
                      {v.term}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="lesson-dock-action">
              <button
                type="button"
                className="btn-primary"
                onClick={() => {
                  playTapPop();
                  onStartLesson(selectedLesson);
                }}
              >
                {completedSet.has(selectedLesson.id)
                  ? `Ulangi Sesi ${selectedLesson.order}`
                  : `Mulai Sesi ${selectedLesson.order}`}
              </button>
            </div>
          </article>
        )}
      </section>

      {guidebookOpen && (
        <GuidebookModal
          unit={activeUnit}
          speechLocale={pack.speechLocale}
          onClose={() => setGuidebookOpen(false)}
          onSpeechError={onSpeechError}
        />
      )}
    </div>
  );
}
