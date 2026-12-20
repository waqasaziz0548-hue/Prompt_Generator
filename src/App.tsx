import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { LandingPage } from '@/pages/LandingPage';
import { AppLayout } from '@/components/layout/AppLayout';
import { DashboardPage } from '@/pages/DashboardPage';
import { GeneratorPage } from '@/pages/GeneratorPage';
import { OptimizerPage } from '@/pages/OptimizerPage';
import { AnalyzerPage } from '@/pages/AnalyzerPage';
import { LibraryPage } from '@/pages/LibraryPage';
import { TemplatesPage } from '@/pages/TemplatesPage';
import { HistoryPage } from '@/pages/HistoryPage';
import { ModelsPage } from '@/pages/ModelsPage';
import { SettingsPage } from '@/pages/SettingsPage';
import { ToastContainer } from '@/components/ui/ToastContainer';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/app" element={<AppLayout />}>
            <Route index element={<DashboardPage />} />
            <Route path="generator" element={<GeneratorPage />} />
            <Route path="optimizer" element={<OptimizerPage />} />
            <Route path="analyzer" element={<AnalyzerPage />} />
            <Route path="library" element={<LibraryPage />} />
            <Route path="templates" element={<TemplatesPage />} />
            <Route path="history" element={<HistoryPage />} />
            <Route path="models" element={<ModelsPage />} />
            <Route path="settings" element={<SettingsPage />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <ToastContainer />
      </BrowserRouter>
    </MotionConfig>
  );
}
