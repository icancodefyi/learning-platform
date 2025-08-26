"use client"
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { 
  BookOpen, 
  Target, 
  Trophy, 
  Calendar, 
  TrendingUp, 
  Award,
  Flame,
  Clock
} from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

interface User {
  name: string;
  email: string;
  avatar?: string;
}

interface ProfileStats {
  totalArticlesRead: number;
  currentStreak: number;
  longestStreak: number;
  totalTopicsCovered: number;
  leaderboardRank: number;
  totalScore: number;
  readingGoal: number;
  goalsAchieved: number;
}

interface ReadingActivity {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4; // GitHub-style activity levels
}

interface SubjectStats {
  subject: string;
  articlesRead: number;
  percentage: number;
  color: string;
}

interface ProfilePageProps {
  user: User;
  isAuthenticated: boolean;
}

// Mock data
const mockStats: ProfileStats = {
  totalArticlesRead: 342,
  currentStreak: 15,
  longestStreak: 28,
  totalTopicsCovered: 45,
  leaderboardRank: 127,
  totalScore: 8450,
  readingGoal: 365,
  goalsAchieved: 8
};

// Generate mock reading activity for the last 365 days
const generateMockActivity = (): ReadingActivity[] => {
  const activities: ReadingActivity[] = [];
  const today = new Date();
  
  for (let i = 364; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    
    const count = Math.floor(Math.random() * 6); // 0-5 articles per day
    const level = count === 0 ? 0 : count <= 1 ? 1 : count <= 2 ? 2 : count <= 3 ? 3 : 4;
    
    activities.push({
      date: date.toISOString().split('T')[0],
      count,
      level
    });
  }
  
  return activities;
};

const mockActivity = generateMockActivity();

const prelimsStats: SubjectStats[] = [
  { subject: "History", articlesRead: 45, percentage: 25, color: "#8884d8" },
  { subject: "Geography", articlesRead: 38, percentage: 21, color: "#82ca9d" },
  { subject: "Polity", articlesRead: 42, percentage: 23, color: "#ffc658" },
  { subject: "Economics", articlesRead: 28, percentage: 16, color: "#ff7300" },
  { subject: "Science & Tech", articlesRead: 15, percentage: 8, color: "#00c49f" },
  { subject: "Environment", articlesRead: 12, percentage: 7, color: "#0088fe" }
];

const mainsStats: SubjectStats[] = [
  { subject: "GS Paper 1", articlesRead: 52, percentage: 28, color: "#8884d8" },
  { subject: "GS Paper 2", articlesRead: 48, percentage: 26, color: "#82ca9d" },
  { subject: "GS Paper 3", articlesRead: 45, percentage: 24, color: "#ffc658" },
  { subject: "GS Paper 4", articlesRead: 25, percentage: 14, color: "#ff7300" },
  { subject: "Essay", articlesRead: 15, percentage: 8, color: "#00c49f" }
];

const monthlyReadingData = [
  { month: "Jul", articles: 28 },
  { month: "Aug", articles: 35 },
  { month: "Sep", articles: 32 },
  { month: "Oct", articles: 45 },
  { month: "Nov", articles: 38 },
  { month: "Dec", articles: 42 }
];

const achievements = [
  { title: "First Article", description: "Read your first article", unlocked: true },
  { title: "Week Warrior", description: "7-day reading streak", unlocked: true },
  { title: "Month Master", description: "30-day reading streak", unlocked: false },
  { title: "Topic Explorer", description: "Covered 50+ topics", unlocked: true },
  { title: "Speed Reader", description: "Read 100+ articles", unlocked: true },
  { title: "Consistency King", description: "Read for 100 consecutive days", unlocked: false }
];

export function ProfilePage({ user, isAuthenticated }: ProfilePageProps) {
  if (!isAuthenticated || !user) {
    return (
      <div className="max-w-4xl mx-auto text-center py-12">
        <BookOpen className="mx-auto h-16 w-16 text-muted-foreground mb-4" />
        <h2 className="text-2xl font-medium mb-2">Please Login</h2>
        <p className="text-muted-foreground">Login to view your reading analytics and progress.</p>
      </div>
    );
  }

  const getActivityColor = (level: number) => {
    const colors = {
      0: "#ebedf0",
      1: "#9be9a8",
      2: "#40c463",
      3: "#30a14e",
      4: "#216e39"
    };
    return colors[level as keyof typeof colors];
  };

  const renderActivityCalendar = () => {
    const weeks: ReadingActivity[][] = [];
    let currentWeek: ReadingActivity[] = [];
    
    mockActivity.forEach((activity, index) => {
      const date = new Date(activity.date);
      const dayOfWeek = date.getDay();
      
      if (index === 0) {
        // Fill empty days at the beginning of the first week
        for (let i = 0; i < dayOfWeek; i++) {
          currentWeek.push({ date: '', count: 0, level: 0 });
        }
      }
      
      currentWeek.push(activity);
      
      if (currentWeek.length === 7) {
        weeks.push([...currentWeek]);
        currentWeek = [];
      }
    });
    
    if (currentWeek.length > 0) {
      weeks.push(currentWeek);
    }

    return (
      <div className="space-y-2">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-medium">Reading Activity</h3>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span>Less</span>
            {[0, 1, 2, 3, 4].map(level => (
              <div
                key={level}
                className="w-3 h-3 rounded-sm"
                style={{ backgroundColor: getActivityColor(level) }}
              />
            ))}
            <span>More</span>
          </div>
        </div>
        
        <div className="flex gap-1 overflow-x-auto pb-2">
          {weeks.map((week, weekIndex) => (
            <div key={weekIndex} className="flex flex-col gap-1">
              {week.map((day, dayIndex) => (
                <div
                  key={`${weekIndex}-${dayIndex}`}
                  className="w-3 h-3 rounded-sm cursor-pointer hover:ring-1 hover:ring-ring"
                  style={{ backgroundColor: getActivityColor(day.level) }}
                  title={day.date ? `${day.count} articles on ${day.date}` : ''}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header Section */}
      <div className="flex items-center gap-4 mb-8">
        <Avatar className="h-20 w-20">
          <AvatarImage src={user.avatar} alt={user.name} />
          <AvatarFallback className="text-2xl">{user.name.charAt(0).toUpperCase()}</AvatarFallback>
        </Avatar>
        <div className="space-y-1">
          <h1 className="text-3xl font-medium">{user.name}</h1>
          <p className="text-muted-foreground">{user.email}</p>
          <div className="flex items-center gap-4 mt-2">
            <Badge variant="secondary" className="flex items-center gap-1">
              <Trophy className="h-3 w-3" />
              Rank #{mockStats.leaderboardRank}
            </Badge>
            <Badge variant="outline" className="flex items-center gap-1">
              <Target className="h-3 w-3" />
              {mockStats.totalScore} points
            </Badge>
          </div>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <Card>
          <CardContent className="p-4 text-center">
            <BookOpen className="h-8 w-8 mx-auto mb-2 text-primary" />
            <div className="text-2xl font-medium">{mockStats.totalArticlesRead}</div>
            <div className="text-sm text-muted-foreground">Articles Read</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4 text-center">
            <Flame className="h-8 w-8 mx-auto mb-2 text-orange-500" />
            <div className="text-2xl font-medium">{mockStats.currentStreak}</div>
            <div className="text-sm text-muted-foreground">Current Streak</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4 text-center">
            <TrendingUp className="h-8 w-8 mx-auto mb-2 text-green-500" />
            <div className="text-2xl font-medium">{mockStats.totalTopicsCovered}</div>
            <div className="text-sm text-muted-foreground">Topics Covered</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4 text-center">
            <Award className="h-8 w-8 mx-auto mb-2 text-blue-500" />
            <div className="text-2xl font-medium">{mockStats.goalsAchieved}</div>
            <div className="text-sm text-muted-foreground">Goals Achieved</div>
          </CardContent>
        </Card>
      </div>

      {/* Reading Goal Progress */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="h-5 w-5" />
            Reading Goal Progress
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>{mockStats.totalArticlesRead} of {mockStats.readingGoal} articles</span>
              <span>{Math.round((mockStats.totalArticlesRead / mockStats.readingGoal) * 100)}%</span>
            </div>
            <Progress value={(mockStats.totalArticlesRead / mockStats.readingGoal) * 100} className="h-2" />
            <p className="text-xs text-muted-foreground">
              {mockStats.readingGoal - mockStats.totalArticlesRead} articles remaining to reach your goal
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Activity Calendar */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Reading Activity
          </CardTitle>
        </CardHeader>
        <CardContent>
          {renderActivityCalendar()}
        </CardContent>
      </Card>

      {/* Analytics Tabs */}
      <Tabs defaultValue="subjects" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="subjects">Subject Analysis</TabsTrigger>
          <TabsTrigger value="trends">Reading Trends</TabsTrigger>
          <TabsTrigger value="achievements">Achievements</TabsTrigger>
          <TabsTrigger value="leaderboard">Leaderboard</TabsTrigger>
        </TabsList>
        
        <TabsContent value="subjects" className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Prelims Subjects</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <ResponsiveContainer width="100%" height={200}>
                    <PieChart>
                      <Pie
                        data={prelimsStats}
                        cx="50%"
                        cy="50%"
                        outerRadius={60}
                        fill="#8884d8"
                        dataKey="articlesRead"
                        label={({ subject, percentage }) => `${subject}: ${percentage}%`}
                        labelLine={false}
                      >
                        {prelimsStats.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="space-y-2">
                    {prelimsStats.map((stat) => (
                      <div key={stat.subject} className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-2">
                          <div
                            className="w-3 h-3 rounded-full"
                            style={{ backgroundColor: stat.color }}
                          />
                          <span>{stat.subject}</span>
                        </div>
                        <span className="font-medium">{stat.articlesRead}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Mains Papers</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <ResponsiveContainer width="100%" height={200}>
                    <PieChart>
                      <Pie
                        data={mainsStats}
                        cx="50%"
                        cy="50%"
                        outerRadius={60}
                        fill="#82ca9d"
                        dataKey="articlesRead"
                        label={({ subject, percentage }) => `${subject}: ${percentage}%`}
                        labelLine={false}
                      >
                        {mainsStats.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="space-y-2">
                    {mainsStats.map((stat) => (
                      <div key={stat.subject} className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-2">
                          <div
                            className="w-3 h-3 rounded-full"
                            style={{ backgroundColor: stat.color }}
                          />
                          <span>{stat.subject}</span>
                        </div>
                        <span className="font-medium">{stat.articlesRead}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="trends" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Monthly Reading Trends</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={monthlyReadingData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="articles" fill="#8884d8" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="achievements" className="space-y-6">
          <div className="grid md:grid-cols-2 gap-4">
            {achievements.map((achievement, index) => (
              <Card key={index} className={achievement.unlocked ? "border-green-200" : "border-muted"}>
                <CardContent className="p-4 flex items-center gap-3">
                  <div className={`p-2 rounded-full ${achievement.unlocked ? "bg-green-100 text-green-600" : "bg-muted text-muted-foreground"}`}>
                    <Award className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <h4 className={`font-medium ${achievement.unlocked ? "text-foreground" : "text-muted-foreground"}`}>
                      {achievement.title}
                    </h4>
                    <p className="text-sm text-muted-foreground">{achievement.description}</p>
                  </div>
                  {achievement.unlocked && (
                    <Badge variant="secondary" className="bg-green-100 text-green-700">
                      Unlocked
                    </Badge>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="leaderboard" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Trophy className="h-5 w-5" />
                Your Ranking
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center space-y-4">
                <div className="text-4xl font-medium text-primary">#{mockStats.leaderboardRank}</div>
                <p className="text-muted-foreground">Out of 15,432 active users</p>
                <div className="grid grid-cols-3 gap-4 mt-6">
                  <div className="text-center">
                    <div className="text-xl font-medium">{mockStats.totalScore}</div>
                    <div className="text-sm text-muted-foreground">Total Points</div>
                  </div>
                  <div className="text-center">
                    <div className="text-xl font-medium">{mockStats.longestStreak}</div>
                    <div className="text-sm text-muted-foreground">Longest Streak</div>
                  </div>
                  <div className="text-center">
                    <div className="text-xl font-medium">{mockStats.totalTopicsCovered}</div>
                    <div className="text-sm text-muted-foreground">Topics Mastered</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}