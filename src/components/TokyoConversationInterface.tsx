import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Card } from "./ui/card";
import { ScrollArea } from "./ui/scroll-area";
import { Avatar, AvatarImage, AvatarFallback } from "./ui/avatar";
import { Send, Mic, Volume2, Heart } from "lucide-react";

interface Message {
  id: string;
  sender: 'user' | 'ai';
  content: string;
  timestamp: Date;
  emotion?: string;
}

interface TokyoConversationInterfaceProps {
  onComplete: (messages: Message[]) => void;
}

const izakayaConversation = [
  "Irasshaimase! Welcome to our izakaya! Please, sit anywhere you like. What can I get you tonight?",
  "Ah, excellent choice! Our ramen is very popular. Would you like it with chashu pork or just vegetables?",
  "Perfect! And would you like something to drink? Beer? Sake? We have very good sake here.",
  "Wonderful! *brings your order* Here you go - kampai! *raises glass* Do you come to izakaya often?",
  "That's great! Japanese food culture is very interesting, isn't it? What's your favorite Japanese dish?",
  "Arigatou gozaimasu for visiting us tonight! Please come back anytime. Mata kite kudasai!"
];

const responses = [
  ["Hello! This looks like a great place.", "Good evening! I'd like to try some ramen please.", "Konbanwa! Could I have some food?"],
  ["With chashu pork, please!", "Just vegetables is fine, thank you.", "Chashu pork sounds delicious!"],
  ["I'll have a beer, please.", "Could I try some sake?", "Water is fine for me, arigatou."],
  ["Kanpai! *raises glass* This is my first time here.", "Cheers! Not often, but I love Japanese food.", "Kanpai! This place has great atmosphere."],
  ["I love sushi! It's so fresh.", "Ramen is definitely my favorite.", "I'm still exploring Japanese cuisine."],
  ["Arigatou gozaimasu! I had a wonderful time.", "Thank you! I'll definitely come back.", "This was amazing, arigatou!"]
];

export function TokyoConversationInterface({ onComplete }: TokyoConversationInterfaceProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      sender: 'ai',
      content: izakayaConversation[0],
      timestamp: new Date(),
      emotion: 'friendly'
    }
  ]);
  const [currentInput, setCurrentInput] = useState('');
  const [conversationIndex, setConversationIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(true);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  const addMessage = (content: string, sender: 'user' | 'ai', emotion?: string) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      sender,
      content,
      timestamp: new Date(),
      emotion
    };
    setMessages(prev => [...prev, newMessage]);
  };

  const handleSendMessage = (messageContent?: string) => {
    const content = messageContent || currentInput;
    if (!content.trim()) return;
    
    addMessage(content, 'user');
    setCurrentInput('');
    setShowSuggestions(false);
    
    // Simulate AI thinking
    setIsTyping(true);
    
    setTimeout(() => {
      setIsTyping(false);
      const nextIndex = conversationIndex + 1;
      
      if (nextIndex < izakayaConversation.length) {
        const nextEmotion = nextIndex === 3 ? 'excited' : nextIndex === 5 ? 'grateful' : 'friendly';
        addMessage(izakayaConversation[nextIndex], 'ai', nextEmotion);
        setConversationIndex(nextIndex);
        setShowSuggestions(true);
      } else {
        setTimeout(() => onComplete(messages), 2000);
      }
    }, 1500);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    handleSendMessage(suggestion);
  };

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const getEmojiForEmotion = (emotion?: string) => {
    switch (emotion) {
      case 'excited': return '🍻';
      case 'grateful': return '🙏';
      case 'friendly': return '😊';
      default: return '🍜';
    }
  };

  return (
    <motion.div 
      className="min-h-screen bg-gradient-to-br from-red-50 to-orange-50 p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div 
          className="bg-white rounded-t-lg p-4 border-b flex items-center gap-4 shadow-sm"
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.4, type: "spring", stiffness: 200 }}
          >
            <Avatar className="w-12 h-12">
              <AvatarFallback className="bg-gradient-to-br from-red-500 to-orange-600 text-white">
                🍜
              </AvatarFallback>
            </Avatar>
          </motion.div>
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            <h2>Hiroshi-san</h2>
            <p className="text-sm text-muted-foreground">Friendly Bartender • Tokyo Izakaya</p>
          </motion.div>
          <div className="ml-auto flex gap-2">
            <motion.div
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <Button variant="ghost" size="sm">
                <Volume2 className="w-4 h-4" />
              </Button>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity, delay: 3 }}
            >
              <Button variant="ghost" size="sm">
                <Heart className="w-4 h-4" />
              </Button>
            </motion.div>
          </div>
        </motion.div>

        {/* Chat Area */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <Card className="rounded-none bg-white min-h-[500px] max-h-[500px] flex flex-col">
            <ScrollArea className="flex-1 p-4" ref={scrollAreaRef}>
              <div className="space-y-4">
                <AnimatePresence>
                  {messages.map((message, index) => (
                    <motion.div
                      key={message.id}
                      className={`flex gap-3 ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                      initial={{ 
                        y: 20, 
                        opacity: 0,
                        scale: 0.8
                      }}
                      animate={{ 
                        y: 0, 
                        opacity: 1,
                        scale: 1
                      }}
                      transition={{ 
                        type: "spring", 
                        stiffness: 500, 
                        damping: 30,
                        delay: index * 0.1
                      }}
                    >
                      {message.sender === 'ai' && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: 0.2 + index * 0.1 }}
                        >
                          <Avatar className="w-8 h-8">
                            <AvatarFallback className="bg-gradient-to-br from-red-500 to-orange-600 text-white text-xs">
                              {getEmojiForEmotion(message.emotion)}
                            </AvatarFallback>
                          </Avatar>
                        </motion.div>
                      )}
                      <motion.div
                        className={`max-w-[70%] rounded-2xl px-4 py-3 ${
                          message.sender === 'user'
                            ? 'bg-gradient-to-r from-red-600 to-orange-600 text-white'
                            : 'bg-orange-50 border border-orange-200'
                        }`}
                        whileHover={{ scale: 1.02 }}
                        transition={{ type: "spring", stiffness: 400, damping: 17 }}
                      >
                        <p className="text-sm leading-relaxed">{message.content}</p>
                        <p className={`text-xs mt-1 ${message.sender === 'user' ? 'text-red-100' : 'text-muted-foreground'}`}>
                          {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </p>
                      </motion.div>
                      {message.sender === 'user' && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: 0.2 + index * 0.1 }}
                        >
                          <Avatar className="w-8 h-8">
                            <AvatarFallback className="bg-gradient-to-br from-blue-500 to-green-600 text-white text-xs">
                              You
                            </AvatarFallback>
                          </Avatar>
                        </motion.div>
                      )}
                    </motion.div>
                  ))}
                </AnimatePresence>
                
                {isTyping && (
                  <motion.div 
                    className="flex gap-3 justify-start"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                  >
                    <Avatar className="w-8 h-8">
                      <AvatarFallback className="bg-gradient-to-br from-red-500 to-orange-600 text-white text-xs">
                        🍜
                      </AvatarFallback>
                    </Avatar>
                    <motion.div className="bg-orange-50 border border-orange-200 rounded-2xl px-4 py-3">
                      <div className="flex gap-1">
                        <motion.div
                          className="w-2 h-2 bg-orange-400 rounded-full"
                          animate={{ y: [0, -4, 0] }}
                          transition={{ duration: 0.6, repeat: Infinity, delay: 0 }}
                        />
                        <motion.div
                          className="w-2 h-2 bg-orange-400 rounded-full"
                          animate={{ y: [0, -4, 0] }}
                          transition={{ duration: 0.6, repeat: Infinity, delay: 0.1 }}
                        />
                        <motion.div
                          className="w-2 h-2 bg-orange-400 rounded-full"
                          animate={{ y: [0, -4, 0] }}
                          transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }}
                        />
                      </div>
                    </motion.div>
                  </motion.div>
                )}
              </div>
            </ScrollArea>
          </Card>
        </motion.div>

        {/* Suggestions */}
        {showSuggestions && conversationIndex < responses.length && !isTyping && (
          <motion.div 
            className="bg-orange-50 border-x border-orange-200 p-3"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <motion.p 
              className="text-xs text-orange-700 mb-2"
              initial={{ y: -10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
            >
              💡 Suggested responses:
            </motion.p>
            <div className="flex flex-wrap gap-2">
              {responses[conversationIndex].map((suggestion, index) => (
                <motion.div
                  key={index}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.2 + index * 0.1, type: "spring" }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleSuggestionClick(suggestion)}
                    className="text-xs border-orange-300 hover:bg-orange-100"
                  >
                    {suggestion}
                  </Button>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Input Area */}
        <motion.div 
          className="bg-white rounded-b-lg p-4 border-t shadow-sm"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <div className="flex gap-2">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button variant="ghost" size="sm" className="shrink-0 text-red-600">
                <Mic className="w-4 h-4" />
              </Button>
            </motion.div>
            <motion.div 
              className="flex-1"
              whileFocus={{ scale: 1.01 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              <Input
                value={currentInput}
                onChange={(e) => setCurrentInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your response or use suggestions above..."
                className="flex-1"
                disabled={isTyping}
              />
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button 
                onClick={() => handleSendMessage()}
                disabled={!currentInput.trim() || isTyping}
                className="shrink-0 bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-700 hover:to-orange-700"
              >
                <Send className="w-4 h-4" />
              </Button>
            </motion.div>
          </div>
          <motion.div 
            className="flex justify-between items-center mt-2 text-xs text-muted-foreground"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <span>Conversation {conversationIndex + 1} of {izakayaConversation.length}</span>
            <motion.span
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity, delay: 1 }}
            >
              🍜 Enjoy your meal!
            </motion.span>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
}