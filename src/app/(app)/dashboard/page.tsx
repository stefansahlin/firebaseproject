import { PageHeader } from "@/components/page-header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight, Bot, Plug, BarChart3, MessageSquare } from "lucide-react";

const featureCards = [
    {
        icon: <Bot className="h-8 w-8 text-primary" />,
        title: "AI Module Generator",
        description: "Generate dynamic React components from a text prompt.",
        link: "/generator"
    },
    {
        icon: <Plug className="h-8 w-8 text-primary" />,
        title: "API Integrations",
        description: "Manage and test API calls to external applications.",
        link: "/integrations"
    },
    {
        icon: <MessageSquare className="h-8 w-8 text-primary" />,
        title: "Chat Interface",
        description: "A real-time communication module for your projects.",
        link: "/chat"
    },
    {
        icon: <BarChart3 className="h-8 w-8 text-primary" />,
        title: "Analytics",
        description: "Visualize data with an interactive dashboard.",
        link: "/analytics"
    },
]

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Welcome to Project Forge"
        description="Your versatile platform for testing integrations and AI projects. Get started by exploring the features below."
      />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {featureCards.map(feature => (
            <Card key={feature.title} className="flex flex-col">
                <CardHeader>
                    <div className="flex items-center gap-4">
                        {feature.icon}
                        <CardTitle>{feature.title}</CardTitle>
                    </div>
                </CardHeader>
                <CardContent className="flex-grow flex flex-col justify-between">
                    <CardDescription className="mb-4">{feature.description}</CardDescription>
                    <Button asChild variant="outline" className="w-full mt-auto">
                        <Link href={feature.link}>
                            Go to {feature.title} <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                    </Button>
                </CardContent>
            </Card>
        ))}
      </div>
    </div>
  );
}
