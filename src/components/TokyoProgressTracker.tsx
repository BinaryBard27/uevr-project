import { Button } from "./ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "./ui/card";
import { Progress } from "./ui/progress";
import { Badge } from "./ui/badge";
import { Trophy, Star, Zap, Award, ArrowLeft, RefreshCw, Home } from "lucide-react";
import { motion } from "motion/react";

interface TokyoProgressTrackerProps {
  score: number;
  onRestart: () => void;
  onBack: () => void;
}

interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  earned: boolean;
  progress?: number;
}

interface Achievement {
  id: string;
  title: string;
  xp: number;
  unlocked: boolean;
}

export function TokyoProgressTracker({ score, onRestart, onBack }: TokyoProgressTrackerProps) {
  const baseXP = 40; // Lower base XP for beginner level
  const bonusXP = Math.floor((score - 50) * 1.5);
  const totalXP = baseXP + bonusXP;
  
  const badges: Badge[] = [
    {
      id: 'friendly-guest',
      name: 'Friendly Guest',
      description: 'Made a great impression at the izakaya',
      icon: '😊',
      earned: score >= 60,
      progress: Math.min(score, 100)
    },
    {
      id: 'food-orderer',
      name: 'Food Orderer',
      description: 'Successfully ordered delicious food',
      icon: '🍜',
      earned: score >= 70,
      progress: Math.min(score, 100)
    },
    {
      id: 'culture-appreciator',
      name: 'Culture Appreciator',
      description: 'Showed respect for Japanese customs',
      icon: '🏮',
      earned: score >= 75,
      progress: Math.min(score, 100)
    },
    {
      id: 'japanese-speaker',
      name: 'Japanese Speaker',
      description: 'Used Japanese phrases naturally',
      icon: '🗾',
      earned: score >= 85,
      progress: Math.min(score, 100)
    }
  ];

  const achievements: Achievement[] = [
    {
      id: 'first-izakaya',
      title: 'First Izakaya Visit',
      xp: 40,
      unlocked: true
    },
    {
      id: 'cultural-bonus',
      title: 'Cultural Understanding Bonus',
      xp: bonusXP,
      unlocked: bonusXP > 0
    },
    {
      id: 'next-scenario',
      title: 'Paris Metro Encounter',
      xp: 0,
      unlocked: score >= 75
    }
  ];

  const currentLevel = Math.floor(totalXP / 100) + 1;
  const xpInCurrentLevel = totalXP % 100;
  const xpForNextLevel = 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-orange-50 to-yellow-50 p-4">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 200 }}
          >
            <div className="text-6xl mb-2">🏆</div>
          </motion.div>
          <h1 className="text-3xl">Otsukare sama deshita!</h1>
          <p className="text-muted-foreground">You've completed your first izakaya experience!</p>
        </div>

        {/* XP Gained */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="text-center bg-gradient-to-r from-red-50 to-orange-50 border-red-200">
            <CardContent className="pt-6">
              <div className="space-y-4">
                <div className="text-4xl text-red-600">+{totalXP} XP</div>
                <div className="text-muted-foreground">
                  Base: {baseXP} XP + Cultural Bonus: {bonusXP} XP
                </div>
                <div className="text-sm text-red-700 bg-red-100 rounded-full px-4 py-1 inline-block">
                  🏮 Beginner Level Complete!
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Level Progress */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Star className="w-5 h-5 text-yellow-500" />
              Language Learning Progress
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span>Level {currentLevel}</span>
              <span>Level {currentLevel + 1}</span>
            </div>
            <Progress value={(xpInCurrentLevel / xpForNextLevel) * 100} className="h-4" />
            <div className="text-center text-sm text-muted-foreground">
              {xpInCurrentLevel} / {xpForNextLevel} XP to next level
            </div>
          </CardContent>
        </Card>

        {/* Badges */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Award className="w-5 h-5 text-red-600" />
              Badges Earned
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {badges.map((badge) => (
                <motion.div
                  key={badge.id}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.1 * badges.indexOf(badge) }}
                  className={`relative p-4 rounded-lg border-2 transition-all ${
                    badge.earned 
                      ? 'border-red-500 bg-red-50' 
                      : 'border-gray-200 bg-gray-50 opacity-60'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="text-2xl">{badge.icon}</div>
                    <div className="flex-1">
                      <h3 className="font-medium">{badge.name}</h3>
                      <p className="text-sm text-muted-foreground">{badge.description}</p>
                      {!badge.earned && badge.progress && (
                        <div className="mt-2">
                          <Progress value={badge.progress} className="h-1" />
                          <p className="text-xs text-muted-foreground mt-1">
                            {badge.progress}% complete
                          </p>
                        </div>
                      )}
                    </div>
                    {badge.earned && (
                      <Badge variant="secondary" className="bg-red-100 text-red-800">
                        Earned!
                      </Badge>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Achievements & Unlocks */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-orange-600" />
              Achievements & Unlocks
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {achievements.map((achievement) => (
                <motion.div
                  key={achievement.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 * achievements.indexOf(achievement) }}
                  className={`flex items-center justify-between p-3 rounded-lg ${
                    achievement.unlocked 
                      ? 'bg-orange-50 border border-orange-200' 
                      : 'bg-gray-50 border border-gray-200 opacity-60'
                  }`}
                >
                  <div>
                    <h3 className="font-medium">{achievement.title}</h3>
                    {achievement.xp > 0 && (
                      <p className="text-sm text-muted-foreground">+{achievement.xp} XP</p>
                    )}
                  </div>
                  {achievement.unlocked ? (
                    <Badge variant="secondary" className="bg-orange-100 text-orange-800">
                      Unlocked!
                    </Badge>
                  ) : (
                    <Badge variant="outline">Locked</Badge>
                  )}
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Japanese Learning Tips */}
        <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-blue-600" />
              Keep Learning Japanese!
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div className="space-y-2">
                <p className="font-medium">🍜 Food Vocabulary:</p>
                <p>ramen, sushi, sake, tempura</p>
              </div>
              <div className="space-y-2">
                <p className="font-medium">🙇‍♂️ Polite Expressions:</p>
                <p>arigatou gozaimasu, sumimasen</p>
              </div>
              <div className="space-y-2">
                <p className="font-medium">🏮 Cultural Gestures:</p>
                <p>bow when greeting, kanpai before drinking</p>
              </div>
              <div className="space-y-2">
                <p className="font-medium">🗾 Next Level:</p>
                <p>Practice numbers, directions, shopping</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button variant="outline" onClick={onBack} className="flex items-center gap-2">
            <Home className="w-4 h-4" />
            Choose New Scenario
          </Button>
          <Button variant="outline" onClick={onRestart} className="flex items-center gap-2">
            <RefreshCw className="w-4 h-4" />
            Try Another Izakaya
          </Button>
          <Button 
            className="flex items-center gap-2 bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-700 hover:to-orange-700"
            disabled={!achievements.find(a => a.id === 'next-scenario')?.unlocked}
          >
            <Zap className="w-4 h-4" />
            {achievements.find(a => a.id === 'next-scenario')?.unlocked 
              ? 'Next: Paris Metro' 
              : 'Score 75% to unlock'
            }
          </Button>
        </div>
      </div>
    </div>
  );
}