"use client"

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis } from "recharts"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"

const data = [
  { name: "Jan", total: Math.floor(Math.random() * 50) + 10 },
  { name: "Feb", total: Math.floor(Math.random() * 50) + 10 },
  { name: "Mar", total: Math.floor(Math.random() * 50) + 10 },
  { name: "Apr", total: Math.floor(Math.random() * 50) + 10 },
  { name: "May", total: Math.floor(Math.random() * 50) + 10 },
  { name: "Jun", total: Math.floor(Math.random() * 50) + 10 },
  { name: "Jul", total: Math.floor(Math.random() * 50) + 10 },
  { name: "Aug", total: Math.floor(Math.random() * 50) + 10 },
  { name: "Sep", total: Math.floor(Math.random() * 50) + 10 },
  { name: "Oct", total: Math.floor(Math.random() * 50) + 10 },
  { name: "Nov", total: Math.floor(Math.random() * 50) + 10 },
  { name: "Dec", total: Math.floor(Math.random() * 50) + 10 },
]

const chartConfig = {
  total: {
    label: "Leads",
    color: "hsl(var(--primary))",
  },
} satisfies ChartConfig

export function LeadsChart() {
  return (
    <Card>
        <CardHeader>
            <CardTitle className="font-headline">Leads This Year</CardTitle>
        </CardHeader>
        <CardContent className="pl-2">
          <ChartContainer config={chartConfig} className="h-[350px] w-full">
            <BarChart data={data}>
                <XAxis
                dataKey="name"
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                />
                <YAxis
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => `${value}`}
                />
                <ChartTooltip 
                    cursor={false}
                    content={<ChartTooltipContent />} 
                    wrapperStyle={{outline: "none"}} 
                />
                <Bar dataKey="total" fill="var(--color-total)" radius={[4, 4, 0, 0]} />
            </BarChart>
            </ChartContainer>
        </CardContent>
    </Card>
  )
}
