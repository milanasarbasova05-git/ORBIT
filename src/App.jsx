import { useState } from 'react';
import { useLocation, useNavigate, Routes, Route } from 'react-router-dom';

import Header from './components/Header/Header';
import Home from './components/Home/Home';
import Process from './components/Process/Process';
import Sections from './components/Sections/Sections';
import Booking from './components/Booking/Booking';

function App() {
  const location = useLocation();
  const navigate = useNavigate();

  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const currentSection =
    location.pathname === '/'
      ? 'home'
      : location.pathname.slice(1).split('/')[0];

  const handleSectionChange = (sectionId) => {
    navigate(sectionId === 'home' ? '/' : `/${sectionId}`);
  };

  const handleBackHome = () => {
    navigate('/');
  };

  return (
    <div className="app">
      <Header
        currentSection={currentSection}
        onSectionChange={handleSectionChange}
        onBookingOpen={() => setIsBookingOpen(true)}
      />

      <main className="main-content">
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Home onLearnMore={() => navigate('/platform')} />
                <Process />
              </>
            }
          />

          <Route
            path="/platform"
            element={
              <Sections
                sectionId="platform"
                onBackHome={handleBackHome}
              />
            }
          />

          <Route
            path="/tools"
            element={
              <Sections
                sectionId="tools"
                onBackHome={handleBackHome}
              />
            }
          />

          <Route
            path="/resources"
            element={
              <Sections
                sectionId="resources"
                onBackHome={handleBackHome}
              />
            }
          />

          <Route
            path="/community"
            element={
              <Sections
                sectionId="community"
                onBackHome={handleBackHome}
              />
            }
          />

          <Route
            path="/login"
            element={
              <Sections
                sectionId="login"
                onBackHome={handleBackHome}
              />
            }
          />

          <Route
            path="*"
            element={
              <Sections
                sectionId="not-found"
                onBackHome={handleBackHome}
              />
            }
          />
        </Routes>
      </main>

      <Booking
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
      />
    </div>
  );
}

export default App;
