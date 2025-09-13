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
import { HelpCircle, DollarSign, CreditCard, TrendingUp, ArrowLeft, Save, BookmarkPlus, Target } from "lucide-react";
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

interface ActionPlan {
  overview: string;
  timeline: string;
  monthlyActions: Array<{
    month: number;
    title: string;
    actions: string[];
  }>;
  dailyHabits: string[];
  milestones: Array<{
    timeframe: string;
    goal: string;
  }>;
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
  const [actionPlanOpen, setActionPlanOpen] = useState(false);
  const [selectedGoal, setSelectedGoal] = useState<StickyNote | null>(null);
  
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

  const getActionPlan = (goal: StickyNote): ActionPlan => {
    const actionPlans: Record<string, ActionPlan> = {
      "s1": { // Emergency Fund Goal
        overview: "Build a $3,000 emergency fund by saving $250 per month for 12 months.",
        timeline: "12 months",
        monthlyActions: [
          { month: 1, title: "Foundation Setup", actions: ["Open high-yield savings account", "Set up automatic transfer of $250/month", "Track all expenses for baseline"] },
          { month: 2, title: "Habit Building", actions: ["Review and optimize spending", "Find $50 in expense cuts", "Increase transfer to $275/month"] },
          { month: 3, title: "Progress Check", actions: ["Review progress ($750 saved)", "Adjust budget if needed", "Research additional income sources"] },
          { month: 4, title: "Mid-Point Push", actions: ["Celebrate $1,000 milestone", "Consider side income opportunities", "Maintain $250+ monthly savings"] },
          { month: 6, title: "Halfway Milestone", actions: ["Review account ($1,500 saved)", "Reassess monthly budget", "Plan for any seasonal expenses"] },
          { month: 9, title: "Final Quarter", actions: ["Track progress ($2,250 saved)", "Plan for holiday expenses", "Consider increasing contributions"] },
          { month: 12, title: "Goal Achievement", actions: ["Celebrate $3,000 goal!", "Plan next savings target", "Review emergency fund policy"] }
        ],
        dailyHabits: [
          "Check account balance weekly",
          "Track daily expenses",
          "Pack lunch instead of buying out",
          "Avoid impulse purchases",
          "Review budget every Sunday"
        ],
        milestones: [
          { timeframe: "Month 1", goal: "$250 saved + automated system" },
          { timeframe: "Month 4", goal: "$1,000 milestone reached" },
          { timeframe: "Month 6", goal: "$1,500 halfway point" },
          { timeframe: "Month 12", goal: "$3,000 emergency fund complete" }
        ]
      },
      "s2": { // High-Yield Savings
        overview: "Open and optimize a high-yield savings account earning 4.5% APY to maximize your money's growth.",
        timeline: "2-4 weeks setup, ongoing optimization",
        monthlyActions: [
          { month: 1, title: "Research & Setup", actions: ["Research top 5 high-yield savings banks", "Compare APY rates and fees", "Open account with highest rate", "Transfer emergency fund money"] },
          { month: 2, title: "Optimization", actions: ["Set up direct deposit portion", "Link to checking account", "Test transfer times", "Update all automatic payments"] },
          { month: 3, title: "Monitoring", actions: ["Track interest earned", "Compare rates with competitors", "Ensure all features work properly"] },
          { month: 6, title: "Rate Review", actions: ["Check if better rates available", "Calculate total interest earned", "Consider additional high-yield products"] }
        ],
        dailyHabits: [
          "Check account balance weekly",
          "Monitor interest rates monthly",
          "Keep eye on promotional rates",
          "Maintain minimum balance requirements"
        ],
        milestones: [
          { timeframe: "Week 1", goal: "Research completed, bank selected" },
          { timeframe: "Week 2", goal: "Account opened and funded" },
          { timeframe: "Month 1", goal: "All funds transferred, earning 4.5%" },
          { timeframe: "Month 6", goal: "Significant interest earned vs old account" }
        ]
      },
      "s3": { // Automatic Transfers
        overview: "Set up automated savings of $250 monthly to ensure consistent progress toward financial goals.",
        timeline: "1 week setup, ongoing maintenance",
        monthlyActions: [
          { month: 1, title: "Initial Setup", actions: ["Calculate exact transfer amount", "Set up automatic transfer on payday", "Schedule to savings account", "Test first transfer"] },
          { month: 2, title: "Fine-tuning", actions: ["Adjust transfer timing if needed", "Monitor account balances", "Ensure no overdrafts", "Optimize transfer amount"] },
          { month: 3, title: "Expansion", actions: ["Consider additional auto-transfers", "Set up goal-specific savings", "Review and increase if possible"] },
          { month: 6, title: "System Review", actions: ["Evaluate automation effectiveness", "Adjust amounts based on income changes", "Add new automated savings goals"] }
        ],
        dailyHabits: [
          "Check that transfers completed successfully",
          "Monitor checking account balance",
          "Avoid touching automated savings",
          "Track progress toward goals weekly"
        ],
        milestones: [
          { timeframe: "Week 1", goal: "Automation set up and tested" },
          { timeframe: "Month 1", goal: "First automated transfer completed" },
          { timeframe: "Month 3", goal: "System running smoothly" },
          { timeframe: "Month 6", goal: "$1,500+ saved automatically" }
        ]
      },
      "c1": { // Target Credit Score
        overview: "Build your credit score to 750+ through consistent good habits and strategic credit management.",
        timeline: "12-18 months",
        monthlyActions: [
          { month: 1, title: "Baseline Assessment", actions: ["Check credit score on all 3 bureaus", "Review credit reports for errors", "Dispute any inaccuracies found", "Create credit monitoring alerts"] },
          { month: 2, title: "Payment Optimization", actions: ["Set up autopay for all credit accounts", "Pay down high balances", "Never miss any payments", "Pay before due dates"] },
          { month: 3, title: "Utilization Management", actions: ["Keep all cards under 10% utilization", "Pay balances multiple times per month", "Request credit limit increases", "Consider balance transfers if needed"] },
          { month: 6, title: "Mid-Year Review", actions: ["Check score improvement", "Review payment history", "Optimize credit mix if needed", "Plan next phase improvements"] },
          { month: 9, title: "Score Acceleration", actions: ["Fine-tune utilization ratios", "Consider becoming authorized user", "Keep old accounts open", "Monitor score trends"] },
          { month: 12, title: "Goal Assessment", actions: ["Celebrate score improvements", "Plan for 750+ if not reached", "Prepare for major credit applications"] }
        ],
        dailyHabits: [
          "Never miss payment due dates",
          "Check credit card balances weekly",
          "Pay down balances before statements close",
          "Monitor credit score monthly",
          "Avoid new credit inquiries unless necessary"
        ],
        milestones: [
          { timeframe: "Month 3", goal: "Payment history perfected" },
          { timeframe: "Month 6", goal: "Score increased 50+ points" },
          { timeframe: "Month 9", goal: "Utilization under 10% consistently" },
          { timeframe: "Month 12-18", goal: "750+ credit score achieved" }
        ]
      },
      "c2": { // First Credit Card
        overview: "Obtain and responsibly use your first credit card to begin building positive credit history.",
        timeline: "2-4 weeks application, 6+ months building history",
        monthlyActions: [
          { month: 1, title: "Application Process", actions: ["Research beginner-friendly cards", "Apply for secured or student card", "Gather required documents", "Submit application and wait for approval"] },
          { month: 2, title: "Responsible Usage Start", actions: ["Make first small purchase", "Set up autopay for full balance", "Keep utilization under 10%", "Track all spending"] },
          { month: 3, title: "Habit Development", actions: ["Use card for regular expenses", "Pay off immediately after purchases", "Never carry a balance", "Monitor credit report updates"] },
          { month: 6, title: "Progress Review", actions: ["Check credit score improvement", "Consider requesting credit limit increase", "Evaluate card benefits usage", "Plan for potential upgrade"] }
        ],
        dailyHabits: [
          "Only charge what you can pay off immediately",
          "Check balance every few days",
          "Pay off purchases right away or weekly",
          "Never spend more than you have",
          "Track spending to stay under 10% utilization"
        ],
        milestones: [
          { timeframe: "Week 2", goal: "Credit card application approved" },
          { timeframe: "Month 1", goal: "First purchase made and paid off" },
          { timeframe: "Month 3", goal: "Perfect payment history established" },
          { timeframe: "Month 6", goal: "Credit score begins improving" }
        ]
      },
      "c3": { // Credit Utilization
        overview: "Maintain credit utilization below 10% across all cards to optimize your credit score impact.",
        timeline: "Ongoing practice, results in 1-3 months",
        monthlyActions: [
          { month: 1, title: "Current State Analysis", actions: ["Calculate current utilization on each card", "Identify cards over 10%", "Create paydown plan", "Set up balance alerts"] },
          { month: 2, title: "Strategic Paydowns", actions: ["Pay down highest utilization cards first", "Consider multiple payments per month", "Request credit limit increases", "Track utilization weekly"] },
          { month: 3, title: "Maintenance System", actions: ["Establish payment schedule", "Use cards for small purchases only", "Pay before statement closes", "Monitor score improvements"] },
          { month: 6, title: "Advanced Optimization", actions: ["Fine-tune timing of payments", "Spread utilization across cards", "Maintain under 5% if possible", "Plan for large purchases"] }
        ],
        dailyHabits: [
          "Check credit card balances daily",
          "Make payments immediately after purchases",
          "Never charge more than 10% of limit",
          "Pay before statement closing dates",
          "Track utilization percentage weekly"
        ],
        milestones: [
          { timeframe: "Week 2", goal: "All cards identified and limits known" },
          { timeframe: "Month 1", goal: "Payment strategy implemented" },
          { timeframe: "Month 2", goal: "All cards under 10% utilization" },
          { timeframe: "Month 3", goal: "Credit score improvement visible" }
        ]
      },
      "i1": { // Start with Index Funds
        overview: "Begin investing $100 monthly in S&P 500 index funds to start building long-term wealth.",
        timeline: "1-2 weeks setup, ongoing monthly contributions",
        monthlyActions: [
          { month: 1, title: "Investment Account Setup", actions: ["Research brokerage platforms", "Open investment account", "Fund account with initial $100", "Purchase first S&P 500 index fund shares"] },
          { month: 2, title: "Automation Implementation", actions: ["Set up automatic monthly investments", "Choose dollar-cost averaging strategy", "Review fund performance", "Understand market volatility"] },
          { month: 3, title: "Education & Monitoring", actions: ["Learn about index fund basics", "Track investment performance", "Read about market trends", "Stay disciplined during fluctuations"] },
          { month: 6, title: "Portfolio Review", actions: ["Review 6-month performance", "Consider increasing contributions", "Learn about other index funds", "Plan investment increases"] },
          { month: 12, title: "Annual Assessment", actions: ["Calculate total returns", "Review investment strategy", "Consider expanding to other funds", "Plan next year's goals"] }
        ],
        dailyHabits: [
          "Don't check balance daily (reduces anxiety)",
          "Read financial news weekly",
          "Stick to monthly contribution schedule",
          "Learn one new investing concept weekly",
          "Avoid emotional trading decisions"
        ],
        milestones: [
          { timeframe: "Week 1", goal: "Investment account opened and funded" },
          { timeframe: "Month 1", goal: "First $100 invested in S&P 500" },
          { timeframe: "Month 3", goal: "$300 invested with automated system" },
          { timeframe: "Month 12", goal: "$1,200+ invested with market growth" }
        ]
      },
      "i2": { // Roth IRA Account
        overview: "Open a Roth IRA and work toward maximizing the annual $6,500 contribution limit for tax-free retirement growth.",
        timeline: "1-2 weeks setup, ongoing contributions throughout year",
        monthlyActions: [
          { month: 1, title: "Account Opening", actions: ["Research Roth IRA providers", "Open account with low-cost broker", "Make initial contribution", "Choose investment options"] },
          { month: 2, title: "Contribution Strategy", actions: ["Calculate monthly contribution needed for max", "Set up automatic contributions", "Choose index funds for IRA", "Understand tax benefits"] },
          { month: 3, title: "Investment Selection", actions: ["Research age-appropriate allocations", "Implement simple portfolio", "Set up automatic rebalancing", "Track contribution limits"] },
          { month: 6, title: "Mid-Year Review", actions: ["Review contribution progress", "Assess investment performance", "Adjust monthly contributions if needed", "Plan for end-of-year catch-up"] },
          { month: 12, title: "Annual Maximization", actions: ["Ensure maximum contribution made", "Plan next year's IRA strategy", "Consider Roth conversion options", "Review total account growth"] }
        ],
        dailyHabits: [
          "Automate contributions to avoid forgetting",
          "Don't touch retirement funds early",
          "Learn about retirement planning weekly",
          "Track progress toward annual maximum",
          "Celebrate long-term thinking"
        ],
        milestones: [
          { timeframe: "Week 2", goal: "Roth IRA opened and funded" },
          { timeframe: "Month 3", goal: "Automatic contributions established" },
          { timeframe: "Month 6", goal: "Halfway to annual maximum" },
          { timeframe: "Month 12", goal: "$6,500 maximum contribution achieved" }
        ]
      },
      "i3": { // Diversification Plan
        overview: "Implement a balanced portfolio of 70% stocks, 20% bonds, and 10% REITs for optimal risk-adjusted returns.",
        timeline: "2-4 weeks implementation, quarterly rebalancing",
        monthlyActions: [
          { month: 1, title: "Portfolio Design", actions: ["Research asset allocation models", "Select specific funds for each category", "Calculate target dollar amounts", "Begin implementing allocation"] },
          { month: 2, title: "Implementation Phase", actions: ["Purchase stock index funds (70%)", "Add bond index funds (20%)", "Include REIT funds (10%)", "Set up automatic investing"] },
          { month: 3, title: "Monitoring Setup", actions: ["Track allocation percentages", "Set up rebalancing alerts", "Monitor fund performance", "Learn about correlation benefits"] },
          { month: 6, title: "First Rebalancing", actions: ["Review current allocation", "Rebalance back to target", "Assess performance vs benchmarks", "Adjust contribution ratios"] },
          { month: 12, title: "Annual Review", actions: ["Evaluate full-year performance", "Consider allocation adjustments", "Review fund expenses", "Plan next year's strategy"] }
        ],
        dailyHabits: [
          "Check allocation monthly, not daily",
          "Maintain discipline during market swings",
          "Continue regular contributions",
          "Learn about different asset classes",
          "Focus on long-term goals, not short-term volatility"
        ],
        milestones: [
          { timeframe: "Week 2", goal: "Portfolio allocation plan finalized" },
          { timeframe: "Month 1", goal: "All three asset classes purchased" },
          { timeframe: "Month 3", goal: "Target allocation achieved" },
          { timeframe: "Month 6", goal: "First successful rebalancing completed" }
        ]
      }
    };

    return actionPlans[goal.id] || {
      overview: "Detailed action plan coming soon!",
      timeline: "TBD",
      monthlyActions: [],
      dailyHabits: [],
      milestones: []
    };
  };

  const handleTakeAction = (goal: StickyNote) => {
    setSelectedGoal(goal);
    setActionPlanOpen(true);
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
                         
                            <div className="flex flex-col gap-2">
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
                              
                              <Button
                                variant="default"
                                size="sm"
                                onClick={() => handleTakeAction(note)}
                                className="text-xs px-2 py-1 h-auto flex items-center gap-1"
                              >
                                <Target className="w-3 h-3" />
                                Take Actions
                              </Button>
                            </div>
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

          {/* Action Plan Dialog */}
          <Dialog open={actionPlanOpen} onOpenChange={setActionPlanOpen}>
            <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
              {selectedGoal && (
                <>
                  <DialogHeader>
                    <DialogTitle className="flex items-center gap-3 text-xl">
                      <div className={`p-2 rounded-lg ${getCategoryColor(selectedGoal.category)}`}>
                        {getCategoryIcon(selectedGoal.category)}
                      </div>
                      Action Plan: {selectedGoal.title}
                    </DialogTitle>
                    <DialogDescription className="text-base">
                      {selectedGoal.content}
                    </DialogDescription>
                  </DialogHeader>

                  <div className="space-y-6 mt-6">
                    {(() => {
                      const actionPlan = getActionPlan(selectedGoal);
                      return (
                        <>
                          {/* Overview */}
                          <Card className="p-4 bg-muted/50">
                            <h3 className="font-semibold mb-2 flex items-center gap-2">
                              🎯 Overview
                            </h3>
                            <p className="text-sm text-muted-foreground mb-2">{actionPlan.overview}</p>
                            <p className="text-sm font-medium">Timeline: {actionPlan.timeline}</p>
                          </Card>

                          {/* Monthly Action Plan */}
                          {actionPlan.monthlyActions.length > 0 && (
                            <div>
                              <h3 className="font-semibold mb-4 flex items-center gap-2">
                                📅 Monthly Action Plan
                              </h3>
                              <div className="grid gap-4 md:grid-cols-2">
                                {actionPlan.monthlyActions.map((monthPlan) => (
                                  <Card key={monthPlan.month} className="p-4">
                                    <h4 className="font-medium mb-2">
                                      Month {monthPlan.month}: {monthPlan.title}
                                    </h4>
                                    <ul className="space-y-1">
                                      {monthPlan.actions.map((action, index) => (
                                        <li key={index} className="text-sm text-muted-foreground flex items-start gap-2">
                                          <span className="text-primary mt-1">•</span>
                                          <span>{action}</span>
                                        </li>
                                      ))}
                                    </ul>
                                  </Card>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Daily Habits */}
                          {actionPlan.dailyHabits.length > 0 && (
                            <Card className="p-4">
                              <h3 className="font-semibold mb-3 flex items-center gap-2">
                                ⚡ Daily Habits for Success
                              </h3>
                              <div className="grid gap-2 md:grid-cols-2">
                                {actionPlan.dailyHabits.map((habit, index) => (
                                  <div key={index} className="flex items-start gap-2 text-sm">
                                    <span className="text-green-500 mt-1">✓</span>
                                    <span>{habit}</span>
                                  </div>
                                ))}
                              </div>
                            </Card>
                          )}

                          {/* Milestones */}
                          {actionPlan.milestones.length > 0 && (
                            <Card className="p-4">
                              <h3 className="font-semibold mb-3 flex items-center gap-2">
                                🏆 Key Milestones
                              </h3>
                              <div className="space-y-3">
                                {actionPlan.milestones.map((milestone, index) => (
                                  <div key={index} className="flex items-center gap-3">
                                    <div className="w-3 h-3 bg-primary rounded-full flex-shrink-0"></div>
                                    <div className="flex-1">
                                      <span className="font-medium text-sm">{milestone.timeframe}:</span>
                                      <span className="text-sm text-muted-foreground ml-2">{milestone.goal}</span>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </Card>
                          )}
                        </>
                      );
                    })()}
                  </div>

                  <DialogFooter>
                    <Button onClick={() => setActionPlanOpen(false)}>
                      Got it, let's do this! 🚀
                    </Button>
                  </DialogFooter>
                </>
              )}
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </div>
  );
};

export default LongTermPlan;