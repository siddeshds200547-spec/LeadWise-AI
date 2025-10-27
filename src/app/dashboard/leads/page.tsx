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
import { leads } from "@/lib/data";
import type { LeadStatus } from "@/lib/types";

const statusColors: Record<LeadStatus, string> = {
    'New': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300',
    'Contacted': 'bg-cyan-100 text-cyan-800 dark:bg-cyan-900 dark:text-cyan-300',
    'Qualified': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
    'Proposal': 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300',
    'Won': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300',
    'Lost': 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300',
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
                <TableHead>Customer</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="hidden md:table-cell">Lead Score</TableHead>
                <TableHead className="hidden md:table-cell">Last Contact</TableHead>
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
                  <TableCell>
                    <Badge className={`border-transparent ${statusColors[lead.status]}`}>
                      {lead.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">
                    <Badge variant="secondary" className="text-base">{lead.leadScore}</Badge>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">
                    {new Date(lead.lastContact).toLocaleDateString()}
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
