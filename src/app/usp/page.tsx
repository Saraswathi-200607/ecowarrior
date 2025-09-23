import { Logo } from "@/components/logo";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BrainCircuit, Languages, MapPin, Sparkles, Target, Users } from "lucide-react";

const usps = [
    {
        icon: BrainCircuit,
        title: "Dynamic AI Content",
        description: "Instantly generates custom learning modules, quizzes, and games on any environmental topic a student wants to explore."
    },
    {
        icon: Sparkles,
        title: "AI-Powered Feedback",
        description: "Analyzes student-submitted photos of real-world tasks and provides instant, personalized feedback on their environmental impact."
    },
    {
        icon: MapPin,
        title: "Localized Action Plans",
        description: "Students enter their city, and our AI provides a custom analysis of local pollution issues and suggests practical, actionable solutions."
    },
    {
        icon: Languages,
        title: "AI Voice Translator",
        description: "An integrated voice assistant that understands and responds in multiple languages (English, Hindi, etc.) to make learning accessible for all."
    },
    {
        icon: Target,
        title: "SDG Explorer",
        description: "An interactive guide to all 17 of the UN's Sustainable Development Goals, explaining what they are and why they matter."
    },
    {
        icon: Users,
        title: "Community Hub",
        description: "A collaborative space connecting students, teachers, and NGOs to share ideas, post project updates, and inspire one another."
    }
];

export default function UspPage() {
  return (
    <div className="min-h-screen bg-background text-foreground p-8">
        <header className="text-center mb-12">
            <div className="flex justify-center mb-4">
                 <Logo title="Eco Journey" />
            </div>
            <h2 className="text-3xl font-bold text-primary">Our Unique Selling Points</h2>
            <p className="text-muted-foreground mt-2 text-lg">Harnessing AI to Create a Personalized & Actionable Environmental Education Platform</p>
        </header>

        <main>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {usps.map((usp, index) => (
                    <Card key={index} className="text-center hover:shadow-2xl hover:-translate-y-2 transition-transform duration-300">
                        <CardHeader className="items-center">
                            <div className="p-4 bg-primary/10 rounded-full mb-4">
                                <usp.icon className="w-10 h-10 text-primary" />
                            </div>
                            <CardTitle className="text-xl">{usp.title}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground">{usp.description}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </main>
        
        <footer className="text-center mt-16">
            <p className="text-muted-foreground">Eco Journey - A Gamified AI Platform for Environmental Education</p>
        </footer>
    </div>
  );
}
