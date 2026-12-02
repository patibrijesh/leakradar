import { Navigate, Route, Routes } from 'react-router-dom';
import { WeeklyReview } from './pages/WeeklyReview';
import { Worklist } from './pages/Worklist';
import { CrewDispatch } from './pages/CrewDispatch';
import { RecordOutcome } from './pages/RecordOutcome';
import { LoggerHealth } from './pages/LoggerHealth';
import { JobPack } from './pages/JobPack';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Worklist />} />
      <Route path="/crews" element={<CrewDispatch />} />
      <Route path="/outcomes" element={<RecordOutcome />} />
      <Route path="/job-packs" element={<JobPack />} />
      <Route path="/loggers" element={<LoggerHealth />} />
      <Route path="/review" element={<WeeklyReview />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
