"use client"

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { segmentLeadsByCharacteristics } from "@/ai/flows/segment-leads-by-characteristics";
import { generateEmailDraft, GenerateEmailDraftOutput } from "@/ai/flows/generate-email-draft";
import { analyzeWebsiteConversion, AnalyzeWebsiteConversionOutput } from "@/ai/flows/analyze-website-conversion";
import { identifyDecisionMakers, IdentifyDecisionMakersOutput } from "@/ai/flows/identify-decision-makers";
import { generateAdCopy, GenerateAdCopyOutput } from "@/ai/flows/generate-ad-copy";
import { BrainCircuit, Loader, Mail, SearchCode, Send, Users } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Progress } from "@/components/ui/progress";

const exampleLeadData = [
    { name: "Alex Johnson", company: "Innovate Inc.", industry: "Technology", jobTitle: "Marketing Manager", engagement: 92 },
    { name: "Samantha Bee", company: "Solutions Corp.", industry: "Finance", jobTitle: "Sales Director", engagement: 88 },
    { name: "John Doe", company: "Tech Giants", industry: "Technology", jobTitle: "CTO", engagement: 75 },
    { name: "Jane Smith", company: "Creative Co.", industry: "Marketing", jobTitle: "Art Director", engagement: 65 },
];

const exampleLeadForEmail = { name: "Alex Johnson", company: "Innovate Inc.", jobTitle: "Marketing Manager", recentInteractions: "Visited pricing page, downloaded whitepaper." };

function ScoreDisplay({ label, score }: { label: string, score: number }) {
    return (
        <div className="grid gap-2">
            <div className="flex justify-between items-center">
                <p className="text-sm font-medium">{label}</p>
                <p className="text-sm font-bold text-primary">{score}/100</p>
            </div>
            <Progress value={score} className="h-2" />
        </div>
    )
}

export default function AIToolsPage() {
    const { toast } = useToast();
    
    // State for Segmentation Tool
    const [leadData, setLeadData] = useState(JSON.stringify(exampleLeadData, null, 2));
    const [criteria, setCriteria] = useState("Segment leads by industry. Create a 'High Engagement' segment for leads with engagement over 80.");
    const [segments, setSegments] = useState<string | null>(null);
    const [isSegmenting, setIsSegmenting] = useState(false);

    // State for Email Generator Tool
    const [emailLeadInfo, setEmailLeadInfo] = useState(JSON.stringify(exampleLeadForEmail, null, 2));
    const [emailGoal, setEmailGoal] = useState("Follow-up on recent activity");
    const [emailDraft, setEmailDraft] = useState<GenerateEmailDraftOutput | null>(null);
    const [isGeneratingEmail, setIsGeneratingEmail] = useState(false);
    
    // State for Website Analyzer Tool
    const [websiteUrl, setWebsiteUrl] = useState("https://www.example.com");
    const [analysisResult, setAnalysisResult] = useState<AnalyzeWebsiteConversionOutput | null>(null);
    const [isAnalyzing, setIsAnalyzing] = useState(false);

    // State for Decision Maker Identifier Tool
    const [decisionMakerInput, setDecisionMakerInput] = useState(JSON.stringify(exampleLeadData, null, 2));
    const [decisionMakers, setDecisionMakers] = useState<IdentifyDecisionMakersOutput | null>(null);
    const [isIdentifying, setIsIdentifying] = useState(false);

    const handleSegmentation = async () => {
        setIsSegmenting(true);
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
            setIsSegmenting(false);
        }
    };

    const handleEmailGeneration = async () => {
        setIsGeneratingEmail(true);
        setEmailDraft(null);
        try {
            const result = await generateEmailDraft({
                leadInfo: emailLeadInfo,
                emailGoal: emailGoal
            });
            setEmailDraft(result);
        } catch(error) {
            console.error("Error generating email:", error);
            toast({
                variant: "destructive",
                title: "Error",
                description: "Failed to generate email. Please check your input data.",
            });
        } finally {
            setIsGeneratingEmail(false);
        }
    }
    
    const handleWebsiteAnalysis = async () => {
        setIsAnalyzing(true);
        setAnalysisResult(null);
        try {
            const result = await analyzeWebsiteConversion({ websiteUrl });
            setAnalysisResult(result);
        } catch (error) {
            console.error("Error analyzing website:", error);
            toast({
                variant: "destructive",
                title: "Error",
                description: "Failed to analyze website. Please check the URL and try again.",
            });
        } finally {
            setIsAnalyzing(false);
        }
    };

    const handleIdentifyDecisionMakers = async () => {
        setIsIdentifying(true);
        setDecisionMakers(null);
        try {
            const leads = JSON.parse(decisionMakerInput);
            const result = await identifyDecisionMakers({ leads });
            setDecisionMakers(result);
        } catch (error) {
            console.error("Error identifying decision makers:", error);
            toast({
                variant: "destructive",
                title: "Error",
                description: "Failed to identify decision makers. Please check your input data.",
            });
        } finally {
            setIsIdentifying(false);
        }
    };

    return (
        <div className="flex flex-col gap-6">
            <div>
                <h1 className="font-headline text-3xl font-bold tracking-tight">AI Tools</h1>
                <p className="text-muted-foreground">Leverage AI to enhance your lead management.</p>
            </div>
            
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                <Card>
                    <CardHeader>
                        <CardTitle className="font-headline flex items-center gap-2"><Users />Automated Lead Segmentation</CardTitle>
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
                        <Button onClick={handleSegmentation} disabled={isSegmenting} className="w-fit">
                            {isSegmenting ? <Loader className="mr-2 h-4 w-4 animate-spin" /> : <BrainCircuit className="mr-2 h-4 w-4" />}
                            Segment Leads
                        </Button>
                        {isSegmenting && (
                             <div className="space-y-2">
                                <Skeleton className="h-4 w-1/4" />
                                <Skeleton className="h-24 w-full" />
                            </div>
                        )}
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
                <Card>
                    <CardHeader>
                        <CardTitle className="font-headline flex items-center gap-2"><Mail />AI-Powered Email Generator</CardTitle>
                        <CardDescription>
                            Generate personalized email drafts for your leads in seconds.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="grid gap-6">
                        <div className="grid gap-2">
                            <Label htmlFor="email-lead-info">Lead Info (JSON)</Label>
                            <Textarea 
                                id="email-lead-info"
                                value={emailLeadInfo}
                                onChange={(e) => setEmailLeadInfo(e.target.value)}
                                rows={10}
                                className="font-code"
                            />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="email-goal">Email Goal</Label>
                            <Input 
                                id="email-goal"
                                value={emailGoal}
                                onChange={(e) => setEmailGoal(e.target.value)}
                            />
                        </div>
                        <Button onClick={handleEmailGeneration} disabled={isGeneratingEmail} className="w-fit">
                            {isGeneratingEmail ? <Loader className="mr-2 h-4 w-4 animate-spin" /> : <BrainCircuit className="mr-2 h-4 w-4" />}
                            Generate Email
                        </Button>
                        {isGeneratingEmail && (
                            <div className="space-y-2">
                                <Skeleton className="h-4 w-1/4" />
                                <Skeleton className="h-8 w-full" />
                                 <Skeleton className="h-4 w-1/4" />
                                <Skeleton className="h-24 w-full" />
                            </div>
                        )}
                        {emailDraft && (
                            <div className="grid gap-4">
                                <div className="grid gap-2">
                                    <Label>Generated Subject</Label>
                                    <p className="rounded-md border bg-muted px-3 py-2 text-sm">{emailDraft.subject}</p>
                                </div>
                                <div className="grid gap-2">
                                    <Label>Generated Body</Label>
                                    <p className="whitespace-pre-wrap rounded-md border bg-muted p-4 text-sm">{emailDraft.body}</p>
                                </div>
                            </div>
                        )}
                    </CardContent>
                </Card>
                <Card className="lg:col-span-2">
                    <CardHeader>
                        <CardTitle className="font-headline flex items-center gap-2"><SearchCode />AI Website Analyzer</CardTitle>
                        <CardDescription>
                            Analyze a website for lead generation and conversion strategies.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="grid gap-6 md:grid-cols-2">
                        <div className="grid gap-6">
                            <div className="grid gap-2">
                                <Label htmlFor="website-url">Website URL</Label>
                                <Input 
                                    id="website-url"
                                    value={websiteUrl}
                                    onChange={(e) => setWebsiteUrl(e.target.value)}
                                    placeholder="https://www.example.com"
                                />
                            </div>
                            <Button onClick={handleWebsiteAnalysis} disabled={isAnalyzing} className="w-fit">
                                {isAnalyzing ? <Loader className="mr-2 h-4 w-4 animate-spin" /> : <BrainCircuit className="mr-2 h-4 w-4" />}
                                Analyze Website
                            </Button>
                        </div>
                        <div>
                        {isAnalyzing && (
                            <div className="space-y-4">
                                <Skeleton className="h-6 w-1/4" />
                                <Skeleton className="h-16 w-full" />
                                <Skeleton className="h-6 w-1/4" />
                                <Skeleton className="h-16 w-full" />
                                <Skeleton className="h-6 w-1/4" />
                                <Skeleton className="h-16 w-full" />
                            </div>
                        )}
                        {analysisResult && (
                            <div className="grid gap-6">
                                <Card>
                                    <CardHeader>
                                        <CardTitle className="text-xl">Conversion Score</CardTitle>
                                    </CardHeader>
                                    <CardContent className="space-y-4">
                                        <ScoreDisplay label="Overall Score" score={analysisResult.scores.overallScore} />
                                        <ScoreDisplay label="Lead Capture" score={analysisResult.scores.leadCaptureEffectiveness} />
                                        <ScoreDisplay label="Value Proposition" score={analysisResult.scores.valuePropositionClarity} />
                                        <ScoreDisplay label="UX for Conversion" score={analysisResult.scores.uxForConversion} />
                                        <ScoreDisplay label="CTA Performance" score={analysisResult.scores.ctaPerformance} />
                                    </CardContent>
                                </Card>
                                <div className="grid gap-4">
                                    <div>
                                        <h3 className="font-semibold text-lg">Strengths</h3>
                                        <p className="text-muted-foreground text-sm">{analysisResult.analysis.strengths}</p>
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-lg">Weaknesses</h3>
                                        <p className="text-muted-foreground text-sm">{analysisResult.analysis.weaknesses}</p>
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-lg">Suggestions</h3>
                                        <p className="text-muted-foreground text-sm">{analysisResult.analysis.suggestions}</p>
                                    </div>
                                </div>
                            </div>
                        )}
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle className="font-headline flex items-center gap-2"><Users />Decision-Maker Identifier</CardTitle>
                        <CardDescription>
                            Identify key decision-makers from your lead list.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="grid gap-6">
                        <div className="grid gap-2">
                            <Label htmlFor="decision-maker-input">Lead Data (JSON)</Label>
                            <Textarea 
                                id="decision-maker-input"
                                value={decisionMakerInput}
                                onChange={(e) => setDecisionMakerInput(e.target.value)}
                                rows={10}
                                className="font-code"
                            />
                        </div>
                        <Button onClick={handleIdentifyDecisionMakers} disabled={isIdentifying} className="w-fit">
                            {isIdentifying ? <Loader className="mr-2 h-4 w-4 animate-spin" /> : <BrainCircuit className="mr-2 h-4 w-4" />}
                            Identify Decision-Makers
                        </Button>
                         {isIdentifying && (
                            <div className="space-y-2">
                                <Skeleton className="h-4 w-1/4" />
                                <Skeleton className="h-24 w-full" />
                            </div>
                        )}
                        {decisionMakers && (
                            <div className="grid gap-2">
                                <Label>Identified Decision-Makers</Label>
                                <pre className="mt-2 rounded-md bg-muted p-4">
                                    <code className="text-muted-foreground font-code">{JSON.stringify(decisionMakers.decisionMakers, null, 2)}</code>
                                </pre>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
