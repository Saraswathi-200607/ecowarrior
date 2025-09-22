import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Award } from "lucide-react";

export default function StudentBadgesPage() {
  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold">Your Badges</h1>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {["Recycler", "Tree Planter", "Water Saver", "Energy Hero", "Waste Warrior"].map((badge) => (
          <Card key={badge} className="flex flex-col items-center justify-center p-6 text-center">
            <Award className="h-16 w-16 text-accent mb-4"/>
            <h3 className="font-semibold">{badge}</h3>
          </Card>
        ))}
         <Card className="flex flex-col items-center justify-center p-6 text-center opacity-50">
            <Award className="h-16 w-16 text-muted-foreground mb-4"/>
            <h3 className="font-semibold text-muted-foreground">Locked</h3>
          </Card>
      </div>
    </div>
  );
}
