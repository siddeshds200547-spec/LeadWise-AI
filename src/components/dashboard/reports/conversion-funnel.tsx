"use client"

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Funnel, FunnelChart, LabelList, ResponsiveContainer, Tooltip } from "recharts"

const chartData = [
  { value: 100, name: "New", fill: "hsl(var(--chart-1))" },
  { value: 80, name: "Contacted", fill: "hsl(var(--chart-2))" },
  { value: 50, name: "Qualified", fill: "hsl(var(--chart-3))" },
  { value: 25, name: "Proposal", fill: "hsl(var(--chart-4))" },
  { value: 10, name: "Won", fill: "hsl(var(--chart-5))" },
]

const chartConfig = {
  value: {
    label: "Leads",
  },
  New: {
    label: "New",
  },
  Contacted: {
    label: "Contacted",
  },
  Qualified: {
    label: "Qualified",
  },
  Proposal: {
    label: "Proposal",
  },
  Won: {
    label: "Won",
  },
} satisfies ChartConfig

export function ConversionFunnel() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Conversion Funnel</CardTitle>
        <CardDescription>January 1, 2024 - July 23, 2024</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="mx-auto aspect-square max-h-[300px]">
          <FunnelChart layout="vertical">
            <Tooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Funnel dataKey="value" data={chartData} nameKey="name">
                <LabelList position="right" fill="hsl(var(--foreground))" stroke="none" dataKey="name" />
            </Funnel>
          </FunnelChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
