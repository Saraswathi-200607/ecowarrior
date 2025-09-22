import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function StudentQuizzesPage() {
  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold">Quizzes</h1>
      <Card>
        <CardHeader>
          <CardTitle>Coming Soon!</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Interactive quizzes to test your eco-knowledge are on the way. Stay tuned!</p>
        </CardContent>
      </Card>
    </div>
  );
}
