import type React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowUp, ArrowDown } from "lucide-react"

interface StatsCardProps {
  title: string
  value: string
  icon: React.ReactNode
  description: string
  trend: "up" | "down" | null
}

export default function StatsCard({ title, value, icon, description, trend }: StatsCardProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <div className="text-muted-foreground">{icon}</div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        <div className="flex items-center gap-2 mt-1">
          <p className="text-xs text-muted-foreground">{description}</p>
          {trend === "up" && (
            <span className="flex items-center text-xs text-green-600">
              <ArrowUp className="h-3 w-3" />
            </span>
          )}
          {trend === "down" && (
            <span className="flex items-center text-xs text-red-600">
              <ArrowDown className="h-3 w-3" />
            </span>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
