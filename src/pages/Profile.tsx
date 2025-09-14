import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  ArrowLeft,
  Trophy,
  Flame,
  Star,
  Calendar,
  Code,
  Target,
  Award,
  TrendingUp
} from 'lucide-react';

const Profile = () => {
  const navigate = useNavigate();
  const [userLevel] = useState(5);
  const [userXP] = useState(1250);
  const [nextLevelXP] = useState(1500);
  const [streakDays] = useState(7);
  const [totalChallenges] = useState(42);
  const [joinDate] = useState('March 2024');

  const progressPercentage = (userXP / nextLevelXP) * 100;

  const badges = [
    { id: 1, name: 'First Steps', description: 'Complete your first challenge', icon: '👶', unlocked: true, rarity: 'common' },
    { id: 2, name: 'HTML Hero', description: 'Master HTML fundamentals', icon: '🏗️', unlocked: true, rarity: 'common' },
    { id: 3, name: 'CSS Champion', description: 'Complete all CSS challenges', icon: '🎨', unlocked: true, rarity: 'rare' },
    { id: 4, name: 'JavaScript Wizard', description: 'Solve 10 JavaScript problems', icon: '🧙‍♂️', unlocked: true, rarity: 'epic' },
    { id: 5, name: 'Speed Demon', description: 'Complete a challenge in under 5 minutes', icon: '⚡', unlocked: true, rarity: 'legendary' },
    { id: 6, name: 'Streak Master', description: 'Maintain a 30-day streak', icon: '🔥', unlocked: false, rarity: 'legendary' },
    { id: 7, name: 'Code Reviewer', description: 'Help other learners', icon: '👥', unlocked: false, rarity: 'rare' },
    { id: 8, name: 'Challenge Creator', description: 'Submit your own challenge', icon: '🛠️', unlocked: false, rarity: 'epic' },
  ];

  const recentActivity = [
    { date: 'Today', activity: 'Completed "Responsive Navigation"', xp: 200, type: 'challenge' },
    { date: 'Yesterday', activity: 'Earned "JavaScript Wizard" badge', xp: 100, type: 'badge' },
    { date: '2 days ago', activity: 'Completed "CSS Grid Layout"', xp: 150, type: 'challenge' },
    { date: '3 days ago', activity: 'Started 7-day streak!', xp: 50, type: 'streak' },
    { date: '4 days ago', activity: 'Completed "HTML Forms"', xp: 120, type: 'challenge' },
  ];

  const getBadgeRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'common': return 'bg-muted';
      case 'rare': return 'bg-primary';
      case 'epic': return 'bg-warning';
      case 'legendary': return 'bg-gradient-to-r from-accent to-accent-glow';
      default: return 'bg-muted';
    }
  };

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'challenge': return <Code className="h-4 w-4" />;
      case 'badge': return <Award className="h-4 w-4" />;
      case 'streak': return <Flame className="h-4 w-4" />;
      default: return <Star className="h-4 w-4" />;
    }
  };

  return (
    <div className="min-h-screen p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <Button
            onClick={() => navigate('/dashboard')}
            variant="ghost"
            size="sm"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Dashboard
          </Button>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Your Profile
          </h1>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Avatar & Stats */}
        <div className="space-y-6">
          {/* Avatar Card */}
          <Card className="card-game text-center">
            <CardContent className="pt-6">
              <div className="space-y-4">
                <div className="relative inline-block">
                  <div className="w-24 h-24 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center text-4xl font-bold text-white">
                    👤
                  </div>
                  <div className="absolute -bottom-2 -right-2 level-badge text-xs">
                    {userLevel}
                  </div>
                </div>
                
                <div>
                  <h2 className="text-xl font-bold">CodeCrafter</h2>
                  <p className="text-muted-foreground">Level {userLevel} Developer</p>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Progress to Level {userLevel + 1}</span>
                    <span className="font-bold">{Math.round(progressPercentage)}%</span>
                  </div>
                  <Progress value={progressPercentage} className="h-2" />
                  <div className="text-xs text-muted-foreground">
                    {userXP} / {nextLevelXP} XP
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Quick Stats */}
          <Card className="card-game">
            <CardHeader>
              <CardTitle className="text-lg">Stats Overview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-3 bg-primary/10 rounded-lg">
                  <div className="text-2xl font-bold text-primary">{totalChallenges}</div>
                  <div className="text-xs text-muted-foreground">Challenges</div>
                </div>
                <div className="text-center p-3 bg-warning/10 rounded-lg">
                  <div className="text-2xl font-bold text-warning">{badges.filter(b => b.unlocked).length}</div>
                  <div className="text-xs text-muted-foreground">Badges</div>
                </div>
                <div className="text-center p-3 bg-success/10 rounded-lg">
                  <div className="text-2xl font-bold text-success">{streakDays}</div>
                  <div className="text-xs text-muted-foreground">Day Streak</div>
                </div>
                <div className="text-center p-3 bg-accent/10 rounded-lg">
                  <div className="text-2xl font-bold text-accent">#47</div>
                  <div className="text-xs text-muted-foreground">Global Rank</div>
                </div>
              </div>
              
              <div className="mt-4 pt-4 border-t border-border/50">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  Joined {joinDate}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Middle Column - Badges & Achievements */}
        <div className="space-y-6">
          <Card className="card-game">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Trophy className="h-5 w-5 text-warning" />
                Badges & Achievements
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3">
                {badges.map((badge) => (
                  <div
                    key={badge.id}
                    className={`achievement-badge relative overflow-hidden transition-all duration-300 ${
                      badge.unlocked 
                        ? 'unlocked cursor-pointer hover:scale-105' 
                        : 'opacity-50 grayscale cursor-not-allowed'
                    }`}
                  >
                    <div className={`absolute inset-0 ${getBadgeRarityColor(badge.rarity)} opacity-10`} />
                    <div className="relative z-10 text-center p-2">
                      <div className="text-2xl mb-1">{badge.icon}</div>
                      <div className="text-xs font-semibold">{badge.name}</div>
                      <div className="text-xs text-muted-foreground mt-1 leading-tight">
                        {badge.description}
                      </div>
                      {badge.unlocked && (
                        <Badge 
                          className={`mt-2 text-xs ${getBadgeRarityColor(badge.rarity)} text-white`}
                        >
                          {badge.rarity}
                        </Badge>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Recent Activity */}
        <div className="space-y-6">
          <Card className="card-game">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-accent" />
                Recent Activity
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivity.map((item, index) => (
                  <div key={index} className="flex items-start gap-3 p-3 bg-muted/20 rounded-lg">
                    <div className={`p-2 rounded-lg ${
                      item.type === 'challenge' ? 'bg-primary/20 text-primary' :
                      item.type === 'badge' ? 'bg-warning/20 text-warning' :
                      item.type === 'streak' ? 'bg-success/20 text-success' :
                      'bg-accent/20 text-accent'
                    }`}>
                      {getActivityIcon(item.type)}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium">{item.activity}</div>
                      <div className="text-xs text-muted-foreground">{item.date}</div>
                    </div>
                    
                    <div className="text-xs font-bold text-warning">
                      +{item.xp} XP
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Profile;