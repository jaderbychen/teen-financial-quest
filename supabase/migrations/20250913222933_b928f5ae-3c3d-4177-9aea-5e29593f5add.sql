-- Add points column to profiles table
ALTER TABLE public.profiles 
ADD COLUMN IF NOT EXISTS points INTEGER DEFAULT 0;

-- Create badges table to track earned badges
CREATE TABLE IF NOT EXISTS public.user_badges (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  badge_type TEXT NOT NULL, -- '3_points', '5_points', '10_points', '20_points'
  earned_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Enable RLS on user_badges table
ALTER TABLE public.user_badges ENABLE ROW LEVEL SECURITY;

-- Create policies for user_badges
CREATE POLICY "Users can view their own badges" 
ON public.user_badges 
FOR SELECT 
USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own badges" 
ON public.user_badges 
FOR INSERT 
WITH CHECK (auth.uid() = user_id);

-- Create function to automatically award badges when points are updated
CREATE OR REPLACE FUNCTION public.check_and_award_badges()
RETURNS TRIGGER AS $$
BEGIN
  -- Check for 3 points badge
  IF NEW.points >= 3 AND OLD.points < 3 THEN
    INSERT INTO public.user_badges (user_id, badge_type)
    VALUES (NEW.user_id, '3_points')
    ON CONFLICT DO NOTHING;
  END IF;
  
  -- Check for 5 points badge
  IF NEW.points >= 5 AND OLD.points < 5 THEN
    INSERT INTO public.user_badges (user_id, badge_type)
    VALUES (NEW.user_id, '5_points')
    ON CONFLICT DO NOTHING;
  END IF;
  
  -- Check for 10 points badge
  IF NEW.points >= 10 AND OLD.points < 10 THEN
    INSERT INTO public.user_badges (user_id, badge_type)
    VALUES (NEW.user_id, '10_points')
    ON CONFLICT DO NOTHING;
  END IF;
  
  -- Check for 20 points badge
  IF NEW.points >= 20 AND OLD.points < 20 THEN
    INSERT INTO public.user_badges (user_id, badge_type)
    VALUES (NEW.user_id, '20_points')
    ON CONFLICT DO NOTHING;
  END IF;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger to automatically award badges
CREATE TRIGGER award_badges_trigger
  AFTER UPDATE OF points ON public.profiles
  FOR EACH ROW
  EXECUTE FUNCTION public.check_and_award_badges();