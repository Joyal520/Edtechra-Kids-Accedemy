export interface LearningCategory {
  id: string;
  title: string;
  description: string;
  imageRef: string;
  storagePath?: string;
  accentColor: string;
  badgeText: string;
  order: number;
  visible: boolean;
}

export interface BannerContent {
  heading: string;
  supportingText: string;
  ctaLabel: string;
  imageRef: string;
  storagePath?: string;
  visible: boolean;
}

export interface HeroContent {
  heading: string;
  tagline: string;
  ctaLabel: string;
  imageRef: string;
  storagePath?: string;
  visible: boolean;
}

export interface HomepageVisibility {
  showHeader: boolean;
  showHero: boolean;
  showCategories: boolean;
  showExploreBanner: boolean;
  showFooter: boolean;
}

export interface HomeContentData {
  appName: string;
  tagline: string;
  published: boolean;
  hero: HeroContent;
  categoriesSectionTitle: string;
  categoriesSectionSubtitle: string;
  categories: LearningCategory[];
  banner: BannerContent;
  visibility: HomepageVisibility;
}
