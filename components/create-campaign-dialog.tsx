"use client"

import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Plus } from "lucide-react"
import { useRouter } from "next/navigation"

interface Product {
  id: string
  category_name: string
}

interface CreateCampaignDialogProps {
  userId: string
  products: Product[]
}

export default function CreateCampaignDialog({ userId, products }: CreateCampaignDialogProps) {
  const [open, setOpen] = useState(false)
  const [campaignName, setCampaignName] = useState("")
  const [discountPercent, setDiscountPercent] = useState("")
  const [filterType, setFilterType] = useState<"all" | "category">("all")
  const [category, setCategory] = useState("")
  const [startDate, setStartDate] = useState("")
  const [endDate, setEndDate] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const categories = Array.from(new Set(products.map((p) => p.category_name).filter(Boolean)))

  const handleCreate = async () => {
    if (!campaignName || !discountPercent) {
      alert("Lütfen kampanya adı ve indirim oranı girin")
      return
    }

    if (filterType === "category" && !category) {
      alert("Lütfen bir kategori seçin")
      return
    }

    setIsLoading(true)

    try {
      const response = await fetch("/api/create-campaign", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId,
          campaignName,
          discountPercent: Number.parseFloat(discountPercent),
          categoryFilter: filterType === "category" ? category : null,
          startDate: startDate || null,
          endDate: endDate || null,
        }),
      })

      if (!response.ok) {
        throw new Error("Kampanya oluşturulamadı")
      }

      alert("Kampanya başarıyla oluşturuldu!")
      setOpen(false)

      // Reset form
      setCampaignName("")
      setDiscountPercent("")
      setFilterType("all")
      setCategory("")
      setStartDate("")
      setEndDate("")

      router.refresh()
    } catch (error) {
      console.error("[v0] Create campaign error:", error)
      alert("Kampanya oluşturulurken bir hata oluştu")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="lg" className="gap-2">
          <Plus className="h-5 w-5" />
          Yeni Kampanya
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Yeni Kampanya Oluştur</DialogTitle>
          <DialogDescription>Ürünlerinize toplu indirim uygulayacak bir kampanya oluşturun</DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="campaignName">Kampanya Adı *</Label>
            <Input
              id="campaignName"
              placeholder="Örn: Yaz İndirimi 2025"
              value={campaignName}
              onChange={(e) => setCampaignName(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="discount">İndirim Oranı (%) *</Label>
            <Input
              id="discount"
              type="number"
              placeholder="Örn: 20"
              value={discountPercent}
              onChange={(e) => setDiscountPercent(e.target.value)}
              min="0"
              max="100"
            />
          </div>

          <div className="space-y-2">
            <Label>Kampanya Kapsamı</Label>
            <Select value={filterType} onValueChange={(value: "all" | "category") => setFilterType(value)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tüm Ürünler</SelectItem>
                <SelectItem value="category">Belirli Kategori</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {filterType === "category" && (
            <div className="space-y-2">
              <Label>Kategori Seç</Label>
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger>
                  <SelectValue placeholder="Kategori seçin" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((cat) => (
                    <SelectItem key={cat} value={cat}>
                      {cat}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}

          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="startDate">Başlangıç Tarihi</Label>
              <Input id="startDate" type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
            </div>

            <div className="space-y-2">
              <Label htmlFor="endDate">Bitiş Tarihi</Label>
              <Input id="endDate" type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} />
            </div>
          </div>

          <div className="bg-muted p-4 rounded-lg">
            <h4 className="font-semibold text-sm mb-2">Özet</h4>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>Kampanya: {campaignName || "Belirtilmedi"}</li>
              <li>İndirim: %{discountPercent || 0}</li>
              <li>Kapsam: {filterType === "all" ? "Tüm ürünler" : `${category || "Kategori seçilmedi"} kategorisi`}</li>
              <li>
                Süre: {startDate || "Belirsiz"} - {endDate || "Belirsiz"}
              </li>
            </ul>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)}>
            İptal
          </Button>
          <Button onClick={handleCreate} disabled={isLoading}>
            {isLoading ? "Oluşturuluyor..." : "Kampanyayı Oluştur"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
