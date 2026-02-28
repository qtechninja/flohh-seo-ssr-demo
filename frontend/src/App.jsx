import { Routes, Route } from 'react-router-dom';
import { ToastProvider } from './context/ToastContext';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import HowToPlayPage from './pages/HowToPlayPage';
import LeaderboardPage from './pages/LeaderboardPage';
import ArtistDetailPage from './pages/ArtistDetailPage';
import SEOAuditPage from './pages/SEOAuditPage';

export default function App() {
  return (
    <ToastProvider>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/how-to-play" element={<HowToPlayPage />} />
          <Route path="/leaderboard" element={<LeaderboardPage />} />
          <Route path="/artists/:slug" element={<ArtistDetailPage />} />
          <Route path="/seo-audit" element={<SEOAuditPage />} />
        </Routes>
      </Layout>
    </ToastProvider>
  );
}
