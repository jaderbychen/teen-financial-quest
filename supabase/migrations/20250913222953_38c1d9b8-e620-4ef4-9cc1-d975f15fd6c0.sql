-- Fix the function search path security issue
CREATE OR REPLACE FUNCTION public.check_and_award_badges()
RETURNS TRIGGER 
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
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
$$;