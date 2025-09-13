import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { AuthProvider } from "@/hooks/useAuth";
import Index from "./pages/Index";
import AppPage from "./pages/App";
import FinanceChallenge from "./pages/FinanceChallenge";
import ChallengeAnalysis from "./pages/ChallengeAnalysis";
import LongTermPlan from "./pages/LongTermPlan";
import Dashboard from "./pages/Dashboard";
import Auth from "./pages/Auth";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const router = createBrowserRouter(
  [
    { path: "/", element: <Index /> },
    { path: "/dashboard", element: <AppPage /> },
    { path: "/auth", element: <Auth /> },
    { path: "/challenge", element: <FinanceChallenge /> },
    { path: "/analysis", element: <ChallengeAnalysis /> },
    { path: "/plan", element: <LongTermPlan /> },
    { path: "*", element: <NotFound /> },
  ],
  { future: { v7_relativeSplatPath: true } }
);

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <RouterProvider router={router} future={{ v7_startTransition: true }} />
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
