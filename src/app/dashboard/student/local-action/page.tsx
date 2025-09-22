
'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { useApp } from "@/context/app-context";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import { AlertTriangle, Loader2, MapPin, Search, Sparkles, Wind, Droplets, Trash2, Camera } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { Input } from "@/components/ui/input";

type Hotspot = {
    id: string;
    titleKey: "local_action_river_pollution_title" | "local_action_illegal_dumping_title" | "local_action_air_pollution_title";
    descriptionKey: "local_action_river_pollution_desc" | "local_action_illegal_dumping_desc" | "local_action_air_pollution_desc";
    icon: React.ElementType;
    position: { top: string; left: string };
}

const hotspots: Hotspot[] = [
    { id: 'river', titleKey: 'local_action_river_pollution_title', descriptionKey: 'local_action_river_pollution_desc', icon: Droplets, position: { top: '35%', left: '60%' } },
    { id: 'dumping', titleKey: 'local_action_illegal_dumping_title', descriptionKey: 'local_action_illegal_dumping_desc', icon: Trash2, position: { top: '65%', left: '25%' } },
    { id: 'air', titleKey: 'local_action_air_pollution_title', descriptionKey: 'local_action_air_pollution_desc', icon: Wind, position: { top: '20%', left: '15%' } },
];


export default function LocalActionPage() {
  const { t } = useApp();
  const { toast } = useToast();
  const [isScanning, setIsScanning] = useState(false);
  const [showHotspots, setShowHotspots] = useState(false);
  const [selectedHotspot, setSelectedHotspot] = useState<Hotspot | null>(null);
  const [plan, setPlan] = useState('');
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const handleScan = () => {
    setIsScanning(true);
    setSelectedHotspot(null);
    setPlan('');
    setImagePreview(null);
    setTimeout(() => {
        setShowHotspots(true);
        setIsScanning(false);
    }, 2000);
  };

  const handleSelectHotspot = (hotspot: Hotspot) => {
    setSelectedHotspot(hotspot);
    setPlan('');
    setImagePreview(null);
  }

   const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSavePlan = () => {
    if(!plan.trim()){
        toast({
            variant: 'destructive',
            title: 'Empty Plan',
            description: 'Please write down some preventive measures before saving.'
        });
        return;
    }
    toast({
        title: t('local_action_plan_saved_toast')
    });
    setSelectedHotspot(null);
    setPlan('');
    setImagePreview(null);
  }

  return (
    <div className="space-y-8">
        <div className="text-center">
            <h1 className="text-4xl font-bold text-primary flex items-center justify-center gap-3">
                <MapPin className="w-10 h-10" />
                {t('local_action_title')}
            </h1>
            <p className="mt-2 text-lg text-muted-foreground">
                {t('local_action_subtitle')}
            </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-2">
                <Card className="overflow-hidden">
                    <div className="relative aspect-video w-full bg-muted/30">
                        <Image src="https://picsum.photos/seed/map/1200/675" layout="fill" objectFit="cover" alt="Area map" data-ai-hint="city map illustration" />
                        
                        {isScanning && (
                            <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center text-white backdrop-blur-sm">
                                <Loader2 className="h-12 w-12 animate-spin mb-4" />
                                <p className="text-lg font-semibold">{t('local_action_scanning')}</p>
                            </div>
                        )}

                        {showHotspots && (
                            <div className="absolute inset-0">
                                {hotspots.map(spot => (
                                    <button 
                                        key={spot.id} 
                                        className={cn(
                                            "absolute p-2 rounded-full bg-destructive text-destructive-foreground animate-pulse flex items-center justify-center",
                                            selectedHotspot?.id === spot.id && "ring-4 ring-offset-2 ring-destructive ring-offset-background"
                                        )}
                                        style={{ top: spot.position.top, left: spot.position.left }}
                                        onClick={() => handleSelectHotspot(spot)}
                                        title={t(spot.titleKey)}
                                    >
                                        <spot.icon className="h-6 w-6" />
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                    <CardFooter className="p-4 bg-muted/50">
                        {!showHotspots ? (
                            <Button onClick={handleScan} disabled={isScanning} className="w-full">
                                {isScanning ? (
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                ) : (
                                    <Search className="mr-2 h-4 w-4" />
                                )}
                                {t('local_action_scan_button')}
                            </Button>
                        ) : (
                            <div className="text-center w-full">
                                <h3 className="font-semibold text-primary">{t('local_action_hotspots_found')}</h3>
                                <p className="text-sm text-muted-foreground">{t('local_action_hotspot_desc')}</p>
                            </div>
                        )}
                    </CardFooter>
                </Card>
            </div>

            <div className="md:col-span-1">
                <Card className="h-full flex flex-col">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                           <Sparkles className="text-accent" />
                           {t('local_action_your_plan_title')}
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="flex-grow">
                        {selectedHotspot ? (
                            <div className="space-y-4">
                                <div>
                                    <h4 className="font-bold flex items-center gap-2">
                                        <AlertTriangle className="text-destructive" />
                                        {t(selectedHotspot.titleKey)}
                                    </h4>
                                    <p className="text-sm text-muted-foreground">{t(selectedHotspot.descriptionKey)}</p>
                                </div>
                                <Textarea 
                                    rows={5}
                                    placeholder={t('local_action_plan_placeholder')}
                                    value={plan}
                                    onChange={(e) => setPlan(e.target.value)}
                                />
                                 <div className="space-y-2">
                                    <label htmlFor="photo-upload" className="text-sm font-medium flex items-center gap-2"><Camera/> Upload a Photo</label>
                                    <Input id="photo-upload" type="file" accept="image/*" onChange={handleFileChange} />
                                 </div>
                                 {imagePreview && (
                                    <div className="relative w-full aspect-video mt-2 border rounded-md overflow-hidden">
                                        <Image src={imagePreview} alt="Uploaded preview" layout="fill" objectFit="cover" />
                                    </div>
                                 )}
                            </div>
                        ) : (
                            <div className="text-center text-muted-foreground h-full flex items-center justify-center">
                                <p>{showHotspots ? 'Select a pollution hotspot on the map to start.' : 'Scan the area to identify issues.'}</p>
                            </div>
                        )}
                    </CardContent>
                    {selectedHotspot && (
                        <CardFooter>
                            <Button className="w-full" onClick={handleSavePlan}>
                                {t('local_action_save_plan_button')}
                            </Button>
                        </CardFooter>
                    )}
                </Card>
            </div>
        </div>
    </div>
  );

    