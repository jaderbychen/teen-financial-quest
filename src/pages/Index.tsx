import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";

import Header from "@/components/Header";
import alanCharacter from "@/assets/alan-character.png";

const Index = () => {
  const navigate = useNavigate();
  const { user, loading } = useAuth();

  // Show loading state while checking authentication
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-hero flex items-center justify-center p-4">
        <div className="text-center text-white">
          <img 
            src={alanCharacter} 
            alt="Alan" 
            className="w-24 h-24 mx-auto mb-4 animate-float"
          />
          <p className="text-lg">Loading your finance journey...</p>
        </div>
      </div>
    );
  }

  // Always show the landing page
  return (
    <div className="min-h-screen bg-gradient-hero">
      <Header />
      <div className="flex items-center justify-center p-4 min-h-[calc(100vh-80px)]">
        <div className="container max-w-4xl mx-auto text-center">
          {/* Hero Section */}
          <div className="space-y-8">
            {/* Alan Character */}
            <div className="flex justify-center">
              <div className="relative">
                <img 
                  src={alanCharacter} 
                  alt="Alan - Your Finance Assistant" 
                  className="w-32 h-32 md:w-48 md:h-48 animate-float drop-shadow-glow rounded-full"
                />
                <div className="absolute -bottom-2 -right-2 bg-accent text-accent-foreground px-3 py-1 rounded-full text-sm font-medium animate-bounce-gentle">
                  Hi there! 👋
                </div>
              </div>
            </div>

            {/* Main Content */}
            <div className="space-y-6">
              <h1 className="text-4xl md:text-6xl font-bold text-white drop-shadow-lg">
                Meet Alan, Your
                <span className="block bg-gradient-accent bg-clip-text text-transparent">
                  Finance Buddy
                </span>
              </h1>
              
              <p className="text-xl md:text-2xl text-white/90 max-w-2xl mx-auto leading-relaxed">
                Ready to level up your money game? Alan's here to make finance fun and help you build your financial future, one step at a time! 🚀
              </p>

              {/* Features Preview */}
              <div className="grid md:grid-cols-3 gap-6 mt-12">
                <Card className="p-6 bg-white/10 backdrop-blur border-white/20 text-white">
                  <div className="text-4xl mb-4">💰</div>
                  <h3 className="text-lg font-semibold mb-2">Smart Saving</h3>
                  <p className="text-white/80">Learn to save money like a pro with personalized goals</p>
                </Card>
                <Card className="p-6 bg-white/10 backdrop-blur border-white/20 text-white">
                  <div className="text-4xl mb-4">📈</div>
                  <h3 className="text-lg font-semibold mb-2">Credit Building</h3>
                  <p className="text-white/80">Build your credit score from the ground up</p>
                </Card>
                <Card className="p-6 bg-white/10 backdrop-blur border-white/20 text-white">
                  <div className="text-4xl mb-4">🎯</div>
                  <h3 className="text-lg font-semibold mb-2">Investment Plans</h3>
                  <p className="text-white/80">Start investing early and watch your money grow</p>
                </Card>
              </div>

              {/* CTA Button */}
              <div className="mt-12 space-y-4">
                <Button 
                  onClick={() => navigate(user ? "/dashboard" : "/auth")}
                  size="lg"
                  className="bg-white text-primary hover:bg-white/90 px-8 py-4 text-lg font-semibold shadow-glow transform transition-all hover:scale-105"
                >
                  {user ? "Go to Dashboard ✨" : "Start Your Journey with Alan ✨"}
                </Button>
                {!user && (
                  <p className="text-white/80 text-sm">
                    Already have an account? <button 
                      onClick={() => navigate("/auth")} 
                      className="underline hover:text-white"
                    >
                      Sign in here
                    </button>
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;