import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { leads } from "@/lib/data";
import { ArrowUpRight } from "lucide-react";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";

export function HighPotentialLeads() {
  const highPotentialLeads = [...leads]
    .filter(lead => lead.leadScore !== null)
    .sort((a, b) => (b.leadScore ?? 0) - (a.leadScore ?? 0))
    .slice(0, 5);

  return (
    <Card>
      <CardHeader className="flex flex-row items-center">
        <div className="grid gap-2">
          <CardTitle className="font-headline">High-Potential Leads</CardTitle>
        </div>
        <Button asChild size="sm" className="ml-auto gap-1">
          <Link href="/dashboard/leads">
            View All
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </Button>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {highPotentialLeads.map((lead) => (
            <div className="flex items-center" key={lead.id}>
              <Avatar className="h-9 w-9">
                <AvatarImage src={lead.avatarUrl} alt="Avatar" />
                <AvatarFallback>{lead.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="ml-4 space-y-1">
                <p className="text-sm font-medium leading-none">{lead.name}</p>
                <p className="text-sm text-muted-foreground">{lead.company}</p>
              </div>
              <div className="ml-auto font-medium">
                <Badge variant="secondary" className="text-base">
                  {lead.leadScore}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
