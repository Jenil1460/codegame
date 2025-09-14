import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { runCode } from '@/lib/judge0';
import { getHint } from '@/lib/hints';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Play, 
  ArrowLeft, 
  Lightbulb, 
  CheckCircle, 
  XCircle,
  Trophy,
  Target,
  Timer
} from 'lucide-react';

const Challenge = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  // ---- States ----
  const [code, setCode] = useState(`<!DOCTYPE html>
<html>
<head>
  <title>My Navigation</title>
  <style>
    /* Add your CSS here */
  </style>
</head>
<body>
  <nav>
    <!-- Build your navigation here -->
  </nav>
</body>
</html>`);
  const [output, setOutput] = useState<string>(''); // ✅ only one output
  const [isRunning, setIsRunning] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [testsPassed, setTestsPassed] = useState(0);
  const totalTests = 3;

  // ---- Challenge Config ----
  const challenge = {
    id: id || 'daily',
    title: 'Build a Responsive Navigation Bar',
    description: 'Create a navigation bar that adapts to mobile and desktop screens using CSS Flexbox.',
    difficulty: 'Medium',
    xpReward: 200,
    timeLimit: 30,
    instructions: [
      'Create a <nav> element with a logo and menu items',
      'Use CSS Flexbox to layout the navigation',
      'Make it responsive with a mobile-friendly design',
      'Add hover effects to menu items'
    ],
    hint: 'Use display: flex on the nav element and consider using flex-direction: column for mobile screens with a media query.',
    tests: [
      'Navigation contains a nav element',
      'Uses CSS Flexbox (display: flex)',
      'Responsive design with media queries'
    ]
  };

  // ---- Handlers ----
  const handleRunCode = async () => {
    try {
      setIsRunning(true);
      setOutput('⏳ Running your code...');

      // Judge0: default language_id → 63 = Node.js, 71 = Python
      const langId = code.includes('def ') ? 71 : 63;
      const result = await runCode({ source: code, language_id: langId });

      // Show Judge0 result
      setOutput(
        `✅ Execution finished!\n\n` +
        (result.stdout || '') +
        (result.stderr ? `\n\n❌ Error:\n${result.stderr}` : '')
      );

      // Simulate progressive test passing (your gamification logic)
      if (testsPassed < totalTests) {
        setTestsPassed(prev => Math.min(prev + 1, totalTests));
      }
    } catch (err) {
      setOutput(`❌ Error: ${String(err)}`);
    } finally {
      setIsRunning(false);
    }
  };

  const handleHint = () => {
    try {
      const hint = getHint({ language: "html-css", code, error: output });
      setOutput(prev => prev + `\n\n💡 Hint: ${hint}`);
      setShowHint(true);
    } catch (e) {
      setOutput(`❌ Error fetching hint: ${String(e)}`);
    }
  };

  const isCompleted = testsPassed === totalTests;
  const progressPercentage = (testsPassed / totalTests) * 100;

  // ---- Render ----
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
            Back
          </Button>
          <div>
            <h1 className="text-2xl font-bold">{challenge.title}</h1>
            <div className="flex items-center gap-4 mt-1">
              <Badge variant={challenge.difficulty === 'Easy' ? 'secondary' : 'default'}>
                {challenge.difficulty}
              </Badge>
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <Trophy className="h-4 w-4" />
                {challenge.xpReward} XP
              </div>
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <Timer className="h-4 w-4" />
                {challenge.timeLimit} min
              </div>
            </div>
          </div>
        </div>
        
        {isCompleted && (
          <Button 
            onClick={() => navigate('/dashboard')}
            className="btn-game-success"
          >
            <CheckCircle className="h-4 w-4 mr-2" />
            Complete Challenge
          </Button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Side - Instructions & Progress */}
        <div className="space-y-6">
          {/* Challenge Description */}
          <Card className="card-game">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5 text-primary" />
                Challenge Description
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">{challenge.description}</p>
              <div className="space-y-3">
                <h4 className="font-semibold">Instructions:</h4>
                <ul className="space-y-2">
                  {challenge.instructions.map((instruction, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm">
                      <span className="text-primary font-bold mt-1">•</span>
                      {instruction}
                    </li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Progress */}
          <Card className="card-game">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>Progress</span>
                <span className="text-sm text-muted-foreground">
                  {testsPassed}/{totalTests} tests passed
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <Progress value={progressPercentage} className="h-3" />
                <div className="space-y-2">
                  {challenge.tests.map((test, index) => (
                    <div key={index} className="flex items-center gap-2 text-sm">
                      {index < testsPassed ? (
                        <CheckCircle className="h-4 w-4 text-success" />
                      ) : index === testsPassed ? (
                        <div className="h-4 w-4 border-2 border-warning rounded-full animate-spin border-t-transparent" />
                      ) : (
                        <XCircle className="h-4 w-4 text-muted-foreground" />
                      )}
                      <span className={index < testsPassed ? 'text-success' : 'text-muted-foreground'}>
                        {test}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Hint Card */}
          <Card className="card-game">
            <CardContent className="pt-6">
              {!showHint ? (
                <Button
                  onClick={handleHint}
                  variant="outline"
                  className="w-full border-accent text-accent hover:bg-accent hover:text-accent-foreground"
                >
                  <Lightbulb className="h-4 w-4 mr-2" />
                  Need a Hint?
                </Button>
              ) : (
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-accent">
                    <Lightbulb className="h-4 w-4" />
                    <span className="font-semibold">Hint</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{challenge.hint}</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Right Side - Code Editor & Output */}
        <div className="space-y-6">
          {/* Code Editor */}
          <Card className="card-game">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Code Editor</CardTitle>
                <Button
                  onClick={handleRunCode}
                  disabled={isRunning}
                  className="btn-game-secondary"
                >
                  {isRunning ? (
                    <>
                      <div className="h-4 w-4 border-2 border-white rounded-full animate-spin border-t-transparent mr-2" />
                      Running...
                    </>
                  ) : (
                    <>
                      <Play className="h-4 w-4 mr-2" />
                      Run Code
                    </>
                  )}
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="relative">
                <Textarea
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  className="font-mono text-sm min-h-[400px] bg-input/50 border-muted resize-none"
                  placeholder="Write your code here..."
                />
                <div className="absolute bottom-2 right-2 text-xs text-muted-foreground">
                  Lines: {code.split('\n').length}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Output Panel */}
          <Card className="card-game">
            <CardHeader>
              <CardTitle>Output</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="bg-input/50 rounded-lg p-4 min-h-[200px] font-mono text-sm">
                {output ? (
                  <pre className="whitespace-pre-wrap text-foreground">{output}</pre>
                ) : (
                  <div className="text-muted-foreground italic">
                    Click "Run Code" to see the output...
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {isCompleted && (
            <Card className="card-game border-success/50 bg-success/5">
              <CardContent className="pt-6 text-center">
                <div className="space-y-4">
                  <div className="text-6xl">🎉</div>
                  <div>
                    <h3 className="text-xl font-bold text-success">Challenge Completed!</h3>
                    <p className="text-muted-foreground mt-2">
                      Congratulations! You've earned {challenge.xpReward} XP
                    </p>
                  </div>
                  <Button 
                    onClick={() => navigate('/dashboard')}
                    className="btn-game-success"
                  >
                    Continue Adventure
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default Challenge;
