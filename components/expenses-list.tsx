"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { BarChart3, Trash2, Calendar } from "lucide-react"
import { useState } from "react"
import { useRouter } from "next/navigation"

interface Expense {
  id: string
  campaign_name: string
  expense_amount: number
  expense_date: string
  notes: string | null
  created_at: string
}

interface ExpensesListProps {
  expenses: Expense[]
  userId: string
}

export default function ExpensesList({ expenses, userId }: ExpensesListProps) {
  const [loadingId, setLoadingId] = useState<string | null>(null)
  const router = useRouter()

  const deleteExpense = async (expenseId: string) => {
    if (!confirm("Bu gideri silmek istediğinize emin misiniz?")) {
      return
    }

    setLoadingId(expenseId)
    try {
      const response = await fetch("/api/delete-expense", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, expenseId }),
      })

      if (!response.ok) {
        throw new Error("Gider silinemedi")
      }

      router.refresh()
    } catch (error) {
      console.error("[v0] Delete expense error:", error)
      alert("Gider silinirken bir hata oluştu")
    } finally {
      setLoadingId(null)
    }
  }

  if (expenses.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Reklam Giderleri</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-12 text-muted-foreground">
            <BarChart3 className="h-16 w-16 mx-auto mb-4 opacity-50" />
            <h3 className="text-lg font-semibold mb-2">Henüz gider kaydı yok</h3>
            <p className="mb-4">Reklam giderlerinizi eklemek için yukarıdaki butona tıklayın</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Reklam Giderleri ({expenses.length})</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3 max-h-96 overflow-y-auto">
          {expenses.map((expense) => (
            <div key={expense.id} className="border rounded-lg p-3 hover:bg-muted/50 transition-colors">
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1">
                  <h4 className="font-semibold text-sm">{expense.campaign_name}</h4>
                  <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                    <Calendar className="h-3 w-3" />
                    <span>{new Date(expense.expense_date).toLocaleDateString("tr-TR")}</span>
                  </div>
                  {expense.notes && <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{expense.notes}</p>}
                </div>
                <div className="flex items-center gap-2">
                  <div className="text-right">
                    <p className="font-bold text-orange-600">
                      {Number(expense.expense_amount).toLocaleString("tr-TR")} ₺
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => deleteExpense(expense.id)}
                    disabled={loadingId === expense.id}
                  >
                    <Trash2 className="h-4 w-4 text-red-600" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
