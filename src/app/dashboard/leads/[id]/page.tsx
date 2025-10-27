import { notFound } from "next/navigation";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { activities, leads } from "@/lib/data";
import { Briefcase, Building, Calendar, Mail, Phone, User } from "lucide-react";
import type { Activity, LeadStatus } from "@/lib/types";
import { AIAnalysisTab } from "./ai-analysis-tab";

const statusColors: Record<LeadStatus, string> = {
    'New': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300',
    'Contacted': 'bg-cyan-100 text-cyan-800 dark:bg-cyan-900 dark:text-cyan-300',
    'Qualified': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
    'Proposal': 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300',
    'Won': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300',
    'Lost': 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300',
};

function ActivityTimeline({ leadActivities }: { leadActivities: Activity[] }) {
    return (
        <div className="space-y-6">
            {leadActivities.map((activity, index) => (
                <div key={activity.id} className="flex gap-4">
                    <div className="flex flex-col items-center">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary">
                            {activity.type === 'Email' ? <Mail className="h-4 w-4" /> :
                             activity.type === 'Call' ? <Phone className="h-4 w-4" /> :
                             activity.type === 'Meeting' ? <Users className="h-4 w-4" /> :
                             <User className="h-4 w-4" />}
                        </div>
                        {index < leadActivities.length - 1 && <div className="h-full w-px bg-border" />}
                    </div>
                    <div className="flex-1 pb-6">
                        <div className="flex justify-between">
                            <p className="font-medium">{activity.type} with {activity.user}</p>
                            <time className="text-sm text-muted-foreground">{new Date(activity.date).toLocaleDateString()}</time>
                        </div>
                        <p className="text-muted-foreground">{activity.description}</p>
                    </div>
                </div>
            ))}
        </div>
    );
}

export default function LeadDetailPage({ params }: { params: { id: string } }) {
  const lead = leads.find((l) => l.id === params.id);

  if (!lead) {
    notFound();
  }

  const leadActivities = activities
    .filter((a) => a.leadId === lead.id)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <div className="lg:col-span-1 flex flex-col gap-6">
        <Card>
          <CardHeader className="flex flex-col items-center text-center">
            <Avatar className="h-24 w-24 mb-4">
              <AvatarImage src={lead.avatarUrl} alt={lead.name} />
              <AvatarFallback>{lead.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <CardTitle className="font-headline text-2xl">{lead.name}</CardTitle>
            <p className="text-muted-foreground">{lead.jobTitle}</p>
            <Badge className={`mt-2 border-transparent ${statusColors[lead.status]}`}>{lead.status}</Badge>
          </CardHeader>
          <CardContent className="text-sm">
            <Separator className="my-4" />
            <div className="grid gap-4">
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <a href={`mailto:${lead.email}`} className="hover:underline">{lead.email}</a>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-muted-foreground" />
                <span>{lead.phone}</span>
              </div>
              <div className="flex items-center gap-3">
                <Building className="h-4 w-4 text-muted-foreground" />
                <span>{lead.company}</span>
              </div>
              <div className="flex items-center gap-3">
                <Briefcase className="h-4 w-4 text-muted-foreground" />
                <span>Source: {lead.source}</span>
              </div>
               <div className="flex items-center gap-3">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <span>Created: {new Date(lead.createdDate).toLocaleDateString()}</span>
              </div>
            </div>
            <Separator className="my-4" />
            <div className="grid gap-2">
                <h3 className="font-semibold">Lead Score</h3>
                <p className="text-4xl font-bold text-primary">{lead.leadScore}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="lg:col-span-2">
        <Tabs defaultValue="ai-analysis">
          <TabsList>
            <TabsTrigger value="ai-analysis">AI Analysis</TabsTrigger>
            <TabsTrigger value="activity">Activity</TabsTrigger>
            <TabsTrigger value="details">Details</TabsTrigger>
          </TabsList>
          <TabsContent value="ai-analysis" className="mt-4">
            <AIAnalysisTab lead={lead} />
          </TabsContent>
          <TabsContent value="activity" className="mt-4">
            <Card>
              <CardHeader>
                <CardTitle className="font-headline">Activity Timeline</CardTitle>
              </CardHeader>
              <CardContent>
                {leadActivities.length > 0 ? <ActivityTimeline leadActivities={leadActivities} /> : <p className="text-muted-foreground">No activities recorded for this lead.</p>}
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="details" className="mt-4">
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Lead Details</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="grid gap-2">
                        <h3 className="font-semibold">Notes</h3>
                        <p className="text-muted-foreground">{lead.notes || "No notes for this lead."}</p>
                    </div>
                </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
