import Link from "next/link";
import { MoreHorizontal, PlusCircle } from "lucide-react";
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
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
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
import { leads } from "@/lib/data";
import type { LeadSegment } from "@/lib/types";
import { format } from 'date-fns';

const segmentColors: Record<LeadSegment, string> = {
    'High-Potential': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300 border-green-300',
    'Needs-Nurturing': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300 border-blue-300',
    'Low-Priority': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300 border-yellow-300',
    'Not Scored': 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300 border-gray-300',
};


export default function LeadsPage() {
  const sortedLeads = [...leads].sort((a, b) => new Date(b.lastContact).getTime() - new Date(a.lastContact).getTime());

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
                <TableHead className="hidden md:table-cell">Last Contacted</TableHead>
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
                   <TableCell className="hidden md:table-cell">{lead.company}</TableCell>
                   <TableCell className="hidden md:table-cell">
                    {format(new Date(lead.lastContact), "MMM d, yyyy")}
                  </TableCell>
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
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
