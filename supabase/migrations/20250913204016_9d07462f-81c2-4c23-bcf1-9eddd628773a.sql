-- Create table for user saved financial plans
CREATE TABLE public.user_financial_plans (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id uuid NOT NULL,
  plan_name text NOT NULL,
  plan_data jsonb NOT NULL,
  category text NOT NULL CHECK (category IN ('comprehensive', 'savings', 'credit', 'investment')),
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  updated_at timestamp with time zone NOT NULL DEFAULT now(),
  is_active boolean NOT NULL DEFAULT true,
  notes text,
  CONSTRAINT fk_user_financial_plans_user_id 
    FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE
);

-- Enable RLS on user_financial_plans
ALTER TABLE public.user_financial_plans ENABLE ROW LEVEL SECURITY;

-- Create RLS policies for user_financial_plans
CREATE POLICY "Users can view their own financial plans" 
ON public.user_financial_plans 
FOR SELECT 
USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own financial plans" 
ON public.user_financial_plans 
FOR INSERT 
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own financial plans" 
ON public.user_financial_plans 
FOR UPDATE 
USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own financial plans" 
ON public.user_financial_plans 
FOR DELETE 
USING (auth.uid() = user_id);

-- Create trigger for automatic timestamp updates
CREATE TRIGGER update_user_financial_plans_updated_at
  BEFORE UPDATE ON public.user_financial_plans
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

-- Create indexes for better performance
CREATE INDEX idx_user_financial_plans_user_id ON public.user_financial_plans(user_id);
CREATE INDEX idx_user_financial_plans_category ON public.user_financial_plans(category);
CREATE INDEX idx_user_financial_plans_active ON public.user_financial_plans(is_active) WHERE is_active = true;

-- Create table for tracking user progress on plan steps
CREATE TABLE public.user_plan_progress (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id uuid NOT NULL,
  plan_id uuid,
  step_id text NOT NULL,
  step_category text NOT NULL,
  completed boolean NOT NULL DEFAULT false,
  completed_at timestamp with time zone,
  notes text,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  updated_at timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT fk_user_plan_progress_user_id 
    FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE,
  CONSTRAINT fk_user_plan_progress_plan_id 
    FOREIGN KEY (plan_id) REFERENCES public.user_financial_plans(id) ON DELETE CASCADE,
  UNIQUE(user_id, plan_id, step_id)
);

-- Enable RLS on user_plan_progress
ALTER TABLE public.user_plan_progress ENABLE ROW LEVEL SECURITY;

-- Create RLS policies for user_plan_progress
CREATE POLICY "Users can view their own plan progress" 
ON public.user_plan_progress 
FOR SELECT 
USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own plan progress" 
ON public.user_plan_progress 
FOR INSERT 
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own plan progress" 
ON public.user_plan_progress 
FOR UPDATE 
USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own plan progress" 
ON public.user_plan_progress 
FOR DELETE 
USING (auth.uid() = user_id);

-- Create trigger for automatic timestamp updates
CREATE TRIGGER update_user_plan_progress_updated_at
  BEFORE UPDATE ON public.user_plan_progress
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

-- Create indexes for better performance
CREATE INDEX idx_user_plan_progress_user_id ON public.user_plan_progress(user_id);
CREATE INDEX idx_user_plan_progress_plan_id ON public.user_plan_progress(plan_id);
CREATE INDEX idx_user_plan_progress_completed ON public.user_plan_progress(completed);