-- Drop all existing tables
DROP TABLE IF EXISTS public.whiteboard_items CASCADE;
DROP TABLE IF EXISTS public.user_profiles CASCADE;
DROP TABLE IF EXISTS public.users CASCADE;
DROP TABLE IF EXISTS public.short_term_plans CASCADE;
DROP TABLE IF EXISTS public.plan_items CASCADE;
DROP TABLE IF EXISTS public.financial_plans CASCADE;
DROP TABLE IF EXISTS public.educational_content CASCADE;
DROP TABLE IF EXISTS public.chat_messages CASCADE;
DROP TABLE IF EXISTS public.challenges CASCADE;
DROP TABLE IF EXISTS public.challenge_analyses CASCADE;

-- Create users table for authentication and profiles
CREATE TABLE public.users (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  full_name TEXT,
  age INTEGER,
  avatar_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create financial challenges table
CREATE TABLE public.financial_challenges (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  challenge_text TEXT NOT NULL,
  challenge_category TEXT CHECK (challenge_category IN ('saving', 'credit', 'investment')) NOT NULL,
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'analyzed', 'completed')),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create challenge analyses table
CREATE TABLE public.challenge_analyses (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  challenge_id UUID NOT NULL,
  user_id UUID NOT NULL,
  analysis_summary TEXT NOT NULL,
  todo_items JSONB DEFAULT '[]'::jsonb, -- Array of {title, description, icon, completed}
  ai_insights JSONB DEFAULT '{}'::jsonb,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create financial plans table (the main long-term plan)
CREATE TABLE public.financial_plans (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  challenge_analysis_id UUID NOT NULL,
  title TEXT NOT NULL DEFAULT 'My Financial Plan',
  description TEXT,
  status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'active', 'completed')),
  target_timeline_years INTEGER DEFAULT 5,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create plan items table (sticky notes for the whiteboard)
CREATE TABLE public.plan_items (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  financial_plan_id UUID NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('saving', 'credit', 'investment')),
  title TEXT NOT NULL,
  description TEXT,
  target_amount DECIMAL(12,2),
  target_date DATE,
  priority INTEGER DEFAULT 1 CHECK (priority BETWEEN 1 AND 5),
  color TEXT DEFAULT '#FFE4E1',
  position_x INTEGER DEFAULT 0,
  position_y INTEGER DEFAULT 0,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'in_progress', 'completed')),
  educational_content_id UUID,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create educational content table
CREATE TABLE public.educational_content (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  category TEXT NOT NULL CHECK (category IN ('saving', 'credit', 'investment', 'general')),
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  difficulty_level TEXT DEFAULT 'beginner' CHECK (difficulty_level IN ('beginner', 'intermediate', 'advanced')),
  estimated_read_time INTEGER DEFAULT 5, -- minutes
  tags TEXT[] DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Add foreign key constraints
ALTER TABLE public.financial_challenges ADD CONSTRAINT fk_challenges_user_id 
  FOREIGN KEY (user_id) REFERENCES public.users(id) ON DELETE CASCADE;

ALTER TABLE public.challenge_analyses ADD CONSTRAINT fk_analyses_challenge_id 
  FOREIGN KEY (challenge_id) REFERENCES public.financial_challenges(id) ON DELETE CASCADE;

ALTER TABLE public.challenge_analyses ADD CONSTRAINT fk_analyses_user_id 
  FOREIGN KEY (user_id) REFERENCES public.users(id) ON DELETE CASCADE;

ALTER TABLE public.financial_plans ADD CONSTRAINT fk_plans_user_id 
  FOREIGN KEY (user_id) REFERENCES public.users(id) ON DELETE CASCADE;

ALTER TABLE public.financial_plans ADD CONSTRAINT fk_plans_analysis_id 
  FOREIGN KEY (challenge_analysis_id) REFERENCES public.challenge_analyses(id) ON DELETE CASCADE;

ALTER TABLE public.plan_items ADD CONSTRAINT fk_items_plan_id 
  FOREIGN KEY (financial_plan_id) REFERENCES public.financial_plans(id) ON DELETE CASCADE;

ALTER TABLE public.plan_items ADD CONSTRAINT fk_items_educational_content 
  FOREIGN KEY (educational_content_id) REFERENCES public.educational_content(id) ON DELETE SET NULL;

-- Enable Row Level Security
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.financial_challenges ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.challenge_analyses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.financial_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.plan_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.educational_content ENABLE ROW LEVEL SECURITY;

-- Create RLS policies for users
CREATE POLICY "Users can view own profile" ON public.users
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON public.users
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile" ON public.users
  FOR INSERT WITH CHECK (auth.uid() = id);

-- Create RLS policies for financial challenges
CREATE POLICY "Users can manage own challenges" ON public.financial_challenges
  FOR ALL USING (auth.uid() = user_id);

-- Create RLS policies for challenge analyses
CREATE POLICY "Users can manage own analyses" ON public.challenge_analyses
  FOR ALL USING (auth.uid() = user_id);

-- Create RLS policies for financial plans
CREATE POLICY "Users can manage own plans" ON public.financial_plans
  FOR ALL USING (auth.uid() = user_id);

-- Create RLS policies for plan items
CREATE POLICY "Users can manage own plan items" ON public.plan_items
  FOR ALL USING (auth.uid() = (SELECT user_id FROM public.financial_plans WHERE id = financial_plan_id));

-- Create RLS policies for educational content (public read access)
CREATE POLICY "Anyone can view educational content" ON public.educational_content
  FOR SELECT USING (true);

-- Create indexes for better performance
CREATE INDEX idx_challenges_user_id ON public.financial_challenges(user_id);
CREATE INDEX idx_analyses_challenge_id ON public.challenge_analyses(challenge_id);
CREATE INDEX idx_analyses_user_id ON public.challenge_analyses(user_id);
CREATE INDEX idx_plans_user_id ON public.financial_plans(user_id);
CREATE INDEX idx_items_plan_id ON public.plan_items(financial_plan_id);
CREATE INDEX idx_educational_category ON public.educational_content(category);

-- Create updated_at triggers
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER users_updated_at
  BEFORE UPDATE ON public.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER challenges_updated_at
  BEFORE UPDATE ON public.financial_challenges
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER analyses_updated_at
  BEFORE UPDATE ON public.challenge_analyses
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER plans_updated_at
  BEFORE UPDATE ON public.financial_plans
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER items_updated_at
  BEFORE UPDATE ON public.plan_items
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- Insert sample educational content
INSERT INTO public.educational_content (category, title, content, difficulty_level, estimated_read_time, tags) VALUES
('credit', 'Understanding FICO Scores', 'A FICO score is a credit score that ranges from 300 to 850. Higher scores indicate better creditworthiness and can help you get better loan terms, lower interest rates, and approval for credit cards and mortgages.', 'beginner', 3, ARRAY['credit-score', 'FICO', 'basics']),
('saving', 'Emergency Fund Basics', 'An emergency fund is money set aside to cover unexpected expenses like medical bills, car repairs, or job loss. Financial experts recommend saving 3-6 months of living expenses.', 'beginner', 4, ARRAY['emergency-fund', 'savings', 'financial-security']),
('investment', 'What are Index Funds?', 'Index funds are a type of mutual fund designed to track the performance of a market index, like the S&P 500. They offer diversification and typically have lower fees than actively managed funds.', 'beginner', 5, ARRAY['index-funds', 'investing', 'diversification']),
('saving', 'High-Yield Savings Accounts', 'High-yield savings accounts offer better interest rates than traditional savings accounts, helping your money grow faster while keeping it easily accessible for emergencies.', 'beginner', 3, ARRAY['savings-account', 'interest', 'banking']),
('credit', 'Building Credit as a Teen', 'As a teenager, you can start building credit by becoming an authorized user on a parent''s credit card, getting a secured credit card, or taking out a small loan with a co-signer.', 'beginner', 6, ARRAY['teen-credit', 'credit-building', 'authorized-user']),
('investment', 'Risk vs Return', 'In investing, higher potential returns typically come with higher risk. Understanding your risk tolerance helps you choose investments that match your comfort level and financial goals.', 'intermediate', 7, ARRAY['risk', 'return', 'portfolio']);