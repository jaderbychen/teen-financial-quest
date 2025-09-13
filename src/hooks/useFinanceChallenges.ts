import { useState, useEffect } from 'react';
import { useAuth } from './useAuth';
import { useToast } from './use-toast';

export interface FinanceChallenge {
  id: string;
  title: string;
  description: string;
  category: 'savings' | 'credit' | 'investment' | 'budgeting';
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  estimatedTime: string;
  reward: string;
  completed: boolean;
  steps: ChallengeStep[];
  createdAt: Date;
  updatedAt: Date;
}

export interface ChallengeStep {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  order: number;
}

export interface UserProgress {
  challengeId: string;
  completedSteps: string[];
  startedAt: Date;
  completedAt?: Date;
  notes?: string;
}

export function useFinanceChallenges() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [challenges, setChallenges] = useState<FinanceChallenge[]>([]);
  const [userProgress, setUserProgress] = useState<Map<string, UserProgress>>(new Map());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadChallenges();
    if (user) {
      loadUserProgress();
    }
  }, [user]);

  const loadChallenges = async () => {
    // For now, we'll use mock data. In a real app, this would come from Supabase
    const mockChallenges: FinanceChallenge[] = [
      {
        id: 'emergency-fund-challenge',
        title: 'Build Your First Emergency Fund',
        description: 'Start building financial security with your first $500 emergency fund',
        category: 'savings',
        difficulty: 'beginner',
        estimatedTime: '2-3 months',
        reward: 'Financial peace of mind',
        completed: false,
        steps: [
          {
            id: 'step-1',
            title: 'Set up a separate savings account',
            description: 'Open a high-yield savings account specifically for emergencies',
            completed: false,
            order: 1
          },
          {
            id: 'step-2',
            title: 'Start with $25 weekly',
            description: 'Save $25 every week to reach your goal faster',
            completed: false,
            order: 2
          },
          {
            id: 'step-3',
            title: 'Automate your savings',
            description: 'Set up automatic transfers to make saving effortless',
            completed: false,
            order: 3
          },
          {
            id: 'step-4',
            title: 'Track your progress',
            description: 'Monitor your progress weekly and celebrate milestones',
            completed: false,
            order: 4
          }
        ],
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: 'credit-builder-challenge',
        title: 'Credit Score Foundations',
        description: 'Learn and implement the basics of building excellent credit',
        category: 'credit',
        difficulty: 'beginner',
        estimatedTime: '3-6 months',
        reward: 'Strong credit foundation',
        completed: false,
        steps: [
          {
            id: 'credit-step-1',
            title: 'Check your credit report',
            description: 'Get your free credit report and understand what affects your score',
            completed: false,
            order: 1
          },
          {
            id: 'credit-step-2',
            title: 'Apply for your first credit card',
            description: 'Choose a beginner-friendly card (secured or student card)',
            completed: false,
            order: 2
          },
          {
            id: 'credit-step-3',
            title: 'Set up autopay for full balance',
            description: 'Never miss a payment and avoid interest charges',
            completed: false,
            order: 3
          },
          {
            id: 'credit-step-4',
            title: 'Keep utilization under 10%',
            description: 'Use less than 10% of your credit limit for optimal scoring',
            completed: false,
            order: 4
          }
        ],
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: 'investment-basics-challenge',
        title: 'Start Investing with $100',
        description: 'Begin your investment journey with index funds',
        category: 'investment',
        difficulty: 'intermediate',
        estimatedTime: '1 month setup',
        reward: 'Long-term wealth building',
        completed: false,
        steps: [
          {
            id: 'invest-step-1',
            title: 'Learn investment basics',
            description: 'Understand stocks, bonds, and index funds',
            completed: false,
            order: 1
          },
          {
            id: 'invest-step-2',
            title: 'Choose a brokerage account',
            description: 'Open an account with a low-cost broker like Fidelity or Vanguard',
            completed: false,
            order: 2
          },
          {
            id: 'invest-step-3',
            title: 'Make your first investment',
            description: 'Invest $100 in a broad market index fund (S&P 500)',
            completed: false,
            order: 3
          },
          {
            id: 'invest-step-4',
            title: 'Set up automatic investing',
            description: 'Schedule monthly investments to dollar-cost average',
            completed: false,
            order: 4
          }
        ],
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ];

    setChallenges(mockChallenges);
    setLoading(false);
  };

  const loadUserProgress = async () => {
    if (!user) return;

    // In a real app, this would fetch from Supabase
    // For now, we'll use localStorage to persist progress
    const stored = localStorage.getItem(`finance-progress-${user.id}`);
    if (stored) {
      try {
        const progressData = JSON.parse(stored);
        const progressMap = new Map();
        Object.entries(progressData).forEach(([challengeId, progress]: [string, any]) => {
          progressMap.set(challengeId, {
            ...progress,
            startedAt: new Date(progress.startedAt),
            completedAt: progress.completedAt ? new Date(progress.completedAt) : undefined
          });
        });
        setUserProgress(progressMap);
      } catch (error) {
        console.error('Error loading user progress:', error);
      }
    }
  };

  const saveUserProgress = (progressMap: Map<string, UserProgress>) => {
    if (!user) return;

    const progressData: Record<string, any> = {};
    progressMap.forEach((progress, challengeId) => {
      progressData[challengeId] = progress;
    });

    localStorage.setItem(`finance-progress-${user.id}`, JSON.stringify(progressData));
  };

  const startChallenge = async (challengeId: string) => {
    if (!user) {
      toast({
        title: "Sign in required",
        description: "Please sign in to start challenges.",
        variant: "destructive",
      });
      return;
    }

    const newProgress: UserProgress = {
      challengeId,
      completedSteps: [],
      startedAt: new Date(),
      notes: ''
    };

    const newProgressMap = new Map(userProgress);
    newProgressMap.set(challengeId, newProgress);
    setUserProgress(newProgressMap);
    saveUserProgress(newProgressMap);

    toast({
      title: "Challenge started!",
      description: "Good luck on your financial journey!",
    });
  };

  const completeStep = async (challengeId: string, stepId: string) => {
    if (!user) return;

    const currentProgress = userProgress.get(challengeId);
    if (!currentProgress) {
      // Start the challenge if not started
      await startChallenge(challengeId);
      return completeStep(challengeId, stepId);
    }

    const updatedProgress = {
      ...currentProgress,
      completedSteps: [...currentProgress.completedSteps, stepId]
    };

    const challenge = challenges.find(c => c.id === challengeId);
    if (challenge && updatedProgress.completedSteps.length === challenge.steps.length) {
      updatedProgress.completedAt = new Date();
      toast({
        title: "Challenge completed! 🎉",
        description: `You've completed the ${challenge.title} challenge!`,
      });
    } else {
      toast({
        title: "Step completed!",
        description: "Great progress on your financial journey!",
      });
    }

    const newProgressMap = new Map(userProgress);
    newProgressMap.set(challengeId, updatedProgress);
    setUserProgress(newProgressMap);
    saveUserProgress(newProgressMap);
  };

  const undoStep = async (challengeId: string, stepId: string) => {
    if (!user) return;

    const currentProgress = userProgress.get(challengeId);
    if (!currentProgress) return;

    const updatedProgress = {
      ...currentProgress,
      completedSteps: currentProgress.completedSteps.filter(id => id !== stepId),
      completedAt: undefined // Remove completion date if present
    };

    const newProgressMap = new Map(userProgress);
    newProgressMap.set(challengeId, updatedProgress);
    setUserProgress(newProgressMap);
    saveUserProgress(newProgressMap);
  };

  const getChallengeProgress = (challengeId: string) => {
    const progress = userProgress.get(challengeId);
    const challenge = challenges.find(c => c.id === challengeId);
    
    if (!challenge || !progress) {
      return {
        started: false,
        completed: false,
        completedSteps: 0,
        totalSteps: challenge?.steps.length || 0,
        percentage: 0
      };
    }

    const completedSteps = progress.completedSteps.length;
    const totalSteps = challenge.steps.length;
    const percentage = Math.round((completedSteps / totalSteps) * 100);

    return {
      started: true,
      completed: !!progress.completedAt,
      completedSteps,
      totalSteps,
      percentage,
      startedAt: progress.startedAt,
      completedAt: progress.completedAt
    };
  };

  const getStepStatus = (challengeId: string, stepId: string) => {
    const progress = userProgress.get(challengeId);
    return progress?.completedSteps.includes(stepId) || false;
  };

  const getChallengesByCategory = (category: FinanceChallenge['category']) => {
    return challenges.filter(challenge => challenge.category === category);
  };

  const getCompletedChallenges = () => {
    return challenges.filter(challenge => {
      const progress = userProgress.get(challenge.id);
      return progress?.completedAt;
    });
  };

  return {
    challenges,
    userProgress,
    loading,
    startChallenge,
    completeStep,
    undoStep,
    getChallengeProgress,
    getStepStatus,
    getChallengesByCategory,
    getCompletedChallenges,
    refetch: loadChallenges,
  };
}