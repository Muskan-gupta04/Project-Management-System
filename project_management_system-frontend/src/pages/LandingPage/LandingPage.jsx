import React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, Rocket, Users } from "lucide-react";

const features = [
  {
    title: "Team Collaboration",
    description: "Manage teams, assign tasks, and track progress efficiently.",
    icon: <Users className="text-primary w-6 h-6" />,
  },
  {
    title: "Project Tracking",
    description: "Stay on top of deadlines and milestones with visual timelines.",
    icon: <Rocket className="text-primary w-6 h-6" />,
  },
  {
    title: "Task Automation",
    description: "Automate repetitive workflows to save time and boost productivity.",
    icon: <CheckCircle className="text-primary w-6 h-6" />,
  },
];

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      {/* Hero Section */}
      <section className="text-center py-20 px-4 max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-4">Project Management System</h1>
        <p className="text-lg text-gray-600 mb-6">
          Streamline your workflow, collaborate with your team, and deliver projects on time.
        </p>
        <Button className="text-lg px-6 py-2 rounded-lg">Get Started</Button>
      </section>

      {/* Features Section */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto px-4 pb-20">
        {features.map((feature, index) => (
          <Card key={index} className="shadow-md hover:shadow-xl transition-all">
            <CardContent className="flex flex-col items-start gap-4 p-6">
              {feature.icon}
              <h3 className="text-xl font-semibold">{feature.title}</h3>
              <p className="text-sm text-gray-600">{feature.description}</p>
            </CardContent>
          </Card>
        ))}
      </section>
    </div>
  ); 
};

export default LandingPage;
