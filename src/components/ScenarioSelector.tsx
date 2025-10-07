import { motion } from "motion/react";
import { Button } from "./ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Globe, MapPin, Users, MessageCircle } from "lucide-react";

interface ScenarioSelectorProps {
  onSelectScenario: (scenario: 'london' | 'tokyo' | 'mexico') => void;
}

export function ScenarioSelector({ onSelectScenario }: ScenarioSelectorProps) {
  const scenarios = [
    {
      id: 'london' as const,
      title: 'London Job Interview',
      level: 'Intermediate',
      language: 'English (British)',
      description: 'Practice formal greetings, CV discussion, and cultural etiquette in a British corporate setting.',
      image: 'https://images.unsplash.com/photo-1607274559471-c70da0c4b514?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsb25kb24lMjBvZmZpY2UlMjBidXNpbmVzcyUyMGludGVyaW9yfGVufDF8fHx8MTc1OTg1NzkxNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      skills: ['Formal Language', 'Business Etiquette', 'Professional Vocabulary', 'Interview Skills'],
      avatar: '👔',
      color: 'from-blue-600 to-indigo-700',
      culturalColor: '#003B73',
      flag: '🇬🇧',
      duration: '20-25 min'
    },
    {
      id: 'tokyo' as const,
      title: 'Tokyo Izakaya',
      level: 'Beginner',
      language: 'Japanese',
      description: 'Order food and make friends at a cozy Japanese pub. Learn basic phrases for ordering and casual chat.',
      image: 'https://images.unsplash.com/photo-1685858562774-50c3bc8e7659?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqYXBhbmVzZSUyMGl6YWtheWElMjBiYXIlMjBpbnRlcmlvcnxlbnwxfHx8fDE3NTk4NTgyMTJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      skills: ['Basic Japanese', 'Food Vocabulary', 'Casual Conversation', 'Cultural Customs'],
      avatar: '🍜',
      color: 'from-pink-500 to-rose-600',
      culturalColor: '#FF6B9D',
      flag: '🇯🇵',
      duration: '15-20 min'
    },
    {
      id: 'mexico' as const,
      title: 'Mexico City Market',
      level: 'Beginner - Intermediate',
      language: 'Spanish (Mexican)',
      description: 'Practice bargaining, asking about products, and engaging in friendly conversation at a traditional market.',
      image: 'https://images.unsplash.com/photo-1723942093326-47203a1941c3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZXhpY28lMjBjaXR5JTIwbWFya2V0JTIwbWVyY2FkbyUyMGNvbG9yZnVsfGVufDF8fHx8MTc1OTg1OTk1MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      skills: ['Bargaining Skills', 'Food Vocabulary', 'Cultural Context', 'Numbers & Prices'],
      avatar: '🏪',
      color: 'from-red-500 to-orange-600',
      culturalColor: '#FF6347',
      flag: '🇲🇽',
      duration: '15-20 min'
    }
  ];

  const getLevelColor = (level: string) => {
    switch (level.toLowerCase()) {
      case 'beginner': return 'bg-green-100 text-green-800';
      case 'intermediate': return 'bg-yellow-100 text-yellow-800';
      case 'advanced': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <motion.div 
      className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <motion.div 
          className="text-center space-y-4 py-8"
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <motion.div 
            className="flex justify-center mb-4"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ 
              type: "spring", 
              stiffness: 260, 
              damping: 20, 
              delay: 0.4 
            }}
          >
            <motion.div 
              className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-xl"
              whileHover={{ 
                scale: 1.1, 
                rotate: 360,
                boxShadow: "0 25px 50px -12px rgb(0 0 0 / 0.25)"
              }}
              transition={{ duration: 0.6 }}
            >
              <Globe className="w-10 h-10 text-white" />
            </motion.div>
          </motion.div>
          <motion.h1 
            className="text-5xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-orange-600 bg-clip-text text-transparent"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.6 }}
          >
            VR Language Lab
          </motion.h1>
          <motion.p 
            className="text-muted-foreground text-lg max-w-2xl mx-auto"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.6 }}
          >
            Speak with Confidence, Anywhere. Practice real conversations in immersive 
            cultural environments with AI-powered language partners.
          </motion.p>
        </motion.div>

        {/* Scenarios Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {scenarios.map((scenario, index) => (
            <motion.div
              key={scenario.id}
              initial={{ 
                y: 100, 
                opacity: 0,
                rotateY: -15
              }}
              animate={{ 
                y: 0, 
                opacity: 1,
                rotateY: 0
              }}
              transition={{ 
                delay: 1.0 + index * 0.2,
                duration: 0.8,
                type: "spring",
                stiffness: 100
              }}
              whileHover={{ 
                y: -10,
                rotateY: 5,
                transition: { duration: 0.3 }
              }}
            >
              <Card className="overflow-hidden hover:shadow-2xl transition-all duration-300 transform-gpu">
                {/* Background Image */}
                <div className="relative h-48 overflow-hidden">
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                  >
                    <ImageWithFallback 
                      src={scenario.image}
                      alt={`${scenario.title} background`}
                      className="size-full object-cover"
                    />
                  </motion.div>
                  <div className="absolute inset-0 bg-black/40" />
                  
                  {/* Level Badge */}
                  <motion.div 
                    className="absolute top-4 right-4"
                    initial={{ scale: 0, rotate: 180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ delay: 1.2 + index * 0.2, type: "spring" }}
                  >
                    <Badge className={getLevelColor(scenario.level)}>
                      {scenario.level}
                    </Badge>
                  </motion.div>
                  
                  {/* Avatar */}
                  <motion.div 
                    className="absolute bottom-4 left-4"
                    initial={{ scale: 0, y: 20 }}
                    animate={{ scale: 1, y: 0 }}
                    transition={{ delay: 1.3 + index * 0.2, type: "spring", stiffness: 200 }}
                  >
                    <motion.div 
                      className={`w-16 h-16 rounded-full bg-gradient-to-br ${scenario.color} flex items-center justify-center shadow-lg`}
                      whileHover={{ scale: 1.2, rotate: 10 }}
                      animate={{ y: [0, -5, 0] }}
                      transition={{ 
                        y: { duration: 2, repeat: Infinity, ease: "easeInOut" }
                      }}
                    >
                      <span className="text-2xl">{scenario.avatar}</span>
                    </motion.div>
                  </motion.div>
                </div>

                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <motion.div
                        initial={{ x: -20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: 1.4 + index * 0.2 }}
                      >
                        <span className="text-lg">{scenario.flag}</span>
                      </motion.div>
                      <div>
                        <motion.div
                          initial={{ x: -20, opacity: 0 }}
                          animate={{ x: 0, opacity: 1 }}
                          transition={{ delay: 1.5 + index * 0.2 }}
                          className="font-semibold"
                        >
                          {scenario.title}
                        </motion.div>
                        <motion.div
                          initial={{ x: -20, opacity: 0 }}
                          animate={{ x: 0, opacity: 1 }}
                          transition={{ delay: 1.6 + index * 0.2 }}
                          className="text-sm text-muted-foreground"
                        >
                          {scenario.language}
                        </motion.div>
                      </div>
                    </div>
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 1.7 + index * 0.2 }}
                      className="text-xs text-muted-foreground"
                    >
                      {scenario.duration}
                    </motion.div>
                  </CardTitle>
                </CardHeader>

                <CardContent className="space-y-4">
                  <motion.p 
                    className="text-muted-foreground leading-relaxed"
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 1.6 + index * 0.2 }}
                  >
                    {scenario.description}
                  </motion.p>

                  {/* Skills */}
                  <motion.div 
                    className="space-y-2"
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 1.7 + index * 0.2 }}
                  >
                    <div className="flex items-center gap-2 text-sm">
                      <MessageCircle className="w-4 h-4" />
                      <span>You'll practice:</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {scenario.skills.map((skill, skillIndex) => (
                        <motion.span 
                          key={skillIndex}
                          className="bg-muted text-muted-foreground px-2 py-1 rounded text-sm"
                          initial={{ scale: 0, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ 
                            delay: 1.8 + index * 0.2 + skillIndex * 0.1,
                            type: "spring",
                            stiffness: 200
                          }}
                          whileHover={{ scale: 1.05 }}
                        >
                          {skill}
                        </motion.span>
                      ))}
                    </div>
                  </motion.div>

                  {/* Action Button */}
                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 2.0 + index * 0.2 }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Button 
                      onClick={() => onSelectScenario(scenario.id)}
                      className={`w-full bg-gradient-to-r ${scenario.color} hover:opacity-90 transition-opacity`}
                      size="lg"
                    >
                      <Users className="w-4 h-4 mr-2" />
                      <motion.span
                        whileHover={{ x: 5 }}
                        transition={{ type: "spring", stiffness: 400, damping: 10 }}
                      >
                        Start {scenario.title}
                      </motion.span>
                    </Button>
                  </motion.div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Coming Soon */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 2.5, duration: 0.8 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="text-center">Coming Soon</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { title: 'Paris Café', language: 'French', flag: '🇫🇷', icon: '☕' },
                { title: 'Seoul Café', language: 'Korean', flag: '🇰🇷', icon: '🥤' },
                { title: 'Cairo Souk', language: 'Arabic', flag: '🇪🇬', icon: '🕌' },
                { title: 'Berlin Beer Garden', language: 'German', flag: '🇩🇪', icon: '🍺' },
                { title: 'Rome Piazza', language: 'Italian', flag: '🇮🇹', icon: '🍕' },
                { title: 'Mumbai Market', language: 'Hindi', flag: '🇮🇳', icon: '🛍️' }
              ].map((scenario, index) => (
                <motion.div
                  key={scenario.title}
                  className="p-4 border-2 border-dashed border-gray-300 rounded-lg text-center opacity-60"
                  initial={{ scale: 0, rotate: 10 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: 2.7 + index * 0.1, type: "spring" }}
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="text-2xl mb-2">{scenario.icon}</div>
                  <h4 className="font-medium text-sm">{scenario.title}</h4>
                  <div className="flex items-center justify-center gap-1 mt-1">
                    <span className="text-xs">{scenario.flag}</span>
                    <span className="text-xs text-muted-foreground">{scenario.language}</span>
                  </div>
                </motion.div>
              ))}
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </motion.div>
  );
}