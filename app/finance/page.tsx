import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import DashboardNav from "@/components/dashboard-nav"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { DollarSign, TrendingUp, TrendingDown, BarChart3 } from "lucide-react"
import AddExpenseDialog from "@/components/add-expense-dialog"
import ExpensesList from "@/components/expenses-list"
import FinancialChart from "@/components/financial-chart"

export default async function FinancePage({
  searchParams,
}: {
  searchParams: Promise<{ userId?: string }>
}) {
  const params = await searchParams
  const userId = params.userId

  if (!userId) {
    redirect("/setup")
  }

  const supabase = await createClient()

  // Fetch user credentials
  const { data: credentials } = await supabase
    .from("trendyol_credentials")
    .select("*")
    .eq("user_id", userId)
    .eq("is_active", true)
    .single()

  if (!credentials) {
    redirect("/setup")
  }

  // Fetch financial data
  const { data: orders } = await supabase
    .from("orders")
    .select("total_amount, commission_amount, order_date")
    .eq("user_id", userId)

  const { data: expenses } = await supabase
    .from("ad_expenses")
    .select("*")
    .eq("user_id", userId)
    .order("expense_date", { ascending: false })

  // Calculate totals
  const totalRevenue = orders?.reduce((sum, order) => sum + (Number(order.total_amount) || 0), 0) || 0
  const totalCommission = orders?.reduce((sum, order) => sum + (Number(order.commission_amount) || 0), 0) || 0
  const totalAdExpense = expenses?.reduce((sum, expense) => sum + (Number(expense.expense_amount) || 0), 0) || 0
  const netProfit = totalRevenue - totalCommission - totalAdExpense

  return (
    <div className="min-h-screen bg-background">
      <DashboardNav storeName={credentials.store_name || "Mağazam"} userId={userId} />

      <main className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">Finansal Yönetim</h1>
            <p className="text-muted-foreground">Gelir, gider ve karınızı takip edin</p>
          </div>
          <AddExpenseDialog userId={userId} />
        </div>

        {/* Financial Stats */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Toplam Gelir</CardTitle>
              <DollarSign className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{totalRevenue.toLocaleString("tr-TR")} ₺</div>
              <p className="text-xs text-muted-foreground mt-1">Brüt gelir</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Toplam Komisyon</CardTitle>
              <TrendingDown className="h-4 w-4 text-red-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">{totalCommission.toLocaleString("tr-TR")} ₺</div>
              <p className="text-xs text-muted-foreground mt-1">Trendyol komisyonu</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Reklam Gideri</CardTitle>
              <BarChart3 className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-600">{totalAdExpense.toLocaleString("tr-TR")} ₺</div>
              <p className="text-xs text-muted-foreground mt-1">Toplam reklam harcaması</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Net Kar</CardTitle>
              <TrendingUp className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className={`text-2xl font-bold ${netProfit >= 0 ? "text-green-600" : "text-red-600"}`}>
                {netProfit.toLocaleString("tr-TR")} ₺
              </div>
              <p className="text-xs text-muted-foreground mt-1">Tüm giderler düşülmüş</p>
            </CardContent>
          </Card>
        </div>

        {/* Breakdown Card */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Gelir-Gider Dağılımı</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b pb-3">
                <div className="flex items-center gap-3">
                  <div className="h-3 w-3 rounded-full bg-green-600"></div>
                  <span className="font-medium">Brüt Gelir</span>
                </div>
                <span className="font-semibold text-green-600">{totalRevenue.toLocaleString("tr-TR")} ₺</span>
              </div>

              <div className="flex items-center justify-between border-b pb-3">
                <div className="flex items-center gap-3">
                  <div className="h-3 w-3 rounded-full bg-red-600"></div>
                  <span className="font-medium">Trendyol Komisyonu</span>
                </div>
                <span className="font-semibold text-red-600">-{totalCommission.toLocaleString("tr-TR")} ₺</span>
              </div>

              <div className="flex items-center justify-between border-b pb-3">
                <div className="flex items-center gap-3">
                  <div className="h-3 w-3 rounded-full bg-orange-600"></div>
                  <span className="font-medium">Reklam Gideri</span>
                </div>
                <span className="font-semibold text-orange-600">-{totalAdExpense.toLocaleString("tr-TR")} ₺</span>
              </div>

              <div className="flex items-center justify-between pt-2">
                <div className="flex items-center gap-3">
                  <div className={`h-3 w-3 rounded-full ${netProfit >= 0 ? "bg-primary" : "bg-red-600"}`}></div>
                  <span className="font-bold text-lg">Net Kar</span>
                </div>
                <span className={`font-bold text-lg ${netProfit >= 0 ? "text-green-600" : "text-red-600"}`}>
                  {netProfit.toLocaleString("tr-TR")} ₺
                </span>
              </div>
            </div>

            <div className="mt-6 p-4 bg-muted rounded-lg">
              <p className="text-sm text-muted-foreground">
                <strong>Not:</strong> Net kar hesaplaması brüt gelirden Trendyol komisyonu ve reklam giderlerinin
                çıkarılmasıyla yapılmıştır. Diğer operasyonel giderler (kargo, paketleme, personel vb.) dahil
                edilmemiştir.
              </p>
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Expenses List */}
          <ExpensesList expenses={expenses || []} userId={userId} />

          {/* Financial Chart */}
          <FinancialChart
            totalRevenue={totalRevenue}
            totalCommission={totalCommission}
            totalAdExpense={totalAdExpense}
            netProfit={netProfit}
          />
        </div>
      </main>
    </div>
  )
}
