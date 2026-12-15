import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { DramaPage } from './pages/DramaPage';
import { GameDayPage } from './pages/GameDayPage';
import { HomePage } from './pages/HomePage';
import { LearnPage } from './pages/LearnPage';
import { LessonDetailPage } from './pages/LessonDetailPage';
import { MakeSensePage } from './pages/MakeSensePage';
import { MyTeamPage } from './pages/MyTeamPage';
import { TeamsPage } from './pages/TeamsPage';

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/learn" element={<LearnPage />} />
          <Route path="/learn/:slug" element={<LessonDetailPage />} />
          <Route path="/drama" element={<DramaPage />} />
          <Route path="/make-it-make-sense" element={<MakeSensePage />} />
          <Route path="/teams" element={<TeamsPage />} />
          <Route path="/my-team" element={<MyTeamPage />} />
          <Route path="/game-day" element={<GameDayPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
