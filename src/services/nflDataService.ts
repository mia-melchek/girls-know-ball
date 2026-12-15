import { EXPLAINER_COMPARISONS, LESSONS } from '../data/lessonsData';
import {
  LEARNING_MODULES,
  NFL_TEAMS,
  SAMPLE_ANALOGIES,
  SAMPLE_GAMES,
  SAMPLE_STORIES,
} from '../data/sampleData';
import type {
  AnalogyItem,
  DramaStory,
  ExplainerComparison,
  GameScheduleItem,
  LearningModule,
  Lesson,
  Team,
} from '../types/nfl';

/**
 * Abstraction layer prepared for future live NFL news, schedules, rosters, and scores APIs.
 * Educational curriculum content is powered locally by structured lesson files.
 */
export const nflDataService = {
  getTeams(): Team[] {
    return NFL_TEAMS;
  },

  getTeamByCode(code: string | null | undefined): Team | undefined {
    if (!code) return undefined;
    return NFL_TEAMS.find((team) => team.code.toUpperCase() === code.toUpperCase());
  },

  getLearningModules(): LearningModule[] {
    return LEARNING_MODULES;
  },

  getLessons(): Lesson[] {
    return LESSONS;
  },

  getLessonBySlug(slug: string | undefined): Lesson | undefined {
    if (!slug) return undefined;
    return LESSONS.find((lesson) => lesson.slug === slug);
  },

  getAdjacentLessons(slug: string): { previous?: Lesson; next?: Lesson } {
    const index = LESSONS.findIndex((lesson) => lesson.slug === slug);
    if (index === -1) return {};
    return {
      previous: index > 0 ? LESSONS[index - 1] : undefined,
      next: index < LESSONS.length - 1 ? LESSONS[index + 1] : undefined,
    };
  },

  getExplainerComparisons(): ExplainerComparison[] {
    return EXPLAINER_COMPARISONS;
  },

  getTotalLessonsCount(): number {
    return LESSONS.length;
  },

  getLatestStorylines(): DramaStory[] {
    return SAMPLE_STORIES;
  },

  getSampleAnalogies(): AnalogyItem[] {
    return SAMPLE_ANALOGIES;
  },

  getUpcomingGames(): GameScheduleItem[] {
    return SAMPLE_GAMES;
  },
};
