import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, TrendingUp, TrendingDown, Zap } from "lucide-react";

const stats = [
    { title: "New Leads", value: "152", icon: Users, change: "+20% this month" },
    { title: "Conversion Rate", value: "24.5%", icon: TrendingUp, change: "+5.2% this month" },
    { title: "Lost Leads", value: "12", icon: TrendingDown, change: "-10% this month" },
    { title: "Avg. Lead Score", value: "78", icon: Zap, change: "Top 10%" },
]

export function OverviewStats() {
    return (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => (
                <Card key={stat.title}>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">
                            {stat.title}
                        </CardTitle>
                        <stat.icon className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{stat.value}</div>
                        <p className="text-xs text-muted-foreground">
                            {stat.change}
                        </p>
                    </CardContent>
                </Card>
            ))}
        </div>
    );
}
