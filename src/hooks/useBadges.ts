import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from './useAuth';
import { useToast } from './use-toast';

export interface Badge {
  id: string;
  badge_type: string;
  earned_at: string;
}

export interface BadgeDefinition {
  type: string;
  name: string;
  description: string;
  icon: string;
  pointsRequired: number;
  color: string;
}

export const BADGE_DEFINITIONS: BadgeDefinition[] = [
  {
    type: '3_points',
    name: 'Getting Started',
    description: 'Complete your first 3 tasks',
    icon: '🌟',
    pointsRequired: 3,
    color: 'bg-blue-500'
  },
  {
    type: '5_points',
    name: 'Consistent',
    description: 'Complete 5 tasks',
    icon: '🎯',
    pointsRequired: 5,
    color: 'bg-green-500'
  },
  {
    type: '10_points',
    name: 'Dedicated',
    description: 'Complete 10 tasks',
    icon: '🏆',
    pointsRequired: 10,
    color: 'bg-purple-500'
  },
  {
    type: '20_points',
    name: 'Champion',
    description: 'Complete 20 tasks',
    icon: '👑',
    pointsRequired: 20,
    color: 'bg-yellow-500'
  }
];

export function useBadges() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [badges, setBadges] = useState<Badge[]>([]);
  const [points, setPoints] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchBadges();
      fetchPoints();
    } else {
      setBadges([]);
      setPoints(0);
      setLoading(false);
    }
  }, [user]);

  const fetchBadges = async () => {
    if (!user) return;

    try {
      const { data, error } = await supabase
        .from('user_badges')
        .select('*')
        .eq('user_id', user.id)
        .order('earned_at', { ascending: false });

      if (error) throw error;
      setBadges(data || []);
    } catch (error: any) {
      toast({
        title: "Error fetching badges",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  const fetchPoints = async () => {
    if (!user) return;

    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('points')
        .eq('user_id', user.id)
        .single();

      if (error) throw error;
      setPoints(data?.points || 0);
    } catch (error: any) {
      toast({
        title: "Error fetching points",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const awardPoint = async () => {
    if (!user) return;

    try {
      const { error } = await supabase
        .from('profiles')
        .update({ points: points + 1 })
        .eq('user_id', user.id);

      if (error) throw error;
      
      setPoints(prev => prev + 1);
      
      // Check if a new badge was earned
      const newPoints = points + 1;
      const newBadge = BADGE_DEFINITIONS.find(
        badge => badge.pointsRequired === newPoints && 
        !badges.some(userBadge => userBadge.badge_type === badge.type)
      );

      if (newBadge) {
        toast({
          title: "🎉 Badge Earned!",
          description: `You earned the "${newBadge.name}" badge!`,
        });
        // Refresh badges to show the new one
        fetchBadges();
      }
    } catch (error: any) {
      toast({
        title: "Error awarding point",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  const getEarnedBadges = () => {
    return BADGE_DEFINITIONS.filter(badgeDef => 
      badges.some(userBadge => userBadge.badge_type === badgeDef.type)
    );
  };

  const getAvailableBadges = () => {
    return BADGE_DEFINITIONS.filter(badgeDef => 
      !badges.some(userBadge => userBadge.badge_type === badgeDef.type)
    );
  };

  return {
    badges,
    points,
    loading,
    awardPoint,
    getEarnedBadges,
    getAvailableBadges,
    refetch: () => {
      fetchBadges();
      fetchPoints();
    }
  };
}