import { useEffect, useRef, useState } from 'react';
import { AppProvider, useApp, type LinkedStudentAccount } from './store/AppContext';
import { AppShell, AppRoute } from './components/layout/AppShell';
import { OnboardingView } from './views/OnboardingView';
import { HomeView } from './views/HomeView';
import { JourneyMapView } from './views/JourneyMapView';
import { UnitPlayerView } from './views/UnitPlayerView';
import { GamesView } from './views/GamesView';
import { StageAssessmentView } from './views/StageAssessmentView';
import { FinalAssessmentView } from './views/FinalAssessmentView';
import { RewardsView } from './views/RewardsView';
import { ProfileView } from './views/ProfileView';
import { ParentDashboardView } from './views/ParentDashboardView';
import { SatpinLessonView } from './views/SatpinLessonView';
import { Stage2AlphabetView } from './views/Stage2AlphabetView';
import { Stage3AlphabetView } from './views/Stage3AlphabetView';
import { Stage4AlphabetView } from './views/Stage4AlphabetView';
import { Stage5DigraphsView } from './views/Stage5DigraphsView';
import { Stage6VowelsView } from './views/Stage6VowelsView';
import { Stage7AdventuresView } from './views/Stage7AdventuresView';
import { Stage8MagicEView } from './views/Stage8MagicEView';
import { Stage9AlternativeSpellingsView } from './views/Stage9AlternativeSpellingsView';
import { Stage10VowelTeamsView } from './views/Stage10VowelTeamsView';
import { Stage11MagicEView } from './views/Stage11MagicEView';
import { Stage12AlternativeSpellingsView } from './views/Stage12AlternativeSpellingsView';
import { Stage13AlternativeConsonantsView } from './views/Stage13AlternativeConsonantsView';
import { Stage14WordDetectiveView } from './views/Stage14WordDetectiveView';
import { Stage15TrickyWordsView } from './views/Stage15TrickyWordsView';
import { Stage16SilentLettersView } from './views/Stage16SilentLettersView';
import { ReadingAdventuresView } from './views/ReadingAdventuresView';
import { SongsLibraryView } from './views/SongsLibraryView';
import { WordConnectGame } from './components/wordConnect/WordConnectGame';
import { LevelCompletionCelebration } from './components/ui/LevelCompletionCelebration';
import type { StageId } from './curriculum/types';

export interface PhonicsAppProps {
  onExitToAcademy?: () => void;
  studentAccount?: LinkedStudentAccount | null;
  initialRoute?: AppRoute;
  backLabel?: string;
  onFocusModeChange?: (inLevel: boolean) => void;
}

const NON_LEVEL_ROUTES = new Set<AppRoute['name']>([
  'home',
  'journey',
  'songs',
  'reading-adventures',
  'games',
  'rewards',
  'profile',
  'parent',
]);

function AppContent({
  onExitToAcademy,
  initialRoute,
  backLabel,
  onFocusModeChange,
}: {
  onExitToAcademy?: () => void;
  initialRoute?: AppRoute;
  backLabel?: string;
  onFocusModeChange?: (inLevel: boolean) => void;
}) {
  const {
    activeProfile,
    setCurrentUnit,
    recordWordConnectWord,
    activeCelebration,
    dismissCelebration,
  } = useApp();
  const [route, setRoute] = useState<AppRoute>(initialRoute ?? { name: 'home' });

  useEffect(() => {
    onFocusModeChange?.(Boolean(activeProfile) && !NON_LEVEL_ROUTES.has(route.name));
  }, [activeProfile, route.name, onFocusModeChange]);

  useEffect(() => {
    return () => {
      onFocusModeChange?.(false);
    };
  }, [onFocusModeChange]);
  const roadmapStateRef = useRef<{
    scrollY: number;
    selectedStageId?: StageId;
    showFullCurriculum?: boolean;
    showAllCatalog?: boolean;
  }>({ scrollY: 0 });
  const shouldRestoreRoadmapScrollRef = useRef(false);

  const handleNavigate = (next: AppRoute) => {
    if (route.name === 'journey' && next.name !== 'journey') {
      roadmapStateRef.current.scrollY = window.scrollY;
    }
    const returningToJourney =
      route.name !== 'journey' && next.name === 'journey' && next.stageId === undefined;
    shouldRestoreRoadmapScrollRef.current = returningToJourney;

    if (next.name === 'unit') {
      setCurrentUnit(next.unitNumber);
    }
    setRoute(next);
    if (!returningToJourney) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  if (!activeProfile) {
    return (
      <OnboardingView
        onComplete={() => setRoute({ name: 'home' })}
        onExitToAcademy={onExitToAcademy}
      />
    );
  }

  return (
    <>
    <div aria-hidden={Boolean(activeCelebration)} className={activeCelebration ? 'pointer-events-none select-none' : undefined}>
    <AppShell
      route={route}
      onNavigate={handleNavigate}
      onExitToAcademy={onExitToAcademy}
      backLabel={backLabel}
    >
      {route.name === 'home' && <HomeView onNavigate={handleNavigate} />}
      {route.name === 'journey' && (
        <JourneyMapView
          initialStageId={route.stageId}
          savedUiState={roadmapStateRef.current}
          shouldRestoreScroll={shouldRestoreRoadmapScrollRef.current}
          onSaveUiState={(ui) => {
            Object.assign(roadmapStateRef.current, ui);
          }}
          onScrollRestored={() => {
            shouldRestoreRoadmapScrollRef.current = false;
          }}
          onNavigate={handleNavigate}
        />
      )}
      {route.name === 'satpin' && (
        <SatpinLessonView step={route.step} onNavigate={handleNavigate} />
      )}
      {route.name === 'stage2-alphabet' && (
        <Stage2AlphabetView
          initialLevel={route.level}
          initialLetter={route.letter}
          initialSection={route.section}
          initialGroupId={route.groupId}
          initialActivityId={route.activityId}
          onNavigate={handleNavigate}
        />
      )}
      {route.name === 'stage3-alphabet' && (
        <Stage3AlphabetView
          initialLevel={route.level}
          initialLetter={route.letter}
          onNavigate={handleNavigate}
        />
      )}
      {route.name === 'stage4-alphabet' && (
        <Stage4AlphabetView
          initialLevel={route.level}
          initialSound={route.sound}
          onNavigate={handleNavigate}
        />
      )}
      {route.name === 'stage5-digraphs' && (
        <Stage5DigraphsView initialLevel={route.level} onNavigate={handleNavigate} />
      )}
      {route.name === 'stage6-vowels' && (
        <Stage6VowelsView initialLevel={route.level} onNavigate={handleNavigate} />
      )}
      {route.name === 'stage7-adventures' && (
        <Stage7AdventuresView initialLevel={route.level} onNavigate={handleNavigate} />
      )}
      {route.name === 'stage8-magice' && (
        <Stage8MagicEView initialLevel={route.level} onNavigate={handleNavigate} />
      )}
      {route.name === 'stage9-alternatives' && (
        <Stage9AlternativeSpellingsView initialLevel={route.level} onNavigate={handleNavigate} />
      )}
      {route.name === 'stage10-vowels' && (
        <Stage10VowelTeamsView initialLevel={route.level} onNavigate={handleNavigate} />
      )}
      {route.name === 'stage11-magice' && (
        <Stage11MagicEView initialLevel={route.level} onNavigate={handleNavigate} />
      )}
      {route.name === 'stage12-vowels' && (
        <Stage12AlternativeSpellingsView initialLevel={route.level} onNavigate={handleNavigate} />
      )}
      {route.name === 'stage13-consonants' && (
        <Stage13AlternativeConsonantsView initialLevel={route.level} onNavigate={handleNavigate} />
      )}
      {route.name === 'stage14-detective' && (
        <Stage14WordDetectiveView initialLevel={route.level} onNavigate={handleNavigate} />
      )}
      {route.name === 'stage15-tricky' && (
        <Stage15TrickyWordsView
          initialLevel={route.level}
          initialShowCollection={route.showCollection}
          onNavigate={handleNavigate}
        />
      )}
      {route.name === 'stage16-silent' && (
        <Stage16SilentLettersView initialLevel={route.level} onNavigate={handleNavigate} />
      )}
      {route.name === 'reading-adventures' && (
        <ReadingAdventuresView onNavigate={handleNavigate} />
      )}
      {route.name === 'songs' && (
        <SongsLibraryView initialSongId={route.songId} onNavigate={handleNavigate} />
      )}
      {route.name === 'word-connect' && (
        <WordConnectGame
          initialLevel={route.initialLevel}
          progress={activeProfile.stage8Progress?.wordConnect}
          onWordFound={(lvl, word, total) => recordWordConnectWord(lvl, word, total)}
          onBack={() => handleNavigate({ name: 'journey' })}
        />
      )}
      {route.name === 'unit' && (
        <UnitPlayerView key={route.unitNumber} unitNumber={route.unitNumber} onNavigate={handleNavigate} />
      )}
      {route.name === 'games' && <GamesView />}
      {route.name === 'rewards' && <RewardsView />}
      {route.name === 'profile' && <ProfileView onNavigate={handleNavigate} />}
      {route.name === 'stage-assessment' && (
        <StageAssessmentView
          key={route.stageId}
          stageId={route.stageId as StageId}
          onNavigate={handleNavigate}
        />
      )}
      {route.name === 'final-assessment' && <FinalAssessmentView onNavigate={handleNavigate} />}
      {route.name === 'parent' && <ParentDashboardView onNavigate={handleNavigate} />}
    </AppShell>
    </div>
    <LevelCompletionCelebration
      open={Boolean(activeCelebration)}
      stage={activeCelebration?.stage}
      level={activeCelebration?.level}
      xpEarned={activeCelebration?.xpEarned}
      starsEarned={activeCelebration?.starsEarned}
      message={activeCelebration?.message}
      onConfirm={dismissCelebration}
    />
    </>
  );
}

export default function App({
  onExitToAcademy,
  studentAccount,
  initialRoute,
  backLabel,
  onFocusModeChange,
}: PhonicsAppProps = {}) {
  return (
    <AppProvider studentAccount={studentAccount}>
      <AppContent
        onExitToAcademy={onExitToAcademy}
        initialRoute={initialRoute}
        backLabel={backLabel}
        onFocusModeChange={onFocusModeChange}
      />
    </AppProvider>
  );
}
