import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Package, ShoppingCart, TrendingUp, DollarSign, AlertCircle, BarChart3, Settings } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import DashboardNav from "@/components/dashboard-nav"
import StatsCard from "@/components/stats-card"
import RecentOrders from "@/components/recent-orders"
import QuickActions from "@/components/quick-actions"

export default async function DashboardPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/auth/login")
  }

  const { data: userData } = await supabase.from("users").select("id").eq("auth_user_id", user.id).maybeSingle()

  if (!userData) {
    const { data: newUser, error: createError } = await supabase
      .from("users")
      .insert([{ auth_user_id: user.id, email: user.email }])
      .select("id")
      .single()

    if (createError || !newUser) {
      console.error("[v0] Failed to create user record:", createError)
      redirect("/auth/login")
    }

    const userId = newUser.id

    const { data: credentials, error: credError } = await supabase
      .from("trendyol_credentials")
      .select("*")
      .eq("user_id", userId)
      .eq("is_active", true)
      .maybeSingle()

    const hasApiCredentials = !credError && credentials

    return (
      <div className="min-h-screen bg-background">
        <DashboardNav storeName={credentials?.store_name || "Mağazam"} />

        <main className="container mx-auto px-4 py-8">
          <Alert className="mb-6 border-orange-200 bg-orange-50 dark:bg-orange-950/20">
            <Settings className="h-5 w-5 text-orange-600" />
            <AlertTitle className="text-orange-900 dark:text-orange-100">Trendyol API Bilgileri Gerekli</AlertTitle>
            <AlertDescription className="text-orange-800 dark:text-orange-200">
              Paneli kullanabilmek için Trendyol API bilgilerinizi girmeniz gerekiyor.
              <Link href="/setup">
                <Button
                  variant="outline"
                  size="sm"
                  className="ml-4 border-orange-300 hover:bg-orange-100 bg-transparent"
                >
                  API Bilgilerini Gir
                </Button>
              </Link>
            </AlertDescription>
          </Alert>

          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">Hoş Geldiniz</h1>
            <p className="text-muted-foreground">Mağazanızın genel durumunu buradan takip edebilirsiniz</p>
          </div>
        </main>
      </div>
    )
  }

  const userId = userData.id

  const { data: credentials, error: credError } = await supabase
    .from("trendyol_credentials")
    .select("*")
    .eq("user_id", userId)
    .eq("is_active", true)
    .maybeSingle()

  const hasApiCredentials = !credError && credentials

  // Fetch dashboard statistics only if API credentials exist
  let totalProducts = 0
  let totalOrders = 0
  let activeCampaigns = 0
  let totalRevenue = 0
  let totalCommission = 0
  let totalAdExpense = 0
  let netProfit = 0
  let recentOrders: any[] = []

  if (hasApiCredentials) {
    const { data: products } = await supabase.from("products").select("id").eq("user_id", userId)

    const { data: orders } = await supabase
      .from("orders")
      .select("id, total_amount, commission_amount, created_at")
      .eq("user_id", userId)
      .order("created_at", { ascending: false })

    const { data: campaigns } = await supabase
      .from("campaigns")
      .select("id")
      .eq("user_id", userId)
      .eq("is_active", true)

    const { data: adExpenses } = await supabase.from("ad_expenses").select("expense_amount").eq("user_id", userId)

    totalProducts = products?.length || 0
    totalOrders = orders?.length || 0
    activeCampaigns = campaigns?.length || 0
    totalRevenue = orders?.reduce((sum, order) => sum + (Number(order.total_amount) || 0), 0) || 0
    totalCommission = orders?.reduce((sum, order) => sum + (Number(order.commission_amount) || 0), 0) || 0
    totalAdExpense = adExpenses?.reduce((sum, expense) => sum + (Number(expense.expense_amount) || 0), 0) || 0
    netProfit = totalRevenue - totalCommission - totalAdExpense
    recentOrders = orders?.slice(0, 5) || []
  }

  return (
    <div className="min-h-screen bg-background">
      <DashboardNav storeName={credentials?.store_name || "Mağazam"} />

      <main className="container mx-auto px-4 py-8">
        {!hasApiCredentials && (
          <Alert className="mb-6 border-orange-200 bg-orange-50 dark:bg-orange-950/20">
            <Settings className="h-5 w-5 text-orange-600" />
            <AlertTitle className="text-orange-900 dark:text-orange-100">Trendyol API Bilgileri Gerekli</AlertTitle>
            <AlertDescription className="text-orange-800 dark:text-orange-200">
              Paneli kullanabilmek için Trendyol API bilgilerinizi girmeniz gerekiyor.
              <Link href="/setup">
                <Button
                  variant="outline"
                  size="sm"
                  className="ml-4 border-orange-300 hover:bg-orange-100 bg-transparent"
                >
                  API Bilgilerini Gir
                </Button>
              </Link>
            </AlertDescription>
          </Alert>
        )}

        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Hoş Geldiniz</h1>
          <p className="text-muted-foreground">
            {credentials?.store_name || "Mağazanızın"} genel durumunu buradan takip edebilirsiniz
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
          <StatsCard
            title="Toplam Ürün"
            value={totalProducts.toString()}
            icon={<Package className="h-5 w-5" />}
            description="Aktif ürün sayısı"
            trend={null}
          />

          <StatsCard
            title="Toplam Sipariş"
            value={totalOrders.toString()}
            icon={<ShoppingCart className="h-5 w-5" />}
            description="Tüm zamanlar"
            trend={null}
          />

          <StatsCard
            title="Toplam Gelir"
            value={`${totalRevenue.toLocaleString("tr-TR")} ₺`}
            icon={<DollarSign className="h-5 w-5" />}
            description="Brüt gelir"
            trend={null}
          />

          <StatsCard
            title="Net Kar"
            value={`${netProfit.toLocaleString("tr-TR")} ₺`}
            icon={<TrendingUp className="h-5 w-5" />}
            description="Komisyon ve reklam hariç"
            trend={netProfit >= 0 ? "up" : "down"}
          />
        </div>

        {/* Secondary Stats */}
        <div className="grid gap-6 md:grid-cols-3 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Aktif Kampanya</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{activeCampaigns}</div>
              <p className="text-xs text-muted-foreground mt-1">Devam eden kampanyalar</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Toplam Komisyon</CardTitle>
              <AlertCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalCommission.toLocaleString("tr-TR")} ₺</div>
              <p className="text-xs text-muted-foreground mt-1">Trendyol komisyonu</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Reklam Gideri</CardTitle>
              <BarChart3 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalAdExpense.toLocaleString("tr-TR")} ₺</div>
              <p className="text-xs text-muted-foreground mt-1">Toplam reklam harcaması</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Recent Orders */}
          <RecentOrders orders={recentOrders} userId={userId} />

          {/* Quick Actions */}
          <QuickActions userId={userId} />
        </div>
      </main>
    </div>
  )
}
