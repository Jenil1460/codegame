import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Index = () => {
  const navigate = useNavigate();
  
  useEffect(() => {
    // Redirect to login page on initial load
    navigate('/login');
  }, [navigate]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <div className="text-center">
        <div className="text-6xl mb-4 animate-spin">⚡</div>
        <h1 className="mb-4 text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
          Loading CodeCraft...
        </h1>
        <p className="text-xl text-muted-foreground">Preparing your coding adventure!</p>
      </div>
    </div>
  );
};

export default Index;
