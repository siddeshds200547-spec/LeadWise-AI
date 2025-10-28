"use client";

import Link from "next/link";
import React, { useState } from "react";
import { MoreHorizontal, PlusCircle, Loader, Mail, Sparkles, Send, RefreshCw } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { leads } from "@/lib/data";
import type { Lead, LeadSegment } from "@/lib/types";
import { generateEmailDraft, GenerateEmailDraftOutput } from "@/ai/flows/generate-email-draft";
import { generateAdCopy, GenerateAdCopyOutput } from "@/ai/flows/generate-ad-copy";

const segmentColors: Record<LeadSegment, string> = {
    'High-Potential': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300 border-green-300',
    'Needs-Nurturing': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300 border-blue-300',
    'Low-Priority': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300 border-yellow-300',
    'Not Scored': 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300 border-gray-300',
};

type AIResult = GenerateEmailDraftOutput | GenerateAdCopyOutput | null;

export default function LeadsPage() {
  const sortedLeads = [...leads].sort((a, b) => (b.leadScore ?? 0) - (a.leadScore ?? 0));
  const { toast } = useToast();

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [aiResult, setAiResult] = useState<AIResult>(null);
  const [actionType, setActionType] = useState<"offer" | "ad" | "nurture" | null>(null);

  const handleAction = async (lead: Lead, type: "offer" | "ad" | "nurture") => {
    setSelectedLead(lead);
    setActionType(type);
    setIsDialogOpen(true);
    setIsLoading(true);
    setAiResult(null);

    try {
      let result: AIResult = null;
      if (type === "offer") {
        result = await generateEmailDraft({
          leadInfo: JSON.stringify(lead),
          emailGoal: "Present a limited-time 15% discount offer to this high-potential lead."
        });
      } else if (type === "ad") {
        result = await generateAdCopy({
          leadInfo: JSON.stringify(lead),
          goal: "Create a compelling ad to keep our solution top-of-mind for this warm lead."
        });
      } else if (type === "nurture") {
        result = await generateEmailDraft({
          leadInfo: JSON.stringify(lead),
          emailGoal: "Send a gentle re-engagement email to this cold lead, reminding them of our value."
        });
      }
      setAiResult(result);
    } catch (error) {
      console.error("Error generating AI content:", error);
      toast({
        variant: "destructive",
        title: "Automation Error",
        description: "Failed to generate content. Please try again.",
      });
      setIsDialogOpen(false);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSync = () => {
    setIsSyncing(true);
    setTimeout(() => {
        setIsSyncing(false);
        toast({
            title: "Sync Complete",
            description: "Lead data has been synced with the CRM.",
        });
    }, 2000);
  };
  
  const getDialogTitle = () => {
    if (!selectedLead) return "";
    switch(actionType) {
        case 'offer': return `Generated Offer for ${selectedLead.name}`;
        case 'ad': return `Generated Ad for ${selectedLead.name}`;
        case 'nurture': return `Generated Nurture Email for ${selectedLead.name}`;
        default: return "";
    }
  }

  return (
    <div className="flex flex-col gap-6">
        <div className="flex items-center">
            <div>
                <h1 className="font-headline text-3xl font-bold tracking-tight">
                    Leads
                </h1>
                <p className="text-muted-foreground">Manage and analyze your leads.</p>
            </div>
            <div className="ml-auto flex items-center gap-2">
                <Button variant="outline" onClick={handleSync} disabled={isSyncing}>
                    {isSyncing ? <Loader className="h-4 w-4 mr-2 animate-spin"/> : <RefreshCw className="h-4 w-4 mr-2"/>}
                    Sync with CRM
                </Button>
                <Button>
                    <PlusCircle className="h-4 w-4 mr-2"/>
                    Add Lead
                </Button>
            </div>
        </div>
      <Card>
        <CardHeader>
          <CardTitle>All Leads</CardTitle>
          <CardDescription>
            A list of all leads in your pipeline.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Contact</TableHead>
                <TableHead>Company</TableHead>
                <TableHead className="hidden md:table-cell">Lead Score</TableHead>
                <TableHead>Segment</TableHead>
                <TableHead>
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sortedLeads.map((lead) => (
                <TableRow key={lead.id}>
                  <TableCell>
                    <Link href={`/dashboard/leads/${lead.id}`} className="flex items-center gap-3 group">
                        <Avatar className="h-9 w-9">
                            <AvatarImage src={lead.avatarUrl} alt={lead.name} />
                            <AvatarFallback>{lead.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className="grid gap-0.5">
                            <p className="font-medium group-hover:underline">{lead.name}</p>
                            <p className="text-sm text-muted-foreground">
                                {lead.email}
                            </p>
                        </div>
                    </Link>
                  </TableCell>
                   <TableCell>{lead.company}</TableCell>
                  <TableCell className="hidden md:table-cell">
                    <div className="flex items-center gap-2">
                        {lead.leadScore !== null ? (
                            <>
                                <span className="font-medium">{lead.leadScore}</span>
                                <Progress value={lead.leadScore} className="h-2 w-24" />
                            </>
                        ) : (
                            <span className="text-muted-foreground">-</span>
                        )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge className={`border ${segmentColors[lead.segment]}`} variant="outline">
                      {lead.segment}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button aria-haspopup="true" size="icon" variant="ghost">
                          <MoreHorizontal className="h-4 w-4" />
                          <span className="sr-only">Toggle menu</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuItem asChild><Link href={`/dashboard/leads/${lead.id}`}>View Details</Link></DropdownMenuItem>
                        <DropdownMenuItem>Edit</DropdownMenuItem>
                        <DropdownMenuItem>Delete</DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuLabel>AI Actions</DropdownMenuLabel>
                        {lead.segment === 'High-Potential' && (
                            <DropdownMenuItem onClick={() => handleAction(lead, 'offer')}>
                                <Sparkles className="mr-2 h-4 w-4" />
                                Generate Offer Email
                            </DropdownMenuItem>
                        )}
                        {lead.segment === 'Needs-Nurturing' && (
                            <DropdownMenuItem onClick={() => handleAction(lead, 'ad')}>
                                <Sparkles className="mr-2 h-4 w-4" />
                                Generate Ad Copy
                            </DropdownMenuItem>
                        )}
                        {lead.segment === 'Low-Priority' && (
                            <DropdownMenuItem onClick={() => handleAction(lead, 'nurture')}>
                                <Send className="mr-2 h-4 w-4" />
                                Generate Nurture Email
                            </DropdownMenuItem>
                        )}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogContent className="sm:max-w-[600px]">
                <DialogHeader>
                    <DialogTitle>{getDialogTitle()}</DialogTitle>
                    <DialogDescription>
                        AI-generated content ready for you to review and use.
                    </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    {isLoading ? (
                        <div className="space-y-4">
                            <Skeleton className="h-8 w-1/4" />
                            <Skeleton className="h-24 w-full" />
                            <Skeleton className="h-8 w-1/4" />
                            <Skeleton className="h-24 w-full" />
                        </div>
                    ) : (
                        aiResult && (
                            <div className="space-y-4">
                                {('subject' in aiResult) && (
                                    <>
                                        <div className="grid gap-2">
                                            <Label>Subject</Label>
                                            <p className="rounded-md border bg-muted px-3 py-2 text-sm">{aiResult.subject}</p>
                                        </div>
                                        <div className="grid gap-2">
                                            <Label>Body</Label>
                                            <p className="whitespace-pre-wrap rounded-md border bg-muted p-4 text-sm">{aiResult.body}</p>
                                        </div>
                                    </>
                                )}
                                {('headline' in aiResult) && (
                                    <>
                                        <div className="grid gap-2">
                                            <Label>Ad Headline</Label>
                                            <p className="rounded-md border bg-muted px-3 py-2 text-sm">{aiResult.headline}</p>
                                        </div>
                                        <div className="grid gap-2">
                                            <Label>Ad Body</Label>
                                            <p className="whitespace-pre-wrap rounded-md border bg-muted p-4 text-sm">{aiResult.body}</p>
                                        </div>
                                    </>
                                )}
                            </div>
                        )
                    )}
                </div>
                <DialogFooter>
                    <Button onClick={() => setIsDialogOpen(false)}>Close</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    </div>
  );
}
