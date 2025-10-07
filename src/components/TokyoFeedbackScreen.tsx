import { Button } from "./ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "./ui/card";
import { Progress } from "./ui/progress";
import { Badge } from "./ui/badge";
import { CheckCircle, AlertCircle, BookOpen, RotateCcw, ArrowRight, Heart } from "lucide-react";

interface Message {
  id: string;
  sender: 'user' | 'ai';
  content: string;
  timestamp: Date;
  emotion?: string;
}

interface TokyoFeedbackScreenProps {
  messages: Message[];
  onRetry: () => void;
  onNext: () => void;
}

interface FeedbackData {
  friendlinessScore: number;
  vocabularyUsed: string[];
  culturalNotes: string[];
  strengths: string[];
  improvements: string[];
}

export function TokyoFeedbackScreen({ messages, onRetry, onNext }: TokyoFeedbackScreenProps) {
  // Analyze conversation for Japanese learning feedback
  const userMessages = messages.filter(m => m.sender === 'user');
  const totalWords = userMessages.reduce((acc, msg) => acc + msg.content.split(' ').length, 0);
  
  // Check for Japanese vocabulary usage
  const japaneseWords = ['arigatou', 'konbanwa', 'kanpai', 'ramen', 'sake', 'sushi', 'kudasai', 'gozaimasu'];
  const usedJapanese = japaneseWords.filter(word => 
    userMessages.some(msg => msg.content.toLowerCase().includes(word))
  );
  
  const feedback: FeedbackData = {
    friendlinessScore: Math.min(80 + (usedJapanese.length * 5) + Math.floor(totalWords / 8), 95),
    vocabularyUsed: usedJapanese.length > 0 ? usedJapanese : ['hello', 'please', 'thank you', 'beer'],
    culturalNotes: [
      "In izakaya, it's polite to say 'Kanpai!' before drinking",
      "Japanese people appreciate when foreigners try to speak Japanese",
      "It's customary to pour drinks for others at the table",
      "Saying 'Gochisousama' after eating shows appreciation"
    ],
    strengths: [
      "Friendly and polite conversation style",
      "Good engagement with cultural customs",
      "Appropriate level of casualness for izakaya setting"
    ],
    improvements: [
      "Try using more basic Japanese greetings",
      "Practice food-related vocabulary",
      "Learn common dining expressions"
    ]
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return "text-green-600";
    if (score >= 75) return "text-yellow-600";
    return "text-red-600";
  };

  const getScoreText = (score: number) => {
    if (score >= 90) return "Amazing Friend!";
    if (score >= 75) return "Great Company";
    return "Keep Practicing";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-50 p-4">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="text-4xl mb-2">🍜</div>
          <h1 className="text-3xl">Otsukare sama!</h1>
          <p className="text-muted-foreground">Great job at the izakaya! Here's your conversation analysis</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Score Card */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Heart className="w-5 h-5 text-red-600" />
                Friendliness Score
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="text-center space-y-4">
                <div className={`text-6xl ${getScoreColor(feedback.friendlinessScore)}`}>
                  {feedback.friendlinessScore}%
                </div>
                <div className="space-y-2">
                  <Progress value={feedback.friendlinessScore} className="h-3" />
                  <p className="text-lg">{getScoreText(feedback.friendlinessScore)}</p>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4 text-center">
                <div className="space-y-1">
                  <p className="text-2xl">{userMessages.length}</p>
                  <p className="text-sm text-muted-foreground">Interactions</p>
                </div>
                <div className="space-y-1">
                  <p className="text-2xl">{usedJapanese.length}</p>
                  <p className="text-sm text-muted-foreground">Japanese Words</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Vocabulary Used */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-blue-600" />
                Vocabulary Practice
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <p className="text-sm text-muted-foreground">Words you used successfully:</p>
                <div className="flex flex-wrap gap-2">
                  {feedback.vocabularyUsed.map((word, index) => (
                    <Badge key={index} variant="secondary" className="bg-blue-100 text-blue-800">
                      {word}
                    </Badge>
                  ))}
                </div>
                {usedJapanese.length > 0 && (
                  <div className="bg-green-50 border border-green-200 rounded-lg p-3 mt-3">
                    <p className="text-sm text-green-800">
                      🎉 Great job using Japanese words! Native speakers love when visitors try their language.
                    </p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Strengths */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                What You Did Well
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {feedback.strengths.map((strength, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 shrink-0" />
                    <span className="text-sm">{strength}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Cultural Notes */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="text-lg">🏮</span>
                Japanese Culture Tips
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {feedback.culturalNotes.map((note, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 text-orange-600 mt-0.5 shrink-0" />
                    <span className="text-sm">{note}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Next Steps */}
        <Card>
          <CardHeader>
            <CardTitle>Ready for More Practice?</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {feedback.improvements.map((improvement, index) => (
                <div key={index} className="bg-orange-50 border border-orange-200 rounded-lg p-4 text-center">
                  <BookOpen className="w-6 h-6 text-orange-600 mx-auto mb-2" />
                  <p className="text-sm">{improvement}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Japanese Phrases Reference */}
        <Card className="bg-gradient-to-r from-red-50 to-orange-50 border-red-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <span className="text-lg">🗾</span>
              Useful Izakaya Phrases
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div className="space-y-2">
                <p><span className="font-medium">Irasshaimase</span> - Welcome (staff greeting)</p>
                <p><span className="font-medium">Sumimasen</span> - Excuse me / Sorry</p>
                <p><span className="font-medium">Kanpai</span> - Cheers!</p>
              </div>
              <div className="space-y-2">
                <p><span className="font-medium">Oishii desu</span> - It's delicious</p>
                <p><span className="font-medium">Gochisousama</span> - Thank you for the meal</p>
                <p><span className="font-medium">Mata kite kudasai</span> - Please come again</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button variant="outline" onClick={onRetry} className="flex items-center gap-2">
            <RotateCcw className="w-4 h-4" />
            Visit Another Izakaya
          </Button>
          <Button onClick={onNext} className="flex items-center gap-2 bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-700 hover:to-orange-700">
            View Progress
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}