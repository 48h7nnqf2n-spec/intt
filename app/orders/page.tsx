import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import DashboardNav from "@/components/dashboard-nav"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ShoppingCart, TrendingUp, DollarSign } from "lucide-react"
import OrdersTable from "@/components/orders-table"
import SyncOrdersButton from "@/components/sync-orders-button"

export default async function OrdersPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/auth/login")
  }

  const { data: userData } = await supabase.from("users").select("id").eq("auth_user_id", user.id).single()

  if (!userData) {
    redirect("/auth/login")
  }

  const userId = userData.id

  // Fetch user credentials
  const { data: credentials } = await supabase
    .from("trendyol_credentials")
    .select("*")
    .eq("user_id", userId)
    .eq("is_active", true)
    .maybeSingle()

  // Fetch orders from database
  const { data: orders } = await supabase
    .from("orders")
    .select("*")
    .eq("user_id", userId)
    .order("order_date", { ascending: false })

  const orderCount = orders?.length || 0
  const totalRevenue = orders?.reduce((sum, order) => sum + (Number(order.total_amount) || 0), 0) || 0
  const totalCommission = orders?.reduce((sum, order) => sum + (Number(order.commission_amount) || 0), 0) || 0
  const netRevenue = totalRevenue - totalCommission

  return (
    <div className="min-h-screen bg-background">
      <DashboardNav storeName={credentials?.store_name || "Mağazam"} />

      <main className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">Sipariş Yönetimi</h1>
            <p className="text-muted-foreground">Trendyol siparişlerinizi görüntüleyin ve takip edin</p>
          </div>
          {credentials && <SyncOrdersButton userId={userId} credentials={credentials} />}
        </div>

        {/* Stats */}
        <div className="grid gap-6 md:grid-cols-3 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Toplam Sipariş</CardTitle>
              <ShoppingCart className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{orderCount}</div>
              <p className="text-xs text-muted-foreground mt-1">Tüm zamanlar</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Toplam Gelir</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalRevenue.toLocaleString("tr-TR")} ₺</div>
              <p className="text-xs text-muted-foreground mt-1">Brüt gelir</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Net Gelir</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{netRevenue.toLocaleString("tr-TR")} ₺</div>
              <p className="text-xs text-muted-foreground mt-1">Komisyon düşülmüş</p>
            </CardContent>
          </Card>
        </div>

        {/* Orders Table */}
        <OrdersTable orders={orders || []} />
      </main>
    </div>
  )
}
