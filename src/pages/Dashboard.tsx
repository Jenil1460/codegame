import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Trophy, 
  Star, 
  Lock, 
  Unlock,
  Play,
  Target,
  Zap
} from 'lucide-react';

// ⬇️ Import CodeEditor
import CodeEditor from '@/components/ui/CodeEditor';

const Dashboard = () => {
  const navigate = useNavigate();
  const [userLevel] = useState(5);
  const [userXP] = useState(1250);
  const [streakDays] = useState(7);
  const [nextLevelXP] = useState(1500);
  
  const progressPercentage = (userXP / nextLevelXP) * 100;

  const worlds = [
    { id: 1, name: 'HTML Basics', unlocked: true, completed: true },
    { id: 2, name: 'CSS Styling', unlocked: true, completed: true },
    { id: 3, name: 'JavaScript Magic', unlocked: true, completed: false },
    { id: 4, name: 'React Adventures', unlocked: true, completed: false },
    { id: 5, name: 'Node.js Realm', unlocked: false, completed: false },
    { id: 6, name: 'Database Dungeons', unlocked: false, completed: false },
  ];

  const leaderboardPreview = [
    { rank: 1, name: 'CodeNinja', xp: 2450, avatar: '🥷' },
    { rank: 2, name: 'WebWizard', xp: 2380, avatar: '🧙‍♀️' },
    { rank: 3, name: 'DevDragon', xp: 2200, avatar: '🐉' },
    { rank: 4, name: 'You', xp: userXP, avatar: '👤' },
  ];

  return (
    <div className="min-h-screen p-4 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Welcome back, Coder! 👋
          </h1>
          <p className="text-muted-foreground mt-2">Ready for today's coding adventure?</p>
        </div>
        
        <div className="flex gap-4">
          <Button onClick={() => navigate('/profile')} variant="outline">
            👤 Profile
          </Button>
          <Button onClick={() => navigate('/leaderboard')} variant="outline">
            🏆 Leaderboard
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* XP Progress */}
          <Card>
            <CardHeader>
              <CardTitle>Level {userLevel} Progress</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="bg-muted h-3 rounded-full overflow-hidden">
                  <div className="bg-primary h-3" style={{ width: `${progressPercentage}%` }} />
                </div>
                <p className="text-sm">
                  {userXP} / {nextLevelXP} XP — {nextLevelXP - userXP} XP to next level
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Daily Challenge */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="h-5 w-5 text-warning" /> Daily Challenge
              </CardTitle>
              <Badge>+200 XP</Badge>
            </CardHeader>
            <CardContent>
              <h3 className="font-semibold">Build a Responsive Navigation Bar</h3>
              <p className="text-sm text-muted-foreground mt-1">
                Create a navigation bar that adapts to mobile and desktop screens using CSS Flexbox.
              </p>
              <Button onClick={() => navigate('/challenge/daily')} className="mt-3">
                <Play className="h-4 w-4 mr-2" /> Start Challenge
              </Button>
            </CardContent>
          </Card>

          {/* 🔥 Code Editor Integration */}
          <Card>
            <CardHeader>
              <CardTitle>Try it Yourself</CardTitle>
            </CardHeader>
            <CardContent>
              <CodeEditor />
            </CardContent>
          </Card>

          {/* Adventure Map */}
          <Card>
            <CardHeader>
              <CardTitle>
                <Target className="h-5 w-5 text-primary" /> Adventure Map
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {worlds.map((world) => (
                  <div
                    key={world.id}
                    className={`p-3 rounded-lg border cursor-pointer ${
                      world.unlocked ? 'hover:bg-muted' : 'opacity-50'
                    }`}
                    onClick={() => world.unlocked && navigate(`/world/${world.id}`)}
                  >
                    <h4 className="font-semibold">{world.name}</h4>
                    <p className="text-sm text-muted-foreground">
                      {world.completed ? 'Completed' : world.unlocked ? 'Available' : 'Locked'}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Streak */}
          <Card className="text-center">
            <CardContent className="pt-6">
              <div className="text-6xl">🔥</div>
              <div className="text-3xl font-bold">{streakDays}</div>
              <p className="text-muted-foreground">Day Streak</p>
            </CardContent>
          </Card>

          {/* Stats */}
          <Card>
            <CardHeader>
              <CardTitle>Your Stats</CardTitle>
            </CardHeader>
            <CardContent>
              <p>Challenges Solved: 42</p>
              <p>Badges Earned: 8</p>
              <p className="text-warning">Global Rank: #47</p>
            </CardContent>
          </Card>

          {/* Leaderboard */}
          <Card>
            <CardHeader>
              <CardTitle>
                <Trophy className="h-5 w-5 text-warning" /> Leaderboard
              </CardTitle>
            </CardHeader>
            <CardContent>
              {leaderboardPreview.map((player) => (
                <div key={player.rank} className="flex justify-between py-1">
                  <span>{player.avatar} {player.name}</span>
                  <span>{player.xp} XP</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
