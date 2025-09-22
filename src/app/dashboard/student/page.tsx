import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Award, BookCheck, Users, TrendingUp } from "lucide-react";
import Image from 'next/image';
import Link from "next/link";
import { Progress } from "@/components/ui/progress";

export default function StudentDashboardPage() {
  return (
    <div className="space-y-8">
      <div className="rounded-xl bg-gradient-to-r from-green-100 via-yellow-50 to-blue-100 p-8 text-center md:text-left md:flex items-center justify-between shadow-inner-lg">
        <div>
            <h1 className="text-4xl font-bold text-primary font-headline">Welcome, Student!</h1>
            <p className="mt-2 text-lg text-muted-foreground">Ready for your next EcoQuest?</p>
        </div>
        <div className="mt-4 md:mt-0 text-center">
            <p className="text-sm font-semibold text-gray-600">Your Eco-Score</p>
            <p className="text-5xl font-bold text-accent-foreground drop-shadow-md" style={{color: "hsl(var(--accent))"}}>1,250</p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Completed Tasks</CardTitle>
            <BookCheck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">+2 since last week</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Badges Earned</CardTitle>
            <Award className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">5</div>
            <p className="text-xs text-muted-foreground">&quot;Tree Planter&quot; earned!</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Class Rank</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">#3</div>
            <p className="text-xs text-muted-foreground">out of 28 students</p>
          </CardContent>
        </Card>
        <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Weekly Progress</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">75%</div>
                <Progress value={75} className="mt-2 h-2" />
            </CardContent>
        </Card>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        <Card className="flex flex-col">
            <CardHeader>
                <CardTitle>Learn About Waste</CardTitle>
                <CardDescription>How proper disposal can save our planet.</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
                <div className="aspect-video overflow-hidden rounded-lg">
                    <Image src="https://picsum.photos/seed/101/600/400" alt="Waste Segregation" width={600} height={400} className="object-cover w-full h-full" data-ai-hint="waste segregation" />
                </div>
                <p className="mt-4 text-sm text-muted-foreground">
                    Improper waste disposal leads to land and water pollution. Learn how separating your waste can make a huge difference.
                </p>
            </CardContent>
            <CardFooter>
                <Button asChild>
                    <Link href="/dashboard/student/learn?q=waste%20segregation">Start Lesson</Link>
                </Button>
            </CardFooter>
        </Card>

        <Card className="flex flex-col">
            <CardHeader>
                <CardTitle>Why Trees Matter</CardTitle>
                <CardDescription>Discover the superheroes of our environment.</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
                 <div className="aspect-video overflow-hidden rounded-lg">
                    <Image src="https://picsum.photos/seed/102/600/400" alt="Planting a tree" width={600} height={400} className="object-cover w-full h-full" data-ai-hint="tree planting" />
                </div>
                <p className="mt-4 text-sm text-muted-foreground">
                    Trees produce oxygen, absorb carbon dioxide, and provide homes for wildlife. They are essential for a healthy planet.
                </p>
            </CardContent>
            <CardFooter>
                 <Button asChild>
                    <Link href="/dashboard/student/learn?q=why%20trees%20matter">Start Lesson</Link>
                </Button>
            </CardFooter>
        </Card>
      </div>

       <Card>
          <CardHeader>
            <CardTitle>New Task Available!</CardTitle>
            <CardDescription>Complete the &quot;Home Waste Audit&quot; task and earn 100 eco-points.</CardDescription>
          </CardHeader>
          <CardContent>
            <p>Analyze your household waste for a day. Separate it into categories and upload a photo of your sorted waste. Let&apos;s see how you do!</p>
          </CardContent>
          <CardFooter>
            <Link href="/dashboard/student/tasks">
                <Button>Go to Tasks</Button>
            </Link>
          </CardFooter>
        </Card>
    </div>
  );
}
