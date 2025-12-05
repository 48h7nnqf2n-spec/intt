"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart3 } from "lucide-react"

interface FinancialChartProps {
  totalRevenue: number
  totalCommission: number
  totalAdExpense: number
  netProfit: number
}

export default function FinancialChart({
  totalRevenue,
  totalCommission,
  totalAdExpense,
  netProfit,
}: FinancialChartProps) {
  const maxValue = Math.max(totalRevenue, totalCommission, totalAdExpense, Math.abs(netProfit))

  const getBarWidth = (value: number) => {
    if (maxValue === 0) return 0
    return (Math.abs(value) / maxValue) * 100
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <BarChart3 className="h-5 w-5" />
          Finansal Grafik
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">Brüt Gelir</span>
              <span className="text-sm font-semibold text-green-600">{totalRevenue.toLocaleString("tr-TR")} ₺</span>
            </div>
            <div className="h-8 bg-muted rounded-lg overflow-hidden">
              <div
                className="h-full bg-green-600 transition-all duration-500"
                style={{ width: `${getBarWidth(totalRevenue)}%` }}
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">Komisyon</span>
              <span className="text-sm font-semibold text-red-600">{totalCommission.toLocaleString("tr-TR")} ₺</span>
            </div>
            <div className="h-8 bg-muted rounded-lg overflow-hidden">
              <div
                className="h-full bg-red-600 transition-all duration-500"
                style={{ width: `${getBarWidth(totalCommission)}%` }}
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">Reklam Gideri</span>
              <span className="text-sm font-semibold text-orange-600">{totalAdExpense.toLocaleString("tr-TR")} ₺</span>
            </div>
            <div className="h-8 bg-muted rounded-lg overflow-hidden">
              <div
                className="h-full bg-orange-600 transition-all duration-500"
                style={{ width: `${getBarWidth(totalAdExpense)}%` }}
              />
            </div>
          </div>

          <div className="pt-4 border-t">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-bold">Net Kar</span>
              <span className={`text-sm font-bold ${netProfit >= 0 ? "text-green-600" : "text-red-600"}`}>
                {netProfit.toLocaleString("tr-TR")} ₺
              </span>
            </div>
            <div className="h-10 bg-muted rounded-lg overflow-hidden">
              <div
                className={`h-full transition-all duration-500 ${netProfit >= 0 ? "bg-primary" : "bg-red-600"}`}
                style={{ width: `${getBarWidth(netProfit)}%` }}
              />
            </div>
          </div>
        </div>

        <div className="mt-6 p-3 bg-muted rounded-lg text-xs text-muted-foreground">
          Grafik, finansal verilerinizin görsel bir özetini sunar. Çubukların uzunluğu, her kategorinin toplam gelire
          göre oranını gösterir.
        </div>
      </CardContent>
    </Card>
  )
}
