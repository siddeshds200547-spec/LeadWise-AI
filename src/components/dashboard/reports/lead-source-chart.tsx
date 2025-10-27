"use client"

import * as React from "react"
import { Pie, PieChart, ResponsiveContainer, Tooltip, Legend } from "recharts"

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltipContent,
  ChartLegendContent
} from "@/components/ui/chart"

const chartData = [
  { source: "Website", leads: 275, fill: "hsl(var(--chart-1))" },
  { source: "Referral", leads: 200, fill: "hsl(var(--chart-2))" },
  { source: "LinkedIn", leads: 187, fill: "hsl(var(--chart-3))" },
  { source: "Advertisement", leads: 173, fill: "hsl(var(--chart-4))" },
  { source: "Partner", leads: 90, fill: "hsl(var(--chart-5))" },
]

const chartConfig = {
  leads: {
    label: "Leads",
  },
  Website: {
    label: "Website",
  },
  Referral: {
    label: "Referral",
  },
  LinkedIn: {
    label: "LinkedIn",
  },
  Advertisement: {
    label: "Advertisement",
  },
  Partner: {
    label: "Partner",
  },
}

export function LeadSourceChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Lead Source Performance</CardTitle>
        <CardDescription>January 1, 2024 - July 23, 2024</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square max-h-[300px]"
        >
          <PieChart>
            <Tooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Pie
              data={chartData}
              dataKey="leads"
              nameKey="source"
              innerRadius={60}
              strokeWidth={5}
            />
            <Legend content={<ChartLegendContent nameKey="source" />} />
          </PieChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
