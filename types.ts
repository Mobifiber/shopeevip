export enum View {
  Dashboard = 'DASHBOARD',
  LinkManager = 'LINK_MANAGER',
  CreativeStudio = 'CREATIVE_STUDIO',
  Analytics = 'ANALYTICS',
  Automation = 'AUTOMATION',
  TrendHunter = 'TREND_HUNTER',
  Integrations = 'INTEGRATIONS',
  UserGuide = 'USER_GUIDE',
}

export interface AffiliateLink {
  id: string;
  productName: string;
  shopeeUrl: string;
  productImage: string;
  smartLink: string;
  clicks: number;
  commission: number;
  landingPageStatus: 'Generated' | 'Not Generated' | 'Generating...';
  landingPageUrl?: string;
  isWinning: boolean;
  avgROI?: number;
  abTest?: {
    active: boolean;
    versionB_ctr_uplift: number; // e.g., 5 for +5%
  };
}

// Renamed from AdCreative to be more specific
export interface AdScript {
    id: string;
    hook: string;
    main: string;
    cta: string;
}

// --- Creative Studio Types ---
export interface ScrapedAssets {
  images: string[];
  reviews: { id: string; author: string; text: string }[];
}

export interface VideoTemplate {
  id: string;
  name: string;
  description: string;
  previewImage: string;
}

export interface GeneratedVideo {
  id: string;
  templateId: string;
  thumbnailUrl: string;
  videoUrl?: string; // URL for the generated video
  script: AdScript;
  voiceOver?: {
    audioData: string; // Base64 encoded audio data
    voice: string;
  }
}

export interface GeneratedCarousel {
  id: string;
  images: string[];
  headline: string;
  cta: string;
}

export interface AdCaption {
  id: string;
  text: string;
  hashtags: string[];
}


// --- Analytics Types ---
export interface SubIdPerformance {
  id: string; // e.g., campaign-A_video-1
  cost: number;
  conversions: number;
  commission: number;
}

export interface UnifiedCreativePerformance {
  id: string;
  productName: string;
  creativePreview: string; // image url
  cost: number;
  conversions: number;
  commission: number;
  roiHistory: number[]; // Last 7 days ROI
  hasCreativeFatigue: boolean;
  subIds: SubIdPerformance[];
}

export interface SpiedAd {
  id: string;
  videoUrl: string;
  thumbnailUrl: string;
  adCopy: string;
  views: number;
  likes: number;
  comments: number;
  landingPageUrl: string;
}

export interface SubtitleAnalysisResult {
  overallScore: number;
  hookScore: number;
  clarityScore: number;
  ctaScore: number;
  strengths: string[];
  suggestions: string[];
  revisedScript: string;
}

// --- Automation Types ---
export type Metric = 'ROI' | 'Cost' | 'CPA';
export type Operator = '>' | '<' | '=';
export type Action = 'PAUSE_CAMPAIGN' | 'INCREASE_BUDGET_20' | 'SEND_NOTIFICATION';

export interface AutomationRule {
  id: string;
  name: string;
  isActive: boolean;
  conditions: {
    metric: Metric;
    operator: Operator;
    value: number;
  }[];
  action: Action;
}

// --- Trend Hunter Types ---
export interface Trend {
  id: string;
  name: string; // Hashtag or Sound name
  growth: number; // Percentage growth
  type: 'Hashtag' | 'Sound';
}

export interface ProductOpportunity {
  id: string;
  productCategory: string;
  reason: string; // e.g., "Trending with sound 'XYZ'"
  trendScore: number; // 0-100
  relatedTrend: string;
}

export interface FoundProduct {
    productName: string;
    shopeeUrl: string; // Mock URL
    sellingPoints: string[];
}