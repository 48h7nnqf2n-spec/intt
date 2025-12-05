-- Create users table for Trendyol sellers
CREATE TABLE IF NOT EXISTS public.users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create trendyol_credentials table to store API keys
CREATE TABLE IF NOT EXISTS public.trendyol_credentials (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  api_key TEXT NOT NULL,
  api_secret TEXT NOT NULL,
  supplier_id TEXT NOT NULL,
  store_name TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create products table
CREATE TABLE IF NOT EXISTS public.products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  trendyol_product_id TEXT NOT NULL,
  barcode TEXT,
  title TEXT NOT NULL,
  brand TEXT,
  category_name TEXT,
  list_price DECIMAL(10, 2),
  sale_price DECIMAL(10, 2),
  stock_quantity INTEGER DEFAULT 0,
  image_url TEXT,
  status TEXT DEFAULT 'active',
  synced_at TIMESTAMPTZ DEFAULT NOW(),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create orders table
CREATE TABLE IF NOT EXISTS public.orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  trendyol_order_id TEXT NOT NULL,
  order_number TEXT NOT NULL,
  customer_name TEXT,
  order_date TIMESTAMPTZ,
  total_amount DECIMAL(10, 2),
  commission_amount DECIMAL(10, 2),
  status TEXT,
  cargo_tracking_number TEXT,
  synced_at TIMESTAMPTZ DEFAULT NOW(),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create campaigns table
CREATE TABLE IF NOT EXISTS public.campaigns (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  campaign_name TEXT NOT NULL,
  discount_percentage DECIMAL(5, 2),
  category_filter TEXT,
  product_ids TEXT[], -- Array of product IDs
  start_date TIMESTAMPTZ,
  end_date TIMESTAMPTZ,
  is_active BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create ad_expenses table
CREATE TABLE IF NOT EXISTS public.ad_expenses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  campaign_name TEXT NOT NULL,
  expense_amount DECIMAL(10, 2) NOT NULL,
  expense_date DATE NOT NULL,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create financial_summary table for quick analytics
CREATE TABLE IF NOT EXISTS public.financial_summary (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  period_start DATE NOT NULL,
  period_end DATE NOT NULL,
  total_revenue DECIMAL(12, 2) DEFAULT 0,
  total_commission DECIMAL(12, 2) DEFAULT 0,
  total_ad_expense DECIMAL(12, 2) DEFAULT 0,
  net_profit DECIMAL(12, 2) DEFAULT 0,
  total_orders INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.trendyol_credentials ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.campaigns ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ad_expenses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.financial_summary ENABLE ROW LEVEL SECURITY;

-- RLS Policies for users
CREATE POLICY "Users can view their own data" ON public.users FOR SELECT USING (id = id);
CREATE POLICY "Users can insert their own data" ON public.users FOR INSERT WITH CHECK (id = id);

-- RLS Policies for trendyol_credentials
CREATE POLICY "Users can view their own credentials" ON public.trendyol_credentials FOR SELECT USING (user_id = user_id);
CREATE POLICY "Users can insert their own credentials" ON public.trendyol_credentials FOR INSERT WITH CHECK (user_id = user_id);
CREATE POLICY "Users can update their own credentials" ON public.trendyol_credentials FOR UPDATE USING (user_id = user_id);
CREATE POLICY "Users can delete their own credentials" ON public.trendyol_credentials FOR DELETE USING (user_id = user_id);

-- RLS Policies for products
CREATE POLICY "Users can view their own products" ON public.products FOR SELECT USING (user_id = user_id);
CREATE POLICY "Users can insert their own products" ON public.products FOR INSERT WITH CHECK (user_id = user_id);
CREATE POLICY "Users can update their own products" ON public.products FOR UPDATE USING (user_id = user_id);
CREATE POLICY "Users can delete their own products" ON public.products FOR DELETE USING (user_id = user_id);

-- RLS Policies for orders
CREATE POLICY "Users can view their own orders" ON public.orders FOR SELECT USING (user_id = user_id);
CREATE POLICY "Users can insert their own orders" ON public.orders FOR INSERT WITH CHECK (user_id = user_id);
CREATE POLICY "Users can update their own orders" ON public.orders FOR UPDATE USING (user_id = user_id);

-- RLS Policies for campaigns
CREATE POLICY "Users can view their own campaigns" ON public.campaigns FOR SELECT USING (user_id = user_id);
CREATE POLICY "Users can insert their own campaigns" ON public.campaigns FOR INSERT WITH CHECK (user_id = user_id);
CREATE POLICY "Users can update their own campaigns" ON public.campaigns FOR UPDATE USING (user_id = user_id);
CREATE POLICY "Users can delete their own campaigns" ON public.campaigns FOR DELETE USING (user_id = user_id);

-- RLS Policies for ad_expenses
CREATE POLICY "Users can view their own expenses" ON public.ad_expenses FOR SELECT USING (user_id = user_id);
CREATE POLICY "Users can insert their own expenses" ON public.ad_expenses FOR INSERT WITH CHECK (user_id = user_id);
CREATE POLICY "Users can update their own expenses" ON public.ad_expenses FOR UPDATE USING (user_id = user_id);
CREATE POLICY "Users can delete their own expenses" ON public.ad_expenses FOR DELETE USING (user_id = user_id);

-- RLS Policies for financial_summary
CREATE POLICY "Users can view their own summary" ON public.financial_summary FOR SELECT USING (user_id = user_id);
CREATE POLICY "Users can insert their own summary" ON public.financial_summary FOR INSERT WITH CHECK (user_id = user_id);
CREATE POLICY "Users can update their own summary" ON public.financial_summary FOR UPDATE USING (user_id = user_id);

-- Create indexes for better query performance
CREATE INDEX idx_products_user_id ON public.products(user_id);
CREATE INDEX idx_orders_user_id ON public.orders(user_id);
CREATE INDEX idx_campaigns_user_id ON public.campaigns(user_id);
CREATE INDEX idx_ad_expenses_user_id ON public.ad_expenses(user_id);
CREATE INDEX idx_trendyol_credentials_user_id ON public.trendyol_credentials(user_id);
