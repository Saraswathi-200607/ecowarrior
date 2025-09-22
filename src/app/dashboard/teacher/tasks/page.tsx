import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function TeacherTasksPage() {
  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold">Task Tracking</h1>
       <Card>
        <CardHeader>
          <CardTitle>Coming Soon!</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">A detailed view of tasks completed by students is under development.</p>
        </CardContent>
      </Card>
    </div>
  );
}
