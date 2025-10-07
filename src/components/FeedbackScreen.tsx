import { Button } from "./ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "./ui/card";
import { Progress } from "./ui/progress";
import { Badge } from "./ui/badge";
import { CheckCircle, AlertCircle, BookOpen, RotateCcw, ArrowRight } from "lucide-react";

interface Message {
  id: string;
  sender: 'user' | 'ai';
  content: string;
  timestamp: Date;
}

interface FeedbackScreenProps {
  messages: Message[];
  onRetry: () => void;
  onNext: () => void;
}

interface FeedbackData {
  fluencyScore: number;
  grammarTips: string[];
  culturalNotes: string[];
  strengths: string[];
  improvements: string[];
}

export function FeedbackScreen({ messages, onRetry, onNext }: FeedbackScreenProps) {
  // Mock feedback analysis based on conversation
  const userMessages = messages.filter(m => m.sender === 'user');
  const totalWords = userMessages.reduce((acc, msg) => acc + msg.content.split(' ').length, 0);
  
  const feedback: FeedbackData = {
    fluencyScore: Math.min(85 + Math.floor(totalWords / 10), 95),
    grammarTips: [
      "Use 'I have worked' instead of 'I worked' for recent experiences",
      "Consider using 'Furthermore' instead of 'Also' for formal transitions",
      "Remember to use 'would be delighted' rather than 'would like' in formal contexts"
    ],
    culturalNotes: [
      "In UK interviews, punctuality and modesty are highly valued",
      "British interviewers appreciate specific examples with measurable outcomes",
      "It's common to ask thoughtful questions about company culture at the end"
    ],
    strengths: [
      "Professional tone throughout the conversation",
      "Good use of specific examples",
      "Appropriate level of formality maintained"
    ],
    improvements: [
      "Try to be more concise in your responses",
      "Include more quantifiable achievements",
      "Practice common British interview phrases"
    ]
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return "text-green-600";
    if (score >= 75) return "text-yellow-600";
    return "text-red-600";
  };

  const getScoreText = (score: number) => {
    if (score >= 90) return "Excellent";
    if (score >= 75) return "Good";
    return "Needs Practice";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-4">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-3xl">Interview Complete!</h1>
          <p className="text-muted-foreground">Here's your performance analysis</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Score Card */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                Overall Performance
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="text-center space-y-4">
                <div className={`text-6xl ${getScoreColor(feedback.fluencyScore)}`}>
                  {feedback.fluencyScore}%
                </div>
                <div className="space-y-2">
                  <Progress value={feedback.fluencyScore} className="h-3" />
                  <p className="text-lg">{getScoreText(feedback.fluencyScore)} Performance</p>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4 text-center">
                <div className="space-y-1">
                  <p className="text-2xl">{userMessages.length}</p>
                  <p className="text-sm text-muted-foreground">Responses</p>
                </div>
                <div className="space-y-1">
                  <p className="text-2xl">{totalWords}</p>
                  <p className="text-sm text-muted-foreground">Words Spoken</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Strengths */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                Strengths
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

          {/* Grammar Tips */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-blue-600" />
                Grammar Tips
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {feedback.grammarTips.map((tip, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 text-blue-600 mt-0.5 shrink-0" />
                    <span className="text-sm">{tip}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Cultural Notes */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-purple-600" />
                UK Business Culture
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {feedback.culturalNotes.map((note, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 text-purple-600 mt-0.5 shrink-0" />
                    <span className="text-sm">{note}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Areas for Improvement */}
        <Card>
          <CardHeader>
            <CardTitle>Areas for Improvement</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {feedback.improvements.map((improvement, index) => (
                <div key={index} className="bg-muted/50 rounded-lg p-4 text-center">
                  <AlertCircle className="w-6 h-6 text-orange-600 mx-auto mb-2" />
                  <p className="text-sm">{improvement}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button variant="outline" onClick={onRetry} className="flex items-center gap-2">
            <RotateCcw className="w-4 h-4" />
            Practice Again
          </Button>
          <Button onClick={onNext} className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
            Next Scenario
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}