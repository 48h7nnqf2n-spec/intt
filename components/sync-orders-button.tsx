"use client"

import { Button } from "@/components/ui/button"
import { RefreshCw } from "lucide-react"
import { useState } from "react"
import { useRouter } from "next/navigation"

interface SyncOrdersButtonProps {
  userId: string
  credentials: {
    api_key: string
    api_secret: string
    supplier_id: string
  }
}

export default function SyncOrdersButton({ userId, credentials }: SyncOrdersButtonProps) {
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleSync = async () => {
    setIsLoading(true)
    try {
      const response = await fetch("/api/sync-orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId,
          apiKey: credentials.api_key,
          apiSecret: credentials.api_secret,
          supplierId: credentials.supplier_id,
        }),
      })

      if (!response.ok) {
        throw new Error("Senkronizasyon başarısız")
      }

      router.refresh()
    } catch (error) {
      console.error("[v0] Sync error:", error)
      alert("Siparişler senkronize edilirken bir hata oluştu")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Button onClick={handleSync} disabled={isLoading} size="lg" className="gap-2">
      <RefreshCw className={`h-5 w-5 ${isLoading ? "animate-spin" : ""}`} />
      {isLoading ? "Senkronize Ediliyor..." : "Siparişleri Senkronize Et"}
    </Button>
  )
}
