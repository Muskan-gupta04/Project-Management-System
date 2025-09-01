import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckIcon } from "lucide-react";

const Subscription = () => {
  const plans = [
    {
      name: "Free",
      price: "$0",
      billing: "forever",
      buttonText: "Get Started",
      current: true,
      features: [
        "Up to 3 projects",
        "Basic issue tracking",
        "Email support",
        "5 team members",
      ],
      limitations: [
        "No priority support",
        "No analytics",
      ],
    },
    {
      name: "Pro Monthly",
      price: "$9",
      billing: "per month",
      buttonText: "Upgrade Now",
      popular: true,
      features: [
        "Unlimited projects",
        "Advanced issue tracking",
        "Priority email support",
        "Live chat support",
        "20 team members",
        "Basic analytics",
      ],
    },
    {
      name: "Pro Annual",
      price: "$90",
      billing: "per year",
      buttonText: "Save 15%",
      features: [
        "Everything in Pro Monthly",
        "Advanced analytics",
        "Dedicated account manager",
        "Unlimited team members",
        "Early access to new features",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Choose Your Plan
          </h1>
          <p className="mt-4 text-lg text-gray-600">
            Upgrade to unlock more features and grow your productivity
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan) => (
            <Card
              key={plan.name}
              className={`relative ${plan.popular ? "ring-2 ring-primary" : ""} ${
                plan.current ? "border-gray-200" : "border-gray-300"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <Badge variant="default" className="px-3 py-1 text-xs">
                    Most Popular
                  </Badge>
                </div>
              )}
              
              <CardHeader>
                <CardTitle className="text-xl font-semibold">
                  {plan.name}
                </CardTitle>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  <span className="text-gray-500">/{plan.billing}</span>
                </div>
                {plan.current && (
                  <CardDescription className="mt-2 text-green-600">
                    Your current plan
                  </CardDescription>
                )}
              </CardHeader>
              
              <CardContent className="space-y-4">
                <ul className="space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start">
                      <CheckIcon className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                
                {plan.limitations && (
                  <div className="pt-4 border-t border-gray-200">
                    <h4 className="text-sm font-medium text-gray-500 mb-2">Limitations</h4>
                    <ul className="space-y-2 text-sm text-gray-600">
                      {plan.limitations.map((limit) => (
                        <li key={limit} className="flex items-start">
                          <span className="mr-2">•</span>
                          <span>{limit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </CardContent>
              
              <CardFooter>
                <Button
                  variant={plan.popular ? "default" : "outline"}
                  size="lg"
                  className="w-full"
                >
                  {plan.buttonText}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center text-sm text-gray-500">
          <p>Need help choosing? <a href="#" className="text-primary font-medium">Contact our sales team</a></p>
          <p className="mt-2">All plans come with a 14-day money-back guarantee</p>
        </div>
      </div>
    </div>
  );
};

export default Subscription;