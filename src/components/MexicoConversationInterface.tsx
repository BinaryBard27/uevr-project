import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from "motion/react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Mic, MicOff, Volume2, Lightbulb, CheckCircle2, Users, Clock } from "lucide-react";

interface Message {
  id: string;
  sender: 'user' | 'ai';
  content: string;
  timestamp: Date;
  character?: 'rosa' | 'carlos';
  confidence?: number;
}

interface MexicoConversationInterfaceProps {
  onComplete: (messages: Message[]) => void;
}

export function MexicoConversationInterface({ onComplete }: MexicoConversationInterfaceProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isListening, setIsListening] = useState(false);
  const [currentPhase, setCurrentPhase] = useState<'greeting' | 'browsing' | 'bargaining' | 'purchase'>('greeting');
  const [completedObjectives, setCompletedObjectives] = useState<string[]>([]);
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [confidenceScore, setConfidenceScore] = useState(75);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const characters = {
    rosa: {
      name: "Rosa",
      role: "Fruit Vendor",
      avatar: "🍎",
      color: "from-green-400 to-blue-500"
    },
    carlos: {
      name: "Carlos", 
      role: "Artisan Vendor",
      avatar: "🎨",
      color: "from-purple-400 to-pink-500"
    }
  };

  const objectives = [
    { id: 'greet', text: 'Greet the vendors politely', completed: false },
    { id: 'ask_price', text: 'Ask about prices', completed: false },
    { id: 'bargain', text: 'Try to negotiate a price', completed: false },
    { id: 'purchase', text: 'Complete a purchase', completed: false }
  ];

  const hints = {
    greeting: "Try saying '¡Buenos días!' or '¡Hola, buenas tardes!'",
    browsing: "Ask '¿Cuánto cuesta esto?' (How much does this cost?)",
    bargaining: "Try '¿Me puede dar un descuento?' (Can you give me a discount?)",
    purchase: "Say '¡Perfecto, me lo llevo!' (Perfect, I'll take it!)"
  };

  const scenarioResponses = {
    greeting: [
      { character: 'rosa' as const, text: '¡Buenos días! ¡Bienvenido a mi puesto! Tengo las frutas más frescas del mercado. ¿En qué le puedo ayudar?' },
      { character: 'carlos' as const, text: '¡Hola! Pase, pase. Aquí tengo artesanías muy bonitas, hechas a mano. ¿Está buscando algo especial?' }
    ],
    browsing: [
      { character: 'rosa' as const, text: 'Estas manzanas están a 25 pesos el kilo, y los plátanos a 15 pesos. ¡Están muy dulces!' },
      { character: 'carlos' as const, text: 'Este sarape cuesta 300 pesos, pero para usted... 250 pesos. ¡Es de muy buena calidad!' }
    ],
    bargaining: [
      { character: 'rosa' as const, text: '¡Ay, no! 25 pesos es muy buen precio ya. ¿Qué tal 23 pesos? ¡Es mi precio final!' },
      { character: 'carlos' as const, text: 'Mmm... está bien. 200 pesos, pero porque me cae bien. ¡Es mi última oferta!' }
    ],
    purchase: [
      { character: 'rosa' as const, text: '¡Perfecto! Son 23 pesos. ¿Quiere una bolsita? ¡Muchas gracias por su compra!' },
      { character: 'carlos' as const, text: '¡Excelente! 200 pesos. Aquí tiene su sarape. ¡Que lo disfrute mucho!' }
    ]
  };

  useEffect(() => {
    // Initial greeting
    const initialMessage: Message = {
      id: '1',
      sender: 'ai',
      content: '¡Bienvenido al Mercado de la Ciudad! You find yourself in a bustling traditional market. Rosa is selling beautiful fresh fruits, and Carlos has colorful handmade crafts. Start by greeting them!',
      timestamp: new Date(),
      character: 'rosa'
    };
    setMessages([initialMessage]);

    // Timer
    const timer = setInterval(() => {
      setTimeElapsed(prev => prev + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleStartListening = () => {
    setIsListening(true);
    // Simulate voice recognition
    setTimeout(() => {
      setIsListening(false);
      simulateUserResponse();
    }, 2000);
  };

  const simulateUserResponse = () => {
    const responses = {
      greeting: ['¡Hola, buenos días!', '¡Buenas tardes! ¿Cómo está?'],
      browsing: ['¿Cuánto cuestan las manzanas?', '¿Qué precio tiene este sarape?'],
      bargaining: ['¿Me puede dar un mejor precio?', '¿No hay descuento?'],
      purchase: ['¡Perfecto, me lo llevo!', '¡Está bien, lo compro!']
    };

    const userText = responses[currentPhase][Math.floor(Math.random() * responses[currentPhase].length)];
    const confidence = Math.floor(Math.random() * 30) + 70;
    
    const userMessage: Message = {
      id: Date.now().toString(),
      sender: 'user',
      content: userText,
      timestamp: new Date(),
      confidence
    };

    setMessages(prev => [...prev, userMessage]);
    setConfidenceScore(confidence);

    // Mark objective as completed
    const objectiveMap = {
      greeting: 'greet',
      browsing: 'ask_price', 
      bargaining: 'bargain',
      purchase: 'purchase'
    };
    
    const objective = objectiveMap[currentPhase];
    if (!completedObjectives.includes(objective)) {
      setCompletedObjectives(prev => [...prev, objective]);
    }

    // AI Response
    setTimeout(() => {
      const aiResponses = scenarioResponses[currentPhase];
      const randomResponse = aiResponses[Math.floor(Math.random() * aiResponses.length)];
      
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        content: randomResponse.text,
        timestamp: new Date(),
        character: randomResponse.character
      };

      setMessages(prev => [...prev, aiMessage]);

      // Progress to next phase
      const phases = ['greeting', 'browsing', 'bargaining', 'purchase'];
      const currentIndex = phases.indexOf(currentPhase);
      if (currentIndex < phases.length - 1) {
        setTimeout(() => {
          setCurrentPhase(phases[currentIndex + 1] as any);
        }, 1000);
      } else {
        // Complete conversation after purchase
        setTimeout(() => {
          handleComplete();
        }, 2000);
      }
    }, 1500);
  };

  const handleComplete = () => {
    onComplete(messages);
  };

  const showHintText = () => {
    setShowHint(true);
    setTimeout(() => setShowHint(false), 3000);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getCharacterInfo = (character?: 'rosa' | 'carlos') => {
    if (!character) return null;
    return characters[character];
  };

  return (
    <motion.div 
      className="min-h-screen bg-gradient-to-br from-orange-50 via-red-50 to-yellow-50"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      {/* Header */}
      <motion.div 
        className="bg-white/80 backdrop-blur-sm border-b p-4"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <motion.div 
              className="w-12 h-12 rounded-full bg-gradient-to-br from-red-500 to-orange-600 flex items-center justify-center"
              whileHover={{ scale: 1.1, rotate: 10 }}
            >
              <span className="text-xl">🏪</span>
            </motion.div>
            <div>
              <h1 className="text-xl font-semibold">Mexico City Market</h1>
              <p className="text-sm text-muted-foreground">Practice your Spanish bargaining skills</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <motion.div 
              className="flex items-center gap-2 text-sm text-muted-foreground"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.4 }}
            >
              <Clock className="w-4 h-4" />
              {formatTime(timeElapsed)}
            </motion.div>
            
            <motion.div 
              className="flex items-center gap-2"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.5 }}
            >
              <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center">
                <span className="text-xs font-medium text-orange-800">{confidenceScore}%</span>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      <div className="max-w-4xl mx-auto p-4 grid grid-cols-1 lg:grid-cols-4 gap-6 h-[calc(100vh-120px)]">
        {/* Objectives Sidebar */}
        <motion.div 
          className="lg:col-span-1"
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="p-4 h-fit sticky top-4">
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" />
              Objectives
            </h3>
            <div className="space-y-3">
              {objectives.map((objective, index) => (
                <motion.div 
                  key={objective.id}
                  className={`flex items-center gap-2 p-2 rounded-lg transition-colors ${
                    completedObjectives.includes(objective.id) 
                      ? 'bg-green-50 text-green-800' 
                      : 'bg-gray-50 text-gray-600'
                  }`}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                >
                  <div className={`w-3 h-3 rounded-full ${
                    completedObjectives.includes(objective.id) ? 'bg-green-500' : 'bg-gray-300'
                  }`} />
                  <span className="text-sm">{objective.text}</span>
                </motion.div>
              ))}
            </div>

            {/* Current Characters */}
            <div className="mt-6 space-y-3">
              <h4 className="font-medium text-sm text-muted-foreground">Speaking with:</h4>
              {Object.entries(characters).map(([key, character]) => (
                <motion.div 
                  key={key}
                  className="flex items-center gap-2 p-2 bg-orange-50 rounded-lg"
                  whileHover={{ scale: 1.02 }}
                >
                  <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${character.color} flex items-center justify-center text-sm`}>
                    {character.avatar}
                  </div>
                  <div>
                    <p className="text-sm font-medium">{character.name}</p>
                    <p className="text-xs text-muted-foreground">{character.role}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* Chat Interface */}
        <motion.div 
          className="lg:col-span-3 flex flex-col"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          {/* Messages */}
          <Card className="flex-1 p-4 mb-4 overflow-hidden">
            <div className="h-full overflow-y-auto space-y-4">
              <AnimatePresence>
                {messages.map((message) => (
                  <motion.div
                    key={message.id}
                    initial={{ y: 20, opacity: 0, scale: 0.95 }}
                    animate={{ y: 0, opacity: 1, scale: 1 }}
                    exit={{ y: -20, opacity: 0, scale: 0.95 }}
                    transition={{ type: "spring", stiffness: 200, damping: 20 }}
                    className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`max-w-md ${message.sender === 'user' ? 'order-2' : 'order-1'}`}>
                      {message.sender === 'ai' && message.character && (
                        <div className="flex items-center gap-2 mb-2">
                          <div className={`w-6 h-6 rounded-full bg-gradient-to-br ${getCharacterInfo(message.character)?.color} flex items-center justify-center text-xs`}>
                            {getCharacterInfo(message.character)?.avatar}
                          </div>
                          <span className="text-xs text-muted-foreground">
                            {getCharacterInfo(message.character)?.name}
                          </span>
                        </div>
                      )}
                      
                      <motion.div
                        className={`p-3 rounded-2xl ${
                          message.sender === 'user'
                            ? 'bg-orange-500 text-white'
                            : 'bg-white border shadow-sm'
                        }`}
                        whileHover={{ scale: 1.02 }}
                      >
                        <p className="text-sm leading-relaxed">{message.content}</p>
                        {message.confidence && (
                          <div className="mt-2 text-xs opacity-75">
                            Confidence: {message.confidence}%
                          </div>
                        )}
                      </motion.div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
              <div ref={messagesEndRef} />
            </div>
          </Card>

          {/* Controls */}
          <motion.div 
            className="flex items-center gap-4"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <motion.div 
              className="flex-1 flex items-center justify-center"
              whileHover={{ scale: 1.02 }}
            >
              <Button
                onClick={handleStartListening}
                disabled={isListening}
                size="lg"
                className={`w-20 h-20 rounded-full ${
                  isListening 
                    ? 'bg-red-500 hover:bg-red-600 animate-pulse' 
                    : 'bg-orange-500 hover:bg-orange-600'
                } text-white shadow-lg hover:shadow-xl transition-all duration-300`}
              >
                {isListening ? (
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 1, repeat: Infinity }}
                  >
                    <MicOff className="w-8 h-8" />
                  </motion.div>
                ) : (
                  <Mic className="w-8 h-8" />
                )}
              </Button>
            </motion.div>

            <motion.div 
              className="flex gap-2"
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.7 }}
            >
              <Button
                variant="outline"
                size="sm"
                onClick={showHintText}
                className="flex items-center gap-2"
              >
                <Lightbulb className="w-4 h-4" />
                Hint
              </Button>
              
              <Button
                variant="outline"
                size="sm"
                className="flex items-center gap-2"
              >
                <Volume2 className="w-4 h-4" />
                Repeat
              </Button>
            </motion.div>
          </motion.div>

          {/* Hint Display */}
          <AnimatePresence>
            {showHint && (
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -20, opacity: 0 }}
                className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg"
              >
                <p className="text-sm text-yellow-800">
                  💡 {hints[currentPhase]}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </motion.div>
  );
}