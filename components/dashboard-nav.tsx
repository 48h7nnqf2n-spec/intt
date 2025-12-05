import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ShoppingBag, LayoutDashboard, Package, ShoppingCart, TrendingUp, DollarSign, Settings } from "lucide-react"

interface DashboardNavProps {
  storeName: string
}

export default function DashboardNav({ storeName }: DashboardNavProps) {
  return (
    <nav className="border-b bg-card sticky top-0 z-50 shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          <div className="flex items-center gap-8">
            <Link href="/dashboard" className="flex items-center gap-2">
              <ShoppingBag className="h-6 w-6 text-primary" />
              <div>
                <h1 className="font-bold text-lg">{storeName}</h1>
                <p className="text-xs text-muted-foreground">Trendyol Yönetim</p>
              </div>
            </Link>

            <div className="hidden md:flex items-center gap-2">
              <Link href="/dashboard">
                <Button variant="ghost" size="sm" className="gap-2">
                  <LayoutDashboard className="h-4 w-4" />
                  Dashboard
                </Button>
              </Link>

              <Link href="/products">
                <Button variant="ghost" size="sm" className="gap-2">
                  <Package className="h-4 w-4" />
                  Ürünler
                </Button>
              </Link>

              <Link href="/orders">
                <Button variant="ghost" size="sm" className="gap-2">
                  <ShoppingCart className="h-4 w-4" />
                  Siparişler
                </Button>
              </Link>

              <Link href="/campaigns">
                <Button variant="ghost" size="sm" className="gap-2">
                  <TrendingUp className="h-4 w-4" />
                  Kampanyalar
                </Button>
              </Link>

              <Link href="/finance">
                <Button variant="ghost" size="sm" className="gap-2">
                  <DollarSign className="h-4 w-4" />
                  Finans
                </Button>
              </Link>
            </div>
          </div>

          <Link href="/setup">
            <Button variant="outline" size="sm" className="gap-2 bg-transparent">
              <Settings className="h-4 w-4" />
              Ayarlar
            </Button>
          </Link>
        </div>
      </div>
    </nav>
  )
}
