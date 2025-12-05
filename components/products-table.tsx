"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Package, Search, Edit, Percent } from "lucide-react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import BulkPriceUpdateDialog from "@/components/bulk-price-update-dialog"

interface Product {
  id: string
  trendyol_product_id: string
  barcode: string
  title: string
  brand: string
  category_name: string
  list_price: number
  sale_price: number
  stock_quantity: number
  image_url: string
  status: string
}

interface ProductsTableProps {
  products: Product[]
  userId: string
}

export default function ProductsTable({ products, userId }: ProductsTableProps) {
  const [searchTerm, setSearchTerm] = useState("")
  const [showBulkDialog, setShowBulkDialog] = useState(false)
  const router = useRouter()

  const filteredProducts = products.filter(
    (product) =>
      product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.brand?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.category_name?.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  if (products.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Ürünler</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-12 text-muted-foreground">
            <Package className="h-16 w-16 mx-auto mb-4 opacity-50" />
            <h3 className="text-lg font-semibold mb-2">Henüz ürün bulunmuyor</h3>
            <p className="mb-4">Ürünlerinizi Trendyol'dan senkronize etmek için yukarıdaki butona tıklayın</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <>
      <Card>
        <CardHeader>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <CardTitle>Ürünler ({filteredProducts.length})</CardTitle>
            <div className="flex gap-2">
              <div className="relative flex-1 md:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Ürün ara..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9"
                />
              </div>
              <Button onClick={() => setShowBulkDialog(true)} className="gap-2">
                <Percent className="h-4 w-4" />
                Toplu İndirim
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-2 font-medium text-sm">Ürün</th>
                  <th className="text-left py-3 px-2 font-medium text-sm">Kategori</th>
                  <th className="text-right py-3 px-2 font-medium text-sm">Liste Fiyatı</th>
                  <th className="text-right py-3 px-2 font-medium text-sm">Satış Fiyatı</th>
                  <th className="text-right py-3 px-2 font-medium text-sm">Stok</th>
                  <th className="text-center py-3 px-2 font-medium text-sm">İşlem</th>
                </tr>
              </thead>
              <tbody>
                {filteredProducts.map((product) => (
                  <tr key={product.id} className="border-b hover:bg-muted/50 transition-colors">
                    <td className="py-3 px-2">
                      <div className="flex items-center gap-3">
                        {product.image_url ? (
                          <img
                            src={product.image_url || "/placeholder.svg"}
                            alt={product.title}
                            className="h-12 w-12 object-cover rounded border"
                          />
                        ) : (
                          <div className="h-12 w-12 bg-muted rounded border flex items-center justify-center">
                            <Package className="h-6 w-6 text-muted-foreground" />
                          </div>
                        )}
                        <div>
                          <p className="font-medium text-sm line-clamp-1">{product.title}</p>
                          <p className="text-xs text-muted-foreground">{product.brand}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-2 text-sm">{product.category_name || "-"}</td>
                    <td className="py-3 px-2 text-right text-sm">
                      {Number(product.list_price).toLocaleString("tr-TR")} ₺
                    </td>
                    <td className="py-3 px-2 text-right text-sm font-semibold">
                      {Number(product.sale_price).toLocaleString("tr-TR")} ₺
                    </td>
                    <td className="py-3 px-2 text-right text-sm">
                      <span className={product.stock_quantity > 0 ? "text-green-600" : "text-red-600"}>
                        {product.stock_quantity}
                      </span>
                    </td>
                    <td className="py-3 px-2 text-center">
                      <Button variant="ghost" size="sm">
                        <Edit className="h-4 w-4" />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <BulkPriceUpdateDialog
        open={showBulkDialog}
        onOpenChange={setShowBulkDialog}
        products={products}
        userId={userId}
      />
    </>
  )
}
