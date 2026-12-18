import { useEffect, useMemo, useRef, useState } from 'react';
import { LANGUAGE_LIST, LANGUAGE_PACKS } from '../data';
import { getChapterTestPhotoUrl, getLessonPhotoUrl } from '../lib/figmaAssets';
import { playTapPop } from '../lib/soundFx';
import type { CefrLevel, LanguageCode, Lesson, Unit, UserState } from '../types/curriculum';
import { GuidebookModal } from './GuidebookModal';
import {
  BookmarkIcon,
  CheckMarkIcon,
  ChevronDownIcon,
  FlameOutlineIcon,
  LanguageFlagCircle,
  RepeatCycleIcon,
  StarOutlineIcon
} from './Icons';

interface LearningPathProps {
  userState: UserState;
  dueReviewCount: number;
  onSelectLanguage: (code: LanguageCode) => void;
  onChangePreferredLevel: (level: CefrLevel) => void;
  onStartLesson: (lesson: Lesson) => void;
  onOpenPlacement: () => void;
  onOpenReview: () => void;
  onOpenSettings: () => void;
  onSpeechError: (msg: string) => void;
}

const LEVEL_SHORT_LABEL: Record<CefrLevel, string> = {
  'A1.1': 'Rookie',
  'A1.2': 'Explorer',
  A2: 'Traveler',
  B1: 'Trailblazer',
  B2: 'Vanguard'
};

export function LearningPath({
  userState,
  dueReviewCount,
  onSelectLanguage,
  onChangePreferredLevel,
  onStartLesson,
  onOpenPlacement,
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

  const activeUnit =
    pack.units.find((u) => u.level === langProgress.preferredLevel) ?? pack.units[0];

  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [levelMenuOpen, setLevelMenuOpen] = useState(false);
  const [guidebookUnit, setGuidebookUnit] = useState<Unit | null>(null);

  const langMenuRef = useRef<HTMLDivElement | null>(null);
  const levelMenuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function handleOutside(event: MouseEvent) {
      if (langMenuRef.current && !langMenuRef.current.contains(event.target as Node)) {
        setLangMenuOpen(false);
      }
      if (levelMenuRef.current && !levelMenuRef.current.contains(event.target as Node)) {
        setLevelMenuOpen(false);
      }
    }
    function handleEsc(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setLangMenuOpen(false);
        setLevelMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const allLessonsInLang = pack.units.flatMap((u) => u.lessons);
  const totalLessonsInLang = allLessonsInLang.length;
  const completedInLang = allLessonsInLang.filter((l) => completedSet.has(l.id)).length;
  const overallPct =
    totalLessonsInLang > 0 ? Math.round((completedInLang / totalLessonsInLang) * 100) : 0;

  const globalNextLessonId =
    allLessonsInLang.find((l) => !completedSet.has(l.id))?.id ?? allLessonsInLang[0]?.id;

  return (
    <div className="learn-page">
      <h1 className="sr-only">Belajar {pack.nameId} di Vólaris</h1>

      {/* Exact Figma Book Screen Header: Circular Flag + Minimal Streak/Star Row */}
      <header className="figma-book-header">
        <div className="figma-book-toprow">
          <div className="figma-popover-wrap" ref={langMenuRef}>
            <button
              type="button"
              className="figma-flag-trigger"
              aria-expanded={langMenuOpen}
              aria-haspopup="listbox"
              aria-label={`Bahasa aktif: ${pack.nameId}. Ketuk untuk mengganti bahasa`}
              onClick={() => {
                playTapPop();
                setLangMenuOpen((v) => !v);
                setLevelMenuOpen(false);
              }}
            >
              <LanguageFlagCircle code={pack.code} size={42} />
              <ChevronDownIcon size={18} />
            </button>

            {langMenuOpen && (
              <div className="figma-dropdown-menu" role="listbox" aria-label="Pilih bahasa target">
                {LANGUAGE_LIST.map((item) => {
                  const isSelected = item.code === userState.activeLanguage;
                  return (
                    <button
                      key={item.code}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      className={`figma-dropdown-item${isSelected ? ' is-selected' : ''}`}
                      onClick={() => {
                        playTapPop();
                        onSelectLanguage(item.code);
                        setLangMenuOpen(false);
                      }}
                    >
                      <LanguageFlagCircle code={item.code} size={28} />
                      <span>{item.nameId}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <div className="figma-top-metrics" aria-label="Ringkasan streak dan XP hari ini">
            <div className="figma-inline-metric" title="Rangkaian belajar harian">
              <FlameOutlineIcon size={21} />
              <span>{userState.streakDays}</span>
            </div>

            <button
              type="button"
              className="figma-inline-metric is-btn"
              onClick={onOpenSettings}
              aria-label={`XP hari ini ${userState.todayXp} dari ${userState.dailyGoalXp}. Ketuk untuk ubah target`}
            >
              <StarOutlineIcon size={21} />
              <span>
                {userState.todayXp}/{userState.dailyGoalXp}
              </span>
            </button>
          </div>
        </div>

        {/* Exact Figma Level Dropdown Row + Right Bookmark Square */}
        <div className="figma-book-levelrow">
          <div className="figma-popover-wrap" ref={levelMenuRef}>
            <button
              type="button"
              className="figma-level-dropdown-btn"
              aria-expanded={levelMenuOpen}
              aria-haspopup="listbox"
              onClick={() => {
                playTapPop();
                setLevelMenuOpen((v) => !v);
                setLangMenuOpen(false);
              }}
            >
              <span>
                {activeUnit.section?.title ?? LEVEL_SHORT_LABEL[activeUnit.level]} - {activeUnit.level}
              </span>
              <ChevronDownIcon size={19} />
            </button>

            {levelMenuOpen && (
              <div className="figma-dropdown-menu" role="listbox" aria-label="Lompat ke tingkat CEFR">
                {pack.units.map((unit) => {
                  const isSelected = unit.id === activeUnit.id;
                  return (
                    <button
                      key={unit.id}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      className={`figma-dropdown-item${isSelected ? ' is-selected' : ''}`}
                      onClick={() => {
                        playTapPop();
                        onChangePreferredLevel(unit.level);
                        setLevelMenuOpen(false);
                        const el = document.getElementById(`chapter-${unit.id}`);
                        el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }}
                    >
                      <span className="figma-dropdown-badge">{unit.level}</span>
                      <span>{unit.section?.title ?? LEVEL_SHORT_LABEL[unit.level]}</span>
                    </button>
                  );
                })}
                <div className="figma-dropdown-divider" role="separator" />
                <button
                  type="button"
                  className="figma-dropdown-item is-accent"
                  onClick={() => {
                    playTapPop();
                    setLevelMenuOpen(false);
                    onOpenPlacement();
                  }}
                >
                  <span className="figma-dropdown-badge is-accent">Tes</span>
                  <span>Tes Penempatan (2 mnt)</span>
                </button>
              </div>
            )}
          </div>

          <button
            type="button"
            className="figma-square-icon-btn"
            aria-label={`Buka Panduan ${activeUnit.title}`}
            onClick={() => {
              playTapPop();
              setGuidebookUnit(activeUnit);
            }}
          >
            <BookmarkIcon size={20} />
          </button>
        </div>

        {/* Exact Figma Sleek Progress Bar with Floating Blue Percentage Pill */}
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

      {/* Clean Placement Test Onboarding Banner (shown before first completed lesson in this language) */}
      {completedInLang === 0 && (
        <div className="figma-placement-banner" role="region" aria-label="Tes Penempatan 2 menit">
          <div className="figma-placement-copy">
            <strong>Sudah punya dasar {pack.nameId}?</strong>
            <span>Ikuti Tes Penempatan 2 menit untuk langsung ke level CEFR yang pas.</span>
          </div>
          <button
            type="button"
            className="btn-primary"
            onClick={() => {
              playTapPop();
              onOpenPlacement();
            }}
          >
            Mulai Tes
          </button>
        </div>
      )}

      {/* Clean SRS Due Card (replaces Figma promo card with real learning utility) */}
      {dueReviewCount > 0 && (
        <div className="figma-srs-banner" role="status">
          <div className="figma-srs-banner-left">
            <span className="figma-srs-icon-box" aria-hidden="true">
              <RepeatCycleIcon size={20} />
            </span>
            <div>
              <strong>{dueReviewCount} ungkapan siap diulang</strong>
              <span>Latihan Spaced Repetition dari sesi sebelumnya</span>
            </div>
          </div>
          <button type="button" className="btn-primary" onClick={onOpenReview}>
            Ulangi
          </button>
        </div>
      )}

      {/* All Chapters Stacked Vertically in Clean Connected Timeline (exact Figma Book Screen) */}
      <div className="figma-chapters-stack">
        {pack.units.map((unit, unitIdx) => {
          const regularLessons = unit.lessons.filter((l) => !l.isBossReview);
          const bossLesson = unit.lessons.find((l) => l.isBossReview) ?? null;
          const bossCompleted = bossLesson ? completedSet.has(bossLesson.id) : false;
          const doneInUnit = unit.lessons.filter((l) => completedSet.has(l.id)).length;
          const cleanUnitTitle = unit.title.replace(/^Unit \d+:\s*/i, '');

          return (
            <section
              key={unit.id}
              id={`chapter-${unit.id}`}
              className="figma-chapter-section"
              aria-labelledby={`heading-${unit.id}`}
            >
              <div className="figma-chapter-head">
                <div className="figma-chapter-title-grid">
                  <span className="figma-chapter-num">Bab {unit.order}</span>
                  <span className="figma-chapter-dash" aria-hidden="true" />
                  <h2 id={`heading-${unit.id}`} className="figma-chapter-name">
                    {cleanUnitTitle}
                  </h2>
                </div>
                <div className="figma-chapter-sub-row">
                  <span>
                    {unit.section
                      ? `${unit.section.title} (${unit.level})`
                      : `Tingkat ${unit.level}`}
                  </span>
                  <strong className="figma-chapter-count">
                    {doneInUnit}/{unit.lessons.length}
                  </strong>
                </div>
              </div>

              <div className="figma-lesson-timeline">
                {regularLessons.map((lesson, idx) => {
                  const isCompleted = completedSet.has(lesson.id);
                  const isActive = lesson.id === globalNextLessonId;
                  const isFirstEver = unitIdx === 0 && idx === 0;

                  return (
                    <div key={lesson.id} className="figma-timeline-item">
                      {idx > 0 && <span className="figma-connector-top" aria-hidden="true" />}
                      <span className="figma-connector-bottom" aria-hidden="true" />

                      <div
                        className={`figma-lesson-row-card${isActive ? ' is-active' : ''}${
                          isCompleted ? ' is-completed' : ''
                        }`}
                      >
                        <button
                          type="button"
                          className="figma-lesson-main-hit"
                          onClick={() => {
                            playTapPop();
                            onStartLesson(lesson);
                          }}
                        >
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
                                fetchPriority={isFirstEver ? 'high' : undefined}
                                loading={isFirstEver ? undefined : 'lazy'}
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
                            <span className="figma-lesson-sub">{lesson.topicNote}</span>
                          </div>
                        </button>

                        <button
                          type="button"
                          className={`figma-card-bookmark-btn${isActive ? ' is-active' : ''}`}
                          aria-label={`Panduan ${unit.title}`}
                          onClick={() => {
                            playTapPop();
                            setGuidebookUnit(unit);
                          }}
                        >
                          <BookmarkIcon size={19} />
                        </button>
                      </div>
                    </div>
                  );
                })}

                {/* End-of-Chapter Solid Blue Card (exact Figma "Test work" card -> Unit Boss Review) */}
                <div className="figma-timeline-item">
                  <span className="figma-connector-top is-blue" aria-hidden="true" />
                  <button
                    type="button"
                    className="figma-chapter-test-card"
                    onClick={() => {
                      playTapPop();
                      if (bossLesson) {
                        onStartLesson(bossLesson);
                      } else if (dueReviewCount > 0) {
                        onOpenReview();
                      } else {
                        setGuidebookUnit(unit);
                      }
                    }}
                  >
                    <div className="figma-lesson-card-left">
                      <div className="figma-test-thumb">
                        <div className="figma-lesson-thumb-inner">
                          <img
                            src={getChapterTestPhotoUrl(unit.order)}
                            alt=""
                            width={56}
                            height={56}
                            loading="lazy"
                            className="figma-thumb-photo"
                          />
                        </div>
                        {bossCompleted && (
                          <span className="figma-thumb-check" aria-hidden="true">
                            <CheckMarkIcon size={12} />
                          </span>
                        )}
                      </div>
                      <div className="figma-lesson-text">
                        <span className="figma-test-title">
                          {bossLesson ? bossLesson.title : 'Uji Kemampuan'}
                        </span>
                        <span className="figma-test-sub">
                          {bossLesson
                            ? bossLesson.topicNote
                            : 'Lihat pola inti, catatan budaya, dan frasa kunci bab ini'}
                        </span>
                      </div>
                    </div>
                    <span className="figma-test-icon-outline" aria-hidden="true">
                      {bossCompleted ? <CheckMarkIcon size={19} /> : <BookmarkIcon size={19} />}
                    </span>
                  </button>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {guidebookUnit && (
        <GuidebookModal
          unit={guidebookUnit}
          speechLocale={pack.speechLocale}
          onClose={() => setGuidebookUnit(null)}
          onSpeechError={onSpeechError}
        />
      )}
    </div>
  );
}
