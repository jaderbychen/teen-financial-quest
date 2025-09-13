import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Lightbulb } from "lucide-react";
import alanCharacter from "@/assets/alan-character.png";

const FinanceChallenge = () => {
  const [challenge, setChallenge] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async () => {
    if (!challenge.trim()) return;
    
    setIsLoading(true);
    
    // Simulate processing time
    setTimeout(() => {
      // Store challenge in sessionStorage for next step
      sessionStorage.setItem("userChallenge", challenge);
      navigate("/analysis");
    }, 1500);
  };

  const exampleChallenges = [
    "I spend too much on food and entertainment",
    "I want to start saving but don't know how",
    "I need to build credit but I'm confused about credit cards",
    "I want to start investing but it seems too complicated"
  ];

  return (
    <div className="min-h-screen bg-background p-4 flex items-center justify-center">
      <div className="container max-w-2xl mx-auto">
        <Card className="p-8 shadow-card">
          {/* Alan Character */}
          <div className="flex items-center justify-center gap-4 mb-8">
            <img 
              src={alanCharacter} 
              alt="Alan" 
              className="w-24 h-24 animate-float"
            />
            <div className="relative">
              <div className="bg-secondary px-6 py-3 rounded-2xl">
                <p className="text-lg font-medium text-secondary-foreground">
                  "Hey there! I'm Alan, your finance buddy! 🌟"
                </p>
              </div>
              <div className="absolute -bottom-2 left-8 w-4 h-4 bg-secondary rotate-45 transform"></div>
            </div>
          </div>

          {/* Main Question */}
          <div className="space-y-6">
            <div className="text-center space-y-4">
              <h1 className="text-3xl font-bold text-foreground">
                What's your biggest financial challenge?
              </h1>
              <p className="text-muted-foreground">
                Don't worry, everyone starts somewhere! Tell me what's on your mind, and I'll help you tackle it step by step.
              </p>
            </div>

            {/* Input Area */}
            <div className="space-y-4">
              <Textarea
                placeholder="Type your biggest financial challenge here... (e.g., 'I can't seem to save any money' or 'I don't understand investing')"
                value={challenge}
                onChange={(e) => setChallenge(e.target.value)}
                className="min-h-[120px] text-base"
                disabled={isLoading}
              />
              
              {/* Example Challenges */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Lightbulb className="w-4 h-4" />
                  Need some inspiration? Try one of these:
                </div>
                <div className="grid gap-2">
                  {exampleChallenges.map((example, index) => (
                    <button
                      key={index}
                      onClick={() => setChallenge(example)}
                      className="text-left p-3 rounded-lg bg-muted hover:bg-muted/80 text-sm transition-colors disabled:opacity-50"
                      disabled={isLoading}
                    >
                      "{example}"
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <Button
              onClick={handleSubmit}
              disabled={!challenge.trim() || isLoading}
              className="w-full py-6 text-lg font-semibold"
              size="lg"
            >
              {isLoading ? (
                <div className="flex items-center gap-2">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-primary-foreground"></div>
                  Alan is thinking...
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  Help me tackle this!
                  <ArrowRight className="w-5 h-5" />
                </div>
              )}
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default FinanceChallenge;