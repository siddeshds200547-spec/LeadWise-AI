"use client"

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { segmentLeadsByCharacteristics } from "@/ai/flows/segment-leads-by-characteristics";
import { BrainCircuit, Loader } from "lucide-react";

const exampleLeadData = [
    { name: "Alex Johnson", company: "Innovate Inc.", industry: "Technology", jobTitle: "Marketing Manager", engagement: 92 },
    { name: "Samantha Bee", company: "Solutions Corp.", industry: "Finance", jobTitle: "Sales Director", engagement: 88 },
    { name: "John Doe", company: "Tech Giants", industry: "Technology", jobTitle: "CTO", engagement: 75 },
    { name: "Jane Smith", company: "Creative Co.", industry: "Marketing", jobTitle: "Art Director", engagement: 65 },
];

export default function AIToolsPage() {
    const { toast } = useToast();
    const [leadData, setLeadData] = useState(JSON.stringify(exampleLeadData, null, 2));
    const [criteria, setCriteria] = useState("Segment leads by industry. Create a 'High Engagement' segment for leads with engagement over 80.");
    const [segments, setSegments] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    const handleSegmentation = async () => {
        setIsLoading(true);
        setSegments(null);
        try {
            const result = await segmentLeadsByCharacteristics({
                leadData,
                segmentationCriteria: criteria
            });
            setSegments(JSON.stringify(JSON.parse(result.segments), null, 2));
        } catch(error) {
            console.error("Error segmenting leads:", error);
            toast({
                variant: "destructive",
                title: "Error",
                description: "Failed to segment leads. Please check your input data.",
            });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex flex-col gap-6">
            <div>
                <h1 className="font-headline text-3xl font-bold tracking-tight">AI Tools</h1>
                <p className="text-muted-foreground">Leverage AI to enhance your lead management.</p>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Automated Lead Segmentation</CardTitle>
                    <CardDescription>
                        Automatically group leads into targeted segments based on your criteria.
                    </CardDescription>
                </CardHeader>
                <CardContent className="grid gap-6">
                    <div className="grid gap-2">
                        <Label htmlFor="lead-data">Lead Data (JSON)</Label>
                        <Textarea 
                            id="lead-data"
                            value={leadData}
                            onChange={(e) => setLeadData(e.target.value)}
                            rows={10}
                            className="font-code"
                        />
                    </div>
                     <div className="grid gap-2">
                        <Label htmlFor="criteria">Segmentation Criteria</Label>
                        <Input 
                            id="criteria"
                            value={criteria}
                            onChange={(e) => setCriteria(e.target.value)}
                        />
                    </div>
                    <Button onClick={handleSegmentation} disabled={isLoading} className="w-fit">
                        {isLoading ? <Loader className="mr-2 h-4 w-4 animate-spin" /> : <BrainCircuit className="mr-2 h-4 w-4" />}
                        Segment Leads
                    </Button>
                    {segments && (
                        <div className="grid gap-2">
                            <Label>Generated Segments</Label>
                            <pre className="mt-2 rounded-md bg-muted p-4">
                                <code className="text-muted-foreground font-code">{segments}</code>
                            </pre>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
