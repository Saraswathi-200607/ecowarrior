
'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useApp } from "@/context/app-context";
import { useToast } from "@/hooks/use-toast";
import { Loader2, MapPin, Search, Sparkles } from "lucide-react";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { analyzeLocalEnvironment, type LocalEnvironmentAnalysis } from "@/ai/flows/analyze-local-environment";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";


function FormattedAnalysis({ text }: { text: string }) {
    const lines = text.split('\n');
    return (
        <div className="space-y-4 text-muted-foreground">
            {lines.map((line, index) => {
                if (line.startsWith('###')) {
                    return <h3 key={index} className="text-xl font-bold text-primary pt-4">{line.replace('###', '').trim()}</h3>
                }
                if (line.trim().startsWith('-')) {
                    return <p key={index} className="pl-4">{line}</p>
                }
                 if (line.includes('**')) {
                    const parts = line.split('**');
                    return (
                        <p key={index}>
                            {parts.map((part, i) => i % 2 === 1 ? <strong key={i} className="font-semibold text-foreground">{part}</strong> : <span key={i}>{part}</span>)}
                        </p>
                    )
                }
                return <p key={index}>{line}</p>
            })}
        </div>
    )
}

export default function LocalActionPage() {
  const { t } = useApp();
  const { toast } = useToast();
  const [location, setLocation] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [analysis, setAnalysis] = useState<LocalEnvironmentAnalysis | null>(null);

  const handleAnalyze = async () => {
    if (!location.trim()) {
        toast({
            variant: "destructive",
            title: "Location is required",
            description: "Please enter a location to analyze.",
        });
        return;
    }
    
    setIsLoading(true);
    setAnalysis(null);

    try {
        const result = await analyzeLocalEnvironment({ location });
        setAnalysis(result);
    } catch (error) {
        console.error("Error analyzing environment:", error);
        toast({
            variant: "destructive",
            title: "Analysis Failed",
            description: "Could not analyze the location. Please try again.",
        });
    } finally {
        setIsLoading(false);
    }
  };


  return (
    <div className="space-y-8">
        <div className="text-center">
            <h1 className="text-4xl font-bold text-primary flex items-center justify-center gap-3">
                <MapPin className="w-10 h-10" />
                {t('local_action_title')}
            </h1>
            <p className="mt-2 text-lg text-muted-foreground">
                {t('local_action_subtitle_new')}
            </p>
        </div>

        <Card>
            <CardHeader>
                <CardTitle>{t('local_action_enter_location_title')}</CardTitle>
                <CardDescription>{t('local_action_enter_location_desc')}</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col sm:flex-row gap-4">
                <Input 
                    placeholder={t('local_action_location_placeholder')}
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    disabled={isLoading}
                    className="flex-1"
                />
                <Button onClick={handleAnalyze} disabled={isLoading} className="w-full sm:w-auto">
                    {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Search className="mr-2 h-4 w-4" />}
                    {t('local_action_analyze_button')}
                </Button>
            </CardContent>
        </Card>
        
        {isLoading && (
             <div className="flex flex-col items-center justify-center gap-4 p-8 text-center">
                <Loader2 className="h-12 w-12 animate-spin text-primary" />
                <h2 className="text-2xl font-semibold">{t('local_action_analyzing_toast')} '{location}'...</h2>
                <p className="text-muted-foreground">{t('local_action_ai_working_toast')}</p>
            </div>
        )}

        {analysis && (
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-3">
                        <Sparkles className="w-6 h-6 text-primary"/>
                        Analysis for {analysis.location}
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <FormattedAnalysis text={analysis.analysis_text} />
                </CardContent>
            </Card>
        )}
    </div>
  );
}
