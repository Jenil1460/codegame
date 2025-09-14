// src/pages/Login.tsx
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { auth, signInWithGoogle, signOutUser } from "@/lib/firebase";
import { onAuthStateChanged, User } from "firebase/auth";
import { Button } from "@/components/ui/button";

const Login = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user already logged in
    const unsubscribe = onAuthStateChanged(auth, (user: User | null) => {
      if (user) {
        navigate("/dashboard"); // Redirect if logged in
      }
    });
    return () => unsubscribe();
  }, [navigate]);

  const handleGoogleSignIn = async () => {
    try {
      await signInWithGoogle(); // ✅ use helper from firebase.ts
      navigate("/dashboard");
    } catch (error) {
      console.error("Google Sign-In Error:", error);
      alert("Login failed. Try again.");
    }
  };

  const handleLogout = async () => {
    try {
      await signOutUser(); // ✅ use helper from firebase.ts
      alert("Logged out successfully!");
    } catch (error) {
      console.error("Logout Error:", error);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-purple-700 to-indigo-800 text-white">
      <h1 className="text-4xl font-bold mb-8">🔥 Learn Coding with Games</h1>

      <Button
        onClick={handleGoogleSignIn}
        className="bg-white text-black hover:bg-gray-200 font-semibold py-3 px-6 rounded-lg shadow-lg"
      >
        Sign in with Google
      </Button>

      <Button
        onClick={handleLogout}
        variant="outline"
        className="mt-4 text-white border-white hover:bg-red-500"
      >
        Logout
      </Button>
    </div>
  );
};

export default Login;
