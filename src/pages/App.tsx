import { Tabs, TabsContent } from "@/components/ui/tabs";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import ProtectedRoute from "@/components/ProtectedRoute";

import Header from "@/components/Header";
import Dashboard from "@/pages/Dashboard";
import EducationContent from "@/components/EducationContent";
import { BadgesContent } from "@/components/BadgesContent";
import alanVideo from "@/assets/alan-video.mp4";

const AppPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, loading } = useAuth();

  // Get current tab from URL parameters
  const getCurrentTab = () => {
    const searchParams = new URLSearchParams(location.search);
    return searchParams.get('tab') || 'dashboard';
  };

  // Show loading state while checking authentication
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-hero flex items-center justify-center p-4">
        <div className="text-center text-white">
          <video 
            src={alanVideo} 
            autoPlay 
            loop 
            muted 
            className="w-24 h-24 mx-auto mb-4 animate-float rounded-full object-cover"
          />
          <p className="text-lg">Loading your finance journey...</p>
        </div>
      </div>
    );
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-4 py-8">
          <Tabs value={getCurrentTab()} className="w-full">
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

            <TabsContent value="badges" className="mt-6">
              <div className="max-w-6xl mx-auto">
                <BadgesContent />
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </ProtectedRoute>
  );
};

export default AppPage;