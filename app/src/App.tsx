import { Navigate, Route, Routes } from 'react-router-dom';
import { WeeklyReview } from './pages/WeeklyReview';
import { NotBuilt } from './pages/NotBuilt';

export default function App() {
  return (
    <Routes>
      <Route path="/review" element={<WeeklyReview />} />
      <Route path="/" element={<NotBuilt active="worklist" title="Worklist" />} />
      <Route path="/crews" element={<NotBuilt active="crews" title="Crews" />} />
      <Route path="/outcomes" element={<NotBuilt active="outcomes" title="Outcomes" />} />
      <Route path="/job-packs" element={<NotBuilt active="jobpack" title="Job packs" />} />
      <Route path="/loggers" element={<NotBuilt active="loggers" title="Loggers" />} />
      <Route path="*" element={<Navigate to="/review" replace />} />
    </Routes>
  );
}
