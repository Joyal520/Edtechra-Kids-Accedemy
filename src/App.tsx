import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { ShieldAlert } from 'lucide-react';
import { DEFAULT_HOME_CONTENT } from './data/fallbackHomeContent';
import { fetchHomeContent, type HomeContentSource } from './firebase/firestore';
import type { HomeContentData, LearningCategory } from './types/homepage';
import type { EnglishCategoryId } from './data/englishData';
import { useAuth } from './auth/AuthContext';
import { createProfileForExistingUser } from './firebase/authService';
import { AuthPortal } from './auth/AuthPortal';
import { ParentDashboard } from './auth/ParentDashboard';
import { TeacherDashboard } from './auth/TeacherDashboard';
import { StudentDashboard } from './auth/StudentDashboard';
import { Header, type NavTabId } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { CategoriesSection } from './components/CategoriesSection';
import { ExploreWorldBanner } from './components/ExploreWorldBanner';
import { Footer } from './components/Footer';
import { StorybookModal } from './components/StorybookModal';
import { EnglishDashboard } from './components/EnglishDashboard';
import { EmbeddedModuleView } from './components/EmbeddedModuleView';
import { VocabularyView } from './components/VocabularyView';
import { GrammarView } from './components/GrammarView';
import { StudentHomeDashboard } from './components/StudentHomeDashboard';
import { LearningLibraryView } from './components/LearningLibraryView';
import { SettingsView } from './components/SettingsView';
import {
  describeRouteForResume,
  fetchResumeStateFromCloud,
  getResumeScope,
  loadLocalResumeState,
  saveLocalResumeState,
  syncResumeStateToCloud,
  type LearningResumeState,
} from './services/learningResumeService';

const PhonicsView = lazy(() =>
  import('./components/PhonicsView').then((mod) => ({ default: mod.PhonicsView }))
);

type AppRoute =
  | '/'
  | '/english'
  | '/english/alphabets'
  | '/english/phonics'
  | '/phonics'
  | '/english/phonics/songs'
  | '/english/phonics/reading'
  | '/english/phonics/games'
  | '/english/phonics/rewards'
  | '/english/phonics/journey'
  | '/english/vocabulary'
  | '/english/grammar'
  | '/english/stories'
  | '/mathematics'
  | '/library'
  | '/settings'
  | '/account'
  | '/dashboard';

function normalizeRoute(pathname: string): AppRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  switch (clean) {
    case '/english':
    case '/english/alphabets':
    case '/english/phonics':
    case '/phonics':
    case '/english/phonics/songs':
    case '/english/phonics/reading':
    case '/english/phonics/games':
    case '/english/phonics/rewards':
    case '/english/phonics/journey':
    case '/english/vocabulary':
    case '/english/grammar':
    case '/english/stories':
    case '/mathematics':
    case '/library':
    case '/settings':
    case '/account':
    case '/dashboard':
      return clean;
    default:
      return '/';
  }
}

export function App() {
  const {
    firebaseUser,
    profile,
    activeStudent,
    loading: authLoading,
    setActiveStudent,
    refreshProfile,
    logout,
  } = useAuth();
  const [route, setRoute] = useState<AppRoute>(() => normalizeRoute(window.location.pathname));
  const [content, setContent] = useState<HomeContentData>(DEFAULT_HOME_CONTENT);
  const [contentSource, setContentSource] = useState<HomeContentSource>('fallback');
  const [selectedCategory, setSelectedCategory] = useState<LearningCategory | null>(null);
  const [profileNoticeOpen, setProfileNoticeOpen] = useState(false);
  const [infoTopic, setInfoTopic] = useState<'about' | 'contact' | 'privacy' | null>(null);
  const [focusProfile, setFocusProfile] = useState(false);
  const [phonicsFocusMode, setPhonicsFocusMode] = useState(false);
  const [onboardingDismissed, setOnboardingDismissed] = useState<boolean>(() => {
    try {
      return localStorage.getItem('edtechra_onboarding_seen_v1') === '1';
    } catch {
      return false;
    }
  });
  const alphabetsIframeRef = useRef<HTMLIFrameElement | null>(null);
  const resumeScope = getResumeScope(firebaseUser?.uid, activeStudent?.id);
  const [resumeState, setResumeState] = useState<LearningResumeState | null>(() =>
    loadLocalResumeState('guest')
  );

  // Sync resume state when account/student changes (local first, cloud if newer)
  useEffect(() => {
    let active = true;
    const local = loadLocalResumeState(resumeScope);
    setResumeState(local);

    if (firebaseUser?.uid) {
      fetchResumeStateFromCloud(firebaseUser.uid, activeStudent?.id).then((cloud) => {
        if (!active || !cloud) return;
        if (!local || new Date(cloud.updatedAt).getTime() > new Date(local.updatedAt).getTime()) {
          saveLocalResumeState(
            {
              route: cloud.route,
              sectionLabel: cloud.sectionLabel,
              activityLabel: cloud.activityLabel,
              itemId: cloud.itemId,
            },
            resumeScope
          );
          setResumeState(cloud);
        }
      });
    }

    return () => {
      active = false;
    };
  }, [resumeScope, firebaseUser?.uid, activeStudent?.id]);

  // Persist last visited learning route automatically
  useEffect(() => {
    const info = describeRouteForResume(route);
    if (!info) return;
    const saved = saveLocalResumeState(info, resumeScope);
    setResumeState(saved);
    if (firebaseUser?.uid) {
      syncResumeStateToCloud(saved, firebaseUser.uid, activeStudent?.id);
    }
  }, [route, resumeScope, firebaseUser?.uid, activeStudent?.id]);

  // Listen for fine-grained lesson/activity resume messages & roadmap navigation from embedded modules
  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== window.location.origin) return;
      const data = event.data as
        | {
            type?: string;
            route?: string;
            sectionLabel?: string;
            activityLabel?: string;
            itemId?: string;
          }
        | undefined;
      if (!data) return;
      if (data.type === 'EDTECHRA_AT_HOME') {
        navigate('/english');
        return;
      }
      if (data.type !== 'EDTECHRA_RESUME' || !data.route || !data.sectionLabel) return;
      const saved = saveLocalResumeState(
        {
          route: data.route,
          sectionLabel: data.sectionLabel,
          activityLabel: data.activityLabel,
          itemId: data.itemId,
        },
        resumeScope
      );
      setResumeState(saved);
      if (firebaseUser?.uid) {
        syncResumeStateToCloud(saved, firebaseUser.uid, activeStudent?.id);
      }
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [resumeScope, firebaseUser?.uid, activeStudent?.id]);

  // Returning authenticated users with a saved profile always skip first-time onboarding
  useEffect(() => {
    if (firebaseUser && profile) {
      setOnboardingDismissed(true);
      try {
        localStorage.setItem('edtechra_onboarding_seen_v1', '1');
      } catch {
        // ignore
      }
    }
  }, [firebaseUser, profile]);

  const handleAuthSuccess = (role?: 'parent' | 'student' | 'teacher') => {
    setOnboardingDismissed(true);
    if (role === 'teacher') {
      navigate('/account');
    } else {
      navigate('/dashboard');
    }
  };

  const handleDismissOnboarding = () => {
    setOnboardingDismissed(true);
    try {
      localStorage.setItem('edtechra_onboarding_seen_v1', '1');
    } catch {
      // ignore
    }
    navigate('/');
  };

  const handleSmartStartLearning = () => {
    if (resumeState && resumeState.route) {
      navigate(normalizeRoute(resumeState.route));
      return;
    }
    navigate('/dashboard');
  };

  const navigate = (nextRoute: AppRoute) => {
    setFocusProfile(false);
    setPhonicsFocusMode(false);
    if (nextRoute !== route) {
      window.history.pushState({}, '', nextRoute);
      setRoute(nextRoute);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateTab = (tab: NavTabId) => {
    switch (tab) {
      case 'home':
        navigate('/');
        break;
      case 'dashboard':
        navigate('/dashboard');
        break;
      case 'library':
        navigate('/library');
        break;
      case 'settings':
        navigate('/settings');
        break;
    }
  };

  const isPhonicsRoute =
    route === '/english/phonics' ||
    route === '/phonics' ||
    route === '/english/phonics/songs' ||
    route === '/english/phonics/reading' ||
    route === '/english/phonics/games' ||
    route === '/english/phonics/rewards' ||
    route === '/english/phonics/journey';

  const phonicsInitialRoute =
    route === '/english/phonics/songs'
      ? ({ name: 'songs' } as const)
      : route === '/english/phonics/reading'
        ? ({ name: 'reading-adventures' } as const)
        : route === '/english/phonics/games'
          ? ({ name: 'games' } as const)
          : route === '/english/phonics/rewards'
            ? ({ name: 'rewards' } as const)
            : route === '/english/phonics/journey'
              ? ({ name: 'journey' } as const)
              : ({ name: 'home' } as const);

  const phonicsBackTarget: AppRoute =
    route === '/english/phonics/songs' || route === '/english/phonics/reading'
      ? '/library'
      : route === '/english/phonics/games' ||
          route === '/english/phonics/rewards' ||
          route === '/english/phonics/journey'
        ? '/dashboard'
        : '/library';

  const phonicsBackLabel = phonicsBackTarget === '/dashboard' ? 'Back to Dashboard' : 'Back to Library';

  const activeTab: NavTabId =
    route === '/dashboard' ||
    route === '/english/phonics/games' ||
    route === '/english/phonics/rewards' ||
    route === '/english/phonics/journey'
      ? 'dashboard'
      : route === '/settings'
        ? 'settings'
        : route === '/library' || route === '/english' || isPhonicsRoute
          ? 'library'
          : 'home';

  useEffect(() => {
    const onPopState = () => {
      setRoute(normalizeRoute(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    let active = true;

    fetchHomeContent().then((result) => {
      if (!active) return;
      setContent(result.data);
      setContentSource(result.source);
    });

    return () => {
      active = false;
    };
  }, []);

  const scrollToCategories = () => {
    const target = document.getElementById('learning-categories');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleHomepageCategorySelect = (category: LearningCategory) => {
    if (category.id === 'english') {
      navigate('/english');
      return;
    }
    if (category.id === 'mathematics') {
      navigate('/mathematics');
      return;
    }
    setSelectedCategory(category);
  };

  const handleEnglishCategorySelect = (categoryId: EnglishCategoryId) => {
    navigate(`/english/${categoryId}`);
  };

  // Dedicated Embedded Learning Modules (preserve 100% of original HTML/CSS/JS)
  if (route === '/english/alphabets') {
    return (
      <EmbeddedModuleView
        title="Alphabets Adventure"
        subtitle="Learn A–Z, letter tracing & picture recognition"
        src="/assets/alphabets/index.html?v=30"
        backLabel="Back"
        iframeRef={alphabetsIframeRef}
        onBack={() => {
          const win = alphabetsIframeRef.current?.contentWindow;
          if (win) {
            win.postMessage({ type: 'EDTECHRA_NAV_HOME' }, window.location.origin);
          } else {
            navigate('/english');
          }
        }}
        onBackHome={() => navigate('/')}
      />
    );
  }

  if (route === '/english/stories') {
    return (
      <EmbeddedModuleView
        title="Storybook Reading Library"
        subtitle="Illustrated stories & reading comprehension"
        src="/assets/stories/index.html"
        backLabel="English World"
        onBack={() => navigate('/english')}
        onBackHome={() => navigate('/')}
      />
    );
  }

  if (route === '/mathematics') {
    return (
      <EmbeddedModuleView
        title="Little Garden Maths"
        subtitle="Counting, addition, subtraction & number adventures"
        src="/assets/mathematics/index.html"
        backLabel="Homepage"
        onBack={() => navigate('/')}
        onBackHome={() => navigate('/')}
      />
    );
  }

  if (route === '/english/vocabulary') {
    return (
      <VocabularyView
        onBackEnglish={() => navigate('/english')}
        onBackHome={() => navigate('/')}
      />
    );
  }

  if (route === '/english/grammar') {
    return (
      <GrammarView
        onBackEnglish={() => navigate('/english')}
        onBackHome={() => navigate('/')}
      />
    );
  }

  const renderAccountView = () => {
    if (authLoading) {
      return (
        <div className="flex min-h-[60vh] items-center justify-center px-4 py-16">
          <div className="text-center">
            <div className="mx-auto mb-3 h-10 w-10 animate-spin rounded-full border-4 border-[#76BDB5]/30 border-t-[#76BDB5]" />
            <p className="text-sm font-bold text-[#6E5D57]">Loading your account...</p>
          </div>
        </div>
      );
    }

    if (!firebaseUser) {
      return (
        <AuthPortal
          onSuccess={handleAuthSuccess}
          onBackHome={handleDismissOnboarding}
        />
      );
    }

    if (activeStudent) {
      return (
        <StudentDashboard
          onNavigate={navigate}
          onExitStudent={() => {
            setActiveStudent(null);
            navigate('/account');
          }}
        />
      );
    }

    if (profile?.role === 'student') {
      return <StudentHomeDashboard onNavigate={navigate} />;
    }

    if (profile?.role === 'teacher') {
      return <TeacherDashboard />;
    }

    if (profile?.role === 'parent') {
      return (
        <ParentDashboard
          onOpenStudentDashboard={() => navigate('/dashboard')}
        />
      );
    }

    if (profile?.role === 'admin') {
      return (
        <div className="mx-auto max-w-xl px-4 py-14 text-center">
          <div className="storybook-shadow rounded-[32px] border-2 border-[#FFD978] bg-[#FFF4DB] p-8 sm:p-10">
            <ShieldAlert className="mx-auto h-12 w-12 text-[#D97706]" />
            <h1 className="mt-4 font-display text-3xl font-bold text-[#3B2F2F]">
              Administrator Access
            </h1>
            <p className="mt-3 text-sm font-medium text-[#6E5D57]">
              Privileged administrator actions (such as approving teacher applications or setting
              Custom Claims) are protected server-side and disabled in the browser on the Firebase
              Spark plan. Manage users directly in the Firebase Console until Cloud Functions are
              enabled.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => navigate('/')}
                className="cursor-pointer rounded-full border-2 border-[#EADBC8] bg-white px-5 py-2.5 text-sm font-bold text-[#3B2F2F]"
              >
                Back Home
              </button>
              <button
                type="button"
                onClick={async () => {
                  await logout();
                  navigate('/account');
                }}
                className="cursor-pointer rounded-full bg-[#F28B55] px-5 py-2.5 text-sm font-bold text-white"
              >
                Sign Out
              </button>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="mx-auto max-w-xl px-4 py-14 text-center">
        <div className="storybook-shadow rounded-[32px] border-2 border-[#EADBC8] bg-white p-8 sm:p-10">
          <h1 className="font-display text-2xl font-bold text-[#3B2F2F]">
            Finishing Account Setup
          </h1>
          <p className="mt-3 text-sm font-medium text-[#6E5D57]">
            You are signed in as <strong>{firebaseUser.email}</strong>. Choose your role to finish
            setting up your profile document.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={async () => {
                await createProfileForExistingUser(firebaseUser, 'parent');
                await refreshProfile();
              }}
              className="cursor-pointer rounded-full bg-[#F28B55] px-5 py-2.5 text-sm font-bold text-white"
            >
              Finish as Parent
            </button>
            <button
              type="button"
              onClick={async () => {
                await createProfileForExistingUser(firebaseUser, 'student');
                await refreshProfile();
              }}
              className="cursor-pointer rounded-full bg-[#1D9E57] px-5 py-2.5 text-sm font-bold text-white"
            >
              Finish as Student
            </button>
            <button
              type="button"
              onClick={async () => {
                await createProfileForExistingUser(firebaseUser, 'teacher');
                await refreshProfile();
              }}
              className="cursor-pointer rounded-full bg-[#76BDB5] px-5 py-2.5 text-sm font-bold text-white"
            >
              Finish as Teacher
            </button>
            <button
              type="button"
              onClick={() => refreshProfile()}
              className="cursor-pointer rounded-full border-2 border-[#EADBC8] bg-[#FFF9EF] px-5 py-2.5 text-sm font-bold text-[#3B2F2F]"
            >
              Retry
            </button>
            <button
              type="button"
              onClick={async () => {
                await logout();
                navigate('/account');
              }}
              className="cursor-pointer rounded-full border-2 border-[#EADBC8] bg-white px-5 py-2.5 text-sm font-bold text-[#6E5D57]"
            >
              Sign Out
            </button>
          </div>
        </div>
      </div>
    );
  };

  const hideGlobalChrome = isPhonicsRoute && phonicsFocusMode;

  return (
    <div
      className="flex min-h-screen flex-col bg-[#F1F7FF] text-[#092B67]"
      data-content-source={contentSource}
    >
      {content.visibility.showHeader && !hideGlobalChrome && (
        <Header
          appName={content.appName}
          activeTab={activeTab}
          onNavigateTab={handleNavigateTab}
          onOpenProfile={() => {
            setFocusProfile(true);
            if (route !== '/settings') {
              window.history.pushState({}, '', '/settings');
              setRoute('/settings');
            }
          }}
          onOpenAccount={() => navigate('/account')}
        />
      )}

      <main className="flex-1">
        {isPhonicsRoute ? (
          <Suspense
            fallback={
              <div className="flex min-h-[60vh] items-center justify-center bg-[#F1F7FF] text-[#092B67]">
                <div className="text-center">
                  <div className="mx-auto mb-3 h-10 w-10 animate-spin rounded-full border-4 border-[#168FE5]/25 border-t-[#1261C9]" />
                  <p className="text-sm font-semibold text-[#092B67]/75">
                    Loading Phonics Adventure...
                  </p>
                </div>
              </div>
            }
          >
            <PhonicsView
              key={route}
              initialRoute={phonicsInitialRoute}
              backLabel={phonicsBackLabel}
              onBackEnglish={() => navigate(phonicsBackTarget)}
              onFocusModeChange={setPhonicsFocusMode}
              studentAccount={
                firebaseUser
                  ? {
                      uid: firebaseUser.uid,
                      displayName:
                        activeStudent?.preferredName ||
                        activeStudent?.fullName ||
                        firebaseUser.displayName,
                      email: firebaseUser.email,
                    }
                  : null
              }
            />
          </Suspense>
        ) : route === '/account' ? (
          renderAccountView()
        ) : route === '/dashboard' ? (
          <StudentHomeDashboard onNavigate={navigate} />
        ) : route === '/library' ? (
          <LearningLibraryView onNavigate={navigate} />
        ) : route === '/settings' ? (
          <SettingsView
            focusProfile={focusProfile}
            onOpenAccount={() => navigate('/account')}
          />
        ) : route === '/english' ? (
          <EnglishDashboard
            onBackHome={() => navigate('/')}
            onSelectCategory={handleEnglishCategorySelect}
          />
        ) : route === '/' && !authLoading && !firebaseUser && !onboardingDismissed ? (
          <AuthPortal
            onSuccess={handleAuthSuccess}
            onBackHome={handleDismissOnboarding}
          />
        ) : route === '/' && !authLoading && firebaseUser && !profile ? (
          renderAccountView()
        ) : (
          <>
            {content.visibility.showHero && content.hero.visible && (
              <HeroSection
                hero={content.hero}
                onExploreClick={handleSmartStartLearning}
                ctaLabel={resumeState ? `Continue ${resumeState.sectionLabel}` : 'Start Learning'}
                ctaSubtitle={
                  resumeState?.activityLabel
                    ? `Resume: ${resumeState.activityLabel}`
                    : resumeState
                      ? 'Pick up right where you left off'
                      : undefined
                }
                onFeatureSelect={(feature) => {
                  if (feature === 'read') navigate('/english/stories');
                  else if (feature === 'play') navigate('/english/phonics/games');
                  else if (feature === 'explore') navigate('/library');
                  else navigate('/dashboard');
                }}
              />
            )}

            {content.visibility.showCategories && (
              <CategoriesSection
                title={content.categoriesSectionTitle}
                subtitle={content.categoriesSectionSubtitle}
                categories={content.categories}
                onCategorySelect={handleHomepageCategorySelect}
              />
            )}

            {content.visibility.showExploreBanner && content.banner.visible && (
              <ExploreWorldBanner
                banner={content.banner}
                onExploreClick={scrollToCategories}
              />
            )}
          </>
        )}
      </main>

      {content.visibility.showFooter && !hideGlobalChrome && (
        <Footer
          appName={content.appName}
          onInfoLinkClick={(topic) => setInfoTopic(topic)}
        />
      )}

      <StorybookModal
        category={selectedCategory}
        profileNoticeOpen={profileNoticeOpen}
        infoTopic={infoTopic}
        onClose={() => {
          setSelectedCategory(null);
          setProfileNoticeOpen(false);
          setInfoTopic(null);
        }}
      />
    </div>
  );
}

export default App;
