import { useEffect, useMemo, useState } from 'react';
import { AppShell, type NavTab } from './components/AppShell';
import { FlashcardDeck, type FlashcardFilterMode } from './components/FlashcardDeck';
import { GlossaryView } from './components/GlossaryView';
import { GoalModal } from './components/GoalModal';
import { LearningPath } from './components/LearningPath';
import { PlacementTest } from './components/PlacementTest';
import { ReviewQueue } from './components/ReviewQueue';
import { SessionRunner } from './components/SessionRunner';
import { getLessonIdsBelowLevel } from './lib/placement';
import {
  buildQuickDrill,
  type QuickDrillConfig,
  type QuickDrillMode
} from './lib/quickDrill';
import {
  applyPlacementCompletion,
  applySessionCompletion,
  clearUserState,
  getDueSrsRecords,
  loadUserState,
  saveUserState,
  updatePreferredLevel
} from './lib/storage';
import type { CefrLevel, LanguageCode, Lesson, SrsRecord, UserState } from './types/curriculum';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export function App() {
  const [initialResult] = useState(() => loadUserState());
  const [userState, setUserState] = useState<UserState>(initialResult.state);
  const [storageError, setStorageError] = useState<string | null>(initialResult.error);
  const [speechToast, setSpeechToast] = useState<string | null>(null);

  const [activeTab, setActiveTab] = useState<NavTab>('learn');
  const [activeSession, setActiveSession] = useState<{
    mode: 'lesson' | 'srs' | 'drill';
    lesson: Lesson | null;
    customDrill?: QuickDrillConfig | null;
  } | null>(null);
  const [placementOpen, setPlacementOpen] = useState(false);
  const [flashcardMode, setFlashcardMode] = useState<FlashcardFilterMode | null>(null);
  const [settingsOpen, setSettingsOpen] = useState(false);

  const [installEvent, setInstallEvent] = useState<BeforeInstallPromptEvent | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', userState.theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', userState.theme === 'dark' ? '#0E1117' : '#FFFFFF');
    }
  }, [userState.theme]);

  useEffect(() => {
    const onBeforeInstall = (event: Event) => {
      event.preventDefault();
      setInstallEvent(event as BeforeInstallPromptEvent);
    };
    window.addEventListener('beforeinstallprompt', onBeforeInstall);
    return () => window.removeEventListener('beforeinstallprompt', onBeforeInstall);
  }, []);

  const dueRecords = useMemo(
    () => getDueSrsRecords(userState.srs, userState.activeLanguage),
    [userState.srs, userState.activeLanguage]
  );

  const dueVocabIds = useMemo(() => new Set(dueRecords.map((r) => r.vocabId)), [dueRecords]);

  function commitState(updater: (prev: UserState) => UserState) {
    setUserState((prev) => {
      const next = updater(prev);
      const err = saveUserState(next);
      if (err) {
        setStorageError(err);
      }
      return next;
    });
  }

  function handleSelectLanguage(code: LanguageCode) {
    commitState((prev) => ({ ...prev, activeLanguage: code }));
  }

  function handleToggleTheme() {
    commitState((prev) => ({ ...prev, theme: prev.theme === 'light' ? 'dark' : 'light' }));
  }

  function handleChangePreferredLevel(level: CefrLevel) {
    commitState((prev) => updatePreferredLevel(prev, prev.activeLanguage, level));
  }

  function handleSaveGoal(xp: number) {
    commitState((prev) => ({ ...prev, dailyGoalXp: xp }));
  }

  function handleResetProgress() {
    const fresh = clearUserState();
    setUserState(fresh);
    setStorageError(null);
    setActiveTab('learn');
  }

  function handleSessionComplete(result: {
    lessonId: string | null;
    earnedXp: number;
    updatedSrs: Record<string, SrsRecord>;
  }) {
    commitState((prev) =>
      applySessionCompletion(
        prev,
        prev.activeLanguage,
        result.lessonId,
        result.earnedXp,
        result.updatedSrs
      )
    );
  }

  function handlePlacementFinish(result: {
    recommendedLevel: CefrLevel;
    recommendedUnitId: string;
    unlockBelowLevel: boolean;
    earnedXp: number;
  }) {
    const unlockIds = result.unlockBelowLevel
      ? getLessonIdsBelowLevel(userState.activeLanguage, result.recommendedLevel)
      : [];
    commitState((prev) =>
      applyPlacementCompletion(
        prev,
        prev.activeLanguage,
        result.recommendedLevel,
        result.earnedXp,
        unlockIds
      )
    );
    setPlacementOpen(false);
    setActiveTab('learn');
    window.setTimeout(() => {
      const el = document.getElementById(`chapter-${result.recommendedUnitId}`);
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
  }

  function handleStartQuickDrill(mode: QuickDrillMode) {
    const preferredLevel = userState.languages[userState.activeLanguage].preferredLevel;
    const drill = buildQuickDrill(userState.activeLanguage, preferredLevel, mode);
    setActiveSession({ mode: 'drill', lesson: null, customDrill: drill });
  }

  async function handleInstallPwa() {
    if (!installEvent) return;
    await installEvent.prompt();
    await installEvent.userChoice;
    setInstallEvent(null);
  }

  if (placementOpen) {
    return (
      <PlacementTest
        language={userState.activeLanguage}
        onFinish={handlePlacementFinish}
        onExit={() => setPlacementOpen(false)}
      />
    );
  }

  if (flashcardMode) {
    return (
      <FlashcardDeck
        language={userState.activeLanguage}
        initialMode={flashcardMode}
        completedLessonIds={userState.languages[userState.activeLanguage].completedLessonIds}
        dueVocabIds={dueVocabIds}
        initialSrsMap={userState.srs}
        onComplete={(result) =>
          handleSessionComplete({
            lessonId: null,
            earnedXp: result.earnedXp,
            updatedSrs: result.updatedSrs
          })
        }
        onExit={() => setFlashcardMode(null)}
      />
    );
  }

  if (activeSession) {
    return (
      <SessionRunner
        language={userState.activeLanguage}
        lesson={activeSession.lesson}
        customDrill={activeSession.customDrill ?? null}
        currentLangXp={userState.languages[userState.activeLanguage].xp}
        srsQueueForSession={dueRecords}
        initialSrsMap={userState.srs}
        onComplete={handleSessionComplete}
        onExit={() => setActiveSession(null)}
      />
    );
  }

  return (
    <AppShell
      activeTab={activeTab}
      onSelectTab={setActiveTab}
      dueReviewCount={dueRecords.length}
      theme={userState.theme}
      onToggleTheme={handleToggleTheme}
      onOpenSettings={() => setSettingsOpen(true)}
      activeLanguageCode={userState.activeLanguage}
    >
      {storageError && (
        <div className="status-banner is-error" role="alert">
          <span>{storageError}</span>
          <button type="button" className="btn-secondary" onClick={handleResetProgress}>
            Reset Data Lokal
          </button>
        </div>
      )}

      {speechToast && (
        <div className="status-banner is-error" role="alert">
          <span>{speechToast}</span>
          <button type="button" className="btn-secondary" onClick={() => setSpeechToast(null)}>
            Tutup
          </button>
        </div>
      )}

      {installEvent && (
        <div className="status-banner is-info" role="status">
          <span>Pasang Vólaris ke layar utama perangkatmu agar bisa dibuka seperti aplikasi.</span>
          <button type="button" className="btn-brand" onClick={handleInstallPwa}>
            Pasang Aplikasi (PWA)
          </button>
        </div>
      )}

      {activeTab === 'learn' && (
        <LearningPath
          userState={userState}
          dueReviewCount={dueRecords.length}
          onSelectLanguage={handleSelectLanguage}
          onChangePreferredLevel={handleChangePreferredLevel}
          onStartLesson={(lesson) => setActiveSession({ mode: 'lesson', lesson })}
          onOpenPlacement={() => setPlacementOpen(true)}
          onOpenReview={() => setActiveTab('review')}
          onOpenSettings={() => setSettingsOpen(true)}
          onSpeechError={setSpeechToast}
        />
      )}

      {activeTab === 'review' && (
        <ReviewQueue
          language={userState.activeLanguage}
          dueRecords={dueRecords}
          onStartSrsSession={() => setActiveSession({ mode: 'srs', lesson: null })}
          onStartQuickDrill={handleStartQuickDrill}
          onOpenFlashcards={() => setFlashcardMode(dueRecords.length > 0 ? 'due' : 'all')}
          onGoToLearn={() => setActiveTab('learn')}
          onSpeechError={setSpeechToast}
        />
      )}

      {activeTab === 'glossary' && (
        <GlossaryView
          language={userState.activeLanguage}
          completedLessonIds={userState.languages[userState.activeLanguage].completedLessonIds}
          dueVocabIds={dueVocabIds}
          srsMap={userState.srs}
          onGoToLearn={() => setActiveTab('learn')}
          onStartReview={() => setActiveSession({ mode: 'srs', lesson: null })}
          onOpenFlashcards={() => setFlashcardMode('learned')}
          onSpeechError={setSpeechToast}
        />
      )}

      {settingsOpen && (
        <GoalModal
          dailyGoalXp={userState.dailyGoalXp}
          onSaveGoal={handleSaveGoal}
          onResetProgress={handleResetProgress}
          onClose={() => setSettingsOpen(false)}
        />
      )}
    </AppShell>
  );
}

export default App;
