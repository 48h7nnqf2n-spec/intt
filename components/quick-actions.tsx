import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Package, TrendingUp, RefreshCw, DollarSign, Zap } from "lucide-react"
import Link from "next/link"

interface QuickActionsProps {
  userId: string
}

export default function QuickActions({ userId }: QuickActionsProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Zap className="h-5 w-5" />
          Hızlı İşlemler
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid gap-3">
          <Link href={`/products?userId=${userId}`}>
            <Button variant="outline" className="w-full justify-start gap-2 bg-transparent" size="lg">
              <Package className="h-5 w-5" />
              Ürünleri Görüntüle
            </Button>
          </Link>

          <Link href={`/campaigns?userId=${userId}`}>
            <Button variant="outline" className="w-full justify-start gap-2 bg-transparent" size="lg">
              <TrendingUp className="h-5 w-5" />
              Yeni Kampanya Oluştur
            </Button>
          </Link>

          <Link href={`/products?sync=true&userId=${userId}`}>
            <Button variant="outline" className="w-full justify-start gap-2 bg-transparent" size="lg">
              <RefreshCw className="h-5 w-5" />
              Ürünleri Senkronize Et
            </Button>
          </Link>

          <Link href={`/finance?userId=${userId}`}>
            <Button variant="outline" className="w-full justify-start gap-2 bg-transparent" size="lg">
              <DollarSign className="h-5 w-5" />
              Reklam Gideri Ekle
            </Button>
          </Link>
        </div>

        <div className="mt-6 p-4 bg-muted rounded-lg">
          <h4 className="font-semibold text-sm mb-2">İpucu</h4>
          <p className="text-sm text-muted-foreground">
            Ürünlerinizi düzenli olarak senkronize ederek en güncel verilere sahip olun. Kampanya oluştururken kategori
            filtrelerini kullanarak hedefli indirimler yapabilirsiniz.
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
