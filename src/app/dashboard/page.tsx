import { HighPotentialLeads } from "@/components/dashboard/high-potential-leads";
import { LeadsChart } from "@/components/dashboard/leads-chart";
import { OverviewStats } from "@/components/dashboard/overview-stats";

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-6">
      <h1 className="font-headline text-3xl font-bold tracking-tight">
        Dashboard
      </h1>
      <OverviewStats />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
            <LeadsChart />
        </div>
        <div>
            <HighPotentialLeads />
        </div>
      </div>
    </div>
  );
}
