import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import { CheckCircle, ArrowRight, Zap } from "lucide-react";
import alanCharacter from "@/assets/alan-character.png";

interface TodoItem {
  id: string;
  text: string;
  icon: string;
  completed: boolean;
}

const ChallengeAnalysis = () => {
  const [todoItems, setTodoItems] = useState<TodoItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showGenerateButton, setShowGenerateButton] = useState(false);
  const navigate = useNavigate();

  const userChallenge = sessionStorage.getItem("userChallenge") || "No challenge provided";

  useEffect(() => {
    // Simulate websocket data loading
    const loadTodoItems = () => {
      const items: TodoItem[] = [
        {
          id: "1",
          text: "Track your daily expenses for one week",
          icon: "📝",
          completed: false
        },
        {
          id: "2", 
          text: "Set up a separate savings account",
          icon: "🏦",
          completed: false
        },
        {
          id: "3",
          text: "Create a monthly budget plan",
          icon: "📊",
          completed: false
        },
        {
          id: "4",
          text: "Download a budgeting app",
          icon: "📱",
          completed: false
        },
        {
          id: "5",
          text: "Identify your biggest spending categories",
          icon: "🔍",
          completed: false
        },
        {
          id: "6",
          text: "Set your first savings goal",
          icon: "🎯",
          completed: false
        }
      ];

      // Simulate progressive loading
      items.forEach((item, index) => {
        setTimeout(() => {
          setTodoItems(prev => [...prev, item]);
          if (index === items.length - 1) {
            setIsLoading(false);
            setTimeout(() => setShowGenerateButton(true), 500);
          }
        }, index * 300);
      });
    };

    loadTodoItems();
  }, []);

  const toggleTodo = (id: string) => {
    setTodoItems(items =>
      items.map(item =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  };

  const handleGeneratePlan = () => {
    navigate("/plan");
  };

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="container max-w-3xl mx-auto py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <img 
            src={alanCharacter} 
            alt="Alan" 
            className="w-20 h-20 mx-auto mb-4 animate-bounce-gentle"
          />
          <h1 className="text-3xl font-bold mb-4">Perfect! Let's Break This Down</h1>
          <Card className="p-4 bg-blue-pastel/20 border-blue-pastel/30">
            <p className="text-sm text-muted-foreground mb-2">Your Challenge:</p>
            <p className="font-medium">"{userChallenge}"</p>
          </Card>
        </div>

        {/* Todo List */}
        <Card className="p-6 mb-8">
          <div className="flex items-center gap-2 mb-6">
            <Zap className="w-5 h-5 text-primary" />
            <h2 className="text-xl font-semibold">Your Action Plan</h2>
          </div>
          
          <div className="space-y-3">
            {todoItems.map((item, index) => (
              <div
                key={item.id}
                className="flex items-center gap-4 p-4 rounded-lg border bg-card hover:shadow-card transition-all duration-200 animate-in slide-in-from-left"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <button
                  onClick={() => toggleTodo(item.id)}
                  className="flex-shrink-0"
                >
                  {item.completed ? (
                    <CheckCircle className="w-6 h-6 text-success" />
                  ) : (
                    <div className="w-6 h-6 border-2 border-border rounded-full hover:border-primary transition-colors" />
                  )}
                </button>
                
                <div className="text-2xl">{item.icon}</div>
                
                <div className={`flex-1 ${item.completed ? 'line-through text-muted-foreground' : ''}`}>
                  <p className="font-medium">{item.text}</p>
                </div>
              </div>
            ))}
            
            {isLoading && (
              <div className="flex items-center gap-4 p-4 rounded-lg border bg-muted/50 animate-pulse">
                <div className="w-6 h-6 bg-muted rounded-full"></div>
                <div className="w-8 h-8 bg-muted rounded"></div>
                <div className="flex-1 h-4 bg-muted rounded"></div>
              </div>
            )}
          </div>
        </Card>

        {/* Generate Plan Button */}
        {showGenerateButton && (
          <div className="text-center animate-in fade-in-0 slide-in-from-bottom-4">
            <Button
              onClick={handleGeneratePlan}
              size="lg"
              className="px-8 py-6 text-lg font-semibold bg-gradient-primary hover:shadow-glow transform transition-all hover:scale-105"
            >
              <div className="flex items-center gap-2">
                Generate Long Term Plan
                <ArrowRight className="w-5 h-5" />
              </div>
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ChallengeAnalysis;