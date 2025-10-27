"use client"

import { Calendar as CalendarIcon, Download } from "lucide-react";
import { addDays, format } from "date-fns";
import * as React from "react";
import { DateRange } from "react-day-picker";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { ConversionFunnel } from "@/components/dashboard/reports/conversion-funnel";
import { LeadSourceChart } from "@/components/dashboard/reports/lead-source-chart";
import { LeadsChart } from "@/components/dashboard/leads-chart";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { leads } from "@/lib/data";
import type { LeadSegment } from "@/lib/types";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";


const segmentColors: Record<LeadSegment, string> = {
    'High-Potential': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300 border-green-300',
    'Needs-Nurturing': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300 border-blue-300',
    'Low-Priority': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300 border-yellow-300',
    'Not Scored': 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300 border-gray-300',
};


function DatePickerWithRange({
  className,
}: React.HTMLAttributes<HTMLDivElement>) {
  const [date, setDate] = React.useState<DateRange | undefined>({
    from: new Date(2024, 0, 1),
    to: addDays(new Date(2024, 0, 1), 200),
  });

  return (
    <div className={cn("grid gap-2", className)}>
      <Popover>
        <PopoverTrigger asChild>
          <Button
            id="date"
            variant={"outline"}
            className={cn(
              "w-full sm:w-[300px] justify-start text-left font-normal",
              !date && "text-muted-foreground"
            )}
          >
            <CalendarIcon className="mr-2 h-4 w-4" />
            {date?.from ? (
              date.to ? (
                <>
                  {format(date.from, "LLL dd, y")} -{" "}
                  {format(date.to, "LLL dd, y")}
                </>
              ) : (
                format(date.from, "LLL dd, y")
              )
            ) : (
              <span>Pick a date</span>
            )}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="start">
          <Calendar
            initialFocus
            mode="range"
            defaultMonth={date?.from}
            selected={date}
            onSelect={setDate}
            numberOfMonths={2}
          />
        </PopoverContent>
      </Popover>
    </div>
  );
}

export default function ReportsPage() {
  const reportsRef = React.useRef<HTMLDivElement>(null);
  const [isDownloading, setIsDownloading] = React.useState(false);

  const handleDownloadPdf = async () => {
    const input = reportsRef.current;
    if (!input) {
      return;
    }
    
    setIsDownloading(true);

    try {
      const { default: jsPDF } = await import("jspdf");
      const { default: html2canvas } = await import("html2canvas");

      const canvas = await html2canvas(input, {
        scale: 2,
        useCORS: true,
        logging: false,
      });

      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF('p', 'mm', 'a4', true);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      
      const canvasWidth = canvas.width;
      const canvasHeight = canvas.height;

      const ratio = canvasWidth / pdfWidth;
      const imgHeight = canvasHeight / ratio;
      let heightLeft = imgHeight;
      let position = 0;

      pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, imgHeight);
      heightLeft -= pdfHeight;

      while (heightLeft > 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, imgHeight);
        heightLeft -= pdfHeight;
      }
      
      pdf.save("reports.pdf");

    } catch (error) {
      console.error("Failed to download PDF", error);
    } finally {
        setIsDownloading(false);
    }
  };
  
  const sortedLeads = [...leads].sort((a, b) => (b.leadScore ?? 0) - (a.leadScore ?? 0));

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
            <h1 className="font-headline text-3xl font-bold tracking-tight">
                Reports
            </h1>
            <p className="text-muted-foreground">Analyze your lead performance and trends.</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-2">
            <DatePickerWithRange />
            <Button onClick={handleDownloadPdf} disabled={isDownloading}>
                <Download className="mr-2 h-4 w-4" />
                {isDownloading ? "Downloading..." : "Download PDF"}
            </Button>
        </div>
      </div>
      <div ref={reportsRef} className="flex flex-col gap-6 p-4 bg-background">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 xl:grid-cols-3">
            <div className="xl:col-span-2">
                <LeadsChart />
            </div>
            <LeadSourceChart />
            <ConversionFunnel />
        </div>
        <Card>
            <CardHeader>
                <CardTitle>Lead Details</CardTitle>
                <CardDescription>
                    A detailed list of all leads for the selected period.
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
                        </TableRow>
                    ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
