import { useLocation, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";

const NotFound = () => {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="text-center space-y-6">
        <div className="text-8xl mb-4">🎮</div>
        <h1 className="mb-4 text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
          404 - Page Not Found
        </h1>
        <p className="mb-4 text-xl text-muted-foreground">
          Oops! This coding adventure doesn't exist
        </p>
        <div className="space-y-4">
          <Button
            onClick={() => navigate('/dashboard')}
            className="btn-game mr-4"
          >
            🏠 Return to Dashboard
          </Button>
          <Button
            onClick={() => navigate('/login')}
            variant="outline"
            className="border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground"
          >
            🚀 Start Over
          </Button>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
