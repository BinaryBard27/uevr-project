import { motion } from 'motion/react';
import { Home, BookOpen, User, GraduationCap, Globe } from 'lucide-react';

type NavigationSection = 'home' | 'scenario' | 'profile' | 'learn';

interface NavigationProps {
  currentSection: NavigationSection;
  onSectionChange: (section: NavigationSection) => void;
}

export function Navigation({ currentSection, onSectionChange }: NavigationProps) {
  const navigationItems = [
    { id: 'home' as const, label: 'Home', icon: Home },
    { id: 'scenario' as const, label: 'Scenarios', icon: BookOpen },
    { id: 'learn' as const, label: 'Learn', icon: GraduationCap },
    { id: 'profile' as const, label: 'Profile', icon: User },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-[#6B5BFF] to-[#9D8DF1] rounded-lg flex items-center justify-center">
              <Globe className="w-4 h-4 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">VR Language Lab</span>
          </div>

          {/* Navigation Items */}
          <div className="flex items-center space-x-1">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentSection === item.id;
              
              return (
                <motion.button
                  key={item.id}
                  onClick={() => onSectionChange(item.id)}
                  className={`
                    relative px-4 py-2 rounded-lg transition-all duration-300 flex items-center gap-2
                    ${isActive 
                      ? 'text-[#6B5BFF] bg-[#6B5BFF]/10' 
                      : 'text-gray-600 hover:text-[#6B5BFF] hover:bg-gray-100'
                    }
                  `}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Icon className="w-4 h-4" />
                  <span className="hidden sm:inline">{item.label}</span>
                  
                  {isActive && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute inset-0 bg-[#6B5BFF]/10 rounded-lg border border-[#6B5BFF]/20"
                      initial={false}
                      transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
}