import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ShoppingCart, ExternalLink } from "lucide-react"
import Link from "next/link"

interface Order {
  id: string
  total_amount: number
  commission_amount: number
  created_at: string
}

interface RecentOrdersProps {
  orders: Order[]
  userId: string
}

export default function RecentOrders({ orders, userId }: RecentOrdersProps) {
  if (!orders || orders.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ShoppingCart className="h-5 w-5" />
            Son Siparişler
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-muted-foreground">
            <ShoppingCart className="h-12 w-12 mx-auto mb-3 opacity-50" />
            <p>Henüz sipariş bulunmuyor</p>
            <p className="text-sm mt-2">Trendyol'dan siparişler otomatik olarak burada görünecek</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="flex items-center gap-2">
          <ShoppingCart className="h-5 w-5" />
          Son Siparişler
        </CardTitle>
        <Link href={`/orders?userId=${userId}`}>
          <Button variant="ghost" size="sm" className="gap-1">
            Tümünü Gör
            <ExternalLink className="h-3 w-3" />
          </Button>
        </Link>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order.id} className="flex items-center justify-between border-b pb-3 last:border-b-0 last:pb-0">
              <div>
                <p className="font-medium">Sipariş #{order.id.slice(0, 8)}</p>
                <p className="text-sm text-muted-foreground">
                  {new Date(order.created_at).toLocaleDateString("tr-TR")}
                </p>
              </div>
              <div className="text-right">
                <p className="font-semibold">{Number(order.total_amount).toLocaleString("tr-TR")} ₺</p>
                <p className="text-xs text-muted-foreground">
                  Komisyon: {Number(order.commission_amount).toLocaleString("tr-TR")} ₺
                </p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
