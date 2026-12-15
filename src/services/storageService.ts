import type { LearningProgress, UserPreferences } from '../types/nfl';

const KEYS = {
  favoriteTeam: 'gkb_favorite_team_code',
  savedStories: 'gkb_saved_story_ids',
  learningProgress: 'gkb_learning_progress',
} as const;

const DEFAULT_PROGRESS: LearningProgress = {
  completedLessonIds: [],
  lastModuleId: null,
  lastUpdated: null,
};

function safeReadJSON<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeWriteJSON<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or private-mode failures silently
  }
}

export const storageService = {
  getFavoriteTeamCode(): string | null {
    if (typeof window === 'undefined') return null;
    try {
      return window.localStorage.getItem(KEYS.favoriteTeam);
    } catch {
      return null;
    }
  },

  setFavoriteTeamCode(code: string | null): void {
    if (typeof window === 'undefined') return;
    try {
      if (code) {
        window.localStorage.setItem(KEYS.favoriteTeam, code);
      } else {
        window.localStorage.removeItem(KEYS.favoriteTeam);
      }
    } catch {
      // Ignore storage errors
    }
  },

  getSavedStoryIds(): string[] {
    return safeReadJSON<string[]>(KEYS.savedStories, []);
  },

  setSavedStoryIds(ids: string[]): void {
    safeWriteJSON(KEYS.savedStories, ids);
  },

  getLearningProgress(): LearningProgress {
    return safeReadJSON<LearningProgress>(KEYS.learningProgress, DEFAULT_PROGRESS);
  },

  setLearningProgress(progress: LearningProgress): void {
    safeWriteJSON(KEYS.learningProgress, progress);
  },

  getAllPreferences(): UserPreferences {
    return {
      favoriteTeamCode: this.getFavoriteTeamCode(),
      savedStoryIds: this.getSavedStoryIds(),
      learningProgress: this.getLearningProgress(),
    };
  },
};
