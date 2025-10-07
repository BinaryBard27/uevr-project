import { motion } from 'motion/react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { 
  User, 
  Trophy, 
  Target, 
  Calendar, 
  Globe, 
  Star, 
  Award,
  Clock,
  TrendingUp
} from 'lucide-react';

export function ProfileSection() {
  const userStats = {
    name: 'Language Learner',
    level: 12,
    totalXP: 2450,
    streak: 7,
    completedScenarios: 15,
    languages: ['English', 'Japanese', 'Spanish'],
    achievements: [
      { name: 'First Steps', description: 'Complete your first scenario', earned: true },
      { name: 'Polyglot', description: 'Practice 3 different languages', earned: true },
      { name: 'Streak Master', description: 'Maintain a 7-day streak', earned: true },
      { name: 'Conversation Pro', description: 'Complete 10 scenarios', earned: true },
      { name: 'Cultural Explorer', description: 'Complete scenarios in 5 countries', earned: false },
      { name: 'Fluency Champion', description: 'Achieve 90% average score', earned: false },
    ]
  };

  const recentActivity = [
    { scenario: 'Tokyo Izakaya', score: 85, date: 'Today', language: 'Japanese' },
    { scenario: 'Mexico City Market', score: 78, date: 'Yesterday', language: 'Spanish' },
    { scenario: 'London Job Interview', score: 92, date: '2 days ago', language: 'English' },
  ];

  return (
    <div className="pt-20 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-4xl text-gray-900 mb-8">Your Profile</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Overview */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <Card className="p-6">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-[#6B5BFF] to-[#9D8DF1] rounded-full flex items-center justify-center">
                  <User className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl text-gray-900">{userStats.name}</h2>
                  <p className="text-gray-600">Level {userStats.level}</p>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-600">XP Progress</span>
                    <span className="text-[#6B5BFF]">{userStats.totalXP}/3000</span>
                  </div>
                  <Progress value={(userStats.totalXP / 3000) * 100} className="h-2" />
                </div>

                <div className="grid grid-cols-2 gap-4 pt-4">
                  <div className="text-center p-3 bg-gray-50 rounded-lg">
                    <Calendar className="w-5 h-5 text-[#6B5BFF] mx-auto mb-1" />
                    <p className="text-2xl text-gray-900">{userStats.streak}</p>
                    <p className="text-sm text-gray-600">Day Streak</p>
                  </div>
                  <div className="text-center p-3 bg-gray-50 rounded-lg">
                    <Target className="w-5 h-5 text-[#FFD700] mx-auto mb-1" />
                    <p className="text-2xl text-gray-900">{userStats.completedScenarios}</p>
                    <p className="text-sm text-gray-600">Completed</p>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Recent Activity */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card className="p-6">
              <h3 className="text-xl text-gray-900 mb-4 flex items-center gap-2">
                <Clock className="w-5 h-5 text-[#6B5BFF]" />
                Recent Activity
              </h3>
              <div className="space-y-3">
                {recentActivity.map((activity, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <p className="text-gray-900">{activity.scenario}</p>
                      <p className="text-sm text-gray-600">{activity.date} • {activity.language}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <TrendingUp className="w-4 h-4 text-green-500" />
                      <span className="text-green-600">{activity.score}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>

          {/* Languages */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Card className="p-6">
              <h3 className="text-xl text-gray-900 mb-4 flex items-center gap-2">
                <Globe className="w-5 h-5 text-[#6B5BFF]" />
                Languages
              </h3>
              <div className="space-y-3">
                {userStats.languages.map((language, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <span className="text-gray-900">{language}</span>
                    <Badge variant="secondary" className="bg-[#6B5BFF]/10 text-[#6B5BFF]">
                      Active
                    </Badge>
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>
        </div>

        {/* Achievements */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-8"
        >
          <Card className="p-6">
            <h3 className="text-xl text-gray-900 mb-6 flex items-center gap-2">
              <Trophy className="w-5 h-5 text-[#FFD700]" />
              Achievements
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {userStats.achievements.map((achievement, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.02 }}
                  className={`
                    p-4 rounded-lg border-2 transition-all duration-300
                    ${achievement.earned 
                      ? 'border-[#FFD700] bg-[#FFD700]/10' 
                      : 'border-gray-200 bg-gray-50 opacity-60'
                    }
                  `}
                >
                  <div className="flex items-start gap-3">
                    <div className={`
                      w-10 h-10 rounded-lg flex items-center justify-center
                      ${achievement.earned 
                        ? 'bg-[#FFD700] text-white' 
                        : 'bg-gray-300 text-gray-500'
                      }
                    `}>
                      {achievement.earned ? (
                        <Award className="w-5 h-5" />
                      ) : (
                        <Star className="w-5 h-5" />
                      )}
                    </div>
                    <div>
                      <h4 className="text-gray-900 mb-1">{achievement.name}</h4>
                      <p className="text-sm text-gray-600">{achievement.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </Card>
        </motion.div>
      </motion.div>
    </div>
  );
}