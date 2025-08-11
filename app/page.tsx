import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  CalendarClock, 
  ClipboardCheck, 
  HeartPulse, 
  ChevronRight 
} from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col items-center">
      {/* Hero Section */}
      <section className="w-full py-8 md:py-16 lg:py-24 bg-gradient-to-b from-background to-muted">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center space-y-4 text-center">
            <div className="space-y-2">
              <h1 className="text-2xl font-bold tracking-tighter sm:text-3xl md:text-4xl lg:text-5xl">
                Smart Pet Health Diagnosis
              </h1>
              <p className="mx-auto max-w-[700px] text-sm sm:text-base text-muted-foreground md:text-lg">
                Identify potential health issues early and get expert recommendations 
                for your pet's well-being.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="animate-pulse w-full sm:w-auto">
                <Link href="/diagnosis">Start Diagnosis</Link>
              </Button>
              <Button variant="outline" size="lg" asChild className="w-full sm:w-auto">
                <Link href="#how-it-works">Learn More</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="w-full py-8 md:py-16 lg:py-24">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-2xl font-bold tracking-tighter sm:text-3xl md:text-4xl">
                How It Works
              </h2>
              <p className="mx-auto max-w-[700px] text-sm sm:text-base text-muted-foreground md:text-lg">
                Three simple steps to get actionable insights about your pet's health.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 pt-8">
              {[
                {
                  icon: <ClipboardCheck className="h-8 w-8 sm:h-10 sm:w-10 mb-4 text-primary" />,
                  title: "Input Symptoms",
                  description:
                    "Select the symptoms your pet is experiencing from our comprehensive database.",
                },
                {
                  icon: <HeartPulse className="h-8 w-8 sm:h-10 sm:w-10 mb-4 text-primary" />,
                  title: "Get Diagnosis",
                  description:
                    "Our AI analyzes the symptoms and provides potential conditions and recommended actions.",
                },
                {
                  icon: <CalendarClock className="h-8 w-8 sm:h-10 sm:w-10 mb-4 text-primary" />,
                  title: "Follow Up",
                  description:
                    "Save your diagnosis, track your pet's health over time, and share with your veterinarian.",
                },
              ].map((item, index) => (
                <Card key={index} className="group relative overflow-hidden transition-all hover:shadow-lg">
                  <CardContent className="p-4 sm:p-6 flex flex-col items-center">
                    {item.icon}
                    <h3 className="text-lg sm:text-xl font-bold">{item.title}</h3>
                    <p className="text-sm sm:text-base text-muted-foreground">{item.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="w-full py-8 md:py-16 lg:py-24 bg-muted">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-2xl font-bold tracking-tighter sm:text-3xl md:text-4xl">
                Key Features
              </h2>
              <p className="mx-auto max-w-[700px] text-sm sm:text-base text-muted-foreground md:text-lg">
                Tools designed to help you better understand and manage your pet's health.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 pt-8">
              {[
                {
                  title: "Smart Symptom Recognition",
                  description: "Intelligent matching of symptoms to potential conditions",
                },
                {
                  title: "Comprehensive Pet Profiles",
                  description: "Store multiple pets with detailed health information",
                },
                {
                  title: "Diagnosis History",
                  description: "Track all previous diagnoses and health changes over time",
                },
                {
                  title: "Expert Recommendations",
                  description: "Get actionable advice based on diagnosis results",
                },
                {
                  title: "Educational Resources",
                  description: "Learn about common pet health conditions and treatments",
                },
                {
                  title: "Vet Appointment Preparation",
                  description: "Generate reports to share with your veterinarian",
                },
              ].map((feature, index) => (
                <Card key={index} className="group relative overflow-hidden transition-all hover:shadow-md">
                  <CardContent className="p-4 sm:p-6">
                    <h3 className="text-base sm:text-lg font-bold">{feature.title}</h3>
                    <p className="text-xs sm:text-sm text-muted-foreground">{feature.description}</p>
                    <div className="mt-4">
                      <Button variant="ghost" size="sm" className="text-primary group-hover:translate-x-1 transition-transform w-full sm:w-auto">
                        Learn more <ChevronRight className="ml-1 h-3 w-3 sm:h-4 sm:w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full py-8 md:py-16 lg:py-24">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-2xl font-bold tracking-tighter sm:text-3xl md:text-4xl">
                Ready to Check Your Pet's Health?
              </h2>
              <p className="mx-auto max-w-[700px] text-sm sm:text-base text-muted-foreground md:text-lg">
                Start a diagnosis now and get peace of mind about your pet's well-being.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <Button asChild size="lg" className="w-full sm:w-auto">
                <Link href="/diagnosis">Start Diagnosis</Link>
              </Button>
              <Button variant="outline" size="lg" asChild className="w-full sm:w-auto">
                <Link href="/auth/register">Create Account</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}