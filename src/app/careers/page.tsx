"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { 
  MapPin, 
  Clock, 
  DollarSign, 
  Users, 
  Building, 
  TrendingUp,
  Send,
  Briefcase,
  GraduationCap,
  Award
} from "lucide-react";

export default function CareersPage() {
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [applicationForm, setApplicationForm] = useState({
    name: "",
    email: "",
    phone: "",
    position: "",
    coverLetter: "",
    resume: null as File | null
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const jobCategories = ["all", "engineering", "journalism", "design", "marketing", "operations"];

  const jobOpenings = [
    {
      id: 1,
      title: "Senior Frontend Developer",
      department: "Engineering",
      type: "Full-time",
      location: "Remote",
      experience: "5+ years",
      salary: "$120k - $160k",
      category: "engineering",
      description: "We're looking for a senior frontend developer to help build the future of news delivery.",
      requirements: ["React/Next.js expertise", "TypeScript proficiency", "Experience with modern CSS frameworks"],
      posted: "2 days ago"
    },
    {
      id: 2,
      title: "Investigative Journalist",
      department: "Editorial",
      type: "Full-time",
      location: "New York, NY",
      experience: "3+ years",
      salary: "$80k - $110k",
      category: "journalism",
      description: "Join our award-winning investigative team to uncover important stories that matter.",
      requirements: ["Journalism degree", "Strong research skills", "Experience with data journalism"],
      posted: "1 week ago"
    },
    {
      id: 3,
      title: "UX/UI Designer",
      department: "Design",
      type: "Full-time",
      location: "San Francisco, CA",
      experience: "3+ years",
      salary: "$90k - $130k",
      category: "design",
      description: "Design intuitive and beautiful experiences for millions of news readers.",
      requirements: ["Figma proficiency", "Portfolio required", "Experience with design systems"],
      posted: "3 days ago"
    },
    {
      id: 4,
      title: "Digital Marketing Manager",
      department: "Marketing",
      type: "Full-time",
      location: "Remote",
      experience: "4+ years",
      salary: "$85k - $115k",
      category: "marketing",
      description: "Lead our digital marketing efforts to grow our audience and engagement.",
      requirements: ["SEO/SEM expertise", "Analytics experience", "Team leadership skills"],
      posted: "5 days ago"
    },
    {
      id: 5,
      title: "Backend Developer",
      department: "Engineering",
      type: "Full-time",
      location: "Remote",
      experience: "4+ years",
      salary: "$110k - $150k",
      category: "engineering",
      description: "Build scalable backend systems to support our growing news platform.",
      requirements: ["Node.js/Python experience", "Database design", "API development"],
      posted: "1 week ago"
    },
    {
      id: 6,
      title: "Content Operations Manager",
      department: "Operations",
      type: "Full-time",
      location: "New York, NY",
      experience: "2+ years",
      salary: "$70k - $95k",
      category: "operations",
      description: "Manage content workflows and ensure smooth operations across our news platform.",
      requirements: ["Project management", "CMS experience", "Analytical skills"],
      posted: "4 days ago"
    }
  ];

  const benefits = [
    {
      icon: DollarSign,
      title: "Competitive Salary",
      description: "Industry-leading compensation packages"
    },
    {
      icon: Clock,
      title: "Flexible Work",
      description: "Remote options and flexible hours"
    },
    {
      icon: GraduationCap,
      title: "Learning & Development",
      description: "Continuous learning opportunities and training"
    },
    {
      icon: Users,
      title: "Health & Wellness",
      description: "Comprehensive health, dental, and vision coverage"
    },
    {
      icon: Award,
      title: "Performance Bonuses",
      description: "Annual bonuses based on performance"
    },
    {
      icon: Building,
      title: "Modern Office",
      description: "State-of-the-art work environments"
    }
  ];

  const filteredJobs = activeFilter === "all" 
    ? jobOpenings 
    : jobOpenings.filter(job => job.category === activeFilter);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setApplicationForm(prev => ({
        ...prev,
        resume: e.target.files![0]
      }));
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setApplicationForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setApplicationForm({
        name: "",
        email: "",
        phone: "",
        position: "",
        coverLetter: "",
        resume: null
      });
      
      // Reset success message after 5 seconds
      setTimeout(() => setIsSubmitted(false), 5000);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary/10 to-primary/5 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Careers at NewsHub
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Join our team of passionate journalists, developers, and innovators shaping the future of news.
            </p>
            <Badge variant="secondary" className="text-lg px-4 py-2">
              {jobOpenings.length} Open Positions
            </Badge>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-foreground text-center mb-12">Why Work With Us</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {benefits.map((benefit, index) => (
                <Card key={index} className="text-center">
                  <CardHeader>
                    <benefit.icon className="h-12 w-12 text-primary mx-auto mb-4" />
                    <CardTitle>{benefit.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base">
                      {benefit.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Job Openings Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-foreground text-center mb-12">Open Positions</h2>
            
            {/* Filter Buttons */}
            <div className="flex flex-wrap justify-center gap-2 mb-8">
              {jobCategories.map((category) => (
                <Button
                  key={category}
                  variant={activeFilter === category ? "default" : "outline"}
                  onClick={() => setActiveFilter(category)}
                  className="capitalize"
                >
                  {category === "all" ? "All Positions" : category}
                </Button>
              ))}
            </div>

            {/* Job Listings */}
            <div className="grid lg:grid-cols-2 gap-6">
              {filteredJobs.map((job) => (
                <Card key={job.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex justify-between items-start mb-2">
                      <CardTitle className="text-xl">{job.title}</CardTitle>
                      <Badge variant="outline">{job.posted}</Badge>
                    </div>
                    <div className="flex flex-wrap gap-2 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Briefcase className="h-4 w-4" />
                        {job.department}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {job.type}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        {job.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <TrendingUp className="h-4 w-4" />
                        {job.experience}
                      </span>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="mb-4">
                      {job.description}
                    </CardDescription>
                    <div className="mb-4">
                      <h4 className="font-semibold text-foreground mb-2">Requirements:</h4>
                      <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                        {job.requirements.map((req, idx) => (
                          <li key={idx}>{req}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-semibold text-primary">
                        {job.salary}
                      </span>
                      <Button onClick={() => {
                        setApplicationForm(prev => ({ ...prev, position: job.title }));
                        document.getElementById('application-form')?.scrollIntoView({ behavior: 'smooth' });
                      }}>
                        Apply Now
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {filteredJobs.length === 0 && (
              <div className="text-center py-12">
                <p className="text-lg text-muted-foreground">
                  No positions available in this category. Check back soon!
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Application Form Section */}
      <section id="application-form" className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <Card>
              <CardHeader>
                <CardTitle>Apply for Position</CardTitle>
                <CardDescription>
                  Fill out the form below to apply for any of our open positions.
                </CardDescription>
              </CardHeader>
              <CardContent>
                {isSubmitted ? (
                  <div className="text-center py-8">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Send className="h-8 w-8 text-green-600" />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">
                      Application Submitted Successfully!
                    </h3>
                    <p className="text-muted-foreground">
                      Thank you for your interest in joining NewsHub. We'll review your application and get back to you soon.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <Label htmlFor="position">Position *</Label>
                      <Input
                        id="position"
                        name="position"
                        required
                        value={applicationForm.position}
                        onChange={handleInputChange}
                        placeholder="Position you're applying for"
                      />
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="name">Full Name *</Label>
                        <Input
                          id="name"
                          name="name"
                          type="text"
                          required
                          value={applicationForm.name}
                          onChange={handleInputChange}
                          placeholder="Your full name"
                        />
                      </div>
                      <div>
                        <Label htmlFor="email">Email *</Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          required
                          value={applicationForm.email}
                          onChange={handleInputChange}
                          placeholder="your@email.com"
                        />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={applicationForm.phone}
                        onChange={handleInputChange}
                        placeholder="+1 (555) 123-4567"
                      />
                    </div>
                    <div>
                      <Label htmlFor="resume">Resume *</Label>
                      <Input
                        id="resume"
                        name="resume"
                        type="file"
                        accept=".pdf,.doc,.docx"
                        required
                        onChange={handleFileChange}
                        className="cursor-pointer"
                      />
                      <p className="text-sm text-muted-foreground mt-1">
                        Accepted formats: PDF, DOC, DOCX (Max 5MB)
                      </p>
                    </div>
                    <div>
                      <Label htmlFor="coverLetter">Cover Letter *</Label>
                      <Textarea
                        id="coverLetter"
                        name="coverLetter"
                        required
                        rows={6}
                        value={applicationForm.coverLetter}
                        onChange={handleInputChange}
                        placeholder="Tell us why you're interested in this position and why you'd be a great fit..."
                      />
                    </div>
                    <Button type="submit" className="w-full" disabled={isSubmitting}>
                      {isSubmitting ? "Submitting..." : "Submit Application"}
                    </Button>
                  </form>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}