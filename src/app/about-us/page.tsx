import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users, Globe, Award, Target } from "lucide-react";

export default function AboutPage() {
  const milestones = [
    { year: "2020", title: "NewsHub Founded", description: "Started with a vision to revolutionize news delivery" },
    { year: "2021", title: "1 Million Readers", description: "Reached our first major milestone in audience growth" },
    { year: "2022", title: "Expanded Coverage", description: "Added 5 new categories including AI and Cyber security" },
    { year: "2023", title: "Global Reach", description: "Started covering international news in multiple languages" },
    { year: "2024", title: "AI Integration", description: "Implemented AI-powered news summarization and personalization" },
  ];

  const values = [
    {
      icon: Target,
      title: "Accuracy",
      description: "We verify every story multiple times before publishing"
    },
    {
      icon: Globe,
      title: "Global Perspective",
      description: "Covering stories from every corner of the world"
    },
    {
      icon: Users,
      title: "Community First",
      description: "Our readers' trust is our most valuable asset"
    },
    {
      icon: Award,
      title: "Excellence",
      description: "Committed to the highest standards of journalism"
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary/10 to-primary/5 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              About NewsHub
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Your trusted source for accurate, timely, and comprehensive news coverage
            </p>
            <Badge variant="secondary" className="text-lg px-4 py-2">
              Since 2025
            </Badge>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">Our Mission</h2>
              <p className="text-lg text-muted-foreground">
                At NewsHub, we believe that everyone deserves access to accurate, unbiased news. 
                Our mission is to deliver high-quality journalism that informs, educates, and inspires 
                our readers to make informed decisions about their world.
              </p>
            </div>

            {/* Values Grid */}
            <div className="grid md:grid-cols-2 gap-6 mb-12">
              {values.map((value, index) => (
                <Card key={index} className="text-center">
                  <CardHeader>
                    <value.icon className="h-12 w-12 text-primary mx-auto mb-4" />
                    <CardTitle>{value.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base">
                      {value.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-foreground text-center mb-12">Our Journey</h2>
            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="bg-primary text-primary-foreground rounded-full w-16 h-16 flex items-center justify-center font-bold">
                      {milestone.year}
                    </div>
                  </div>
                  <div className="flex-grow">
                    <h3 className="text-xl font-semibold text-foreground mb-2">
                      {milestone.title}
                    </h3>
                    <p className="text-muted-foreground">
                      {milestone.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-foreground text-center mb-12">By the Numbers</h2>
            <div className="grid md:grid-cols-4 gap-6">
              <Card className="text-center">
                <CardHeader>
                  <CardTitle className="text-3xl font-bold text-primary">5M+</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    Monthly Readers
                  </CardDescription>
                </CardContent>
              </Card>
              <Card className="text-center">
                <CardHeader>
                  <CardTitle className="text-3xl font-bold text-primary">12</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    News Categories
                  </CardDescription>
                </CardContent>
              </Card>
              <Card className="text-center">
                <CardHeader>
                  <CardTitle className="text-3xl font-bold text-primary">150+</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    Journalists Worldwide
                  </CardDescription>
                </CardContent>
              </Card>
              <Card className="text-center">
                <CardHeader>
                  <CardTitle className="text-3xl font-bold text-primary">24/7</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    News Coverage
                  </CardDescription>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}