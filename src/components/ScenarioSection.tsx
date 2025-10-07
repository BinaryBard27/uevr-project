import { useState } from 'react';
import { motion } from 'motion/react';
import { ScenarioSelector } from './ScenarioSelector';
import { IntroScreen } from './IntroScreen';
import { ConversationInterface } from './ConversationInterface';
import { FeedbackScreen } from './FeedbackScreen';
import { ProgressTracker } from './ProgressTracker';
import { TokyoIntroScreen } from './TokyoIntroScreen';
import { TokyoConversationInterface } from './TokyoConversationInterface';
import { TokyoFeedbackScreen } from './TokyoFeedbackScreen';
import { TokyoProgressTracker } from './TokyoProgressTracker';
import { MexicoIntroScreen } from './MexicoIntroScreen';
import { MexicoConversationInterface } from './MexicoConversationInterface';
import { MexicoFeedbackScreen } from './MexicoFeedbackScreen';
import { MexicoProgressTracker } from './MexicoProgressTracker';

type ScenarioScreen = 'selector' | 'intro' | 'conversation' | 'feedback' | 'progress';
type Scenario = 'london' | 'tokyo' | 'mexico';

interface Message {
  id: string;
  sender: 'user' | 'ai';
  content: string;
  timestamp: Date;
}

interface ScenarioSectionProps {
  onBackToHome: () => void;
}

export function ScenarioSection({ onBackToHome }: ScenarioSectionProps) {
  const [currentScreen, setCurrentScreen] = useState<ScenarioScreen>('selector');
  const [currentScenario, setCurrentScenario] = useState<Scenario>('london');
  const [conversationMessages, setConversationMessages] = useState<Message[]>([]);
  const [finalScore, setFinalScore] = useState(0);

  const handleSelectScenario = (scenario: Scenario) => {
    setCurrentScenario(scenario);
    setCurrentScreen('intro');
  };

  const handleStartScenario = () => {
    setCurrentScreen('conversation');
  };

  const handleCompleteConversation = (messages: Message[]) => {
    setConversationMessages(messages);
    setCurrentScreen('feedback');
  };

  const handleViewProgress = () => {
    // Calculate score based on conversation
    const userMessages = conversationMessages.filter(m => m.sender === 'user');
    const totalWords = userMessages.reduce((acc, msg) => acc + msg.content.split(' ').length, 0);
    const score = Math.min(85 + Math.floor(totalWords / 10), 95);
    setFinalScore(score);
    setCurrentScreen('progress');
  };

  const handleRetryScenario = () => {
    setConversationMessages([]);
    setCurrentScreen('conversation');
  };

  const handleBackToSelector = () => {
    setConversationMessages([]);
    setFinalScore(0);
    setCurrentScreen('selector');
  };

  const handleRestart = () => {
    setConversationMessages([]);
    setFinalScore(0);
    setCurrentScreen('intro');
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'selector':
        return <ScenarioSelector onSelectScenario={handleSelectScenario} />;
      
      case 'intro':
        if (currentScenario === 'tokyo') {
          return <TokyoIntroScreen onStart={handleStartScenario} onBack={handleBackToSelector} />;
        }
        if (currentScenario === 'mexico') {
          return <MexicoIntroScreen onStart={handleStartScenario} onBack={handleBackToSelector} />;
        }
        return <IntroScreen onStart={handleStartScenario} onBack={handleBackToSelector} />;
      
      case 'conversation':
        if (currentScenario === 'tokyo') {
          return <TokyoConversationInterface onComplete={handleCompleteConversation} />;
        }
        if (currentScenario === 'mexico') {
          return <MexicoConversationInterface onComplete={handleCompleteConversation} />;
        }
        return <ConversationInterface onComplete={handleCompleteConversation} />;
      
      case 'feedback':
        if (currentScenario === 'tokyo') {
          return (
            <TokyoFeedbackScreen 
              messages={conversationMessages}
              onRetry={handleRetryScenario}
              onNext={handleViewProgress}
            />
          );
        }
        if (currentScenario === 'mexico') {
          return (
            <MexicoFeedbackScreen 
              messages={conversationMessages}
              onRetry={handleRetryScenario}
              onNext={handleViewProgress}
            />
          );
        }
        return (
          <FeedbackScreen 
            messages={conversationMessages}
            onRetry={handleRetryScenario}
            onNext={handleViewProgress}
          />
        );
      
      case 'progress':
        if (currentScenario === 'tokyo') {
          return <TokyoProgressTracker score={finalScore} onRestart={handleRestart} onBack={handleBackToSelector} />;
        }
        if (currentScenario === 'mexico') {
          return <MexicoProgressTracker score={finalScore} onRestart={handleRestart} onBack={handleBackToSelector} />;
        }
        return <ProgressTracker score={finalScore} onRestart={handleRestart} onBack={handleBackToSelector} />;
      
      default:
        return <ScenarioSelector onSelectScenario={handleSelectScenario} />;
    }
  };

  return (
    <div className="pt-16">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="size-full"
      >
        {renderScreen()}
      </motion.div>
    </div>
  );
}