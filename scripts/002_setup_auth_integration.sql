-- This script integrates Supabase Auth with our custom users table
-- Run this AFTER running 001_create_trendyol_schema.sql

-- Add auth_user_id column to link with auth.users
ALTER TABLE public.users ADD COLUMN IF NOT EXISTS auth_user_id UUID UNIQUE;

-- Update existing users table structure
ALTER TABLE public.users 
  DROP CONSTRAINT IF EXISTS users_auth_user_id_fkey;

ALTER TABLE public.users 
  ADD CONSTRAINT users_auth_user_id_fkey 
  FOREIGN KEY (auth_user_id) 
  REFERENCES auth.users(id) 
  ON DELETE CASCADE;

-- Create index for better performance
CREATE INDEX IF NOT EXISTS idx_users_auth_user_id ON public.users(auth_user_id);

-- Drop old policies that don't use auth.uid()
DO $$ 
BEGIN
    DROP POLICY IF EXISTS "Users can view their own data" ON public.users;
    DROP POLICY IF EXISTS "Users can insert their own data" ON public.users;
    DROP POLICY IF EXISTS "Users can update their own data" ON public.users;
END $$;

-- Create new RLS policies using auth.uid()
CREATE POLICY "Users can view their own data" ON public.users 
  FOR SELECT USING (auth.uid() = auth_user_id);

CREATE POLICY "Users can insert their own data" ON public.users 
  FOR INSERT WITH CHECK (auth.uid() = auth_user_id);

CREATE POLICY "Users can update their own data" ON public.users 
  FOR UPDATE USING (auth.uid() = auth_user_id);

-- Create function to automatically create user record when someone signs up
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger 
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.users (auth_user_id, email, id)
  VALUES (new.id, new.email, gen_random_uuid())
  ON CONFLICT (auth_user_id) DO NOTHING;
  RETURN new;
END;
$$ LANGUAGE plpgsql;

-- Drop existing trigger if it exists
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;

-- Create trigger to run the function
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();

-- Update all other table policies to use auth.uid() correctly
DO $$ 
BEGIN
    -- Credentials policies
    DROP POLICY IF EXISTS "Users can view their own credentials" ON public.trendyol_credentials;
    DROP POLICY IF EXISTS "Users can insert their own credentials" ON public.trendyol_credentials;
    DROP POLICY IF EXISTS "Users can update their own credentials" ON public.trendyol_credentials;
    DROP POLICY IF EXISTS "Users can delete their own credentials" ON public.trendyol_credentials;
    
    -- Products policies
    DROP POLICY IF EXISTS "Users can view their own products" ON public.products;
    DROP POLICY IF EXISTS "Users can insert their own products" ON public.products;
    DROP POLICY IF EXISTS "Users can update their own products" ON public.products;
    DROP POLICY IF EXISTS "Users can delete their own products" ON public.products;
    
    -- Orders policies
    DROP POLICY IF EXISTS "Users can view their own orders" ON public.orders;
    DROP POLICY IF EXISTS "Users can insert their own orders" ON public.orders;
    DROP POLICY IF EXISTS "Users can update their own orders" ON public.orders;
    
    -- Campaigns policies
    DROP POLICY IF EXISTS "Users can view their own campaigns" ON public.campaigns;
    DROP POLICY IF EXISTS "Users can insert their own campaigns" ON public.campaigns;
    DROP POLICY IF EXISTS "Users can update their own campaigns" ON public.campaigns;
    DROP POLICY IF EXISTS "Users can delete their own campaigns" ON public.campaigns;
    
    -- Ad expenses policies
    DROP POLICY IF EXISTS "Users can view their own expenses" ON public.ad_expenses;
    DROP POLICY IF EXISTS "Users can insert their own expenses" ON public.ad_expenses;
    DROP POLICY IF EXISTS "Users can update their own expenses" ON public.ad_expenses;
    DROP POLICY IF EXISTS "Users can delete their own expenses" ON public.ad_expenses;
    
    -- Financial summary policies
    DROP POLICY IF EXISTS "Users can view their own summary" ON public.financial_summary;
    DROP POLICY IF EXISTS "Users can insert their own summary" ON public.financial_summary;
    DROP POLICY IF EXISTS "Users can update their own summary" ON public.financial_summary;
END $$;

-- Recreate all policies with correct auth.uid() checks
CREATE POLICY "Users can view their own credentials" ON public.trendyol_credentials 
  FOR SELECT USING (user_id IN (SELECT id FROM public.users WHERE auth_user_id = auth.uid()));

CREATE POLICY "Users can insert their own credentials" ON public.trendyol_credentials 
  FOR INSERT WITH CHECK (user_id IN (SELECT id FROM public.users WHERE auth_user_id = auth.uid()));

CREATE POLICY "Users can update their own credentials" ON public.trendyol_credentials 
  FOR UPDATE USING (user_id IN (SELECT id FROM public.users WHERE auth_user_id = auth.uid()));

CREATE POLICY "Users can delete their own credentials" ON public.trendyol_credentials 
  FOR DELETE USING (user_id IN (SELECT id FROM public.users WHERE auth_user_id = auth.uid()));

-- Products
CREATE POLICY "Users can view their own products" ON public.products 
  FOR SELECT USING (user_id IN (SELECT id FROM public.users WHERE auth_user_id = auth.uid()));

CREATE POLICY "Users can insert their own products" ON public.products 
  FOR INSERT WITH CHECK (user_id IN (SELECT id FROM public.users WHERE auth_user_id = auth.uid()));

CREATE POLICY "Users can update their own products" ON public.products 
  FOR UPDATE USING (user_id IN (SELECT id FROM public.users WHERE auth_user_id = auth.uid()));

CREATE POLICY "Users can delete their own products" ON public.products 
  FOR DELETE USING (user_id IN (SELECT id FROM public.users WHERE auth_user_id = auth.uid()));

-- Orders
CREATE POLICY "Users can view their own orders" ON public.orders 
  FOR SELECT USING (user_id IN (SELECT id FROM public.users WHERE auth_user_id = auth.uid()));

CREATE POLICY "Users can insert their own orders" ON public.orders 
  FOR INSERT WITH CHECK (user_id IN (SELECT id FROM public.users WHERE auth_user_id = auth.uid()));

CREATE POLICY "Users can update their own orders" ON public.orders 
  FOR UPDATE USING (user_id IN (SELECT id FROM public.users WHERE auth_user_id = auth.uid()));

-- Campaigns
CREATE POLICY "Users can view their own campaigns" ON public.campaigns 
  FOR SELECT USING (user_id IN (SELECT id FROM public.users WHERE auth_user_id = auth.uid()));

CREATE POLICY "Users can insert their own campaigns" ON public.campaigns 
  FOR INSERT WITH CHECK (user_id IN (SELECT id FROM public.users WHERE auth_user_id = auth.uid()));

CREATE POLICY "Users can update their own campaigns" ON public.campaigns 
  FOR UPDATE USING (user_id IN (SELECT id FROM public.users WHERE auth_user_id = auth.uid()));

CREATE POLICY "Users can delete their own campaigns" ON public.campaigns 
  FOR DELETE USING (user_id IN (SELECT id FROM public.users WHERE auth_user_id = auth.uid()));

-- Ad Expenses
CREATE POLICY "Users can view their own expenses" ON public.ad_expenses 
  FOR SELECT USING (user_id IN (SELECT id FROM public.users WHERE auth_user_id = auth.uid()));

CREATE POLICY "Users can insert their own expenses" ON public.ad_expenses 
  FOR INSERT WITH CHECK (user_id IN (SELECT id FROM public.users WHERE auth_user_id = auth.uid()));

CREATE POLICY "Users can update their own expenses" ON public.ad_expenses 
  FOR UPDATE USING (user_id IN (SELECT id FROM public.users WHERE auth_user_id = auth.uid()));

CREATE POLICY "Users can delete their own expenses" ON public.ad_expenses 
  FOR DELETE USING (user_id IN (SELECT id FROM public.users WHERE auth_user_id = auth.uid()));

-- Financial Summary
CREATE POLICY "Users can view their own summary" ON public.financial_summary 
  FOR SELECT USING (user_id IN (SELECT id FROM public.users WHERE auth_user_id = auth.uid()));

CREATE POLICY "Users can insert their own summary" ON public.financial_summary 
  FOR INSERT WITH CHECK (user_id IN (SELECT id FROM public.users WHERE auth_user_id = auth.uid()));

CREATE POLICY "Users can update their own summary" ON public.financial_summary 
  FOR UPDATE USING (user_id IN (SELECT id FROM public.users WHERE auth_user_id = auth.uid()));
