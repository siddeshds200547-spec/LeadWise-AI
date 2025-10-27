"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import type { Lead } from "@/lib/types";
import { generateLeadScore, GenerateLeadScoreOutput } from "@/ai/flows/generate-lead-score";
import { predictLeadConversion, PredictLeadConversionOutput } from "@/ai/flows/predict-lead-conversion";
import { BrainCircuit, Loader, Sparkles, TrendingUp } from "lucide-react";

type AIAnalysisTabProps = {
  lead: Lead;
};

export function AIAnalysisTab({ lead }: AIAnalysisTabProps) {
  const { toast } = useToast();
  const [leadScore, setLeadScore] = useState<GenerateLeadScoreOutput | null>(null);
  const [prediction, setPrediction] = useState<PredictLeadConversionOutput | null>(null);
  const [isScoring, setIsScoring] = useState(false);
  const [isPredicting, setIsPredicting] = useState(false);

  const handleGenerateScore = async () => {
    setIsScoring(true);
    setLeadScore(null);
    try {
      const leadDataString = JSON.stringify({
        demographics: { jobTitle: lead.jobTitle, company: lead.company },
        engagement: { lastContact: lead.lastContact, source: lead.source },
      });
      const result = await generateLeadScore({ leadData: leadDataString });
      setLeadScore(result);
    } catch (error) {
      console.error("Error generating lead score:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to generate lead score.",
      });
    } finally {
      setIsScoring(false);
    }
  };

  const handlePredictConversion = async () => {
    setIsPredicting(true);
    setPrediction(null);
    try {
      const leadDataString = JSON.stringify(lead);
      const result = await predictLeadConversion({ leadData: leadDataString });
      setPrediction(result);
    } catch (error) {
      console.error("Error predicting lead conversion:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to predict lead conversion.",
      });
    } finally {
      setIsPredicting(false);
    }
  };
  
  const conversionPercentage = prediction ? Math.round(prediction.conversionProbability * 100) : 0;

  return (
    <div className="grid gap-6">
      <Card>
        <CardHeader className="flex flex-row items-start justify-between">
          <div>
            <CardTitle className="font-headline flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary" />
              AI-Powered Lead Scoring
            </CardTitle>
            <CardDescription>
              Automatically score this lead based on various factors.
            </CardDescription>
          </div>
          <Button onClick={handleGenerateScore} disabled={isScoring || lead.leadScore === null}>
            {isScoring ? <Loader className="mr-2 h-4 w-4 animate-spin" /> : <BrainCircuit className="mr-2 h-4 w-4" />}
            Generate Score
          </Button>
        </CardHeader>
        <CardContent>
          {isScoring && (
            <div className="space-y-4">
              <Skeleton className="h-8 w-1/4" />
              <Skeleton className="h-16 w-full" />
            </div>
          )}
          {leadScore && (
            <div className="space-y-4">
                <p className="text-6xl font-bold text-primary">{leadScore.leadScore}</p>
                <div>
                    <h3 className="font-semibold">Rationale:</h3>
                    <p className="text-muted-foreground">{leadScore.rationale}</p>
                </div>
            </div>
          )}
          {!isScoring && !leadScore && (
             <div className="text-center text-muted-foreground py-8">
                 {lead.leadScore !== null ? (
                    <p>Click 'Generate Score' to get an updated AI-powered score and rationale.</p>
                 ): (
                    <p>This lead has not been scored yet. Click 'Generate Score' to get an AI-powered score.</p>
                 )}
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-start justify-between">
            <div>
                <CardTitle className="font-headline flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-primary" />
                    Predictive Lead Analysis
                </CardTitle>
                <CardDescription>
                    Forecast the likelihood of conversion for this lead.
                </CardDescription>
            </div>
          <Button onClick={handlePredictConversion} disabled={isPredicting}>
            {isPredicting ? <Loader className="mr-2 h-4 w-4 animate-spin" /> : <BrainCircuit className="mr-2 h-4 w-4" />}
            Run Prediction
          </Button>
        </CardHeader>
        <CardContent>
            {isPredicting && (
                <div className="space-y-4">
                    <Skeleton className="h-8 w-1/4" />
                    <Skeleton className="h-12 w-full" />
                    <Skeleton className="h-12 w-full" />
                </div>
            )}
            {prediction && (
                <div className="grid gap-6">
                    <div>
                        <h3 className="text-sm font-medium text-muted-foreground">Conversion Probability</h3>
                        <p className="text-4xl font-bold text-primary">{conversionPercentage}%</p>
                    </div>
                    <div>
                        <h3 className="font-semibold">Leading Indicators</h3>
                        <p className="text-muted-foreground">{prediction.leadingIndicators}</p>
                    </div>
                    <div>
                        <h3 className="font-semibold">Suggested Actions</h3>
                        <p className="text-muted-foreground">{prediction.suggestedActions}</p>
                    </div>
                </div>
            )}
            {!isPredicting && !prediction && (
                <div className="text-center text-muted-foreground py-8">
                    <p>Click 'Run Prediction' to get an AI-powered forecast.</p>
                </div>
            )}
        </CardContent>
      </Card>
    </div>
  );
}
