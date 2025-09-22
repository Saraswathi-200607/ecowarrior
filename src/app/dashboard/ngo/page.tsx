import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Progress } from "@/components/ui/progress"
import { Building, Trees } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const schools = [
  { name: "Delhi Public School", city: "New Delhi", students: 150, totalPoints: 125000, progress: 85 },
  { name: "Kendriya Vidyalaya", city: "Mumbai", students: 200, totalPoints: 140000, progress: 70 },
  { name: "St. Xavier's High School", city: "Kolkata", students: 120, totalPoints: 95000, progress: 92 },
  { name: "The Doon School", city: "Dehradun", students: 80, totalPoints: 110000, progress: 60 },
];

export default function NGODashboardPage() {
    return (
        <div className="space-y-8">
            <h1 className="text-3xl font-bold">School Status</h1>
            <p className="text-muted-foreground">Monitor the eco-activities across participating schools.</p>
            
            <div className="grid gap-6 md:grid-cols-2">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Participating Schools</CardTitle>
                    <Building className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">14</div>
                  </CardContent>
                </Card>
                 <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Trees Planted via App</CardTitle>
                    <Trees className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">5,482</div>
                  </CardContent>
                </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>School Leaderboard</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>School Name</TableHead>
                            <TableHead>City</TableHead>
                            <TableHead className="text-right">Active Students</TableHead>
                            <TableHead className="text-right">Total Eco-Points</TableHead>
                            <TableHead>Task Progress</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {schools.sort((a,b) => b.totalPoints - a.totalPoints).map((school) => (
                            <TableRow key={school.name}>
                                <TableCell className="font-medium">{school.name}</TableCell>
                                <TableCell>{school.city}</TableCell>
                                <TableCell className="text-right">{school.students}</TableCell>
                                <TableCell className="text-right font-semibold text-primary">{school.totalPoints.toLocaleString()}</TableCell>
                                <TableCell>
                                    <div className="flex items-center gap-2">
                                        <Progress value={school.progress} className="h-2" />
                                        <span>{school.progress}%</span>
                                    </div>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
              </CardContent>
            </Card>
        </div>
    )
}
