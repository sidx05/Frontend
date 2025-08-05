import FeaturedCarousel from "@/components/FeaturedCarousel";
import TrendingSection from "@/components/TrendingSection";
import CategoryGrid from "@/components/CategoryGrid";
import NewsCard from "@/components/NewsCard";
import RoleBasedActions from "@/components/RoleBasedActions";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, TrendingUp, Newspaper, Bell } from "lucide-react";

// Sample data for latest news
const latestNews = [
  {
    id: 1,
    title: "New Government Policies Impact Small Businesses",
    excerpt: "Recent policy changes are creating both opportunities and challenges for small business owners across the country.",
    category: "Politics",
    image: "/api/placeholder/400/250",
    author: "Maria Garcia",
    time: "30 minutes ago",
    views: "5.2K",
  },
  {
    id: 2,
    title: "Tech Giants Announce Partnership for AI Development",
    excerpt: "Major technology companies join forces to accelerate artificial intelligence research and development.",
    category: "Tech",
    image: "/api/placeholder/400/250",
    author: "James Wilson",
    time: "1 hour ago",
    views: "8.7K",
  },
  {
    id: 3,
    title: "Championship Season Begins with Exciting Matches",
    excerpt: "The new season kicks off with thrilling games and unexpected outcomes across all major leagues.",
    category: "Sports",
    image: "/api/placeholder/400/250",
    author: "David Brown",
    time: "2 hours ago",
    views: "12.3K",
  },
  {
    id: 4,
    title: "Breakthrough in Cancer Research Shows Promise",
    excerpt: "Scientists announce significant progress in developing new treatment methods for aggressive cancer types.",
    category: "Health",
    image: "/api/placeholder/400/250",
    author: "Dr. Emily Chen",
    time: "3 hours ago",
    views: "9.8K",
  },
  {
    id: 5,
    title: "Global Climate Summit Reaches Historic Agreement",
    excerpt: "World leaders commit to ambitious new targets for carbon emissions reduction by 2030.",
    category: "World",
    image: "/api/placeholder/400/250",
    author: "Alex Thompson",
    time: "4 hours ago",
    views: "15.6K",
  },
  {
    id: 6,
    title: "Cryptocurrency Market Shows Signs of Recovery",
    excerpt: "After months of volatility, digital currencies begin to show stability and growth potential.",
    category: "Stocks",
    image: "/api/placeholder/400/250",
    author: "Sarah Johnson",
    time: "5 hours ago",
    views: "7.4K",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Breaking News Ticker */}
      <div className="bg-red-600 text-white py-2 overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-4">
            <Badge variant="secondary" className="bg-white text-red-600 hover:bg-gray-100">
              <Bell className="h-4 w-4 mr-1" />
              BREAKING
            </Badge>
            <div className="flex-1 overflow-hidden">
              <div className="animate-marquee whitespace-nowrap">
                <span className="mx-4">• Major earthquake hits Pacific region, tsunami warnings issued</span>
                <span className="mx-4">• Tech stocks surge as AI companies report record earnings</span>
                <span className="mx-4">• International climate agreement signed by 195 countries</span>
                <span className="mx-4">• New medical breakthrough promises cure for rare disease</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Section with Featured Carousel */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <FeaturedCarousel />
        </div>
      </section>

      {/* Main Content Grid */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="xl:col-span-3 space-y-8">
            {/* Latest News Section */}
            <section>
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <Newspaper className="h-6 w-6 text-primary" />
                  <h2 className="text-2xl font-bold">Latest News</h2>
                </div>
                <Button variant="outline">View All</Button>
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {latestNews.map((article) => (
                  <NewsCard key={article.id} article={article} />
                ))}
              </div>
            </section>

            {/* Category Grid */}
            <section>
              <CategoryGrid />
            </section>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Role-based Actions */}
            <RoleBasedActions />

            {/* Trending Section */}
            <TrendingSection />

            {/* Newsletter Signup */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Newsletter
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Get the latest news delivered to your inbox daily.
                </p>
                <div className="space-y-3">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="w-full px-3 py-2 border rounded-md text-sm"
                  />
                  <Button className="w-full" size="sm">
                    Subscribe
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Popular Tags */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  Popular Tags
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {["Breaking", "Technology", "Politics", "Sports", "Health", "Business", "Entertainment", "Science"].map((tag) => (
                    <Badge key={tag} variant="outline" className="hover:bg-primary hover:text-primary-foreground cursor-pointer">
                      #{tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}