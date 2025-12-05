"use client"

import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useRouter } from "next/navigation"

interface Product {
  id: string
  barcode: string
  title: string
  category_name: string
  list_price: number
  sale_price: number
}

interface BulkPriceUpdateDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  products: Product[]
  userId: string
}

export default function BulkPriceUpdateDialog({ open, onOpenChange, products, userId }: BulkPriceUpdateDialogProps) {
  const [discountType, setDiscountType] = useState<"all" | "category">("all")
  const [category, setCategory] = useState<string>("")
  const [discountPercent, setDiscountPercent] = useState<string>("")
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const categories = Array.from(new Set(products.map((p) => p.category_name).filter(Boolean)))

  const handleApplyDiscount = async () => {
    if (!discountPercent || Number.parseFloat(discountPercent) <= 0) {
      alert("Lütfen geçerli bir indirim yüzdesi girin")
      return
    }

    if (discountType === "category" && !category) {
      alert("Lütfen bir kategori seçin")
      return
    }

    setIsLoading(true)

    try {
      let selectedProducts = products

      if (discountType === "category") {
        selectedProducts = products.filter((p) => p.category_name === category)
      }

      const discount = Number.parseFloat(discountPercent) / 100
      const updatedItems = selectedProducts.map((product) => ({
        barcode: product.barcode,
        listPrice: Number(product.list_price),
        salePrice: Number(product.sale_price) * (1 - discount),
      }))

      const response = await fetch("/api/update-prices", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, items: updatedItems }),
      })

      if (!response.ok) {
        throw new Error("Fiyat güncelleme başarısız")
      }

      alert(`${selectedProducts.length} ürünün fiyatı güncellendi!`)
      onOpenChange(false)
      router.refresh()
    } catch (error) {
      console.error("[v0] Bulk price update error:", error)
      alert("Fiyatlar güncellenirken bir hata oluştu")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Toplu Fiyat Güncelleme</DialogTitle>
          <DialogDescription>Tüm ürünlere veya belirli bir kategoriye toplu indirim uygulayın</DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label>İndirim Uygula</Label>
            <Select value={discountType} onValueChange={(value: "all" | "category") => setDiscountType(value)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tüm Ürünlere</SelectItem>
                <SelectItem value="category">Belirli Kategoriye</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {discountType === "category" && (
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

          <div className="space-y-2">
            <Label htmlFor="discount">İndirim Oranı (%)</Label>
            <Input
              id="discount"
              type="number"
              placeholder="Örn: 10"
              value={discountPercent}
              onChange={(e) => setDiscountPercent(e.target.value)}
              min="0"
              max="100"
            />
          </div>

          <div className="bg-muted p-3 rounded-lg text-sm">
            <p className="font-medium mb-1">Önizleme:</p>
            <p className="text-muted-foreground">
              {discountType === "all"
                ? `Tüm ${products.length} ürüne`
                : `${category ? products.filter((p) => p.category_name === category).length : 0} ürüne`}{" "}
              %{discountPercent || 0} indirim uygulanacak
            </p>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            İptal
          </Button>
          <Button onClick={handleApplyDiscount} disabled={isLoading}>
            {isLoading ? "Uygulanıyor..." : "İndirimi Uygula"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
