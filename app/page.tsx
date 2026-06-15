import { Navbar } from '@/components/navbar';
import { StatCard } from '@/components/stat-card';
import { ConceptCard } from '@/components/concept-card';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { 
  Target, 
  TrendingUp, 
  AlertTriangle, 
  BookOpen, 
  ArrowRight,
  Brain,
  Lightbulb,
  Sparkles
} from 'lucide-react';
import Link from 'next/link';
import { concepts, getProgressStats, getWeakConcepts, getSuggestedConcept } from '@/lib/data';

export default function DashboardPage() {
  const stats = getProgressStats();
  const weakConcepts = getWeakConcepts();
  const suggestedConcept = getSuggestedConcept();

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="mx-auto max-w-[1200px] px-4 py-8 lg:px-8">
        {/* Welcome Section */}
        <section className="mb-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-foreground">
                Welcome back, Arav
              </h1>
              <p className="mt-1 text-muted-foreground">
                Continue your learning journey in Physics - Force & Laws of Motion
              </p>
            </div>
            <Link href="/practice">
              <Button size="lg" className="gap-2 mt-4 sm:mt-0">
                <BookOpen className="h-5 w-5" />
                Start Practice
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </section>

        {/* Stats Grid */}
        <section className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            title="Overall Accuracy"
            value={`${Math.round(stats.avgAccuracy * 100)}%`}
            icon={Target}
            trend={{ value: 5, label: 'vs last week' }}
            variant="default"
          />
          <StatCard
            title="Concepts Mastered"
            value={stats.mastered}
            subtitle={`of ${stats.total}`}
            icon={TrendingUp}
            variant="success"
          />
          <StatCard
            title="Weak Areas"
            value={stats.weak}
            subtitle="need attention"
            icon={AlertTriangle}
            variant="warning"
          />
          <StatCard
            title="Missing Concepts"
            value={stats.missing}
            subtitle="to learn"
            icon={Brain}
            variant="destructive"
          />
        </section>

        {/* Main Content Grid */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Weak Concepts - Takes 2 columns */}
          <section className="lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold text-foreground">Weak Areas</h2>
                <p className="text-sm text-muted-foreground">
                  Focus on these concepts to improve your understanding
                </p>
              </div>
              <Link href="/knowledge-map">
                <Button variant="outline" size="sm" className="gap-2">
                  View All
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {weakConcepts.slice(0, 4).map((concept) => (
                <ConceptCard key={concept.id} concept={concept} />
              ))}
            </div>
          </section>

          {/* Sidebar */}
          <aside className="space-y-4">
            {/* Suggested Next Topic */}
            {suggestedConcept && (
              <Card className="border-primary/20 bg-accent/50">
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                      <Lightbulb className="h-4 w-4 text-primary-foreground" />
                    </div>
                    <CardTitle className="text-base">Suggested Next</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h3 className="font-semibold text-foreground">{suggestedConcept.name}</h3>
                    <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
                      {suggestedConcept.description}
                    </p>
                  </div>
                  <Link href={`/practice?concept=${suggestedConcept.id}`}>
                    <Button className="w-full gap-2">
                      <Sparkles className="h-4 w-4" />
                      Start Learning
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            )}

            {/* Progress Summary */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base">Chapter Progress</CardTitle>
                <CardDescription>Force & Laws of Motion</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <div className="h-3 w-3 rounded-full bg-[#22C55E]" />
                      <span className="text-muted-foreground">Mastered</span>
                    </div>
                    <span className="font-medium">{stats.masteredPercent}%</span>
                  </div>
                  <Progress value={stats.masteredPercent} className="h-2 [&>div]:bg-[#22C55E]" />
                </div>
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <div className="h-3 w-3 rounded-full bg-[#F59E0B]" />
                      <span className="text-muted-foreground">Weak</span>
                    </div>
                    <span className="font-medium">{stats.weakPercent}%</span>
                  </div>
                  <Progress value={stats.weakPercent} className="h-2 [&>div]:bg-[#F59E0B]" />
                </div>
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <div className="h-3 w-3 rounded-full bg-[#EF4444]" />
                      <span className="text-muted-foreground">Missing</span>
                    </div>
                    <span className="font-medium">{stats.missingPercent}%</span>
                  </div>
                  <Progress value={stats.missingPercent} className="h-2 [&>div]:bg-[#EF4444]" />
                </div>
              </CardContent>
            </Card>

            {/* AI Assistant Promo */}
            <Card className="bg-gradient-to-br from-primary/5 via-secondary/5 to-primary/10 border-primary/10">
              <CardContent className="pt-6">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary">
                    <Brain className="h-5 w-5 text-primary-foreground" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-semibold text-foreground">AI Study Companion</h3>
                    <p className="text-sm text-muted-foreground">
                      Get personalized explanations and study guidance from our AI assistant.
                    </p>
                    <Link href="/practice">
                      <Button variant="secondary" size="sm" className="mt-2">
                        Try it now
                      </Button>
                    </Link>
                  </div>
                </div>
              </CardContent>
            </Card>
          </aside>
        </div>
      </main>
    </div>
  );
}
