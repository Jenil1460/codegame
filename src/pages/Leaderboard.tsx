import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  ArrowLeft,
  Trophy,
  Medal,
  Crown,
  TrendingUp,
  Users,
  Star
} from 'lucide-react';

const Leaderboard = () => {
  const navigate = useNavigate();
  const [selectedTab] = useState('global');

  const globalLeaderboard = [
    { rank: 1, name: 'CodeNinja', xp: 4250, level: 12, avatar: '🥷', badges: 15, streak: 45, country: '🇺🇸' },
    { rank: 2, name: 'WebWizard', xp: 4180, level: 11, avatar: '🧙‍♀️', badges: 14, streak: 32, country: '🇬🇧' },
    { rank: 3, name: 'DevDragon', xp: 4050, level: 11, avatar: '🐉', badges: 13, streak: 28, country: '🇯🇵' },
    { rank: 4, name: 'ScriptSorcerer', xp: 3920, level: 10, avatar: '🧚‍♂️', badges: 12, streak: 21, country: '🇩🇪' },
    { rank: 5, name: 'ByteBeast', xp: 3850, level: 10, avatar: '🦄', badges: 11, streak: 19, country: '🇫🇷' },
    { rank: 6, name: 'PixelPioneer', xp: 3780, level: 10, avatar: '🚀', badges: 11, streak: 15, country: '🇨🇦' },
    { rank: 7, name: 'LogicLion', xp: 3650, level: 9, avatar: '🦁', badges: 10, streak: 12, country: '🇦🇺' },
    { rank: 8, name: 'AlgoAce', xp: 3580, level: 9, avatar: '🎯', badges: 10, streak: 8, country: '🇮🇳' },
    { rank: 9, name: 'FuncFox', xp: 3420, level: 9, avatar: '🦊', badges: 9, streak: 5, country: '🇸🇪' },
    { rank: 10, name: 'LoopLegend', xp: 3350, level: 8, avatar: '⚡', badges: 9, streak: 3, country: '🇧🇷' },
    // User's position
    { rank: 47, name: 'You (CodeCrafter)', xp: 1250, level: 5, avatar: '👤', badges: 8, streak: 7, country: '🌍', isUser: true },
  ];

  const weeklyLeaderboard = [
    { rank: 1, name: 'RapidCoder', xp: 850, level: 7, avatar: '⚡', gained: '+320 XP' },
    { rank: 2, name: 'SpeedScript', xp: 780, level: 6, avatar: '🏃‍♂️', gained: '+280 XP' },
    { rank: 3, name: 'QuickQuery', xp: 720, level: 6, avatar: '🔍', gained: '+260 XP' },
    { rank: 4, name: 'FastFunc', xp: 680, level: 5, avatar: '🚀', gained: '+240 XP' },
    { rank: 5, name: 'You (CodeCrafter)', xp: 420, level: 5, avatar: '👤', gained: '+200 XP', isUser: true },
  ];

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1: return <Crown className="h-5 w-5 text-warning" />;
      case 2: return <Medal className="h-5 w-5 text-muted-foreground" />;
      case 3: return <Trophy className="h-5 w-5 text-accent" />;
      default: return <span className="text-sm font-bold text-muted-foreground">#{rank}</span>;
    }
  };

  const getRankStyle = (rank: number, isUser?: boolean) => {
    if (isUser) return 'bg-primary/10 border border-primary/30';
    
    switch (rank) {
      case 1: return 'leaderboard-podium bg-gradient-to-br from-warning/20 to-warning/5 border-warning/30';
      case 2: return 'bg-gradient-to-br from-muted/20 to-muted/5 border-muted/30';
      case 3: return 'bg-gradient-to-br from-accent/20 to-accent/5 border-accent/30';
      default: return 'bg-card/50 border-border/50';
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
          <h1 className="text-3xl font-bold bg-gradient-to-r from-warning to-accent bg-clip-text text-transparent">
            Leaderboard
          </h1>
        </div>
      </div>

      {/* Tabs */}
      <Tabs value={selectedTab} className="space-y-6">
        <TabsList className="bg-card/50 backdrop-blur-sm">
          <TabsTrigger value="global" className="flex items-center gap-2">
            <Users className="h-4 w-4" />
            Global
          </TabsTrigger>
          <TabsTrigger value="weekly" className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4" />
            This Week
          </TabsTrigger>
        </TabsList>

        <TabsContent value="global" className="space-y-6">
          {/* Top 3 Podium */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            {globalLeaderboard.slice(0, 3).map((player) => (
              <Card key={player.rank} className={`card-game text-center ${getRankStyle(player.rank)}`}>
                <CardContent className="pt-6">
                  <div className="space-y-4">
                    <div className="relative">
                      <div className="text-6xl mb-2">{player.avatar}</div>
                      <div className="absolute -top-2 -right-2">
                        {getRankIcon(player.rank)}
                      </div>
                    </div>
                    
                    <div>
                      <h3 className="font-bold text-lg">{player.name}</h3>
                      <div className="flex items-center justify-center gap-1 text-sm text-muted-foreground">
                        <span>Level {player.level}</span>
                        <span>{player.country}</span>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="text-2xl font-bold text-warning">
                        {player.xp.toLocaleString()} XP
                      </div>
                      <div className="flex justify-center gap-4 text-xs">
                        <span className="flex items-center gap-1">
                          <Trophy className="h-3 w-3" />
                          {player.badges}
                        </span>
                        <span className="flex items-center gap-1">
                          🔥 {player.streak}
                        </span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Rest of Leaderboard */}
          <Card className="card-game">
            <CardHeader>
              <CardTitle>Rankings</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {globalLeaderboard.slice(3).map((player) => (
                  <div
                    key={player.rank}
                    className={`flex items-center gap-4 p-4 rounded-xl border transition-all duration-300 ${getRankStyle(player.rank, player.isUser)}`}
                  >
                    <div className="flex items-center justify-center w-8">
                      {getRankIcon(player.rank)}
                    </div>
                    
                    <div className="text-2xl">{player.avatar}</div>
                    
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold">{player.name}</span>
                        <span className="text-sm">{player.country}</span>
                        {player.isUser && (
                          <Badge variant="secondary" className="text-xs">You</Badge>
                        )}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        Level {player.level} • {player.badges} badges • {player.streak} day streak
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <div className="font-bold text-warning">
                        {player.xp.toLocaleString()}
                      </div>
                      <div className="text-xs text-muted-foreground">XP</div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="weekly" className="space-y-6">
          <Card className="card-game">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-accent" />
                This Week's Top Performers
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {weeklyLeaderboard.map((player) => (
                  <div
                    key={player.rank}
                    className={`flex items-center gap-4 p-4 rounded-xl border transition-all duration-300 ${getRankStyle(player.rank, player.isUser)}`}
                  >
                    <div className="flex items-center justify-center w-8">
                      {getRankIcon(player.rank)}
                    </div>
                    
                    <div className="text-2xl">{player.avatar}</div>
                    
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold">{player.name}</span>
                        {player.isUser && (
                          <Badge variant="secondary" className="text-xs">You</Badge>
                        )}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        Level {player.level} • {player.gained} this week
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <div className="font-bold text-success">
                        {player.xp} XP
                      </div>
                      <div className="text-xs text-muted-foreground">Weekly</div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Weekly Challenge */}
          <Card className="card-game border-accent/30 bg-accent/5">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Star className="h-5 w-5 text-accent" />
                Weekly Challenge Bonus
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center space-y-4">
                <p className="text-muted-foreground">
                  Complete the weekly challenge to earn bonus XP and climb the weekly leaderboard!
                </p>
                <Button 
                  onClick={() => navigate('/challenge/weekly')}
                  className="btn-game-secondary"
                >
                  Take Weekly Challenge
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Leaderboard;