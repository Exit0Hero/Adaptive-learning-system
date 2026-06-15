'use client';

import { useState, useMemo } from 'react';
import { Navbar } from '@/components/navbar';
import { QuestionCard } from '@/components/question-card';
import { DiagnosisPanel } from '@/components/diagnosis-panel';
import { AIChatPanel } from '@/components/ai-chat-panel';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { questions, concepts, diagnoseError } from '@/lib/data';
import { CheckCircle2, XCircle, RotateCcw, Trophy } from 'lucide-react';
import Link from 'next/link';

export default function PracticePage() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<{ questionId: string; correct: boolean }[]>([]);
  const [showDiagnosis, setShowDiagnosis] = useState(false);
  const [lastIncorrect, setLastIncorrect] = useState(false);

  const currentQuestion = questions[currentIndex];
  const progress = ((currentIndex) / questions.length) * 100;
  const isComplete = currentIndex >= questions.length;

  const stats = useMemo(() => {
    const correct = answers.filter((a) => a.correct).length;
    const incorrect = answers.filter((a) => !a.correct).length;
    const accuracy = answers.length > 0 ? Math.round((correct / answers.length) * 100) : 0;
    return { correct, incorrect, accuracy };
  }, [answers]);

  const handleAnswer = (isCorrect: boolean) => {
    setAnswers((prev) => [...prev, { questionId: currentQuestion.id, correct: isCorrect }]);
    setLastIncorrect(!isCorrect);
    if (!isCorrect) {
      setShowDiagnosis(true);
    }
  };

  const handleNext = () => {
    setCurrentIndex((prev) => prev + 1);
    setShowDiagnosis(false);
    setLastIncorrect(false);
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setAnswers([]);
    setShowDiagnosis(false);
    setLastIncorrect(false);
  };

  const diagnosis = showDiagnosis ? diagnoseError(currentQuestion?.id) : null;

  // Get the current concept for context
  const currentConcept = currentQuestion?.conceptIds[0] 
    ? concepts.find((c) => c.id === currentQuestion.conceptIds[0]) 
    : null;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="mx-auto max-w-[1400px] px-4 py-8 lg:px-8">
        {/* Header */}
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-foreground">
              Practice Session
            </h1>
            <p className="text-muted-foreground">
              Physics - Force & Laws of Motion
            </p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-[#22C55E]" />
              <span className="font-medium text-foreground">{stats.correct}</span>
            </div>
            <div className="flex items-center gap-2">
              <XCircle className="h-5 w-5 text-[#EF4444]" />
              <span className="font-medium text-foreground">{stats.incorrect}</span>
            </div>
            <Badge variant="outline" className="text-sm">
              {stats.accuracy}% Accuracy
            </Badge>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between text-sm text-muted-foreground mb-2">
            <span>Progress</span>
            <span>{Math.min(currentIndex + 1, questions.length)} of {questions.length}</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {/* Main Content */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Question Area */}
          <div className="lg:col-span-2 space-y-6">
            {!isComplete ? (
              <>
                <QuestionCard
                  question={currentQuestion}
                  questionNumber={currentIndex + 1}
                  totalQuestions={questions.length}
                  onAnswer={handleAnswer}
                  onNext={handleNext}
                />

                {/* Diagnosis Panel */}
                {diagnosis && (
                  <DiagnosisPanel
                    missingConcept={diagnosis.missingConcept}
                    dependencyChain={diagnosis.chain}
                    suggestion={diagnosis.suggestion}
                  />
                )}
              </>
            ) : (
              /* Completion Screen */
              <Card className="overflow-hidden">
                <CardHeader className="border-b border-border bg-gradient-to-r from-primary/5 via-[#22C55E]/5 to-[#38BDF8]/5">
                  <div className="flex flex-col items-center gap-4 py-6 text-center">
                    <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#22C55E]/10">
                      <Trophy className="h-10 w-10 text-[#22C55E]" />
                    </div>
                    <div>
                      <CardTitle className="text-2xl">Practice Complete!</CardTitle>
                      <p className="text-muted-foreground mt-1">
                        Great job finishing this session
                      </p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="grid gap-4 sm:grid-cols-3 mb-8">
                    <div className="text-center p-4 rounded-lg bg-muted/50">
                      <p className="text-3xl font-bold text-[#22C55E]">{stats.correct}</p>
                      <p className="text-sm text-muted-foreground">Correct</p>
                    </div>
                    <div className="text-center p-4 rounded-lg bg-muted/50">
                      <p className="text-3xl font-bold text-[#EF4444]">{stats.incorrect}</p>
                      <p className="text-sm text-muted-foreground">Incorrect</p>
                    </div>
                    <div className="text-center p-4 rounded-lg bg-muted/50">
                      <p className="text-3xl font-bold text-primary">{stats.accuracy}%</p>
                      <p className="text-sm text-muted-foreground">Accuracy</p>
                    </div>
                  </div>

                  <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
                    <Button onClick={handleRestart} variant="outline" className="gap-2">
                      <RotateCcw className="h-4 w-4" />
                      Practice Again
                    </Button>
                    <Link href="/knowledge-map">
                      <Button className="w-full sm:w-auto">
                        View Knowledge Map
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* AI Chat Sidebar */}
          <aside className="lg:col-span-1">
            <div className="sticky top-24 h-[calc(100vh-8rem)]">
              <AIChatPanel
                currentQuestion={currentQuestion}
                currentConcept={currentConcept}
                isAnswerIncorrect={lastIncorrect}
              />
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
