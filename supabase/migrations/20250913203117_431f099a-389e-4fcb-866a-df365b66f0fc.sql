-- Ensure profiles table has the correct structure and triggers
-- Update the profiles table with proper constraints and default values
ALTER TABLE public.profiles 
ALTER COLUMN updated_at SET DEFAULT now();

-- Create or replace the trigger function for updating timestamps
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER 
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

-- Create trigger for automatic timestamp updates on profiles
DROP TRIGGER IF EXISTS update_profiles_updated_at ON public.profiles;
CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

-- Create or replace the function to handle new user creation
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER 
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (user_id, email, display_name)
  VALUES (
    NEW.id, 
    NEW.email, 
    COALESCE(NEW.raw_user_meta_data ->> 'display_name', split_part(NEW.email, '@', 1))
  );
  RETURN NEW;
END;
$$;

-- Create trigger for automatic profile creation when user signs up
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW 
  EXECUTE FUNCTION public.handle_new_user();

-- Ensure RLS is enabled on all tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_college_lists ENABLE ROW LEVEL SECURITY;

-- Ensure the College Info and Application Deadline tables allow public read access
DROP POLICY IF EXISTS "Anyone can view college info" ON public."College Info";
CREATE POLICY "Anyone can view college info" 
ON public."College Info" 
FOR SELECT 
USING (true);

DROP POLICY IF EXISTS "Anyone can view application deadlines" ON public."Application Deadline";
CREATE POLICY "Anyone can view application deadlines" 
ON public."Application Deadline" 
FOR SELECT 
USING (true);

-- Add index for better performance on user_college_lists
CREATE INDEX IF NOT EXISTS idx_user_college_lists_user_id ON public.user_college_lists(user_id);
CREATE INDEX IF NOT EXISTS idx_user_college_lists_college_uid ON public.user_college_lists(college_uid);