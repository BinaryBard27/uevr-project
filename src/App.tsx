import { useState } from 'react';
import { motion } from 'motion/react';
import { Navigation } from './components/Navigation';
import { HomePage } from './components/HomePage';
import { ScenarioSection } from './components/ScenarioSection';
import { ProfileSection } from './components/ProfileSection';
import { LearnSection } from './components/LearnSection';

type NavigationSection = 'home' | 'scenario' | 'profile' | 'learn';

export default function App() {
  const [currentSection, setCurrentSection] = useState<NavigationSection>('home');

  const handleSectionChange = (section: NavigationSection) => {
    setCurrentSection(section);
  };

  const handleStartJourney = () => {
    setCurrentSection('scenario');
  };

  const handleBackToHome = () => {
    setCurrentSection('home');
  };

  const renderSection = () => {
    switch (currentSection) {
      case 'home':
        return (
          <motion.div
            key="home"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.6 }}
          >
            <HomePage onStartJourney={handleStartJourney} />
          </motion.div>
        );
      
      case 'scenario':
        return (
          <motion.div
            key="scenario"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.6 }}
          >
            <ScenarioSection onBackToHome={handleBackToHome} />
          </motion.div>
        );
      
      case 'profile':
        return (
          <motion.div
            key="profile"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.6 }}
          >
            <ProfileSection />
          </motion.div>
        );
      
      case 'learn':
        return (
          <motion.div
            key="learn"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.6 }}
          >
            <LearnSection />
          </motion.div>
        );
      
      default:
        return (
          <motion.div
            key="home"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.6 }}
          >
            <HomePage onStartJourney={handleStartJourney} />
          </motion.div>
        );
    }
  };

  return (
    <div className="size-full bg-white">
      {/* Navigation - only show when not on home page or when home page is not in fullscreen mode */}
      {currentSection !== 'home' && (
        <Navigation currentSection={currentSection} onSectionChange={handleSectionChange} />
      )}
      
      {/* Main Content */}
      <div className="size-full">
        {renderSection()}
      </div>

      {/* Floating Navigation for Home Page */}
      {currentSection === 'home' && (
        <div className="fixed top-6 right-6 z-50">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.2 }}
            className="bg-white/10 backdrop-blur-md rounded-xl border border-white/20 p-2"
          >
            <div className="flex items-center space-x-2">
              {[
                { id: 'scenario' as const, label: 'Scenarios' },
                { id: 'learn' as const, label: 'Learn' },
                { id: 'profile' as const, label: 'Profile' },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleSectionChange(item.id)}
                  className="px-4 py-2 text-white/80 hover:text-white hover:bg-white/20 rounded-lg transition-all duration-300 text-sm"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}