import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar, Footer } from './components/Layout';
import LandingPage from './pages/LandingPage';
import StrategyBuilder from './pages/StrategyBuilder';
import TeamDashboard from './pages/TeamDashboard';
import UserProfile from './pages/UserProfile';
import LineupFeed from './pages/LineupFeed';
import LineupDetail from './pages/LineupDetail';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-[#0c0e11] text-[#dbe3f0] font-body selection:bg-[#ffb155] selection:text-[#593400]">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/maps" element={<LineupFeed />} />
            <Route path="/maps/:mapId" element={<LineupFeed />} />
            <Route path="/lineup/:id" element={<LineupDetail />} />
            <Route path="/builder" element={<StrategyBuilder />} />
            <Route path="/academy" element={<TeamDashboard />} />
            <Route path="/profile" element={<UserProfile />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
