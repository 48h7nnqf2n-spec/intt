"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { ShoppingCart, Search, Package } from "lucide-react"
import { useState } from "react"
import { Badge } from "@/components/ui/badge"

interface Order {
  id: string
  trendyol_order_id: string
  order_number: string
  customer_name: string
  order_date: string
  total_amount: number
  commission_amount: number
  status: string
  cargo_tracking_number: string
}

interface OrdersTableProps {
  orders: Order[]
}

const statusColors: Record<string, string> = {
  Created: "bg-blue-100 text-blue-800",
  Approved: "bg-green-100 text-green-800",
  Picking: "bg-yellow-100 text-yellow-800",
  Invoiced: "bg-purple-100 text-purple-800",
  Shipped: "bg-indigo-100 text-indigo-800",
  Delivered: "bg-green-100 text-green-800",
  Cancelled: "bg-red-100 text-red-800",
}

export default function OrdersTable({ orders }: OrdersTableProps) {
  const [searchTerm, setSearchTerm] = useState("")

  const filteredOrders = orders.filter(
    (order) =>
      order.order_number.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customer_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.cargo_tracking_number?.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  if (orders.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Siparişler</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-12 text-muted-foreground">
            <ShoppingCart className="h-16 w-16 mx-auto mb-4 opacity-50" />
            <h3 className="text-lg font-semibold mb-2">Henüz sipariş bulunmuyor</h3>
            <p className="mb-4">Siparişlerinizi Trendyol'dan senkronize etmek için yukarıdaki butona tıklayın</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <CardTitle>Siparişler ({filteredOrders.length})</CardTitle>
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Sipariş ara..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9"
            />
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3 px-2 font-medium text-sm">Sipariş No</th>
                <th className="text-left py-3 px-2 font-medium text-sm">Müşteri</th>
                <th className="text-left py-3 px-2 font-medium text-sm">Tarih</th>
                <th className="text-right py-3 px-2 font-medium text-sm">Tutar</th>
                <th className="text-right py-3 px-2 font-medium text-sm">Komisyon</th>
                <th className="text-center py-3 px-2 font-medium text-sm">Durum</th>
                <th className="text-left py-3 px-2 font-medium text-sm">Kargo</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.map((order) => (
                <tr key={order.id} className="border-b hover:bg-muted/50 transition-colors">
                  <td className="py-3 px-2">
                    <div className="flex items-center gap-2">
                      <Package className="h-4 w-4 text-muted-foreground" />
                      <span className="font-medium text-sm">{order.order_number}</span>
                    </div>
                  </td>
                  <td className="py-3 px-2 text-sm">{order.customer_name || "N/A"}</td>
                  <td className="py-3 px-2 text-sm">
                    {order.order_date ? new Date(order.order_date).toLocaleDateString("tr-TR") : "-"}
                  </td>
                  <td className="py-3 px-2 text-right text-sm font-semibold">
                    {Number(order.total_amount).toLocaleString("tr-TR")} ₺
                  </td>
                  <td className="py-3 px-2 text-right text-sm text-red-600">
                    -{Number(order.commission_amount).toLocaleString("tr-TR")} ₺
                  </td>
                  <td className="py-3 px-2 text-center">
                    <Badge variant="secondary" className={statusColors[order.status] || "bg-gray-100 text-gray-800"}>
                      {order.status || "Unknown"}
                    </Badge>
                  </td>
                  <td className="py-3 px-2 text-sm text-muted-foreground">{order.cargo_tracking_number || "-"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  )
}
