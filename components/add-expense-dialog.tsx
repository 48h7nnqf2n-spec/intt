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
import { Textarea } from "@/components/ui/textarea"
import { Plus } from "lucide-react"
import { useRouter } from "next/navigation"

interface AddExpenseDialogProps {
  userId: string
}

export default function AddExpenseDialog({ userId }: AddExpenseDialogProps) {
  const [open, setOpen] = useState(false)
  const [campaignName, setCampaignName] = useState("")
  const [amount, setAmount] = useState("")
  const [date, setDate] = useState("")
  const [notes, setNotes] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleAdd = async () => {
    if (!campaignName || !amount || !date) {
      alert("Lütfen tüm zorunlu alanları doldurun")
      return
    }

    setIsLoading(true)

    try {
      const response = await fetch("/api/add-expense", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId,
          campaignName,
          amount: Number.parseFloat(amount),
          date,
          notes,
        }),
      })

      if (!response.ok) {
        throw new Error("Gider eklenemedi")
      }

      alert("Reklam gideri başarıyla eklendi!")
      setOpen(false)

      // Reset form
      setCampaignName("")
      setAmount("")
      setDate("")
      setNotes("")

      router.refresh()
    } catch (error) {
      console.error("[v0] Add expense error:", error)
      alert("Gider eklenirken bir hata oluştu")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="lg" className="gap-2">
          <Plus className="h-5 w-5" />
          Reklam Gideri Ekle
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Reklam Gideri Ekle</DialogTitle>
          <DialogDescription>Trendyol reklam kampanyalarınızın giderlerini kaydedin</DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="campaignName">Kampanya Adı *</Label>
            <Input
              id="campaignName"
              placeholder="Örn: Google Ads Mart"
              value={campaignName}
              onChange={(e) => setCampaignName(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="amount">Tutar (₺) *</Label>
            <Input
              id="amount"
              type="number"
              placeholder="0.00"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              min="0"
              step="0.01"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="date">Tarih *</Label>
            <Input id="date" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">Notlar (Opsiyonel)</Label>
            <Textarea
              id="notes"
              placeholder="Kampanya hakkında notlar..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)}>
            İptal
          </Button>
          <Button onClick={handleAdd} disabled={isLoading}>
            {isLoading ? "Ekleniyor..." : "Gideri Ekle"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
