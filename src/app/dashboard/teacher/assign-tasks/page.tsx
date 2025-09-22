import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function TeacherAssignTasksPage() {
  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold">Assign a New Task</h1>
      <Card>
        <CardHeader>
          <CardTitle>Create an Eco-Task</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Task Title</Label>
            <Input id="title" placeholder="e.g., Neighborhood Cleanup Drive" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea id="description" placeholder="Organize a cleanup drive in your local area..." />
          </div>
           <div className="space-y-2">
            <Label htmlFor="points">Eco-Points Reward</Label>
            <Input id="points" type="number" placeholder="e.g., 250" />
          </div>
        </CardContent>
        <CardFooter>
          <Button>Assign Task</Button>
        </CardFooter>
      </Card>
    </div>
  );
}
