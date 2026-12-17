import { LANGUAGE_LIST, LANGUAGE_PACKS } from '../data';
import { computeLevel } from '../lib/storage';
import type { CefrLevel, LanguageCode, Lesson, UserState } from '../types/curriculum';
import { CheckMarkIcon } from './Icons';

interface LearningPathProps {
  userState: UserState;
  dueReviewCount: number;
  onSelectLanguage: (code: LanguageCode) => void;
  onChangePreferredLevel: (level: CefrLevel) => void;
  onStartLesson: (lesson: Lesson) => void;
  onOpenReview: () => void;
  onOpenSettings: () => void;
}

export function LearningPath({
  userState,
  dueReviewCount,
  onSelectLanguage,
  onChangePreferredLevel,
  onStartLesson,
  onOpenReview,
  onOpenSettings
}: LearningPathProps) {
  const pack = LANGUAGE_PACKS[userState.activeLanguage];
  const langProgress = userState.languages[userState.activeLanguage];
  const completedSet = new Set(langProgress.completedLessonIds);
  const { level, currentXp, nextLevelXp } = computeLevel(langProgress.xp);
  const dailyPct = Math.min(100, Math.round((userState.todayXp / userState.dailyGoalXp) * 100));

  const orderedUnits = [...pack.units].sort((a, b) => {
    if (langProgress.preferredLevel === 'A2') {
      if (a.level === 'A2' && b.level !== 'A2') return -1;
      if (b.level === 'A2' && a.level !== 'A2') return 1;
    }
    return a.order - b.order;
  });

  // Pick the first incomplete lesson in the prioritized unit order as the screen focal point.
  const allOrderedLessons = orderedUnits.flatMap((u) => u.lessons);
  const nextLessonId =
    allOrderedLessons.find((l) => !completedSet.has(l.id))?.id ?? allOrderedLessons[0]?.id;

  return (
    <div>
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
                onClick={() => onSelectLanguage(item.code)}
              >
                <span className="lang-code-tag">{item.code.toUpperCase()}</span>
                <span>{item.nameId.replace('Bahasa ', '')}</span>
              </button>
            );
          })}
        </div>
      </header>

      <section className="progress-strip" aria-label="Progres belajar saat ini">
        <div className="progress-metrics">
          <div className="metric-item">
            <span className="metric-label">Rangkaian Harian</span>
            <span className="metric-value is-accent">{userState.streakDays} hari</span>
          </div>
          <div className="metric-item">
            <span className="metric-label">Level {pack.nativeName}</span>
            <span className="metric-value">
              Lv. {level} ({currentXp}/{nextLevelXp} XP)
            </span>
          </div>
          <div className="metric-item">
            <span className="metric-label">Total XP Bahasa Ini</span>
            <span className="metric-value">{langProgress.xp} XP</span>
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
              style={{ minHeight: '32px', padding: '4px 8px', fontSize: '0.8rem' }}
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
              className={`progress-fill${dailyPct >= 100 ? '' : ' is-accent'}`}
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
          <button type="button" className="btn-brand" onClick={onOpenReview}>
            Buka Ulangan SRS
          </button>
        </div>
      )}

      <div className="calibration-bar">
        <span className="calibration-note">
          Kalibrasi Comprehensible Input (i + 1): pilih titik mulai sesuai kemampuanmu saat ini.
        </span>
        <div className="segmented-control" role="group" aria-label="Pilih tingkat kesulitan">
          <button
            type="button"
            className={`segment-btn${langProgress.preferredLevel === 'A1' ? ' is-selected' : ''}`}
            aria-pressed={langProgress.preferredLevel === 'A1'}
            onClick={() => onChangePreferredLevel('A1')}
          >
            Pemula (A1)
          </button>
          <button
            type="button"
            className={`segment-btn${langProgress.preferredLevel === 'A2' ? ' is-selected' : ''}`}
            aria-pressed={langProgress.preferredLevel === 'A2'}
            onClick={() => onChangePreferredLevel('A2')}
          >
            Menengah (A2)
          </button>
        </div>
      </div>

      {orderedUnits.map((unit) => {
        const doneInUnit = unit.lessons.filter((l) => completedSet.has(l.id)).length;
        return (
          <section key={unit.id} className="unit-section" aria-labelledby={`unit-${unit.id}`}>
            <div className="unit-header">
              <div className="unit-title-group">
                <span className="unit-level-tag">{unit.level}</span>
                <h2 id={`unit-${unit.id}`} className="unit-title">
                  {unit.title}
                </h2>
              </div>
              <span className="metric-label">
                {doneInUnit} dari {unit.lessons.length} sesi selesai
              </span>
              <p className="unit-description">{unit.description}</p>
            </div>

            <div className="lesson-path-list">
              {unit.lessons.map((lesson) => {
                const isCompleted = completedSet.has(lesson.id);
                const isFocal = lesson.id === nextLessonId;

                if (isFocal) {
                  return (
                    <article key={lesson.id} className="lesson-card-focal">
                      <div className="lesson-focal-top">
                        <span className="lesson-step-label">
                          {isCompleted ? 'Latihan Ulang Disarankan' : 'Sesi Berikutnya'}
                        </span>
                        <div className="lesson-meta-row">
                          <span>Sekitar {lesson.estimatedMinutes} menit</span>
                          <span>+{lesson.xpReward} XP</span>
                          <span>{lesson.passageType === 'dialog' ? 'Dialog i+1' : 'Paragraf i+1'}</span>
                        </div>
                      </div>

                      <div>
                        <h3 className="lesson-focal-title">{lesson.title}</h3>
                        <p className="lesson-focal-note">{lesson.topicNote}</p>
                      </div>

                      <div className="lesson-vocab-preview" aria-label="Pola baru yang akan ditemui">
                        {lesson.newVocab.map((v) => (
                          <span key={v.id} className="vocab-chip">
                            {v.term}
                          </span>
                        ))}
                      </div>

                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '4px' }}>
                        <button
                          type="button"
                          className="btn-primary"
                          onClick={() => onStartLesson(lesson)}
                        >
                          {isCompleted ? `Latih Lagi: ${lesson.title}` : `Mulai Sesi ${lesson.order}`}
                        </button>
                      </div>
                    </article>
                  );
                }

                return (
                  <article
                    key={lesson.id}
                    className={`lesson-row${isCompleted ? ' is-completed' : ''}`}
                  >
                    <div className="lesson-row-info">
                      <span className="lesson-index-box" aria-hidden="true">
                        {isCompleted ? <CheckMarkIcon size={16} /> : `0${lesson.order}`}
                      </span>
                      <div>
                        <h3 className="lesson-row-title">{lesson.title}</h3>
                        <p className="lesson-row-sub">
                          {lesson.topicNote} ({lesson.estimatedMinutes} menit, +{lesson.xpReward} XP)
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      className="btn-secondary"
                      onClick={() => onStartLesson(lesson)}
                    >
                      {isCompleted ? 'Ulangi Sesi' : 'Buka Sesi'}
                    </button>
                  </article>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}
