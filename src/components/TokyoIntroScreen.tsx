import { motion } from "motion/react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { ArrowLeft } from "lucide-react";

interface TokyoIntroScreenProps {
  onStart: () => void;
  onBack: () => void;
}

export function TokyoIntroScreen({ onStart, onBack }: TokyoIntroScreenProps) {
  return (
    <motion.div 
      className="relative min-h-screen flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
    >
      {/* Background Image */}
      <motion.div 
        className="absolute inset-0"
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.2 }}
      >
        <ImageWithFallback 
          src="https://images.unsplash.com/photo-1685858562774-50c3bc8e7659?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqYXBhbmVzZSUyMGl6YWtheWElMjBiYXIlMjBpbnRlcmlvcnxlbnwxfHx8fDE3NTk4NTgyMTJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Tokyo izakaya interior"
          className="size-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />
      </motion.div>
      
      {/* Back Button */}
      <motion.div
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 0.3, type: "spring", stiffness: 100 }}
        className="absolute top-4 left-4 z-20"
      >
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Button 
            variant="ghost" 
            onClick={onBack}
            className="text-white hover:bg-white/20"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
        </motion.div>
      </motion.div>
      
      {/* Content */}
      <motion.div
        initial={{ y: 50, opacity: 0, scale: 0.9 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        transition={{ 
          delay: 0.2, 
          duration: 0.8,
          type: "spring",
          stiffness: 100
        }}
      >
        <Card className="relative z-10 max-w-2xl mx-auto p-8 bg-white/95 backdrop-blur-sm border-0 shadow-2xl">
          <div className="text-center space-y-6">
            {/* Bartender Avatar */}
            <motion.div 
              className="flex justify-center mb-6"
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ 
                delay: 0.5, 
                type: "spring", 
                stiffness: 200,
                damping: 15
              }}
            >
              <motion.div 
                className="w-24 h-24 rounded-full bg-gradient-to-br from-red-500 to-orange-600 flex items-center justify-center shadow-lg"
                whileHover={{ 
                  scale: 1.1, 
                  rotate: 5,
                  boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)"
                }}
                animate={{
                  y: [0, -10, 0],
                }}
                transition={{
                  y: {
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 2
                  }
                }}
              >
                <motion.span 
                  className="text-3xl"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ 
                    duration: 1.5, 
                    repeat: Infinity,
                    delay: 1
                  }}
                >
                  🍜
                </motion.span>
              </motion.div>
            </motion.div>
            
            <motion.div 
              className="space-y-4"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.6 }}
            >
              <motion.h1 
                className="text-4xl text-center"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.8, duration: 0.6 }}
              >
                Tokyo Izakaya
              </motion.h1>
              <motion.div 
                className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm inline-block"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.9, type: "spring", stiffness: 200 }}
                whileHover={{ scale: 1.05 }}
              >
                Beginner Level
              </motion.div>
              <motion.p 
                className="text-muted-foreground text-lg leading-relaxed"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 1.0, duration: 0.6 }}
              >
                Welcome to a cozy Japanese pub! Practice ordering delicious food, making friends, 
                and learning essential Japanese phrases in a warm, social setting. Perfect for beginners!
              </motion.p>
            </motion.div>
            
            <motion.div 
              className="bg-muted/50 rounded-lg p-4 space-y-3"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1.1, duration: 0.6 }}
            >
              <h3 className="text-sm">What you'll learn:</h3>
              <div className="flex flex-wrap gap-2 justify-center">
                {['Basic Greetings', 'Food Vocabulary', 'Casual Chat', 'Cultural Customs'].map((skill, index) => (
                  <motion.span 
                    key={skill}
                    className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ 
                      delay: 1.2 + index * 0.1,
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

            {/* Sample Phrases */}
            <motion.div 
              className="bg-orange-50 border border-orange-200 rounded-lg p-4 space-y-2"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1.5, duration: 0.6 }}
            >
              <h3 className="text-sm">Sample phrases you'll practice:</h3>
              <div className="space-y-1 text-sm">
                {[
                  { japanese: "Irasshaimase!", english: "Welcome!" },
                  { japanese: "Ramen kudasai", english: "Ramen please" },
                  { japanese: "Kanpai!", english: "Cheers!" },
                  { japanese: "Arigatou gozaimasu", english: "Thank you very much" }
                ].map((phrase, index) => (
                  <motion.p 
                    key={index}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 1.6 + index * 0.1 }}
                    whileHover={{ x: 5, scale: 1.02 }}
                  >
                    <span className="font-medium">{phrase.japanese}</span> - {phrase.english}
                  </motion.p>
                ))}
              </div>
            </motion.div>
            
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 2.0, duration: 0.6 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Button 
                onClick={onStart}
                size="lg"
                className="px-8 py-3 text-lg bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-700 hover:to-orange-700 transition-all duration-200"
              >
                <motion.span
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                  Enter Izakaya
                </motion.span>
              </Button>
            </motion.div>

            <motion.p 
              className="text-xs text-muted-foreground"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.2 }}
              whileHover={{ scale: 1.05 }}
            >
              🏮 Experience authentic Japanese hospitality and cuisine
            </motion.p>
          </div>
        </Card>
      </motion.div>
    </motion.div>
  );
}