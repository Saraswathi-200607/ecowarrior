import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Activity, Users } from "lucide-react";
import { Progress } from "@/components/ui/progress";

const students = [
  { name: "Ananya Sharma", class: "8th A", points: 1250, tasks: 12, rank: 3 },
  { name: "Rohan Verma", class: "8th A", points: 1400, tasks: 14, rank: 1 },
  { name: "Priya Singh", class: "8th B", points: 1300, tasks: 13, rank: 2 },
  { name: "Amit Patel", class: "8th A", points: 950, tasks: 9, rank: 7 },
  { name: "Sneha Reddy", class: "8th B", points: 1100, tasks: 10, rank: 5 },
  { name: "Vikram Chauhan", class: "8th B", points: 1050, tasks: 11, rank: 6 },
  { name: "Meera Iyer", class: "8th A", points: 1150, tasks: 11, rank: 4 },
];

const totalStudents = students.length;

export default function TeacherDashboardPage() {
    return (
        <div className="space-y-8">
            <h1 className="text-3xl font-bold">Student Status</h1>
            <p className="text-muted-foreground">Overview of your students&apos; performance in Eco Journey.</p>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Students</CardTitle>
                    <Users className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{totalStudents}</div>
                    <p className="text-xs text-muted-foreground">in classes 8A & 8B</p>
                  </CardContent>
                </Card>
                 <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Weekly Student Activity</CardTitle>
                    <Activity className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">86%</div>
                     <Progress value={86} className="mt-2 h-2" />
                  </CardContent>
                </Card>
            </div>
            
            <Card>
              <CardHeader>
                <CardTitle>Class 8 Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Student</TableHead>
                            <TableHead>Class</TableHead>
                            <TableHead className="text-right">Eco-Points</TableHead>
                            <TableHead className="text-right">Tasks Completed</TableHead>
                            <TableHead className="text-right">Rank</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {students.sort((a,b) => a.rank - b.rank).map((student) => (
                            <TableRow key={student.name}>
                                <TableCell>
                                    <div className="flex items-center gap-3">
                                        <Avatar>
                                            <AvatarImage src={`https://api.dicebear.com/8.x/initials/svg?seed=${student.name}`} />
                                            <AvatarFallback>{student.name.split(' ').map(n=>n[0]).join('')}</AvatarFallback>
                                        </Avatar>
                                        <span className="font-medium">{student.name}</span>
                                    </div>
                                </TableCell>
                                <TableCell>{student.class}</TableCell>
                                <TableCell className="text-right font-semibold text-primary">{student.points}</TableCell>
                                <TableCell className="text-right">{student.tasks}</TableCell>
                                <TableCell className="text-right">
                                  <Badge variant={student.rank <= 3 ? "default" : "secondary"} className={student.rank <=3 ? "bg-accent text-accent-foreground hover:bg-accent/80" : ""}>
                                    #{student.rank}
                                  </Badge>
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
