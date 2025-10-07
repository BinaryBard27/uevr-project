import { motion } from "motion/react";
import { Button } from "./ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { CheckCircle2, TrendingUp, Volume2, RotateCcw, ArrowRight, Star, Award } from "lucide-react";

interface Message {
  id: string;
  sender: 'user' | 'ai';
  content: string;
  timestamp: Date;
  character?: 'rosa' | 'carlos';
  confidence?: number;
}

interface MexicoFeedbackScreenProps {
  messages: Message[];
  onRetry: () => void;
  onNext: () => void;
}

export function MexicoFeedbackScreen({ messages, onRetry, onNext }: MexicoFeedbackScreenProps) {
  const userMessages = messages.filter(m => m.sender === 'user');
  const avgConfidence = userMessages.length > 0 
    ? Math.round(userMessages.reduce((acc, msg) => acc + (msg.confidence || 0), 0) / userMessages.length)
    : 0;

  const calculateScore = () => {
    const baseScore = avgConfidence;
    const lengthBonus = Math.min(userMessages.length * 2, 20);
    return Math.min(baseScore + lengthBonus, 95);
  };

  const overallScore = calculateScore();

  const metrics = [
    {
      label: "Pronunciation",
      score: avgConfidence,
      trend: "+8",
      icon: Volume2,
      color: "text-blue-600"
    },
    {
      label: "Vocabulary Usage", 
      score: Math.min(overallScore + 5, 95),
      trend: "+12",
      icon: Star,
      color: "text-purple-600"
    },
    {
      label: "Cultural Fluency",
      score: Math.min(overallScore + 10, 98),
      trend: "+15",
      icon: Award,
      color: "text-orange-600"
    },
    {
      label: "Conversation Flow",
      score: Math.min(overallScore - 3, 90),
      trend: "+5",
      icon: TrendingUp,
      color: "text-green-600"
    }
  ];

  const corrections = [
    {
      timestamp: "01:24",
      yourSpeech: "¿Cuanto cuesta?",
      correct: "¿Cuánto cuesta?",
      tip: "Don't forget the accent on 'cuánto' when asking questions!",
      type: "pronunciation"
    },
    {
      timestamp: "02:45", 
      yourSpeech: "Necesito comprar",
      correct: "Me gustaría comprar",
      tip: "Using 'me gustaría' (I would like) is more polite than 'necesito' (I need)",
      type: "cultural"
    },
    {
      timestamp: "04:12",
      yourSpeech: "Gracias mucho",
      correct: "Muchas gracias",
      tip: "The correct phrase is 'muchas gracias' - 'muchas' agrees with 'gracias'",
      type: "grammar"
    }
  ];

  const achievements = [
    {
      title: "¡Buen Regateo!",
      description: "Successfully negotiated a price",
      icon: "🏆",
      unlocked: true
    },
    {
      title: "Cultural Connector",
      description: "Used appropriate greetings and politeness",
      icon: "🤝", 
      unlocked: true
    },
    {
      title: "Market Master",
      description: "Complete 5 market scenarios",
      icon: "🛒",
      unlocked: false
    }
  ];

  const getScoreColor = (score: number) => {
    if (score >= 85) return "text-green-600";
    if (score >= 70) return "text-yellow-600"; 
    return "text-red-600";
  };

  const getScoreBg = (score: number) => {
    if (score >= 85) return "from-green-500 to-emerald-500";
    if (score >= 70) return "from-yellow-500 to-orange-500";
    return "from-red-500 to-pink-500";
  };

  return (
    <motion.div 
      className="min-h-screen bg-gradient-to-br from-orange-50 via-red-50 to-yellow-50 p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <motion.div 
          className="text-center space-y-4"
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <motion.div 
            className="flex justify-center mb-4"
            initial={{ scale: 0, rotate: 180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 200, delay: 0.4 }}
          >
            <div className={`w-24 h-24 rounded-full bg-gradient-to-br ${getScoreBg(overallScore)} flex items-center justify-center shadow-xl`}>
              <span className="text-3xl">🎉</span>
            </div>
          </motion.div>
          
          <motion.h1 
            className="text-4xl font-bold"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            ¡Muy Bien! Great Job!
          </motion.h1>
          
          <motion.p 
            className="text-lg text-muted-foreground max-w-2xl mx-auto"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            You successfully navigated the Mexico City market! Your Spanish conversation skills are improving.
          </motion.p>
        </motion.div>

        {/* Overall Score */}
        <motion.div 
          className="flex justify-center"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, delay: 1.0 }}
        >
          <Card className="p-8 text-center">
            <motion.div 
              className="space-y-4"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1.2 }}
            >
              <h2 className="text-2xl font-semibold">Overall Performance</h2>
              <motion.div 
                className={`text-6xl font-bold ${getScoreColor(overallScore)}`}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200, delay: 1.4 }}
              >
                {overallScore}/100
              </motion.div>
              <motion.div 
                className="w-64 mx-auto"
                initial={{ width: 0 }}
                animate={{ width: 256 }}
                transition={{ delay: 1.6, duration: 1 }}
              >
                <Progress value={overallScore} className="h-3" />
              </motion.div>
              <p className="text-muted-foreground">
                {overallScore >= 85 ? "¡Excelente!" : overallScore >= 70 ? "¡Muy bien!" : "¡Buen trabajo!"}
              </p>
            </motion.div>
          </Card>
        </motion.div>

        {/* Detailed Metrics */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.8 }}
        >
          {metrics.map((metric, index) => (
            <motion.div
              key={metric.label}
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 2.0 + index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
            >
              <Card className="p-6 text-center h-full">
                <metric.icon className={`w-8 h-8 ${metric.color} mx-auto mb-3`} />
                <h3 className="font-semibold mb-2">{metric.label}</h3>
                <div className={`text-2xl font-bold ${getScoreColor(metric.score)} mb-2`}>
                  {metric.score}%
                </div>
                <Progress value={metric.score} className="h-2 mb-2" />
                <Badge variant="outline" className="text-green-600 border-green-200">
                  {metric.trend} from last session
                </Badge>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Corrections */}
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 2.5 }}
          >
            <Card className="h-full">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-orange-500" />
                  Areas for Improvement
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {corrections.map((correction, index) => (
                  <motion.div 
                    key={index}
                    className="p-4 border border-orange-200 rounded-lg space-y-3"
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 2.7 + index * 0.1 }}
                    whileHover={{ scale: 1.02, borderColor: "#ff6347" }}
                  >
                    <div className="flex items-center justify-between">
                      <Badge variant="outline" className="text-xs">
                        {correction.timestamp}
                      </Badge>
                      <Badge className={
                        correction.type === 'pronunciation' ? 'bg-blue-100 text-blue-800' :
                        correction.type === 'cultural' ? 'bg-purple-100 text-purple-800' :
                        'bg-green-100 text-green-800'
                      }>
                        {correction.type}
                      </Badge>
                    </div>
                    
                    <div className="space-y-2">
                      <div>
                        <span className="text-sm text-muted-foreground">You said: </span>
                        <span className="text-red-600 line-through">{correction.yourSpeech}</span>
                      </div>
                      <div>
                        <span className="text-sm text-muted-foreground">Correct: </span>
                        <span className="text-green-600 font-medium">{correction.correct}</span>
                      </div>
                      <p className="text-sm text-muted-foreground italic">
                        💡 {correction.tip}
                      </p>
                    </div>

                    <div className="flex gap-2 pt-2">
                      <Button size="sm" variant="outline" className="text-xs">
                        <Volume2 className="w-3 h-3 mr-1" />
                        Hear Correct
                      </Button>
                      <Button size="sm" variant="outline" className="text-xs">
                        Practice
                      </Button>
                    </div>
                  </motion.div>
                ))}
              </CardContent>
            </Card>
          </motion.div>

          {/* Achievements */}
          <motion.div
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 2.6 }}
          >
            <Card className="h-full">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-yellow-500" />
                  Achievements
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {achievements.map((achievement, index) => (
                  <motion.div 
                    key={index}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      achievement.unlocked 
                        ? 'border-yellow-200 bg-yellow-50' 
                        : 'border-gray-200 bg-gray-50 opacity-60'
                    }`}
                    initial={{ scale: 0, rotate: 10 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ 
                      delay: 2.8 + index * 0.1,
                      type: "spring",
                      stiffness: 200
                    }}
                    whileHover={achievement.unlocked ? { scale: 1.05 } : {}}
                  >
                    <div className="flex items-center gap-3">
                      <motion.div 
                        className="text-2xl"
                        animate={achievement.unlocked ? { rotate: [0, 10, -10, 0] } : {}}
                        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                      >
                        {achievement.icon}
                      </motion.div>
                      <div className="flex-1">
                        <h4 className="font-semibold">{achievement.title}</h4>
                        <p className="text-sm text-muted-foreground">{achievement.description}</p>
                      </div>
                      {achievement.unlocked && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: 3.0 + index * 0.1, type: "spring" }}
                        >
                          <Badge className="bg-yellow-100 text-yellow-800">
                            Unlocked!
                          </Badge>
                        </motion.div>
                      )}
                    </div>
                  </motion.div>
                ))}

                <motion.div 
                  className="text-center pt-4"
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 3.2 }}
                >
                  <p className="text-sm text-muted-foreground">
                    Complete more scenarios to unlock additional achievements!
                  </p>
                </motion.div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Motivational Quote */}
        <motion.div 
          className="text-center py-8"
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 3.4 }}
        >
          <Card className="max-w-2xl mx-auto p-6 bg-gradient-to-r from-orange-50 to-red-50 border-orange-200">
            <motion.blockquote 
              className="text-lg italic text-muted-foreground"
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              transition={{ delay: 3.6 }}
            >
              "Each conversation is a bridge to a new culture. ¡Sigue adelante!"
            </motion.blockquote>
            <motion.p 
              className="text-sm text-muted-foreground mt-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 3.8 }}
            >
              — VR Language Lab
            </motion.p>
          </Card>
        </motion.div>

        {/* Action Buttons */}
        <motion.div 
          className="flex flex-col sm:flex-row gap-4 justify-center"
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 4.0 }}
        >
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button 
              onClick={onRetry}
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
              onClick={onNext}
              size="lg"
              className="bg-gradient-to-r from-red-500 to-orange-600 hover:from-red-600 hover:to-orange-700 text-white px-8"
            >
              <span className="mr-2">Continue to Progress</span>
              <motion.div
                whileHover={{ x: 5 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
              >
                <ArrowRight className="w-4 h-4" />
              </motion.div>
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
}