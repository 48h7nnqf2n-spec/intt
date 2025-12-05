import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import DashboardNav from "@/components/dashboard-nav"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp } from "lucide-react"
import CampaignsList from "@/components/campaigns-list"
import CreateCampaignDialog from "@/components/create-campaign-dialog"

export default async function CampaignsPage({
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

  // Fetch campaigns
  const { data: campaigns } = await supabase
    .from("campaigns")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false })

  // Fetch products for campaign creation
  const { data: products } = await supabase.from("products").select("*").eq("user_id", userId)

  const totalCampaigns = campaigns?.length || 0
  const activeCampaigns = campaigns?.filter((c) => c.is_active).length || 0

  return (
    <div className="min-h-screen bg-background">
      <DashboardNav storeName={credentials.store_name || "Mağazam"} userId={userId} />

      <main className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">Kampanya Yönetimi</h1>
            <p className="text-muted-foreground">İndirim kampanyaları oluşturun ve yönetin</p>
          </div>
          <CreateCampaignDialog userId={userId} products={products || []} />
        </div>

        {/* Stats */}
        <div className="grid gap-6 md:grid-cols-3 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Toplam Kampanya</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalCampaigns}</div>
              <p className="text-xs text-muted-foreground mt-1">Tüm kampanyalar</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Aktif Kampanya</CardTitle>
              <TrendingUp className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{activeCampaigns}</div>
              <p className="text-xs text-muted-foreground mt-1">Şu anda devam ediyor</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Pasif Kampanya</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalCampaigns - activeCampaigns}</div>
              <p className="text-xs text-muted-foreground mt-1">Tamamlanmış veya bekleyen</p>
            </CardContent>
          </Card>
        </div>

        {/* Campaigns List */}
        <CampaignsList campaigns={campaigns || []} userId={userId} />
      </main>
    </div>
  )
}
