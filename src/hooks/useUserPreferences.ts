import { useCallback, useEffect, useMemo, useState } from 'react';
import { nflDataService } from '../services/nflDataService';
import { storageService } from '../services/storageService';
import type { LearningProgress, Team } from '../types/nfl';

export function useUserPreferences() {
  const [favoriteTeamCode, setFavoriteTeamCodeState] = useState<string | null>(() =>
    storageService.getFavoriteTeamCode()
  );
  const [savedStoryIds, setSavedStoryIdsState] = useState<string[]>(() =>
    storageService.getSavedStoryIds()
  );
  const [learningProgress, setLearningProgressState] = useState<LearningProgress>(() =>
    storageService.getLearningProgress()
  );

  useEffect(() => {
    const handleStorage = () => {
      setFavoriteTeamCodeState(storageService.getFavoriteTeamCode());
      setSavedStoryIdsState(storageService.getSavedStoryIds());
      setLearningProgressState(storageService.getLearningProgress());
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const setFavoriteTeam = useCallback((code: string | null) => {
    storageService.setFavoriteTeamCode(code);
    setFavoriteTeamCodeState(code);
  }, []);

  const toggleSavedStory = useCallback((storyId: string) => {
    setSavedStoryIdsState((prev) => {
      const next = prev.includes(storyId)
        ? prev.filter((id) => id !== storyId)
        : [...prev, storyId];
      storageService.setSavedStoryIds(next);
      return next;
    });
  }, []);

  const validLessonIds = useMemo(
    () => new Set(nflDataService.getLessons().map((lesson) => lesson.id)),
    []
  );

  const completedLessonIds = useMemo(
    () => learningProgress.completedLessonIds.filter((id) => validLessonIds.has(id)),
    [learningProgress.completedLessonIds, validLessonIds]
  );

  const recordLessonVisit = useCallback((lessonId: string) => {
    setLearningProgressState((prev) => {
      if (prev.lastModuleId === lessonId) return prev;
      const next: LearningProgress = {
        ...prev,
        lastModuleId: lessonId,
        lastUpdated: new Date().toISOString(),
      };
      storageService.setLearningProgress(next);
      return next;
    });
  }, []);

  const markLessonComplete = useCallback((lessonId: string, moduleId?: string) => {
    setLearningProgressState((prev) => {
      const alreadyDone = prev.completedLessonIds.includes(lessonId);
      const nextIds = alreadyDone
        ? prev.completedLessonIds
        : [...prev.completedLessonIds, lessonId];
      const next: LearningProgress = {
        completedLessonIds: nextIds,
        lastModuleId: moduleId ?? lessonId,
        lastUpdated: new Date().toISOString(),
      };
      storageService.setLearningProgress(next);
      return next;
    });
  }, []);

  const toggleLessonComplete = useCallback((lessonId: string) => {
    setLearningProgressState((prev) => {
      const exists = prev.completedLessonIds.includes(lessonId);
      const nextIds = exists
        ? prev.completedLessonIds.filter((id) => id !== lessonId)
        : [...prev.completedLessonIds, lessonId];
      const next: LearningProgress = {
        ...prev,
        completedLessonIds: nextIds,
        lastModuleId: lessonId,
        lastUpdated: new Date().toISOString(),
      };
      storageService.setLearningProgress(next);
      return next;
    });
  }, []);

  const saveQuizResult = useCallback((lessonId: string, score: number, total: number) => {
    setLearningProgressState((prev) => {
      const nextIds = prev.completedLessonIds.includes(lessonId)
        ? prev.completedLessonIds
        : [...prev.completedLessonIds, lessonId];
      const next: LearningProgress = {
        ...prev,
        completedLessonIds: nextIds,
        lastModuleId: lessonId,
        lastUpdated: new Date().toISOString(),
        quizScores: {
          ...(prev.quizScores ?? {}),
          [lessonId]: { score, total },
        },
      };
      storageService.setLearningProgress(next);
      return next;
    });
  }, []);

  const favoriteTeam: Team | undefined = nflDataService.getTeamByCode(favoriteTeamCode);
  const totalLessons = nflDataService.getTotalLessonsCount();
  const completedLessons = completedLessonIds.length;

  return {
    favoriteTeamCode,
    favoriteTeam,
    setFavoriteTeam,
    savedStoryIds,
    toggleSavedStory,
    learningProgress,
    completedLessonIds,
    recordLessonVisit,
    markLessonComplete,
    toggleLessonComplete,
    saveQuizResult,
    completedLessons,
    totalLessons,
  };
}
