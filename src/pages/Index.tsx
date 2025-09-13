import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import Header from "@/components/Header";
import Dashboard from "@/pages/Dashboard";
import EducationContent from "@/components/EducationContent";
import alanCharacter from "@/assets/alan-character.png";

const Index = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  // If user is not authenticated, show the landing page
  if (!user) {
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
                    onClick={() => navigate("/auth")}
                    size="lg"
                    className="bg-white text-primary hover:bg-white/90 px-8 py-4 text-lg font-semibold shadow-glow transform transition-all hover:scale-105"
                  >
                    Start Your Journey with Alan ✨
                  </Button>
                  <p className="text-white/80 text-sm">
                    Already have an account? <button 
                      onClick={() => navigate("/auth")} 
                      className="underline hover:text-white"
                    >
                      Sign in here
                    </button>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // If user is authenticated, show the main dashboard with tabs
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="container mx-auto px-4 py-8">
        {/* Header with Navigation */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <img 
              src={alanCharacter} 
              alt="Alan - Your Finance Assistant" 
              className="w-16 h-16 animate-float drop-shadow-glow rounded-full"
            />
            <div>
              <h1 className="text-2xl font-bold">Finance Buddy</h1>
              <p className="text-muted-foreground text-sm">
                Continue your financial journey with Alan
              </p>
            </div>
          </div>
          
          {/* Navigation Tabs */}
          <Tabs defaultValue="dashboard" className="w-auto">
            <TabsList className="grid grid-cols-2 h-12 p-1 bg-card border shadow-lg">
              <TabsTrigger value="dashboard" className="flex items-center gap-2 h-10 px-6 text-base font-semibold data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-md transition-all">
                🎯 Dashboard
              </TabsTrigger>
              <TabsTrigger value="education" className="flex items-center gap-2 h-10 px-6 text-base font-semibold data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-md transition-all">
                📚 Education
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        {/* Tab Content */}
        <Tabs defaultValue="dashboard" className="w-full">
          <TabsContent value="dashboard" className="mt-6">
            <Dashboard />
          </TabsContent>

          <TabsContent value="education" className="mt-6">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-8">
                <h2 className="text-2xl font-bold mb-2">📚 Finance Learning Hub</h2>
                <p className="text-muted-foreground">
                  Master personal finance with fun, bite-sized lessons from Alan!
                </p>
              </div>
              <EducationContent />
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Index;