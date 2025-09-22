
'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useApp } from "@/context/app-context";
import { useToast } from "@/hooks/use-toast";
import { Loader2, MapPin, Search, Sparkles, Wind, Droplets, Trash2, Waves, Building } from "lucide-react";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { analyzeLocalEnvironment, type LocalEnvironmentAnalysis } from "@/ai/flows/analyze-local-environment";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

const pollutionIconMap: Record<string, React.ElementType> = {
    "Air Pollution": Wind,
    "Water Pollution": Droplets,
    "Land Pollution": Trash2,
    "Noise Pollution": Waves,
    "Industrial Pollution": Building,
};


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
            <div className="space-y-6">
                <Alert>
                    <Sparkles className="h-4 w-4" />
                    <AlertTitle className="font-bold">{t('local_action_summary_title')} {analysis.location}</AlertTitle>
                    <AlertDescription>{analysis.overall_summary}</AlertDescription>
                </Alert>

                <div className="grid md:grid-cols-2 gap-6">
                    {analysis.pollution_types.map((p, index) => {
                        const Icon = pollutionIconMap[p.type] || MapPin;
                        return (
                             <Card key={index}>
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-3">
                                        <Icon className="w-6 h-6 text-primary"/>
                                        {p.type}
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div>
                                        <h4 className="font-semibold mb-1">{t('local_action_potential_causes_title')}</h4>
                                        <p className="text-sm text-muted-foreground">{p.potential_causes}</p>
                                    </div>
                                     <div>
                                        <h4 className="font-semibold mb-1">{t('local_action_preventive_measures_title')}</h4>
                                        <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                                            {p.preventive_measures.map((measure, i) => (
                                                <li key={i}>{measure}</li>
                                            ))}
                                        </ul>
                                    </div>
                                </CardContent>
                            </Card>
                        )
                    })}
                </div>
            </div>
        )}
    </div>
  );
}
