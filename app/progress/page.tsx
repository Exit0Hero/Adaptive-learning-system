'use client';

import { Navbar } from '@/components/navbar';
import { StatCard } from '@/components/stat-card';
import { ConceptBadge } from '@/components/concept-badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { concepts, getProgressStats } from '@/lib/data';
import { 
  Target, 
  TrendingUp, 
  Calendar,
  Clock,
  Trophy,
  Sparkles,
  ArrowUp,
  ArrowDown
} from 'lucide-react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell,
  PieChart,
  Pie,
  Legend,
} from 'recharts';

// Mock data for charts
const accuracyOverTime = [
  { day: 'Mon', accuracy: 55 },
  { day: 'Tue', accuracy: 62 },
  { day: 'Wed', accuracy: 58 },
  { day: 'Thu', accuracy: 70 },
  { day: 'Fri', accuracy: 75 },
  { day: 'Sat', accuracy: 72 },
  { day: 'Sun', accuracy: 78 },
];

const conceptMastery = concepts.map((c) => ({
  name: c.name.length > 12 ? c.name.substring(0, 10) + '...' : c.name,
  fullName: c.name,
  accuracy: Math.round((c.accuracy || 0) * 100),
  status: c.status,
}));

const insights = [
  {
    type: 'improvement' as const,
    title: 'Great progress!',
    description: "You've improved your accuracy by 23% in Newton's Third Law this week.",
    trend: 'up',
    value: '+23%',
  },
  {
    type: 'focus' as const,
    title: 'Focus needed',
    description: "Newton's First Law needs more practice. Consider reviewing Inertia first.",
    trend: 'down',
    value: '28%',
  },
  {
    type: 'achievement' as const,
    title: 'Milestone reached',
    description: 'You have mastered 4 out of 10 concepts in Force & Laws of Motion!',
    trend: 'up',
    value: '40%',
  },
];

export default function ProgressPage() {
  const stats = getProgressStats();

  const masteryData = [
    { name: 'Mastered', value: stats.mastered, color: '#22C55E' },
    { name: 'Weak', value: stats.weak, color: '#F59E0B' },
    { name: 'Missing', value: stats.missing, color: '#EF4444' },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="mx-auto max-w-[1200px] px-4 py-8 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Your Progress
          </h1>
          <p className="text-muted-foreground">
            Track your learning journey in Physics - Force & Laws of Motion
          </p>
        </div>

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
            title="Questions Answered"
            value="156"
            subtitle="this month"
            icon={TrendingUp}
            variant="success"
          />
          <StatCard
            title="Study Streak"
            value="7"
            subtitle="days"
            icon={Calendar}
            variant="warning"
          />
          <StatCard
            title="Time Spent"
            value="4.5"
            subtitle="hours this week"
            icon={Clock}
            variant="default"
          />
        </section>

        {/* Charts Grid */}
        <div className="grid gap-6 lg:grid-cols-2 mb-8">
          {/* Accuracy Over Time */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Accuracy Over Time</CardTitle>
              <CardDescription>Your performance this week</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={accuracyOverTime}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis 
                      dataKey="day" 
                      stroke="#64748B"
                      fontSize={12}
                    />
                    <YAxis 
                      stroke="#64748B"
                      fontSize={12}
                      domain={[0, 100]}
                      tickFormatter={(value) => `${value}%`}
                    />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#FFFFFF',
                        border: '1px solid #E2E8F0',
                        borderRadius: '8px',
                      }}
                      formatter={(value: number) => [`${value}%`, 'Accuracy']}
                    />
                    <Line
                      type="monotone"
                      dataKey="accuracy"
                      stroke="#2563EB"
                      strokeWidth={3}
                      dot={{ fill: '#2563EB', strokeWidth: 2, r: 4 }}
                      activeDot={{ r: 6 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Concept Mastery Distribution */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Mastery Distribution</CardTitle>
              <CardDescription>Breakdown of your concept progress</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[300px] flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={masteryData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={4}
                      dataKey="value"
                      label={({ name, value }) => `${name}: ${value}`}
                      labelLine={false}
                    >
                      {masteryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#FFFFFF',
                        border: '1px solid #E2E8F0',
                        borderRadius: '8px',
                      }}
                    />
                    <Legend 
                      verticalAlign="bottom"
                      height={36}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Concept Accuracy Chart */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-base">Concept Accuracy Breakdown</CardTitle>
            <CardDescription>Your accuracy level for each concept</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[400px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={conceptMastery}
                  layout="vertical"
                  margin={{ left: 10, right: 30 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" horizontal={true} vertical={false} />
                  <XAxis 
                    type="number" 
                    domain={[0, 100]}
                    stroke="#64748B"
                    fontSize={12}
                    tickFormatter={(value) => `${value}%`}
                  />
                  <YAxis 
                    type="category" 
                    dataKey="name" 
                    stroke="#64748B"
                    fontSize={12}
                    width={100}
                  />
                  <Tooltip
                    contentStyle={{ 
                      backgroundColor: '#FFFFFF',
                      border: '1px solid #E2E8F0',
                      borderRadius: '8px',
                    }}
                    formatter={(value: number, name: string, props: { payload: typeof conceptMastery[0] }) => [
                      `${value}%`,
                      props.payload.fullName
                    ]}
                  />
                  <Bar dataKey="accuracy" radius={[0, 4, 4, 0]}>
                    {conceptMastery.map((entry, index) => (
                      <Cell 
                        key={`cell-${index}`} 
                        fill={
                          entry.status === 'mastered' ? '#22C55E' :
                          entry.status === 'weak' ? '#F59E0B' :
                          '#EF4444'
                        }
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Insights and Concept List */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Insights */}
          <div className="lg:col-span-1 space-y-4">
            <h2 className="text-lg font-semibold text-foreground">Learning Insights</h2>
            <div className="space-y-4">
              {insights.map((insight, index) => (
                <Card 
                  key={index}
                  className={
                    insight.type === 'improvement' ? 'border-[#22C55E]/30 bg-[#22C55E]/5' :
                    insight.type === 'focus' ? 'border-[#F59E0B]/30 bg-[#F59E0B]/5' :
                    'border-primary/30 bg-primary/5'
                  }
                >
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
                        insight.type === 'improvement' ? 'bg-[#22C55E]' :
                        insight.type === 'focus' ? 'bg-[#F59E0B]' :
                        'bg-primary'
                      }`}>
                        {insight.type === 'improvement' ? (
                          <TrendingUp className="h-5 w-5 text-white" />
                        ) : insight.type === 'focus' ? (
                          <Target className="h-5 w-5 text-white" />
                        ) : (
                          <Trophy className="h-5 w-5 text-white" />
                        )}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <h3 className="font-semibold text-foreground">
                            {insight.title}
                          </h3>
                          <Badge 
                            variant="outline"
                            className={
                              insight.trend === 'up' 
                                ? 'text-[#22C55E] border-[#22C55E]/30' 
                                : 'text-[#EF4444] border-[#EF4444]/30'
                            }
                          >
                            <span className="flex items-center gap-1">
                              {insight.trend === 'up' ? (
                                <ArrowUp className="h-3 w-3" />
                              ) : (
                                <ArrowDown className="h-3 w-3" />
                              )}
                              {insight.value}
                            </span>
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {insight.description}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Concept Progress List */}
          <div className="lg:col-span-2">
            <h2 className="text-lg font-semibold text-foreground mb-4">All Concepts</h2>
            <Card>
              <CardContent className="p-4">
                <div className="space-y-4">
                  {concepts.map((concept) => {
                    const accuracy = Math.round((concept.accuracy || 0) * 100);
                    return (
                      <div 
                        key={concept.id}
                        className="flex items-center gap-4 p-3 rounded-lg border border-border hover:bg-muted/30 transition-colors"
                      >
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-2">
                            <h3 className="font-medium text-foreground truncate">
                              {concept.name}
                            </h3>
                            <ConceptBadge status={concept.status || 'missing'} />
                          </div>
                          <div className="flex items-center gap-4">
                            <div className="flex-1">
                              <Progress 
                                value={accuracy} 
                                className={`h-2 ${
                                  concept.status === 'mastered' ? '[&>div]:bg-[#22C55E]' :
                                  concept.status === 'weak' ? '[&>div]:bg-[#F59E0B]' :
                                  '[&>div]:bg-[#EF4444]'
                                }`}
                              />
                            </div>
                            <span className="text-sm font-medium text-muted-foreground w-12 text-right">
                              {accuracy}%
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
