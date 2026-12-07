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
      : location.pathname.replace('/', '');

  const handleSectionChange = (sectionId) => {
    if (sectionId === 'home') {
      navigate('/');
    } else {
      navigate(`/${sectionId}`);
    }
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
                onBackHome={() => navigate('/')}
              />
            }
          />

          <Route
            path="/tools"
            element={
              <Sections
                sectionId="tools"
                onBackHome={() => navigate('/')}
              />
            }
          />

          <Route
            path="/resources"
            element={
              <Sections
                sectionId="resources"
                onBackHome={() => navigate('/')}
              />
            }
          />

          <Route
            path="/community"
            element={
              <Sections
                sectionId="community"
                onBackHome={() => navigate('/')}
              />
            }
          />

          <Route
            path="/login"
            element={
              <Sections
                sectionId="login"
                onBackHome={() => navigate('/')}
              />
            }
          />

          <Route
            path="*"
            element={
              <Sections
                sectionId="platform"
                onBackHome={() => navigate('/')}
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
