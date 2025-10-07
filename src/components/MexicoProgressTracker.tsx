import { motion } from "motion/react";
import { Button } from "./ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadialBarChart, RadialBar, PieChart, Pie, Cell } from 'recharts';
import { ArrowLeft, RotateCcw, Trophy, Target, TrendingUp, Calendar, Star, Award, Flame } from "lucide-react";

interface MexicoProgressTrackerProps {
  score: number;
  onRestart: () => void;
  onBack: () => void;
}

export function MexicoProgressTracker({ score, onRestart, onBack }: MexicoProgressTrackerProps) {
  const sessionData = [
    { session: 1, pronunciation: 65, vocabulary: 70, fluency: 60, cultural: 75 },
    { session: 2, pronunciation: 72, vocabulary: 75, fluency: 68, cultural: 80 },
    { session: 3, pronunciation: 78, vocabulary: 82, fluency: 75, cultural: 85 },
    { session: 4, pronunciation: 82, vocabulary: 85, fluency: 80, cultural: 88 },
    { session: 5, pronunciation: score - 5, vocabulary: score, fluency: score - 3, cultural: score + 5 }
  ];

  const radialData = [
    { name: 'Progress', value: score, fill: '#ff6347' }
  ];

  const skillsData = [
    { name: 'Pronunciation', value: score - 5, color: '#ff6b9d' },
    { name: 'Vocabulary', value: score, color: '#6b5bff' },
    { name: 'Fluency', value: score - 3, color: '#ffd700' },
    { name: 'Cultural', value: score + 5, color: '#00c48c' }
  ];

  const achievements = [
    {
      id: 'market_beginner',
      title: 'Market Beginner',
      description: 'Complete your first market conversation',
      icon: '🏪',
      unlocked: true,
      date: 'Today'
    },
    {
      id: 'bargain_master',
      title: 'Bargain Master', 
      description: 'Successfully negotiate 3 prices',
      icon: '💰',
      unlocked: true,
      date: 'Today'
    },
    {
      id: 'cultural_ambassador',
      title: 'Cultural Ambassador',
      description: 'Use culturally appropriate greetings 5 times',
      icon: '🤝',
      unlocked: true,
      date: 'Today'
    },
    {
      id: 'phrase_collector',
      title: 'Phrase Collector',
      description: 'Learn 20 new Spanish phrases',
      icon: '📚',
      unlocked: false,
      progress: 15
    },
    {
      id: 'conversation_champion',
      title: 'Conversation Champion',
      description: 'Complete 10 market scenarios',
      icon: '🏆',
      unlocked: false,
      progress: 1
    }
  ];

  const stats = [
    {
      label: 'Sessions Completed',
      value: 5,
      icon: Calendar,
      color: 'text-blue-600',
      trend: '+1 today'
    },
    {
      label: 'Current Streak',
      value: '3 days',
      icon: Flame,
      color: 'text-orange-600',
      trend: 'Keep it up!'
    },
    {
      label: 'XP Earned',
      value: 1250,
      icon: Star,
      color: 'text-purple-600',
      trend: '+180 today'
    },
    {
      label: 'Badges Unlocked',
      value: 3,
      icon: Award,
      color: 'text-green-600',
      trend: '+2 today'
    }
  ];

  const nextScenarios = [
    {
      id: 'madrid_restaurant',
      title: 'Madrid Restaurant',
      level: 'Intermediate',
      description: 'Practice ordering and dining etiquette in Spain',
      locked: false,
      image: '🍽️'
    },
    {
      id: 'buenos_aires_tango',
      title: 'Buenos Aires Tango Club',
      level: 'Advanced',
      description: 'Socialize and discuss culture in Argentina',
      locked: true,
      requirement: 'Complete 3 more scenarios'
    }
  ];

  return (
    <motion.div 
      className="min-h-screen bg-gradient-to-br from-orange-50 via-red-50 to-yellow-50 p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <motion.div 
          className="flex items-center justify-between"
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <motion.button 
            onClick={onBack}
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
            whileHover={{ x: -5 }}
            whileTap={{ scale: 0.95 }}
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Scenarios
          </motion.button>
          
          <motion.div 
            className="text-center"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200, delay: 0.3 }}
          >
            <h1 className="text-3xl font-bold">Your Spanish Progress</h1>
            <p className="text-muted-foreground">Mexico City Market Journey</p>
          </motion.div>
          
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.4 }}
          >
            <Badge className="bg-orange-100 text-orange-800 px-3 py-1">
              Level: Intermediate
            </Badge>
          </motion.div>
        </motion.div>

        {/* Stats Overview */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.7 + index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
            >
              <Card className="p-6 text-center h-full">
                <stat.icon className={`w-8 h-8 ${stat.color} mx-auto mb-3`} />
                <h3 className="font-semibold mb-2">{stat.label}</h3>
                <div className="text-2xl font-bold mb-2">{stat.value}</div>
                <Badge variant="outline" className="text-green-600 border-green-200 text-xs">
                  {stat.trend}
                </Badge>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Overall Progress */}
          <motion.div 
            className="lg:col-span-1"
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 1.0 }}
          >
            <Card className="p-6 h-full">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-2">
                  <Target className="w-5 h-5 text-orange-500" />
                  Overall Progress
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="relative">
                  <div className="h-40">
                    <ResponsiveContainer width="100%" height="100%">
                      <RadialBarChart cx="50%" cy="50%" innerRadius="60%" outerRadius="90%" data={radialData}>
                        <RadialBar dataKey="value" cornerRadius={10} fill="#ff6347" />
                      </RadialBarChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-orange-600">{score}%</div>
                      <div className="text-sm text-muted-foreground">Complete</div>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h4 className="font-medium">Skills Breakdown</h4>
                  {skillsData.map((skill, index) => (
                    <motion.div 
                      key={skill.name}
                      className="space-y-2"
                      initial={{ x: -20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 1.2 + index * 0.1 }}
                    >
                      <div className="flex justify-between text-sm">
                        <span>{skill.name}</span>
                        <span className="font-medium">{skill.value}%</span>
                      </div>
                      <Progress value={skill.value} className="h-2" style={{'--progress-foreground': skill.color} as any} />
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Progress Chart */}
          <motion.div 
            className="lg:col-span-2"
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 1.1 }}
          >
            <Card className="p-6 h-full">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-blue-500" />
                  Learning Journey
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={sessionData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="session" label={{ value: 'Session', position: 'insideBottom', offset: -5 }} />
                      <YAxis label={{ value: 'Score', angle: -90, position: 'insideLeft' }} />
                      <Tooltip />
                      <Line type="monotone" dataKey="pronunciation" stroke="#ff6b9d" strokeWidth={2} dot={{ fill: '#ff6b9d' }} />
                      <Line type="monotone" dataKey="vocabulary" stroke="#6b5bff" strokeWidth={2} dot={{ fill: '#6b5bff' }} />
                      <Line type="monotone" dataKey="fluency" stroke="#ffd700" strokeWidth={2} dot={{ fill: '#ffd700' }} />
                      <Line type="monotone" dataKey="cultural" stroke="#00c48c" strokeWidth={2} dot={{ fill: '#00c48c' }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
                
                <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-pink-400 rounded-full" />
                    <span className="text-xs">Pronunciation</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-blue-500 rounded-full" />
                    <span className="text-xs">Vocabulary</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-yellow-500 rounded-full" />
                    <span className="text-xs">Fluency</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full" />
                    <span className="text-xs">Cultural</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Achievements */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.3 }}
        >
          <Card className="p-6">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-2">
                <Trophy className="w-5 h-5 text-yellow-500" />
                Achievements
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {achievements.map((achievement, index) => (
                  <motion.div 
                    key={achievement.id}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      achievement.unlocked 
                        ? 'border-yellow-200 bg-yellow-50' 
                        : 'border-gray-200 bg-gray-50'
                    }`}
                    initial={{ scale: 0, rotate: 10 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ 
                      delay: 1.5 + index * 0.1,
                      type: "spring",
                      stiffness: 200
                    }}
                    whileHover={achievement.unlocked ? { scale: 1.05 } : {}}
                  >
                    <div className="flex items-start gap-3">
                      <motion.div 
                        className="text-2xl"
                        animate={achievement.unlocked ? { rotate: [0, 10, -10, 0] } : {}}
                        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                      >
                        {achievement.icon}
                      </motion.div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-sm">{achievement.title}</h4>
                        <p className="text-xs text-muted-foreground mb-2">{achievement.description}</p>
                        
                        {achievement.unlocked ? (
                          <div className="flex items-center justify-between">
                            <Badge className="bg-yellow-100 text-yellow-800 text-xs">
                              Unlocked
                            </Badge>
                            <span className="text-xs text-muted-foreground">{achievement.date}</span>
                          </div>
                        ) : (
                          <div className="space-y-1">
                            <div className="flex justify-between text-xs">
                              <span>Progress</span>
                              <span>{achievement.progress}/{achievement.id.includes('phrase') ? 20 : 10}</span>
                            </div>
                            <Progress 
                              value={(achievement.progress! / (achievement.id.includes('phrase') ? 20 : 10)) * 100} 
                              className="h-1" 
                            />
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Next Scenarios */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.8 }}
        >
          <Card className="p-6">
            <CardHeader className="pb-4">
              <CardTitle>What's Next?</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {nextScenarios.map((scenario, index) => (
                  <motion.div 
                    key={scenario.id}
                    className={`p-4 border rounded-lg ${
                      scenario.locked ? 'border-gray-200 bg-gray-50 opacity-60' : 'border-orange-200 bg-orange-50'
                    }`}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 2.0 + index * 0.1 }}
                    whileHover={!scenario.locked ? { scale: 1.02 } : {}}
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <div className="text-2xl">{scenario.image || '🔒'}</div>
                      <div className="flex-1">
                        <h4 className="font-semibold">{scenario.title}</h4>
                        <Badge variant="outline" className="text-xs">
                          {scenario.level}
                        </Badge>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">
                      {scenario.description || scenario.requirement}
                    </p>
                    <Button 
                      size="sm" 
                      disabled={scenario.locked}
                      className={scenario.locked ? '' : 'bg-orange-500 hover:bg-orange-600'}
                    >
                      {scenario.locked ? 'Locked' : 'Start Scenario'}
                    </Button>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Action Buttons */}
        <motion.div 
          className="flex flex-col sm:flex-row gap-4 justify-center pb-8"
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 2.2 }}
        >
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button 
              onClick={onRestart}
              variant="outline"
              size="lg"
              className="flex items-center gap-2 border-orange-200 hover:bg-orange-50"
            >
              <RotateCcw className="w-4 h-4" />
              Practice Again
            </Button>
          </motion.div>
          
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button 
              onClick={onBack}
              size="lg"
              className="bg-gradient-to-r from-red-500 to-orange-600 hover:from-red-600 hover:to-orange-700 text-white px-8"
            >
              Explore More Scenarios
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
}