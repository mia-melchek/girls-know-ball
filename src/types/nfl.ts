export type Conference = 'AFC' | 'NFC';
export type Division = 'East' | 'North' | 'South' | 'West';

export interface Team {
  code: string;
  city: string;
  name: string;
  conference: Conference;
  division: Division;
  monogramBg: string;
  monogramInk: string;
  editorialNote: string;
  sampleNextMatchup?: string;
}

export interface LearningModule {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  lessonsCount: number;
  estimatedMinutes: number;
}

export interface DramaStory {
  id: string;
  slug: string;
  kicker: string;
  title: string;
  deck: string;
  publishedLabel: string;
  readTime: string;
  isSampleData: boolean;
}

export interface AnalogyItem {
  id: string;
  concept: string;
  headline: string;
  analogy: string;
}

export interface GameScheduleItem {
  id: string;
  weekLabel: string;
  dateLabel: string;
  timeLabel: string;
  awayTeamCode: string;
  homeTeamCode: string;
  status: 'Sample Preview';
  isSampleData: boolean;
}

export interface LearningProgress {
  completedLessonIds: string[];
  lastModuleId: string | null;
  lastUpdated: string | null;
  quizScores?: Record<string, { score: number; total: number }>;
}

export interface UserPreferences {
  favoriteTeamCode: string | null;
  savedStoryIds: string[];
  learningProgress: LearningProgress;
}

export type LessonVisualConfig =
  | { type: 'field-explorer'; initialZone?: 'endzone' | 'own' | 'midfield' | 'redzone' | 'goalposts' }
  | { type: 'who-is-on-field'; initialSide?: 'all' | 'offense' | 'defense'; initialGroup?: string }
  | { type: 'downs-simulator'; preset?: 'fresh' | 'fourth-down' }
  | { type: 'scoring-explorer'; initialMethod?: 'td' | 'pat' | 'two-pt' | 'fg' | 'safety' }
  | { type: 'play-explorer'; mode?: 'run-pass' | 'play-action' | 'screen' | 'blitz' | 'two-minute' }
  | { type: 'quarter-timeline' }
  | { type: 'scorebug-decoder' }
  | { type: 'formation-toggle' }
  | { type: 'coverage-toggle' }
  | { type: 'tackle-vs-sack' }
  | { type: 'turnover-spotter' }
  | { type: 'penalty-decision' }
  | { type: 'penalty-explorer'; focus?: 'presnap' | 'holding-personal' | 'dpi' }
  | { type: 'clock-simulator'; scenario?: 'two-minute' | 'timeouts' | 'victory' };

export interface LessonStep {
  id: string;
  title: string;
  summary: string;
  learnMore?: string;
  visual: LessonVisualConfig;
}

export type QuizVisualKind =
  | 'field-redzone'
  | 'field-100'
  | 'scoring-safety'
  | 'scoring-2pt'
  | 'downs-3rd-4'
  | 'downs-goal'
  | 'position-qb-pocket'
  | 'position-cb'
  | 'offense-shotgun'
  | 'offense-playaction'
  | 'defense-sack'
  | 'defense-blitz'
  | 'penalty-offside'
  | 'penalty-dpi'
  | 'clock-spike'
  | 'clock-victory';

export interface QuizQuestion {
  id: string;
  question: string;
  visualKind?: QuizVisualKind;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Lesson {
  id: string;
  number: number;
  slug: string;
  title: string;
  shortDescription: string;
  readTimeMinutes: number;
  concepts: string[];
  steps: LessonStep[];
  keyTakeaway: string;
  quiz: QuizQuestion[];
}

export interface ExplainerComparison {
  id: string;
  title: string;
  leftTerm: string;
  leftSummary: string;
  rightTerm: string;
  rightSummary: string;
  spotTheDifference: string;
}

