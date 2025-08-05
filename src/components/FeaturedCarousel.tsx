"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Clock, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";

const featuredArticles = [
  {
    id: 1,
    title: "Breaking: Major Technology Breakthrough in Quantum Computing",
    excerpt: "Scientists achieve unprecedented quantum computing milestone, promising to revolutionize data processing and encryption.",
    category: "Tech",
    image: "/api/placeholder/800/400",
    author: "Sarah Johnson",
    time: "2 hours ago",
    views: "15.2K",
    featured: true,
  },
  {
    id: 2,
    title: "Global Markets React to New Economic Policies",
    excerpt: "Stock markets worldwide show mixed reactions as central banks announce new monetary policies.",
    category: "Stocks",
    image: "/api/placeholder/800/400",
    author: "Michael Chen",
    time: "4 hours ago",
    views: "12.8K",
    featured: true,
  },
  {
    id: 3,
    title: "International Climate Summit Reaches Historic Agreement",
    excerpt: "World leaders commit to ambitious new targets for carbon emissions reduction by 2030.",
    category: "World",
    image: "/api/placeholder/800/400",
    author: "Emma Rodriguez",
    time: "6 hours ago",
    views: "18.5K",
    featured: true,
  },
  {
    id: 4,
    title: "Championship Finals Break Viewership Records",
    excerpt: "Last night's championship game draws largest audience in sports television history.",
    category: "Sports",
    image: "/api/placeholder/800/400",
    author: "David Thompson",
    time: "8 hours ago",
    views: "22.1K",
    featured: true,
  },
];

export default function FeaturedCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  const nextSlide = () => {
    setIsLoading(true);
    setCurrentIndex((prev) => (prev + 1) % featuredArticles.length);
  };

  const prevSlide = () => {
    setIsLoading(true);
    setCurrentIndex((prev) => (prev - 1 + featuredArticles.length) % featuredArticles.length);
  };

  const goToSlide = (index: number) => {
    setIsLoading(true);
    setCurrentIndex(index);
  };

  return (
    <div className="relative w-full h-[500px] overflow-hidden rounded-lg">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -100 }}
          transition={{ duration: 0.5 }}
          className="relative w-full h-full"
        >
          <div className="relative w-full h-full">
            {isLoading && (
              <div className="absolute inset-0 bg-gray-200 animate-pulse" />
            )}
            <Image
              src={featuredArticles[currentIndex].image}
              alt={featuredArticles[currentIndex].title}
              fill
              className="object-cover"
              onLoad={() => setIsLoading(false)}
              loading={currentIndex === 0 ? "eager" : "lazy"}
              priority={currentIndex === 0}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
            
            <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
              <div className="container mx-auto">
                <Badge variant="secondary" className="mb-4">
                  {featuredArticles[currentIndex].category}
                </Badge>
                <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
                  {featuredArticles[currentIndex].title}
                </h1>
                <p className="text-lg md:text-xl mb-6 text-gray-200 max-w-3xl">
                  {featuredArticles[currentIndex].excerpt}
                </p>
                <div className="flex items-center space-x-6 text-sm text-gray-300">
                  <div className="flex items-center space-x-2">
                    <span>By {featuredArticles[currentIndex].author}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock className="h-4 w-4" />
                    <span>{featuredArticles[currentIndex].time}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Eye className="h-4 w-4" />
                    <span>{featuredArticles[currentIndex].views} views</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Buttons */}
      <Button
        variant="ghost"
        size="sm"
        className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white border-none rounded-full p-2"
        onClick={prevSlide}
      >
        <ChevronLeft className="h-6 w-6" />
      </Button>
      <Button
        variant="ghost"
        size="sm"
        className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white border-none rounded-full p-2"
        onClick={nextSlide}
      >
        <ChevronRight className="h-6 w-6" />
      </Button>

      {/* Indicators */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {featuredArticles.map((_, index) => (
          <button
            key={index}
            className={`w-3 h-3 rounded-full transition-colors ${
              index === currentIndex ? "bg-white" : "bg-white/50"
            }`}
            onClick={() => goToSlide(index)}
          />
        ))}
      </div>

      {/* Auto-play */}
      <div className="absolute top-4 right-4">
        <Badge variant="destructive" className="animate-pulse">
          LIVE
        </Badge>
      </div>
    </div>
  );
}