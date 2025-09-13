import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  BookOpen, 
  CreditCard, 
  PiggyBank, 
  TrendingUp, 
  DollarSign, 
  Target,
  Award,
  CheckCircle,
  Lock
} from 'lucide-react';

interface EducationModule {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  estimatedTime: string;
  topics: string[];
  content: {
    introduction: string;
    keyPoints: string[];
    examples: string[];
    tips: string[];
  };
  unlocked: boolean;
}

const educationModules: EducationModule[] = [
  {
    id: 'credit-basics',
    title: 'Credit Fundamentals',
    description: 'Master the basics of credit scores, credit cards, and building good credit',
    icon: <CreditCard className="w-6 h-6" />,
    difficulty: 'Beginner',
    estimatedTime: '15 min',
    topics: ['Credit Score', 'Credit Cards', 'Credit History', 'Credit Utilization'],
    unlocked: true,
    content: {
      introduction: "Credit is essentially borrowing money with the promise to pay it back later, usually with interest. Your credit score (300-850) shows lenders how trustworthy you are with money!",
      keyPoints: [
        "Credit scores range from 300-850, with higher scores being better",
        "Payment history is the #1 factor affecting your credit score",
        "Keep credit utilization below 30% of your limit",
        "Good credit opens doors to better rates and opportunities"
      ],
      examples: [
        "If you have a $1,000 credit limit, try to keep your balance under $300",
        "Paying bills on time every month can raise your score by 100+ points over time",
        "A 750 credit score might get you a 4% car loan vs 8% with a 600 score"
      ],
      tips: [
        "Set up automatic payments to never miss a due date",
        "Check your credit report annually for free at AnnualCreditReport.com",
        "Start with a secured credit card if you have no credit history",
        "Don't close old credit cards - they help your credit age"
      ]
    }
  },
  {
    id: 'saving-strategies',
    title: 'Smart Saving Strategies',
    description: 'Learn how to save effectively and build your emergency fund',
    icon: <PiggyBank className="w-6 h-6" />,
    difficulty: 'Beginner',
    estimatedTime: '12 min',
    topics: ['Emergency Fund', 'Savings Accounts', 'Budgeting', 'Pay Yourself First'],
    unlocked: true,
    content: {
      introduction: "Saving money is the foundation of financial health! It's about setting money aside for future needs and creating a safety net for life's surprises.",
      keyPoints: [
        "Aim for 3-6 months of expenses in your emergency fund",
        "Pay yourself first - save before spending on wants",
        "Use high-yield savings accounts to earn more interest",
        "Automate your savings to make it effortless"
      ],
      examples: [
        "If your monthly expenses are $2,000, aim for $6,000-$12,000 emergency fund",
        "Save $200 from each $2,000 paycheck before other expenses",
        "A high-yield account at 4% vs 0.5% = $35 more per year on $1,000"
      ],
      tips: [
        "Start small - even $25/month builds the savings habit",
        "Use the 50/30/20 rule: 50% needs, 30% wants, 20% savings",
        "Keep emergency funds in a separate account to avoid temptation",
        "Celebrate savings milestones - you're building your future!"
      ]
    }
  },
  {
    id: 'investment-basics',
    title: 'Investment Fundamentals',
    description: 'Start your investment journey with stocks, bonds, and retirement accounts',
    icon: <TrendingUp className="w-6 h-6" />,
    difficulty: 'Intermediate',
    estimatedTime: '20 min',
    topics: ['Stocks', 'Bonds', '401(k)', 'Compound Interest', 'Diversification'],
    unlocked: false,
    content: {
      introduction: "Investing is how you make your money work for you! By putting money into assets that can grow over time, you're building wealth for your future self.",
      keyPoints: [
        "Start early - time is your biggest advantage with investing",
        "Diversification reduces risk by spreading investments",
        "Compound interest can turn small amounts into large sums over time",
        "Don't try to time the market - consistency beats perfection"
      ],
      examples: [
        "$100/month invested at 7% return = $87,000 after 20 years",
        "A diversified portfolio might include 70% stocks, 30% bonds",
        "401(k) employer match is free money - always get the full match!"
      ],
      tips: [
        "Start with low-cost index funds for instant diversification",
        "Contribute enough to your 401(k) to get the full employer match",
        "Don't panic during market downturns - stay the course",
        "Increase contributions when you get raises"
      ]
    }
  },
  {
    id: 'advanced-planning',
    title: 'Advanced Financial Planning',
    description: 'Estate planning, tax strategies, and wealth building techniques',
    icon: <Target className="w-6 h-6" />,
    difficulty: 'Advanced',
    estimatedTime: '25 min',
    topics: ['Tax Planning', 'Estate Planning', 'Wealth Building', 'Risk Management'],
    unlocked: false,
    content: {
      introduction: "Advanced financial planning involves sophisticated strategies to maximize wealth, minimize taxes, and protect your financial legacy.",
      keyPoints: [
        "Tax-advantaged accounts can save thousands in taxes",
        "Estate planning protects your assets and family",
        "Insurance is crucial for risk management",
        "Rebalancing keeps your portfolio on track"
      ],
      examples: [
        "Roth IRA: Pay taxes now, withdraw tax-free in retirement",
        "Life insurance can replace income if something happens to you",
        "Rebalancing: If stocks grow to 80% of portfolio, sell some and buy bonds"
      ],
      tips: [
        "Max out retirement accounts before taxable investing",
        "Review and update beneficiaries regularly",
        "Consider working with a fee-only financial advisor",
        "Estate planning isn't just for the wealthy"
      ]
    }
  }
];

const EducationContent = () => {
  const [selectedModule, setSelectedModule] = useState<EducationModule | null>(null);
  const [completedModules, setCompletedModules] = useState<Set<string>>(new Set());

  const handleCompleteModule = (moduleId: string) => {
    setCompletedModules(prev => new Set([...prev, moduleId]));
    // Unlock next module logic
    const currentIndex = educationModules.findIndex(m => m.id === moduleId);
    if (currentIndex < educationModules.length - 1) {
      educationModules[currentIndex + 1].unlocked = true;
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner': return 'bg-green-100 text-green-800';
      case 'Intermediate': return 'bg-yellow-100 text-yellow-800';
      case 'Advanced': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const overallProgress = (completedModules.size / educationModules.length) * 100;

  if (selectedModule) {
    return (
      <div className="space-y-6">
        {/* Back Button */}
        <Button 
          variant="outline" 
          onClick={() => setSelectedModule(null)}
          className="mb-4"
        >
          ← Back to Learning Hub
        </Button>

        {/* Module Content */}
        <Card className="max-w-4xl">
          <CardHeader>
            <div className="flex items-start gap-4">
              <div className="p-3 bg-primary/10 rounded-lg">
                {selectedModule.icon}
              </div>
              <div className="flex-1">
                <CardTitle className="text-2xl mb-2">{selectedModule.title}</CardTitle>
                <CardDescription className="text-base mb-4">
                  {selectedModule.description}
                </CardDescription>
                <div className="flex gap-2 flex-wrap">
                  <Badge className={getDifficultyColor(selectedModule.difficulty)}>
                    {selectedModule.difficulty}
                  </Badge>
                  <Badge variant="outline">
                    ⏱️ {selectedModule.estimatedTime}
                  </Badge>
                </div>
              </div>
            </div>
          </CardHeader>

          <CardContent className="space-y-8">
            {/* Introduction */}
            <div className="bg-accent/20 p-6 rounded-lg">
              <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
                <BookOpen className="w-5 h-5" />
                Introduction
              </h3>
              <p className="text-foreground leading-relaxed">
                {selectedModule.content.introduction}
              </p>
            </div>

            {/* Key Points */}
            <div>
              <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
                <CheckCircle className="w-5 h-5" />
                Key Points to Remember
              </h3>
              <div className="grid gap-3">
                {selectedModule.content.keyPoints.map((point, index) => (
                  <div key={index} className="flex items-start gap-3 p-4 bg-card rounded-lg border">
                    <div className="w-6 h-6 bg-primary/20 rounded-full flex items-center justify-center text-sm font-semibold text-primary">
                      {index + 1}
                    </div>
                    <p className="flex-1">{point}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Examples */}
            <div>
              <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
                <DollarSign className="w-5 h-5" />
                Real-World Examples
              </h3>
              <div className="space-y-3">
                {selectedModule.content.examples.map((example, index) => (
                  <div key={index} className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-400">
                    <p className="text-blue-900">{example}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Tips */}
            <div>
              <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
                <Award className="w-5 h-5" />
                Pro Tips
              </h3>
              <div className="grid md:grid-cols-2 gap-3">
                {selectedModule.content.tips.map((tip, index) => (
                  <div key={index} className="bg-green-50 p-4 rounded-lg">
                    <p className="text-green-800">💡 {tip}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Complete Button */}
            <div className="text-center pt-6">
              {completedModules.has(selectedModule.id) ? (
                <div className="flex items-center justify-center gap-2 text-green-600">
                  <CheckCircle className="w-5 h-5" />
                  <span className="font-semibold">Module Completed! 🎉</span>
                </div>
              ) : (
                <Button 
                  size="lg"
                  onClick={() => handleCompleteModule(selectedModule.id)}
                  className="px-8"
                >
                  Mark as Complete
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Progress Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BookOpen className="w-6 h-6" />
            Your Learning Progress
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex justify-between text-sm">
              <span>Overall Progress</span>
              <span>{Math.round(overallProgress)}% Complete</span>
            </div>
            <Progress value={overallProgress} className="h-3" />
            <div className="flex justify-between text-sm text-muted-foreground">
              <span>{completedModules.size} of {educationModules.length} modules completed</span>
              <span>{4 - completedModules.size} modules remaining</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Learning Modules */}
      <div className="grid md:grid-cols-2 gap-6">
        {educationModules.map((module) => {
          const isCompleted = completedModules.has(module.id);
          
          return (
            <Card 
              key={module.id} 
              className={`transition-all cursor-pointer hover:shadow-card ${
                !module.unlocked ? 'opacity-60' : 'hover:scale-105'
              } ${isCompleted ? 'ring-2 ring-green-200' : ''}`}
              onClick={() => module.unlocked && setSelectedModule(module)}
            >
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3">
                    <div className={`p-3 rounded-lg ${
                      isCompleted ? 'bg-green-100' : 'bg-primary/10'
                    }`}>
                      {isCompleted ? <CheckCircle className="w-6 h-6 text-green-600" /> : module.icon}
                    </div>
                    <div>
                      <CardTitle className="text-lg">{module.title}</CardTitle>
                      <CardDescription>{module.description}</CardDescription>
                    </div>
                  </div>
                  {!module.unlocked && <Lock className="w-5 h-5 text-muted-foreground" />}
                </div>
              </CardHeader>
              
              <CardContent>
                <div className="space-y-4">
                  <div className="flex gap-2 flex-wrap">
                    <Badge className={getDifficultyColor(module.difficulty)}>
                      {module.difficulty}
                    </Badge>
                    <Badge variant="outline">
                      ⏱️ {module.estimatedTime}
                    </Badge>
                    {isCompleted && (
                      <Badge className="bg-green-100 text-green-800">
                        ✓ Completed
                      </Badge>
                    )}
                  </div>
                  
                  <div className="space-y-2">
                    <p className="text-sm font-medium">Topics covered:</p>
                    <div className="flex flex-wrap gap-1">
                      {module.topics.map((topic, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {topic}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {module.unlocked ? (
                    <Button className="w-full mt-4">
                      {isCompleted ? 'Review Module' : 'Start Learning'}
                    </Button>
                  ) : (
                    <Button disabled className="w-full mt-4">
                      🔒 Complete previous modules to unlock
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default EducationContent;