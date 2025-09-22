import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function NGOStudentsPage() {
  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold">Student Status</h1>
       <Card>
        <CardHeader>
          <CardTitle>Coming Soon!</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">A cross-school student monitoring tool is currently in development.</p>
        </CardContent>
      </Card>
    </div>
  );
}
