import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { HelpCircle, DollarSign, CreditCard, TrendingUp, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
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
  const [selectedHelp, setSelectedHelp] = useState<string | null>(null);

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

  return (
    <div className="min-h-screen bg-muted/20 p-4">
      <div className="container max-w-7xl mx-auto py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-between mb-6">
            <Button
              variant="outline"
              onClick={() => navigate("/analysis")}
              className="flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Analysis
            </Button>
            <img 
              src={alanCharacter} 
              alt="Alan" 
              className="w-16 h-16 animate-pulse-soft"
            />
            <div className="w-24"></div> {/* Spacer for alignment */}
          </div>
          
          <h1 className="text-4xl font-bold mb-4">Your Personal Financial Roadmap</h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Here's your comprehensive 3-module plan to build a strong financial foundation. Click the question marks to learn more about each step!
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
                  .map((note) => (
                    <Card
                      key={note.id}
                      className={`p-4 ${getCategoryColor(note.category)} shadow-card hover:shadow-soft transition-all duration-200 transform hover:-rotate-1 cursor-default relative group`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex-1">
                          <h3 className="font-semibold text-sm mb-2">{note.title}</h3>
                          <p className="text-sm">{note.content}</p>
                        </div>
                        
                        <Button
                          variant="ghost"
                          size="sm"
                          className="p-1 h-6 w-6 opacity-60 hover:opacity-100 transition-opacity"
                          onClick={() => setSelectedHelp(selectedHelp === note.id ? null : note.id)}
                        >
                          <HelpCircle className="w-4 h-4" />
                        </Button>
                      </div>

                      {/* Help Tooltip */}
                      {selectedHelp === note.id && (
                        <div className="absolute top-full left-0 right-0 mt-2 p-3 bg-white border border-border rounded-lg shadow-glow z-50 text-xs max-w-xs">
                          <p className="text-foreground">{note.helpText}</p>
                          <div className="absolute -top-2 left-4 w-4 h-4 bg-white border-l border-t border-border rotate-45"></div>
                        </div>
                      )}
                    </Card>
                  ))}
              </div>
            </div>
          ))}
        </div>

        {/* Summary Footer */}
        <Card className="mt-12 p-6 bg-gradient-secondary">
          <div className="text-center space-y-4">
            <h3 className="text-xl font-bold">🎉 You're All Set!</h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              This plan will help you build a strong financial foundation. Remember, small consistent actions lead to big results over time. You've got this! 💪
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
  );
};

export default LongTermPlan;