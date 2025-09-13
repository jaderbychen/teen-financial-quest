import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { useBadges, BADGE_DEFINITIONS } from '@/hooks/useBadges';
import { Loader2, Trophy, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

export function BadgesContent() {
  const { points, loading, getEarnedBadges, getAvailableBadges } = useBadges();
  const { toast } = useToast();
  
  const earnedBadges = getEarnedBadges();
  const availableBadges = getAvailableBadges();
  
  const nextBadge = availableBadges.length > 0 ? availableBadges[0] : null;
  const progressToNext = nextBadge ? (points / nextBadge.pointsRequired) * 100 : 100;

  const handleShare = (badge: any) => {
    if (navigator.share) {
      navigator.share({
        title: `I earned the ${badge.name} badge!`,
        text: `Check out my ${badge.name} badge on Finance Buddy! ${badge.description}`,
        url: window.location.origin
      });
    } else {
      navigator.clipboard.writeText(
        `I earned the ${badge.name} badge on Finance Buddy! ${badge.description} ${window.location.origin}`
      );
      toast({
        title: "Copied to clipboard!",
        description: "Share this with your friends!"
      });
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6 p-6">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold">Your Badges Collection</h1>
        <p className="text-muted-foreground">Complete tasks to earn points and unlock badges!</p>
      </div>

      {/* Points and Progress */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Trophy className="h-5 w-5 text-yellow-500" />
            Your Progress
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-2xl font-bold">{points} Points</span>
              <Badge variant="secondary">{earnedBadges.length}/{BADGE_DEFINITIONS.length} Badges</Badge>
            </div>
            
            {nextBadge && (
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Next: {nextBadge.name}</span>
                  <span>{points}/{nextBadge.pointsRequired}</span>
                </div>
                <Progress value={progressToNext} className="h-2" />
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Earned Badges */}
      <div>
        <h2 className="text-2xl font-semibold mb-4">Earned Badges ({earnedBadges.length})</h2>
        {earnedBadges.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {earnedBadges.map((badge) => (
              <Card key={badge.type} className="relative overflow-hidden">
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <div className="text-4xl">{badge.icon}</div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleShare(badge)}
                      className="h-8 w-8 p-0"
                    >
                      <Share2 className="h-4 w-4" />
                    </Button>
                  </div>
                  <CardTitle className="text-lg">{badge.name}</CardTitle>
                  <CardDescription>{badge.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <Badge variant="secondary">{badge.pointsRequired} points</Badge>
                    <Badge className="bg-green-100 text-green-800">Earned ✓</Badge>
                  </div>
                </CardContent>
                <div className={`absolute top-0 right-0 w-16 h-16 ${badge.color} opacity-10 rotate-45 transform translate-x-8 -translate-y-8`} />
              </Card>
            ))}
          </div>
        ) : (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <Trophy className="h-12 w-12 text-muted-foreground mb-4" />
              <p className="text-lg font-medium mb-2">No badges earned yet</p>
              <p className="text-muted-foreground text-center">
                Start completing tasks to earn your first badge!
              </p>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Available Badges */}
      <div>
        <h2 className="text-2xl font-semibold mb-4">Available Badges ({availableBadges.length})</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {availableBadges.map((badge) => (
            <Card key={badge.type} className="opacity-75 relative overflow-hidden">
              <CardHeader className="pb-2">
                <div className="text-4xl grayscale">{badge.icon}</div>
                <CardTitle className="text-lg">{badge.name}</CardTitle>
                <CardDescription>{badge.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <Badge variant="outline">{badge.pointsRequired} points</Badge>
                  <Badge variant="outline" className="text-muted-foreground">
                    {badge.pointsRequired - points} more
                  </Badge>
                </div>
              </CardContent>
              <div className="absolute inset-0 bg-muted/20" />
            </Card>
          ))}
        </div>
      </div>

      {/* Tips */}
      <Card>
        <CardHeader>
          <CardTitle>How to Earn Points</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 text-sm">
            <li>• Complete financial challenges: +1 point each</li>
            <li>• Finish long-term plan tasks: +1 point each</li>
            <li>• Stay consistent with your financial goals</li>
            <li>• Share your badges with friends to motivate each other!</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}