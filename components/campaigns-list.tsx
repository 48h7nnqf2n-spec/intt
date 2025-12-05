"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, Calendar, Percent, Play, Pause, Trash2 } from "lucide-react"
import { useState } from "react"
import { useRouter } from "next/navigation"

interface Campaign {
  id: string
  campaign_name: string
  discount_percentage: number
  category_filter: string | null
  start_date: string | null
  end_date: string | null
  is_active: boolean
  created_at: string
}

interface CampaignsListProps {
  campaigns: Campaign[]
  userId: string
}

export default function CampaignsList({ campaigns, userId }: CampaignsListProps) {
  const [loadingId, setLoadingId] = useState<string | null>(null)
  const router = useRouter()

  const toggleCampaign = async (campaignId: string, currentStatus: boolean) => {
    setLoadingId(campaignId)
    try {
      const response = await fetch("/api/toggle-campaign", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId,
          campaignId,
          isActive: !currentStatus,
        }),
      })

      if (!response.ok) {
        throw new Error("Kampanya durumu değiştirilemedi")
      }

      router.refresh()
    } catch (error) {
      console.error("[v0] Toggle campaign error:", error)
      alert("Kampanya durumu değiştirilirken bir hata oluştu")
    } finally {
      setLoadingId(null)
    }
  }

  const deleteCampaign = async (campaignId: string) => {
    if (!confirm("Bu kampanyayı silmek istediğinize emin misiniz?")) {
      return
    }

    setLoadingId(campaignId)
    try {
      const response = await fetch("/api/delete-campaign", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, campaignId }),
      })

      if (!response.ok) {
        throw new Error("Kampanya silinemedi")
      }

      router.refresh()
    } catch (error) {
      console.error("[v0] Delete campaign error:", error)
      alert("Kampanya silinirken bir hata oluştu")
    } finally {
      setLoadingId(null)
    }
  }

  if (campaigns.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Kampanyalar</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-12 text-muted-foreground">
            <TrendingUp className="h-16 w-16 mx-auto mb-4 opacity-50" />
            <h3 className="text-lg font-semibold mb-2">Henüz kampanya bulunmuyor</h3>
            <p className="mb-4">İlk kampanyanızı oluşturmak için yukarıdaki butona tıklayın</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Kampanyalar ({campaigns.length})</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {campaigns.map((campaign) => (
            <div key={campaign.id} className="border rounded-lg p-4 hover:bg-muted/50 transition-colors">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-semibold text-lg">{campaign.campaign_name}</h3>
                    <Badge variant={campaign.is_active ? "default" : "secondary"}>
                      {campaign.is_active ? "Aktif" : "Pasif"}
                    </Badge>
                  </div>

                  <div className="grid md:grid-cols-3 gap-3 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Percent className="h-4 w-4" />
                      <span>%{campaign.discount_percentage} indirim</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <TrendingUp className="h-4 w-4" />
                      <span>{campaign.category_filter || "Tüm ürünler"}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      <span>
                        {campaign.start_date ? new Date(campaign.start_date).toLocaleDateString("tr-TR") : "Belirsiz"}
                        {" - "}
                        {campaign.end_date ? new Date(campaign.end_date).toLocaleDateString("tr-TR") : "Belirsiz"}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => toggleCampaign(campaign.id, campaign.is_active)}
                    disabled={loadingId === campaign.id}
                  >
                    {campaign.is_active ? (
                      <>
                        <Pause className="h-4 w-4 mr-1" />
                        Durdur
                      </>
                    ) : (
                      <>
                        <Play className="h-4 w-4 mr-1" />
                        Başlat
                      </>
                    )}
                  </Button>

                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => deleteCampaign(campaign.id)}
                    disabled={loadingId === campaign.id}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
