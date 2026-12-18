import { useMemo, useState } from 'react';
import { LANGUAGE_LIST, LANGUAGE_PACKS } from '../data';
import { getChapterTestPhotoUrl, getLessonPhotoUrl } from '../lib/figmaAssets';
import { playTapPop } from '../lib/soundFx';
import { computeLevel } from '../lib/storage';
import type { CefrLevel, LanguageCode, Lesson, UserState } from '../types/curriculum';
import { GuidebookModal } from './GuidebookModal';
import { BookmarkIcon, CheckMarkIcon, RepeatCycleIcon } from './Icons';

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

  const activeUnit =
    pack.units.find((u) => u.level === langProgress.preferredLevel) ?? pack.units[0];

  const [guidebookOpen, setGuidebookOpen] = useState(false);

  const totalLessonsInLang = pack.units.reduce((acc, u) => acc + u.lessons.length, 0);
  const completedInLang = pack.units
    .flatMap((u) => u.lessons)
    .filter((l) => completedSet.has(l.id)).length;
  const overallPct =
    totalLessonsInLang > 0 ? Math.round((completedInLang / totalLessonsInLang) * 100) : 0;

  const doneInUnit = activeUnit.lessons.filter((l) => completedSet.has(l.id)).length;
  const nextIncompleteInUnit =
    activeUnit.lessons.find((l) => !completedSet.has(l.id))?.id ?? activeUnit.lessons[0]?.id;

  return (
    <div className="learn-page">
      {/* Clean Figma-inspired Top Header */}
      <header className="figma-learn-header">
        <div className="figma-header-top">
          <div>
            <h1 className="page-title">{pack.nameId}</h1>
            <p className="page-subtitle">{pack.tagline}</p>
          </div>

          <div className="figma-stat-cluster" aria-label="Ringkasan progres">
            <div className="figma-stat-chip">
              <span className="figma-stat-label">Streak</span>
              <strong>{userState.streakDays}</strong>
            </div>
            <button
              type="button"
              className="figma-stat-chip is-interactive"
              onClick={onOpenSettings}
              aria-label="Ubah target XP harian"
            >
              <span className="figma-stat-label">Hari ini</span>
              <strong>
                {userState.todayXp}/{userState.dailyGoalXp} XP
              </strong>
            </button>
            <div className="figma-stat-chip">
              <span className="figma-stat-label">Lv. {level}</span>
              <strong>
                {currentXp}/{nextLevelXp}
              </strong>
            </div>
          </div>
        </div>

        {/* Clean Language Selector Pills */}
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

        {/* Level Row + Guidebook Bookmark Button (exact Figma Book Screen rhythm) */}
        <div className="figma-level-row">
          <div className="figma-level-pills" role="tablist" aria-label="Pilih tingkat CEFR">
            {pack.units.map((unit) => {
              const isCurrent = unit.id === activeUnit.id;
              return (
                <button
                  key={unit.id}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  className={`figma-level-pill${isCurrent ? ' is-active' : ''}`}
                  onClick={() => {
                    playTapPop();
                    onChangePreferredLevel(unit.level);
                  }}
                >
                  <span>{LEVEL_SHORT_LABEL[unit.level]}</span>
                  <span className="figma-level-code">{unit.level}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            className="figma-bookmark-btn"
            onClick={() => {
              playTapPop();
              setGuidebookOpen(true);
            }}
          >
            <BookmarkIcon size={18} />
            <span>Panduan Unit</span>
          </button>
        </div>

        {/* Sleek Floating-Pill Learning Progress Bar (exact Figma Book Screen) */}
        <div
          className="figma-progress-bar-wrap"
          role="progressbar"
          aria-valuenow={overallPct}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`Kemajuan ${pack.nameId}: ${overallPct}%`}
        >
          <div className="figma-progress-track">
            <div
              className="figma-progress-fill"
              style={{ width: `${Math.max(12, overallPct)}%` }}
            />
            <span
              className="figma-progress-pill"
              style={{ left: `${Math.min(88, Math.max(8, overallPct))}%` }}
            >
              {overallPct}%
            </span>
          </div>
        </div>
      </header>

      {/* SRS Due Reminder Card (clean soft-blue tint) */}
      {dueReviewCount > 0 && (
        <div className="figma-srs-banner" role="status">
          <div className="figma-srs-banner-left">
            <span className="figma-srs-icon-box" aria-hidden="true">
              <RepeatCycleIcon size={20} />
            </span>
            <div>
              <strong>{dueReviewCount} ungkapan siap diulang (SRS)</strong>
              <span>Perkuat memori dari sesi sebelumnya dalam 2 menit.</span>
            </div>
          </div>
          <button type="button" className="btn-primary" onClick={onOpenReview}>
            Ulangi Sekarang
          </button>
        </div>
      )}

      {/* Clean Connected Chapter Timeline (exact Figma Book Screen vertical path) */}
      <section className="figma-chapter-section" aria-labelledby="active-unit-title">
        <div className="figma-chapter-head">
          <div className="figma-chapter-title-row">
            <span className="figma-chapter-num">Bab {activeUnit.order}</span>
            <span className="figma-chapter-sep" aria-hidden="true">
              /
            </span>
            <h2 id="active-unit-title" className="figma-chapter-name">
              {activeUnit.title.replace(/^Unit \d+:\s*/i, '')}
            </h2>
          </div>
          <div className="figma-chapter-sub-row">
            <span>Pelajaran selesai</span>
            <strong className="figma-chapter-count">
              {doneInUnit}/{activeUnit.lessons.length}
            </strong>
          </div>
        </div>

        <div className="figma-lesson-timeline">
          {activeUnit.lessons.map((lesson, idx) => {
            const isCompleted = completedSet.has(lesson.id);
            const isActive = lesson.id === nextIncompleteInUnit;
            const isLast = idx === activeUnit.lessons.length - 1;

            return (
              <div key={lesson.id} className="figma-timeline-item">
                {idx > 0 && <span className="figma-connector-top" aria-hidden="true" />}
                {!isLast && <span className="figma-connector-bottom" aria-hidden="true" />}

                <button
                  type="button"
                  className={`figma-lesson-card${isActive ? ' is-active' : ''}${
                    isCompleted ? ' is-completed' : ''
                  }`}
                  onClick={() => {
                    playTapPop();
                    onStartLesson(lesson);
                  }}
                >
                  <div className="figma-lesson-card-left">
                    <div
                      className={`figma-lesson-thumb${isActive ? ' is-active' : ''}${
                        isCompleted ? ' is-completed' : ''
                      }`}
                    >
                      <div className="figma-lesson-thumb-inner">
                        <img
                          src={getLessonPhotoUrl(lesson.id)}
                          alt=""
                          width={56}
                          height={56}
                          fetchPriority={idx === 0 ? 'high' : undefined}
                          loading={idx === 0 ? undefined : 'lazy'}
                          className="figma-thumb-photo"
                        />
                      </div>
                      {isCompleted && (
                        <span className="figma-thumb-check" aria-hidden="true">
                          <CheckMarkIcon size={12} />
                        </span>
                      )}
                    </div>

                    <div className="figma-lesson-text">
                      <span className="figma-lesson-title">{lesson.title}</span>
                      <span className="figma-lesson-sub">
                        {lesson.topicNote} ({lesson.estimatedMinutes} mnt, +{lesson.xpReward} XP)
                      </span>
                      <div className="figma-vocab-inline">
                        {lesson.newVocab.map((v) => (
                          <span key={v.id} className="figma-vocab-pill">
                            {v.term}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <span
                    className={`figma-lesson-action-badge${isActive ? ' is-active' : ''}`}
                    aria-hidden="true"
                  >
                    {isCompleted ? 'Ulangi' : isActive ? 'Mulai' : 'Buka'}
                  </span>
                </button>
              </div>
            );
          })}

          {/* End-of-Chapter Solid Blue Practice / Mastery Card (inspired by Figma "Test work") */}
          <div className="figma-timeline-item">
            <span className="figma-connector-top is-blue" aria-hidden="true" />
            <button
              type="button"
              className="figma-chapter-test-card"
              onClick={() => {
                playTapPop();
                if (dueReviewCount > 0) {
                  onOpenReview();
                } else {
                  setGuidebookOpen(true);
                }
              }}
            >
              <div className="figma-lesson-card-left">
                <div className="figma-test-thumb">
                  <div className="figma-lesson-thumb-inner">
                    <img
                      src={getChapterTestPhotoUrl(activeUnit.order)}
                      alt=""
                      width={56}
                      height={56}
                      loading="lazy"
                      className="figma-thumb-photo"
                    />
                  </div>
                </div>
                <div className="figma-lesson-text">
                  <span className="figma-test-title">
                    {dueReviewCount > 0 ? 'Latihan Uji Memori' : 'Ringkasan & Panduan Bab'}
                  </span>
                  <span className="figma-test-sub">
                    {dueReviewCount > 0
                      ? `Uji ${dueReviewCount} ungkapan yang masih perlu diperkuat di antrean SRS`
                      : 'Lihat pola inti, catatan budaya, dan dengar semua frasa kunci bab ini'}
                  </span>
                </div>
              </div>
              <span className="figma-test-icon-outline" aria-hidden="true">
                <BookmarkIcon size={18} />
              </span>
            </button>
          </div>
        </div>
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
