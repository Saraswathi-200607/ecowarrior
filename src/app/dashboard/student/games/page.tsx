import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function StudentGamesPage() {
  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold">Eco Games</h1>
       <Card>
        <CardHeader>
          <CardTitle>Coming Soon!</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Fun and educational games about the environment are coming soon. Get ready to play and learn!</p>
        </CardContent>
      </Card>
    </div>
  );
}
