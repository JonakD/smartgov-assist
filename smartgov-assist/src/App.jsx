import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { GlobalProvider } from './context/GlobalContext';
import LandingPage from './pages/LandingPage';
import ProfileForm from './pages/ProfileForm';
import DocumentUpload from './pages/DocumentUpload';
import VerificationDashboard from './pages/VerificationDashboard';
import ResultDashboard from './pages/ResultDashboard';
import Navbar from './components/Navbar';
import './index.css';

function App() {
  return (
    <GlobalProvider>
      <BrowserRouter>
        <div className="app-container">
          <Navbar />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/profile" element={<ProfileForm />} />
              <Route path="/upload" element={<DocumentUpload />} />
              <Route path="/verify" element={<VerificationDashboard />} />
              <Route path="/results" element={<ResultDashboard />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
        </div>
      </BrowserRouter>
    </GlobalProvider>
  );
}

export default App;
