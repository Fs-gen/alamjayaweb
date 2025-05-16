import { Card } from "@/components/ui/card"
import type { ReactNode } from "react"

interface StatisticCardProps {
  icon: ReactNode
  value: string
  label: string
}

export function StatisticCard({ icon, value, label }: StatisticCardProps) {
  return (
    <Card className="p-6 text-center">
      <div className="flex justify-center mb-4">{icon}</div>
      <div className="text-2xl font-bold mb-1">{value}</div>
      <div className="text-sm text-gray-500">{label}</div>
    </Card>
  )
}

