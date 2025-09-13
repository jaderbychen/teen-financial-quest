import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from './useAuth';
import { useToast } from './use-toast';
import type { Database } from '@/integrations/supabase/types';

type FinancialPlan = Database['public']['Tables']['user_financial_plans']['Row'];
type FinancialPlanInsert = Database['public']['Tables']['user_financial_plans']['Insert'];
type FinancialPlanUpdate = Database['public']['Tables']['user_financial_plans']['Update'];
type PlanProgress = Database['public']['Tables']['user_plan_progress']['Row'];

export interface StickyNote {
  id: string;
  title: string;
  content: string;
  category: 'savings' | 'credit' | 'investment';
  helpText: string;
}

export interface SavedPlan extends FinancialPlan {
  progress?: PlanProgress[];
}

export function useFinancialPlans() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [plans, setPlans] = useState<SavedPlan[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchPlans();
    } else {
      setPlans([]);
      setLoading(false);
    }
  }, [user]);

  const fetchPlans = async () => {
    if (!user) return;

    try {
      const { data, error } = await supabase
        .from('user_financial_plans')
        .select(`
          *,
          progress:user_plan_progress(*)
        `)
        .eq('user_id', user.id)
        .eq('is_active', true)
        .order('created_at', { ascending: false });

      if (error) throw error;

      setPlans(data || []);
    } catch (error: any) {
      toast({
        title: "Error fetching plans",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const savePlan = async (planName: string, planData: StickyNote[], category: string = 'comprehensive', notes?: string) => {
    if (!user) {
      toast({
        title: "Sign in required",
        description: "Please sign in to save your plan.",
        variant: "destructive",
      });
      return { error: new Error('No user logged in') };
    }

    try {
      const planInsert: FinancialPlanInsert = {
        user_id: user.id,
        plan_name: planName,
        plan_data: planData as any, // JSON data
        category,
        notes
      };

      const { data, error } = await supabase
        .from('user_financial_plans')
        .insert(planInsert)
        .select()
        .single();

      if (error) throw error;

      toast({
        title: "Plan saved!",
        description: `Your "${planName}" plan has been saved to your dashboard.`,
      });

      await fetchPlans(); // Refresh the list
      return { data, error: null };
    } catch (error: any) {
      toast({
        title: "Failed to save plan",
        description: error.message,
        variant: "destructive",
      });
      return { data: null, error };
    }
  };

  const updatePlan = async (planId: string, updates: FinancialPlanUpdate) => {
    if (!user) return { error: new Error('No user logged in') };

    try {
      const { data, error } = await supabase
        .from('user_financial_plans')
        .update(updates)
        .eq('id', planId)
        .eq('user_id', user.id)
        .select()
        .single();

      if (error) throw error;

      toast({
        title: "Plan updated",
        description: "Your plan has been updated successfully.",
      });

      await fetchPlans();
      return { data, error: null };
    } catch (error: any) {
      toast({
        title: "Update failed",
        description: error.message,
        variant: "destructive",
      });
      return { data: null, error };
    }
  };

  const deletePlan = async (planId: string) => {
    if (!user) return { error: new Error('No user logged in') };

    try {
      const { error } = await supabase
        .from('user_financial_plans')
        .update({ is_active: false })
        .eq('id', planId)
        .eq('user_id', user.id);

      if (error) throw error;

      toast({
        title: "Plan deleted",
        description: "Your plan has been removed from your dashboard.",
      });

      await fetchPlans();
      return { error: null };
    } catch (error: any) {
      toast({
        title: "Delete failed",
        description: error.message,
        variant: "destructive",
      });
      return { error };
    }
  };

  const updateStepProgress = async (planId: string, stepId: string, stepCategory: string, completed: boolean, notes?: string) => {
    if (!user) return { error: new Error('No user logged in') };

    try {
      const { error } = await supabase
        .from('user_plan_progress')
        .upsert({
          user_id: user.id,
          plan_id: planId,
          step_id: stepId,
          step_category: stepCategory,
          completed,
          completed_at: completed ? new Date().toISOString() : null,
          notes
        });

      if (error) throw error;

      await fetchPlans(); // Refresh to get updated progress
      return { error: null };
    } catch (error: any) {
      toast({
        title: "Failed to update progress",
        description: error.message,
        variant: "destructive",
      });
      return { error };
    }
  };

  const getStepProgress = (planId: string, stepId: string) => {
    const plan = plans.find(p => p.id === planId);
    if (!plan?.progress) return false;
    
    const progress = plan.progress.find(p => p.step_id === stepId);
    return progress?.completed || false;
  };

  const getPlanProgress = (planId: string) => {
    const plan = plans.find(p => p.id === planId);
    if (!plan?.progress || !plan.plan_data) return { completed: 0, total: 0, percentage: 0 };

    const totalSteps = Array.isArray(plan.plan_data) ? plan.plan_data.length : 0;
    const completedSteps = plan.progress.filter(p => p.completed).length;
    const percentage = totalSteps > 0 ? Math.round((completedSteps / totalSteps) * 100) : 0;

    return {
      completed: completedSteps,
      total: totalSteps,
      percentage
    };
  };

  return {
    plans,
    loading,
    savePlan,
    updatePlan,
    deletePlan,
    updateStepProgress,
    getStepProgress,
    getPlanProgress,
    refetch: fetchPlans,
  };
}