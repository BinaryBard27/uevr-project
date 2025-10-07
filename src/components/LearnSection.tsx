import { motion } from 'motion/react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { 
  BookOpen, 
  Play, 
  Clock, 
  Users, 
  Star, 
  Volume2,
  FileText,
  Brain,
  Target,
  Globe2
} from 'lucide-react';

export function LearnSection() {
  const learningPaths = [
    {
      title: 'Business English Mastery',
      description: 'Master professional communication for global business environments',
      duration: '4 weeks',
      lessons: 24,
      level: 'Intermediate',
      progress: 35,
      language: 'English',
      color: '#6B5BFF'
    },
    {
      title: 'Japanese Conversation Basics',
      description: 'Build confidence in everyday Japanese conversations',
      duration: '6 weeks',
      lessons: 36,
      level: 'Beginner',
      progress: 60,
      language: 'Japanese',
      color: '#FF6B6B'
    },
    {
      title: 'Spanish Cultural Immersion',
      description: 'Explore Latin American culture through language',
      duration: '5 weeks',
      lessons: 30,
      level: 'Beginner',
      progress: 20,
      language: 'Spanish',
      color: '#4ECDC4'
    }
  ];

  const quickLessons = [
    {
      title: 'Pronunciation Practice',
      description: 'Master difficult sounds with AI feedback',
      duration: '5 min',
      type: 'pronunciation',
      icon: Volume2
    },
    {
      title: 'Grammar Spotlight',
      description: 'Quick grammar rules with examples',
      duration: '3 min',
      type: 'grammar',
      icon: FileText
    },
    {
      title: 'Vocabulary Builder',
      description: 'Learn new words with spaced repetition',
      duration: '10 min',
      type: 'vocabulary',
      icon: Brain
    },
    {
      title: 'Cultural Tips',
      description: 'Understand cultural context and etiquette',
      duration: '4 min',
      type: 'culture',
      icon: Globe2
    }
  ];

  const studyStats = {
    weeklyGoal: 150,
    currentMinutes: 95,
    streak: 7,
    completedLessons: 23
  };

  return (
    <div className="pt-20 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl text-gray-900">Learn</h1>
          <Badge className="bg-[#6B5BFF] text-white px-4 py-2">
            {studyStats.streak} day streak! 🔥
          </Badge>
        </div>

        {/* Weekly Progress */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-8"
        >
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl text-gray-900 flex items-center gap-2">
                <Target className="w-5 h-5 text-[#6B5BFF]" />
                Weekly Goal
              </h3>
              <span className="text-[#6B5BFF]">{studyStats.currentMinutes}/{studyStats.weeklyGoal} minutes</span>
            </div>
            <Progress value={(studyStats.currentMinutes / studyStats.weeklyGoal) * 100} className="h-3 mb-4" />
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-2xl text-[#6B5BFF]">{studyStats.completedLessons}</p>
                <p className="text-sm text-gray-600">Lessons Completed</p>
              </div>
              <div>
                <p className="text-2xl text-[#FFD700]">{studyStats.currentMinutes}</p>
                <p className="text-sm text-gray-600">Minutes This Week</p>
              </div>
              <div>
                <p className="text-2xl text-green-500">{studyStats.streak}</p>
                <p className="text-sm text-gray-600">Day Streak</p>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Quick Lessons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-8"
        >
          <h2 className="text-2xl text-gray-900 mb-4">Quick Practice</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {quickLessons.map((lesson, index) => {
              const Icon = lesson.icon;
              return (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Card className="p-4 cursor-pointer hover:shadow-md transition-all duration-300 border-2 border-transparent hover:border-[#6B5BFF]/20">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 bg-[#6B5BFF]/10 rounded-lg flex items-center justify-center">
                        <Icon className="w-5 h-5 text-[#6B5BFF]" />
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-gray-500" />
                        <span className="text-sm text-gray-500">{lesson.duration}</span>
                      </div>
                    </div>
                    <h3 className="text-gray-900 mb-2">{lesson.title}</h3>
                    <p className="text-sm text-gray-600 mb-3">{lesson.description}</p>
                    <Button size="sm" className="w-full bg-[#6B5BFF] hover:bg-[#5A4AE8]">
                      <Play className="w-4 h-4 mr-2" />
                      Start
                    </Button>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Learning Paths */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <h2 className="text-2xl text-gray-900 mb-4">Learning Paths</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {learningPaths.map((path, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.02 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 * index }}
              >
                <Card className="p-6 h-full hover:shadow-lg transition-all duration-300">
                  <div className="flex items-start justify-between mb-4">
                    <div 
                      className="w-12 h-12 rounded-lg flex items-center justify-center"
                      style={{ backgroundColor: `${path.color}20` }}
                    >
                      <BookOpen className="w-6 h-6" style={{ color: path.color }} />
                    </div>
                    <Badge 
                      variant="secondary"
                      className="text-xs"
                      style={{ backgroundColor: `${path.color}20`, color: path.color }}
                    >
                      {path.level}
                    </Badge>
                  </div>

                  <h3 className="text-xl text-gray-900 mb-2">{path.title}</h3>
                  <p className="text-gray-600 mb-4">{path.description}</p>

                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {path.duration}
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="w-4 h-4" />
                      {path.lessons} lessons
                    </div>
                  </div>

                  <div className="mb-4">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-gray-600">Progress</span>
                      <span className="text-sm" style={{ color: path.color }}>
                        {path.progress}%
                      </span>
                    </div>
                    <Progress value={path.progress} className="h-2" />
                  </div>

                  <Button className="w-full" style={{ backgroundColor: path.color }}>
                    {path.progress > 0 ? 'Continue Learning' : 'Start Path'}
                  </Button>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}