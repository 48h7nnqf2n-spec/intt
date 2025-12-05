import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import DashboardNav from "@/components/dashboard-nav"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Package, RefreshCw } from "lucide-react"
import ProductsTable from "@/components/products-table"
import SyncProductsButton from "@/components/sync-products-button"

export default async function ProductsPage() {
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

  // Fetch products from database
  const { data: products } = await supabase
    .from("products")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false })

  const productCount = products?.length || 0
  const activeProducts = products?.filter((p) => p.status === "active").length || 0
  const totalValue = products?.reduce((sum, p) => sum + Number(p.sale_price) * p.stock_quantity, 0) || 0

  return (
    <div className="min-h-screen bg-background">
      <DashboardNav storeName={credentials?.store_name || "Mağazam"} />

      <main className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">Ürün Yönetimi</h1>
            <p className="text-muted-foreground">Trendyol mağazanızdaki ürünleri görüntüleyin ve yönetin</p>
          </div>
          {credentials && <SyncProductsButton userId={userId} credentials={credentials} />}
        </div>

        {/* Stats */}
        <div className="grid gap-6 md:grid-cols-3 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Toplam Ürün</CardTitle>
              <Package className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{productCount}</div>
              <p className="text-xs text-muted-foreground mt-1">Veritabanında kayıtlı</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Aktif Ürün</CardTitle>
              <RefreshCw className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{activeProducts}</div>
              <p className="text-xs text-muted-foreground mt-1">Satışta olan ürünler</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Stok Değeri</CardTitle>
              <Package className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalValue.toLocaleString("tr-TR")} ₺</div>
              <p className="text-xs text-muted-foreground mt-1">Toplam stok değeri</p>
            </CardContent>
          </Card>
        </div>

        {/* Products Table */}
        <ProductsTable products={products || []} userId={userId} />
      </main>
    </div>
  )
}
