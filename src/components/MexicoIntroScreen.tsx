import { motion } from "motion/react";
import { Button } from "./ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { ArrowLeft, Play, Users, ShoppingBag, Coffee, Heart } from "lucide-react";

interface MexicoIntroScreenProps {
  onStart: () => void;
  onBack: () => void;
}

export function MexicoIntroScreen({ onStart, onBack }: MexicoIntroScreenProps) {
  const culturalTips = [
    {
      icon: Heart,
      title: "Friendly Haggling",
      description: "Bargaining is part of the fun! It's a social interaction, not aggressive."
    },
    {
      icon: Coffee,
      title: "Small Talk First",
      description: "Vendors appreciate friendly conversation before business."
    },
    {
      icon: ShoppingBag,
      title: "Ask Questions",
      description: "Show interest in products and ingredients - vendors love to share!"
    }
  ];

  const keyPhrases = [
    {
      spanish: "¿Cuánto cuesta?",
      pronunciation: "KWAN-toh KWEH-stah",
      english: "How much does it cost?",
      usage: "Essential for shopping"
    },
    {
      spanish: "¿Está fresco?",
      pronunciation: "ehs-TAH FREHS-koh",
      english: "Is it fresh?",
      usage: "Ask about food quality"
    },
    {
      spanish: "¿Me puede dar un descuento?",
      pronunciation: "meh PWEH-deh dar oon dehs-KWEN-toh",
      english: "Can you give me a discount?",
      usage: "Polite way to bargain"
    }
  ];

  return (
    <motion.div 
      className="min-h-screen bg-gradient-to-br from-orange-50 via-red-50 to-yellow-50 p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <motion.div 
          className="flex items-center justify-between mb-8"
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
            className="flex items-center gap-2"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200, delay: 0.3 }}
          >
            <Badge className="bg-orange-100 text-orange-800 hover:bg-orange-200">
              Beginner - Intermediate
            </Badge>
            <Badge className="bg-green-100 text-green-800 hover:bg-green-200">
              15-20 min
            </Badge>
          </motion.div>
        </motion.div>

        {/* Hero Section */}
        <motion.div 
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          {/* Left Content */}
          <div className="space-y-6">
            <motion.div 
              className="space-y-4"
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <motion.div 
                className="flex items-center gap-3"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200, delay: 0.7 }}
              >
                <motion.div 
                  className="w-16 h-16 rounded-full bg-gradient-to-br from-red-500 to-orange-600 flex items-center justify-center shadow-lg"
                  whileHover={{ scale: 1.1, rotate: 10 }}
                  animate={{ y: [0, -5, 0] }}
                  transition={{ 
                    y: { duration: 2, repeat: Infinity, ease: "easeInOut" },
                    hover: { duration: 0.3 }
                  }}
                >
                  <span className="text-2xl">🏪</span>
                </motion.div>
                <div>
                  <h1 className="text-4xl font-bold bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent">
                    Mexico City Market
                  </h1>
                  <p className="text-muted-foreground text-lg">Mercado de la Ciudad</p>
                </div>
              </motion.div>

              <motion.p 
                className="text-lg text-muted-foreground leading-relaxed"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.8 }}
              >
                Experience the vibrant atmosphere of a traditional Mexican market! 
                Practice bargaining, asking about products, and engaging in friendly 
                conversation with local vendors while learning authentic Mexican Spanish.
              </motion.p>

              <motion.div 
                className="flex flex-wrap gap-3"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 1.0 }}
              >
                {['Bargaining Skills', 'Food Vocabulary', 'Cultural Context', 'Numbers & Prices'].map((skill, index) => (
                  <motion.span 
                    key={skill}
                    className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm font-medium"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ 
                      delay: 1.1 + index * 0.1,
                      type: "spring",
                      stiffness: 200
                    }}
                    whileHover={{ scale: 1.05 }}
                  >
                    {skill}
                  </motion.span>
                ))}
              </motion.div>
            </motion.div>

            {/* Characters */}
            <motion.div 
              className="space-y-4"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1.2 }}
            >
              <h3 className="text-lg font-semibold">You'll meet:</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <motion.div 
                  className="flex items-center gap-3 p-3 bg-white rounded-xl shadow-sm border"
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 1.3 }}
                  whileHover={{ scale: 1.02, y: -2 }}
                >
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-400 to-blue-500 flex items-center justify-center text-xl">
                    🍎
                  </div>
                  <div>
                    <h4 className="font-medium">Rosa</h4>
                    <p className="text-sm text-muted-foreground">Fruit vendor</p>
                  </div>
                </motion.div>
                
                <motion.div 
                  className="flex items-center gap-3 p-3 bg-white rounded-xl shadow-sm border"
                  initial={{ x: 20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 1.4 }}
                  whileHover={{ scale: 1.02, y: -2 }}
                >
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-400 to-pink-500 flex items-center justify-center text-xl">
                    🎨
                  </div>
                  <div>
                    <h4 className="font-medium">Carlos</h4>
                    <p className="text-sm text-muted-foreground">Artisan vendor</p>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* Right Image */}
          <motion.div 
            className="relative"
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            whileHover={{ scale: 1.02 }}
          >
            <div className="relative h-96 rounded-2xl overflow-hidden shadow-2xl">
              <ImageWithFallback 
                src="https://images.unsplash.com/photo-1723942093326-47203a1941c3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZXhpY28lMjBjaXR5JTIwbWFya2V0JTIwbWVyY2FkbyUyMGNvbG9yZnVsfGVufDF8fHx8MTc1OTg1OTk1MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Vibrant Mexico City market scene"
                className="size-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
              
              {/* Floating elements */}
              <motion.div 
                className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-2 rounded-full flex items-center gap-2"
                initial={{ scale: 0, rotate: 45 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 1.5, type: "spring" }}
                animate={{ y: [0, -10, 0] }}
                transition={{ 
                  y: { duration: 3, repeat: Infinity, ease: "easeInOut" }
                }}
              >
                <Users className="w-4 h-4 text-orange-600" />
                <span className="text-sm font-medium">Interactive</span>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>

        {/* Cultural Tips & Key Phrases */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Cultural Tips */}
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1.6 }}
          >
            <Card className="h-full">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Heart className="w-5 h-5 text-red-500" />
                  Cultural Tips
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {culturalTips.map((tip, index) => (
                  <motion.div 
                    key={index}
                    className="flex gap-3 p-3 bg-orange-50 rounded-lg"
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 1.7 + index * 0.1 }}
                    whileHover={{ scale: 1.02 }}
                  >
                    <tip.icon className="w-5 h-5 text-orange-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="font-medium">{tip.title}</h4>
                      <p className="text-sm text-muted-foreground">{tip.description}</p>
                    </div>
                  </motion.div>
                ))}
              </CardContent>
            </Card>
          </motion.div>

          {/* Key Phrases */}
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1.8 }}
          >
            <Card className="h-full">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-xl">🗣️</span>
                  Key Phrases
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {keyPhrases.map((phrase, index) => (
                  <motion.div 
                    key={index}
                    className="p-3 border border-orange-200 rounded-lg space-y-2"
                    initial={{ x: 20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 1.9 + index * 0.1 }}
                    whileHover={{ scale: 1.02, borderColor: "#ff6347" }}
                  >
                    <div className="flex items-start justify-between">
                      <div className="space-y-1">
                        <p className="font-medium text-orange-800">{phrase.spanish}</p>
                        <p className="text-sm text-muted-foreground italic">{phrase.pronunciation}</p>
                        <p className="text-sm">{phrase.english}</p>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {phrase.usage}
                      </Badge>
                    </div>
                  </motion.div>
                ))}
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Start Button */}
        <motion.div 
          className="flex justify-center pt-6"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 2.2 }}
        >
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button 
              onClick={onStart}
              size="lg"
              className="bg-gradient-to-r from-red-500 to-orange-600 hover:from-red-600 hover:to-orange-700 text-white px-8 py-4 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <Play className="w-5 h-5 mr-2" />
              <motion.span
                whileHover={{ x: 5 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
              >
                ¡Empezamos! (Let's Start!)
              </motion.span>
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
}