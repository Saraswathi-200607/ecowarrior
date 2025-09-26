
'use client';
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
import { Award } from "lucide-react";
import { useApp } from "@/context/app-context";

const students = [
  { name: "Ananya Sharma", class: "8th A", points: 1250, tasks: 12, rank: 3 },
  { name: "Rohan Verma", class: "8th A", points: 1400, tasks: 14, rank: 1 },
  { name: "Priya Singh", class: "8th B", points: 1300, tasks: 13, rank: 2 },
  { name: "Amit Patel", class: "8th A", points: 950, tasks: 9, rank: 7 },
  { name: "Sneha Reddy", class: "8th B", points: 1100, tasks: 10, rank: 5 },
  { name: "Vikram Chauhan", class: "8th B", points: 1050, tasks: 11, rank: 6 },
  { name: "Meera Iyer", class: "8th A", points: 1150, tasks: 11, rank: 4 },
  { name: "Arjun Kumar", class: "8th A", points: 980, tasks: 9, rank: 6 },
  { name: "Diya Mehta", class: "8th B", points: 1010, tasks: 10, rank: 5 },
];


export default function StudentLeaderboardPage() {
    const { t } = useApp();
    return (
        <div className="space-y-8">
            <div className="text-center">
                <h1 className="text-4xl font-bold text-primary flex items-center justify-center gap-3">
                    <Award className="w-10 h-10" />
                    {t('nav_student_leaderboard')}
                </h1>
                <p className="mt-2 text-lg text-muted-foreground">
                    See who is leading the Eco Journey in your class!
                </p>
            </div>
            
            <Card>
              <CardHeader>
                <CardTitle>Class 8 Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Rank</TableHead>
                            <TableHead>Student</TableHead>
                            <TableHead>Class</TableHead>
                            <TableHead className="text-right">Tasks Completed</TableHead>
                            <TableHead className="text-right">Eco-Points</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {students.sort((a,b) => a.rank - b.rank).map((student) => (
                            <TableRow key={student.name}>
                                <TableCell className="text-lg font-bold">
                                  <Badge variant={student.rank <= 3 ? "default" : "secondary"} className={`text-base ${student.rank <=3 ? "bg-accent text-accent-foreground hover:bg-accent/80" : ""}`}>
                                    #{student.rank}
                                  </Badge>
                                </TableCell>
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
                                <TableCell className="text-right">{student.tasks}</TableCell>
                                <TableCell className="text-right font-semibold text-primary text-lg">{student.points}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
              </CardContent>
            </Card>
        </div>
    )
}
