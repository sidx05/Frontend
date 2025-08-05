import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Building2, 
  Globe, 
  Trophy, 
  Cpu, 
  Heart, 
  TrendingUp, 
  Film, 
  Bot, 
  Shield, 
  MessageCircle,
  Users2,
  Zap
} from "lucide-react";

const categories = [
  {
    name: "Politics",
    icon: Building2,
    color: "bg-red-500",
    count: "1,234",
    description: "Latest political news and analysis",
  },
  {
    name: "World",
    icon: Globe,
    color: "bg-blue-500",
    count: "987",
    description: "International news and global events",
  },
  {
    name: "Sports",
    icon: Trophy,
    color: "bg-green-500",
    count: "756",
    description: "Sports news and live updates",
  },
  {
    name: "Tech",
    icon: Cpu,
    color: "bg-purple-500",
    count: "1,456",
    description: "Technology and innovation news",
  },
  {
    name: "Health",
    icon: Heart,
    color: "bg-pink-500",
    count: "623",
    description: "Health and wellness updates",
  },
  {
    name: "Stocks",
    icon: TrendingUp,
    color: "bg-yellow-500",
    count: "892",
    description: "Market news and financial analysis",
  },
  {
    name: "Movies",
    icon: Film,
    color: "bg-orange-500",
    count: "567",
    description: "Entertainment and movie news",
  },
  {
    name: "AI",
    icon: Bot,
    color: "bg-indigo-500",
    count: "445",
    description: "Artificial intelligence developments",
  },
  {
    name: "Cyber",
    icon: Shield,
    color: "bg-cyan-500",
    count: "334",
    description: "Cybersecurity and digital threats",
  },
  {
    name: "Hindi",
    icon: MessageCircle,
    color: "bg-amber-500",
    count: "789",
    description: "News in Hindi language",
  },
  {
    name: "Telugu",
    icon: Users2,
    color: "bg-teal-500",
    count: "456",
    description: "Telugu news and updates",
  },
  {
    name: "Breaking",
    icon: Zap,
    color: "bg-red-600",
    count: "234",
    description: "Breaking news alerts",
  },
];

export default function CategoryGrid() {
  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold mb-4">Browse by Category</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Explore news from your favorite categories. Stay updated with the latest stories from around the world.
        </p>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
        {categories.map((category) => {
          const IconComponent = category.icon;
          return (
            <Card 
              key={category.name}
              className="group cursor-pointer hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <CardContent className="p-6 text-center">
                <div className={`w-12 h-12 ${category.color} rounded-full flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform duration-300`}>
                  <IconComponent className="h-6 w-6 text-white" />
                </div>
                <h3 className="font-semibold mb-1 group-hover:text-primary transition-colors">
                  {category.name}
                </h3>
                <p className="text-sm text-muted-foreground mb-2 line-clamp-2">
                  {category.description}
                </p>
                <Badge variant="secondary" className="text-xs">
                  {category.count} articles
                </Badge>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}