"use client";

import { Clock, Eye, Bookmark, Share2 } from "lucide-react";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { useState } from "react";

interface NewsCardProps {
  article: {
    id: number;
    title: string;
    excerpt: string;
    category: string;
    image: string;
    author: string;
    time: string;
    views: string;
    featured?: boolean;
  };
  variant?: "default" | "compact";
}

const categoryColors = {
  Politics: "bg-red-500",
  World: "bg-blue-500",
  Sports: "bg-green-500",
  Tech: "bg-purple-500",
  Health: "bg-pink-500",
  Stocks: "bg-yellow-500",
  Movies: "bg-orange-500",
  AI: "bg-indigo-500",
  Cyber: "bg-cyan-500",
  Hindi: "bg-amber-500",
  Telugu: "bg-teal-500",
};

export default function NewsCard({ article, variant = "default" }: NewsCardProps) {
  const [isLoading, setIsLoading] = useState(true);
  const categoryColor = categoryColors[article.category as keyof typeof categoryColors] || "bg-gray-500";

  if (variant === "compact") {
    return (
      <Card className="hover:shadow-lg transition-shadow duration-300">
        <div className="flex">
          <div className="w-2/5">
            <div className="relative w-full h-32">
              {isLoading && (
                <div className="absolute inset-0 bg-gray-200 animate-pulse rounded-l-lg" />
              )}
              <Image
                src={article.image}
                alt={article.title}
                width={200}
                height={150}
                className="w-full h-full object-cover rounded-l-lg"
                onLoad={() => setIsLoading(false)}
                loading="lazy"
              />
            </div>
          </div>
          <div className="w-3/5 p-4">
            <div className="flex items-center gap-2 mb-2">
              <Badge className={`${categoryColor} text-white text-xs`}>
                {article.category}
              </Badge>
              {article.featured && (
                <Badge variant="destructive" className="text-xs">
                  Featured
                </Badge>
              )}
            </div>
            <h3 className="font-semibold text-sm mb-2 line-clamp-3 leading-tight">
              {article.title}
            </h3>
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <div className="flex items-center gap-2">
                <Clock className="h-3 w-3" />
                <span>{article.time}</span>
              </div>
              <div className="flex items-center gap-2">
                <Eye className="h-3 w-3" />
                <span>{article.views}</span>
              </div>
            </div>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card className="group hover:shadow-xl transition-all duration-300 overflow-hidden h-full flex flex-col">
      <div className="relative flex-shrink-0">
        <div className="relative w-full h-56">
          {isLoading && (
            <div className="absolute inset-0 bg-gray-200 animate-pulse rounded-t-lg" />
          )}
          <Image
            src={article.image}
            alt={article.title}
            width={400}
            height={250}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            onLoad={() => setIsLoading(false)}
            loading="lazy"
          />
        </div>
        <div className="absolute top-3 left-3 flex gap-2">
          <Badge className={`${categoryColor} text-white`}>
            {article.category}
          </Badge>
          {article.featured && (
            <Badge variant="destructive">
              Featured
            </Badge>
          )}
        </div>
        <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="flex gap-2">
            <Button size="sm" variant="secondary" className="h-8 w-8 p-0">
              <Bookmark className="h-4 w-4" />
            </Button>
            <Button size="sm" variant="secondary" className="h-8 w-8 p-0">
              <Share2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
      
      <CardHeader className="pb-3 flex-grow">
        <h3 className="font-bold text-lg line-clamp-3 group-hover:text-primary transition-colors leading-tight">
          {article.title}
        </h3>
        <p className="text-muted-foreground text-sm line-clamp-4 leading-relaxed">
          {article.excerpt}
        </p>
      </CardHeader>
      
      <CardContent className="pt-0 flex-shrink-0">
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <span className="font-medium truncate flex-1 mr-2">By {article.author}</span>
          <div className="flex items-center gap-4 flex-shrink-0">
            <div className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              <span>{article.time}</span>
            </div>
            <div className="flex items-center gap-1">
              <Eye className="h-4 w-4" />
              <span>{article.views}</span>
            </div>
          </div>
        </div>
      </CardContent>
      
      <CardFooter className="pt-0 flex-shrink-0">
        <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
          Read More
        </Button>
      </CardFooter>
    </Card>
  );
}