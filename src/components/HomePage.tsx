import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Button } from './ui/button';
import { Globe, Play, BookOpen, Target } from 'lucide-react';

interface HomePageProps {
  onStartJourney: () => void;
}

export function HomePage({ onStartJourney }: HomePageProps) {
  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1628130418598-1a49759201f4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYW5ndWFnZSUyMGxlYXJuaW5nJTIwam91cm5leSUyMGJvb2tzJTIwZ2xvYmFsfGVufDF8fHx8MTc1OTg2MTY1N3ww&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Language learning journey"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl"
        >
          {/* VR Language Lab Logo/Title */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-8"
          >
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-[#6B5BFF] to-[#9D8DF1] rounded-xl flex items-center justify-center">
                <Globe className="w-6 h-6 text-white" />
              </div>
              <span className="text-3xl font-bold text-white">VR Language Lab</span>
            </div>
            <div className="w-20 h-1 bg-gradient-to-r from-[#6B5BFF] to-[#FFD700] mx-auto rounded-full" />
          </motion.div>

          {/* Welcome Message */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-5xl md:text-6xl lg:text-7xl text-white mb-6 leading-tight"
          >
            Welcome to Your
            <br />
            <span className="bg-gradient-to-r from-[#6B5BFF] to-[#FFD700] bg-clip-text text-transparent">
              Language Journey
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="text-xl md:text-2xl text-gray-200 mb-12 max-w-3xl mx-auto leading-relaxed"
          >
            Immerse yourself in real-world conversations and master languages through 
            interactive scenarios designed to boost your confidence and fluency.
          </motion.p>

          {/* Start Journey Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <Button
              onClick={onStartJourney}
              className="bg-gradient-to-r from-[#6B5BFF] to-[#9D8DF1] hover:from-[#5A4AE8] hover:to-[#8B7CE8] text-white px-8 py-6 text-xl rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 group"
            >
              <Play className="w-6 h-6 mr-3 group-hover:translate-x-1 transition-transform duration-300" />
              Start Your Journey
            </Button>
          </motion.div>

          {/* Feature Highlights */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.0 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 max-w-4xl mx-auto"
          >
            <div className="flex flex-col items-center p-6 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20">
              <div className="w-12 h-12 bg-[#6B5BFF] rounded-lg flex items-center justify-center mb-4">
                <Globe className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg text-white mb-2">Real Scenarios</h3>
              <p className="text-gray-300 text-center text-sm">
                Practice in authentic cultural contexts from around the world
              </p>
            </div>

            <div className="flex flex-col items-center p-6 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20">
              <div className="w-12 h-12 bg-[#FFD700] rounded-lg flex items-center justify-center mb-4">
                <BookOpen className="w-6 h-6 text-black" />
              </div>
              <h3 className="text-lg text-white mb-2">AI Feedback</h3>
              <p className="text-gray-300 text-center text-sm">
                Get instant feedback on grammar, fluency, and cultural nuances
              </p>
            </div>

            <div className="flex flex-col items-center p-6 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20">
              <div className="w-12 h-12 bg-gradient-to-r from-[#6B5BFF] to-[#FFD700] rounded-lg flex items-center justify-center mb-4">
                <Target className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg text-white mb-2">Track Progress</h3>
              <p className="text-gray-300 text-center text-sm">
                Earn XP, unlock achievements, and see your improvement over time
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}