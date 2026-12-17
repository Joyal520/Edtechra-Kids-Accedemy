import { useEffect, useState } from 'react';
import { DEFAULT_HOME_CONTENT } from './data/fallbackHomeContent';
import { fetchHomeContent, type HomeContentSource } from './firebase/firestore';
import { subscribeToAuthState } from './firebase/auth';
import type { HomeContentData, LearningCategory } from './types/homepage';
import type { EnglishCategoryId } from './data/englishData';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { CategoriesSection } from './components/CategoriesSection';
import { ExploreWorldBanner } from './components/ExploreWorldBanner';
import { Footer } from './components/Footer';
import { StorybookModal } from './components/StorybookModal';
import { EnglishDashboard } from './components/EnglishDashboard';
import { EmbeddedModuleView } from './components/EmbeddedModuleView';
import { VocabularyView } from './components/VocabularyView';
import { GrammarView } from './components/GrammarView';

type AppRoute =
  | '/'
  | '/english'
  | '/english/alphabets'
  | '/english/phonics'
  | '/english/vocabulary'
  | '/english/grammar'
  | '/english/stories'
  | '/mathematics';

function normalizeRoute(pathname: string): AppRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  switch (clean) {
    case '/english':
    case '/english/alphabets':
    case '/english/phonics':
    case '/english/vocabulary':
    case '/english/grammar':
    case '/english/stories':
    case '/mathematics':
      return clean;
    default:
      return '/';
  }
}

export function App() {
  const [route, setRoute] = useState<AppRoute>(() => normalizeRoute(window.location.pathname));
  const [content, setContent] = useState<HomeContentData>(DEFAULT_HOME_CONTENT);
  const [contentSource, setContentSource] = useState<HomeContentSource>('fallback');
  const [selectedCategory, setSelectedCategory] = useState<LearningCategory | null>(null);
  const [profileNoticeOpen, setProfileNoticeOpen] = useState(false);
  const [infoTopic, setInfoTopic] = useState<'about' | 'contact' | 'privacy' | null>(null);

  const navigate = (nextRoute: AppRoute) => {
    if (nextRoute !== route) {
      window.history.pushState({}, '', nextRoute);
      setRoute(nextRoute);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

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

    const unsubscribeAuth = subscribeToAuthState(() => {
      // Auth listener prepared for Phase 2+ user sessions
    });

    return () => {
      active = false;
      unsubscribeAuth();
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
        src="/assets/alphabets/index.html"
        backLabel="English World"
        onBack={() => navigate('/english')}
        onBackHome={() => navigate('/')}
      />
    );
  }

  if (route === '/english/phonics') {
    return (
      <EmbeddedModuleView
        title="EdTechra Phonics Adventures"
        subtitle="Learn sounds, blending & CVC word building"
        src="/assets/phonics/index.html"
        backLabel="English World"
        onBack={() => navigate('/english')}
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

  return (
    <div
      className="flex min-h-screen flex-col bg-[#FFF9EF] text-[#3B2F2F]"
      data-content-source={contentSource}
    >
      {content.visibility.showHeader && (
        <Header
          appName={content.appName}
          onHomeClick={() => navigate('/')}
          onProfileClick={() => setProfileNoticeOpen(true)}
          onInfoLinkClick={(topic) => setInfoTopic(topic)}
        />
      )}

      <main className="flex-1">
        {route === '/english' ? (
          <EnglishDashboard
            onBackHome={() => navigate('/')}
            onSelectCategory={handleEnglishCategorySelect}
          />
        ) : (
          <>
            {content.visibility.showHero && content.hero.visible && (
              <HeroSection hero={content.hero} onExploreClick={scrollToCategories} />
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

      {content.visibility.showFooter && (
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
