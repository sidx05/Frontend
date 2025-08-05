import { TrendingUp, Flame, Clock, Eye } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import NewsCard from "./NewsCard";

const trendingArticles = [
  {
    id: 1,
    title: "AI Revolution: New Language Model Breaks Performance Records",
    excerpt: "Latest AI model demonstrates unprecedented capabilities in natural language understanding and generation.",
    category: "AI",
    image: "/api/placeholder/400/250",
    author: "Dr. Lisa Wang",
    time: "1 hour ago",
    views: "25.3K",
    trending: true,
  },
  {
    id: 2,
    title: "Major Cyber Attack Targets Financial Institutions",
    excerpt: "Sophisticated cyber attack affects multiple banks, raising concerns about digital security infrastructure.",
    category: "Cyber",
    image: "/api/placeholder/400/250",
    author: "Alex Kumar",
    time: "3 hours ago",
    views: "19.7K",
    trending: true,
  },
  {
    id: 3,
    title: "Stock Market Hits All-Time High Amid Economic Recovery",
    excerpt: "Major indices reach record levels as investors show confidence in economic recovery prospects.",
    category: "Stocks",
    image: "/api/placeholder/400/250",
    author: "Jennifer Martinez",
    time: "5 hours ago",
    views: "16.8K",
    trending: true,
  },
  {
    id: 4,
    title: "Breakthrough in Renewable Energy Storage Technology",
    excerpt: "Scientists develop new battery technology that could revolutionize renewable energy adoption.",
    category: "Tech",
    image: "/api/placeholder/400/250",
    author: "Robert Chen",
    time: "7 hours ago",
    views: "14.2K",
    trending: true,
  },
];

const hotTopics = [
  { topic: "Elections 2024", count: "45.2K", trend: "up" },
  { topic: "Climate Change", count: "38.7K", trend: "up" },
  { topic: "Space Exploration", count: "32.1K", trend: "up" },
  { topic: "Cryptocurrency", count: "28.9K", trend: "down" },
  { topic: "Healthcare Reform", count: "25.4K", trend: "up" },
];

export default function TrendingSection() {
  return (
    <div className="space-y-6">
      {/* Trending News */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-red-500" />
            <span>Trending Now</span>
            <Badge variant="destructive" className="ml-auto">
              <Flame className="h-3 w-3 mr-1" />
              HOT
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {trendingArticles.map((article, index) => (
              <div key={article.id} className="flex gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors">
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 bg-red-500 text-white rounded-full flex items-center justify-center font-bold text-sm">
                    {index + 1}
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-semibold text-sm mb-1 hover:text-primary cursor-pointer transition-colors line-clamp-2">
                    {article.title}
                  </h4>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground flex-wrap">
                    <span className="font-medium">{article.category}</span>
                    <div className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      <span>{article.time}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Eye className="h-3 w-3" />
                      <span>{article.views}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Hot Topics */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Flame className="h-5 w-5 text-orange-500" />
            <span>Hot Topics</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {hotTopics.map((topic, index) => (
              <div key={topic.topic} className="flex items-center justify-between p-3 rounded-lg hover:bg-muted transition-colors">
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <span className="text-lg font-bold text-muted-foreground flex-shrink-0">#{index + 1}</span>
                  <span className="font-medium hover:text-primary cursor-pointer transition-colors truncate">
                    {topic.topic}
                  </span>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <span className="text-sm text-muted-foreground">{topic.count}</span>
                  {topic.trend === "up" ? (
                    <TrendingUp className="h-4 w-4 text-green-500" />
                  ) : (
                    <TrendingUp className="h-4 w-4 text-red-500 rotate-180" />
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* More Trending Articles */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {trendingArticles.slice(0, 2).map((article) => (
          <NewsCard key={article.id} article={article} />
        ))}
      </div>
    </div>
  );
}