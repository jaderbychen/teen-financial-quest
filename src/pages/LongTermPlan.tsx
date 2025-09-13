import { useState } from 'react';
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { HelpCircle, DollarSign, CreditCard, TrendingUp, ArrowLeft, Save, BookmarkPlus } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { useAuth } from "@/hooks/useAuth";
import { useFinancialPlans } from "@/hooks/useFinancialPlans";
import Header from "@/components/Header";
import alanCharacter from "@/assets/alan-character.png";

interface StickyNote {
  id: string;
  title: string;
  content: string;
  category: 'savings' | 'credit' | 'investment';
  helpText: string;
}

const LongTermPlan = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();
  const { savePlan, updateStepProgress, getStepProgress } = useFinancialPlans();
  
  const [saveDialogOpen, setSaveDialogOpen] = useState(false);
  const [planName, setPlanName] = useState('');
  const [planNotes, setPlanNotes] = useState('');
  const [saving, setSaving] = useState(false);
  
  // Check if this is a saved plan being viewed
  const savedPlan = location.state?.savedPlan;
  const isViewingSavedPlan = !!savedPlan;
  

  const stickyNotes: StickyNote[] = [
    // Savings
    {
      id: "s1",
      title: "Emergency Fund Goal",
      content: "Save $3,000 over 12 months ($250/month)",
      category: "savings",
      helpText: "An emergency fund covers 3-6 months of expenses and protects you from unexpected costs like car repairs or medical bills. It's your financial safety net!"
    },
    {
      id: "s2",
      title: "High-Yield Savings",
      content: "Open account with 4.5% APY",
      category: "savings",
      helpText: "High-yield savings accounts earn much more interest than regular savings. With compound interest, your money grows faster over time!"
    },
    {
      id: "s3",
      title: "Automatic Transfers",
      content: "Set up $250 monthly auto-save",
      category: "savings",
      helpText: "Automating savings means you pay yourself first. When it's automatic, you're more likely to stick to your goals and won't forget!"
    },
    // Credit
    {
      id: "c1",
      title: "Target Credit Score",
      content: "Build to 750+ FICO score",
      category: "credit",
      helpText: "A 750+ credit score gets you the best interest rates on loans, credit cards, and mortgages. This can save you thousands in the future!"
    },
    {
      id: "c2",
      title: "First Credit Card",
      content: "Apply for secured or student card",
      category: "credit",
      helpText: "Your first credit card helps build credit history. Use it for small purchases and pay it off in full each month to build good payment history."
    },
    {
      id: "c3",
      title: "Credit Utilization",
      content: "Keep usage below 10% of limit",
      category: "credit",
      helpText: "Credit utilization is how much of your credit limit you use. Keeping it low (under 10%) shows lenders you manage credit responsibly."
    },
    // Investment
    {
      id: "i1",
      title: "Start with Index Funds",
      content: "Invest $100/month in S&P 500",
      category: "investment",
      helpText: "Index funds track market performance and are perfect for beginners. The S&P 500 has historically returned about 10% annually over the long term."
    },
    {
      id: "i2",
      title: "Roth IRA Account",
      content: "Open retirement account, max $6,500/year",
      category: "investment",
      helpText: "A Roth IRA lets your investments grow tax-free! Starting early gives you decades of compound growth. Even small amounts now become huge later."
    },
    {
      id: "i3",
      title: "Diversification Plan",
      content: "70% stocks, 20% bonds, 10% REITs",
      category: "investment",
      helpText: "Diversification spreads risk across different investments. This balance gives growth potential while reducing volatility as you build wealth."
    }
  ];

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'savings':
        return 'bg-pink-pastel border-pink-pastel/50';
      case 'credit':
        return 'bg-yellow-pastel border-yellow-pastel/50';
      case 'investment':
        return 'bg-blue-pastel border-blue-pastel/50';
      default:
        return 'bg-muted';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'savings':
        return <DollarSign className="w-5 h-5" />;
      case 'credit':
        return <CreditCard className="w-5 h-5" />;
      case 'investment':
        return <TrendingUp className="w-5 h-5" />;
      default:
        return null;
    }
  };

  const getCategoryTitle = (category: string) => {
    switch (category) {
      case 'savings':
        return 'Savings Strategy';
      case 'credit':
        return 'Credit Building';
      case 'investment':
        return 'Investment Portfolio';
      default:
        return '';
    }
  };

  const categories = ['savings', 'credit', 'investment'] as const;

  const handleSavePlan = async () => {
    if (!planName.trim()) return;
    
    setSaving(true);
    const { error } = await savePlan(planName, stickyNotes, 'comprehensive', planNotes);
    
    if (!error) {
      setSaveDialogOpen(false);
      setPlanName('');
      setPlanNotes('');
    }
    setSaving(false);
  };

  const handleStepToggle = async (stepId: string, category: string, completed: boolean) => {
    if (isViewingSavedPlan && savedPlan) {
      await updateStepProgress(savedPlan.id, stepId, category, completed);
    }
  };

  const isStepCompleted = (stepId: string) => {
    if (isViewingSavedPlan && savedPlan) {
      return getStepProgress(savedPlan.id, stepId);
    }
    return false;
  };

  return (
    <div className="min-h-screen bg-muted/20">
      <Header />
      <div className="p-4">
        <div className="container max-w-7xl mx-auto py-8">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-between mb-6">
              <Button
                variant="outline"
                onClick={() => navigate(isViewingSavedPlan ? "/dashboard" : "/analysis")}
                className="flex items-center gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                {isViewingSavedPlan ? "Back to Dashboard" : "Back to Analysis"}
              </Button>
              <img 
                src={alanCharacter} 
                alt="Alan" 
                className="w-16 h-16 animate-pulse-soft"
              />
              <div className="flex gap-2">
                {!isViewingSavedPlan && user && (
                  <Dialog open={saveDialogOpen} onOpenChange={setSaveDialogOpen}>
                    <DialogTrigger asChild>
                      <Button variant="outline" className="flex items-center gap-2">
                        <BookmarkPlus className="w-4 h-4" />
                        Save Plan
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Save Your Financial Plan</DialogTitle>
                        <DialogDescription>
                          Save this plan to your dashboard so you can track your progress over time.
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <Label htmlFor="plan-name">Plan Name</Label>
                          <Input
                            id="plan-name"
                            placeholder="e.g., My 2024 Financial Goals"
                            value={planName}
                            onChange={(e) => setPlanName(e.target.value)}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="plan-notes">Notes (Optional)</Label>
                          <Textarea
                            id="plan-notes"
                            placeholder="Add any personal notes about this plan..."
                            value={planNotes}
                            onChange={(e) => setPlanNotes(e.target.value)}
                          />
                        </div>
                      </div>
                      <DialogFooter>
                        <Button variant="outline" onClick={() => setSaveDialogOpen(false)}>
                          Cancel
                        </Button>
                        <Button onClick={handleSavePlan} disabled={!planName.trim() || saving}>
                          {saving ? "Saving..." : "Save Plan"}
                        </Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                )}
                {!user && (
                  <Button 
                    variant="outline" 
                    onClick={() => navigate('/auth')}
                    className="flex items-center gap-2"
                  >
                    <Save className="w-4 h-4" />
                    Sign in to Save
                  </Button>
                )}
              </div>
            </div>
            
            <h1 className="text-4xl font-bold mb-4">
              {isViewingSavedPlan ? `${savedPlan.plan_name}` : "Your Personal Financial Roadmap"}
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              {isViewingSavedPlan 
                ? "Track your progress on each step and update your status as you complete them!"
                : "Here's your comprehensive 3-module plan to build a strong financial foundation. Click the question marks to learn more about each step!"
              }
            </p>
          </div>

          {/* Digital Whiteboard */}
          <div className="grid lg:grid-cols-3 gap-8">
            {categories.map((category) => (
              <div key={category} className="space-y-4">
                {/* Column Header */}
                <div className="flex items-center gap-3 mb-6">
                  <div className={`p-3 rounded-lg ${getCategoryColor(category)}`}>
                    {getCategoryIcon(category)}
                  </div>
                  <h2 className="text-2xl font-bold">{getCategoryTitle(category)}</h2>
                </div>

                {/* Sticky Notes */}
                <div className="space-y-4">
                  {stickyNotes
                    .filter(note => note.category === category)
                    .map((note) => {
                      const stepCompleted = isStepCompleted(note.id);
                      return (
                        <Card
                          key={note.id}
                          className={`p-4 ${getCategoryColor(note.category)} shadow-card hover:shadow-soft transition-all duration-200 transform hover:-rotate-1 cursor-default relative group ${stepCompleted ? 'opacity-75' : ''}`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex-1">
                              {isViewingSavedPlan && (
                                <div className="mb-2">
                                  <label className="flex items-center gap-2 cursor-pointer">
                                    <input
                                      type="checkbox"
                                      checked={stepCompleted}
                                      onChange={(e) => handleStepToggle(note.id, note.category, e.target.checked)}
                                      className="rounded border-border"
                                    />
                                    <span className="text-xs text-muted-foreground">
                                      {stepCompleted ? 'Completed' : 'Mark as complete'}
                                    </span>
                                  </label>
                                </div>
                              )}
                              <h3 className={`font-semibold text-sm mb-2 ${stepCompleted ? 'line-through' : ''}`}>
                                {note.title}
                              </h3>
                              <p className={`text-sm ${stepCompleted ? 'line-through' : ''}`}>
                                {note.content}
                              </p>
                            </div>
                        
                        <Popover>
                          <PopoverTrigger asChild>
                            <Button
                              variant="outline"
                              size="sm"
                              className="text-xs px-2 py-1 h-auto opacity-80 hover:opacity-100 transition-opacity"
                            >
                              Learn about it
                            </Button>
                          </PopoverTrigger>
                          <PopoverContent align="start" side="bottom" className="z-[9999] w-80 p-3">
                            <p className="text-sm">{note.helpText}</p>
                          </PopoverContent>
                            </Popover>
                          </div>
                        </Card>
                      );
                    })}
                </div>
              </div>
            ))}
          </div>

          {/* Summary Footer */}
          <Card className="mt-12 p-6 bg-gradient-secondary">
            <div className="text-center space-y-4">
              <h3 className="text-xl font-bold">🎉 You're All Set!</h3>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                {isViewingSavedPlan 
                  ? "Keep tracking your progress and celebrating each milestone. You've got this! 💪"
                  : "This plan will help you build a strong financial foundation. Remember, small consistent actions lead to big results over time. You've got this! 💪"
                }
              </p>
              <div className="flex flex-wrap justify-center gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-pink-pastel rounded-full"></div>
                  <span>Emergency Fund Ready</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-yellow-pastel rounded-full"></div>
                  <span>Credit Score Building</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-blue-pastel rounded-full"></div>
                  <span>Investment Growing</span>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default LongTermPlan;