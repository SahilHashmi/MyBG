import React from 'react';
import { Badge } from '@/components/ui/badge';

export const BlogHero = () => {
  return (
    <section className="relative bg-gradient-hero text-primary-foreground overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDEzNGg3MnYyOEgzNnptMC0zMGg3MnYyOEgzNnptMC0zMGg3MnYyOEgzNnoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-10"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 relative">
        <div className="max-w-3xl">
          <Badge className="mb-6 bg-accent text-accent-foreground font-medium px-4 py-1.5">
            Latest Insights
          </Badge>
          
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            The Breachsense Blog
          </h1>
          
          <p className="text-lg sm:text-xl text-primary-foreground/90 leading-relaxed max-w-2xl">
            Discover the best techniques for data breach monitoring. Learn what tools to use to detect and respond to data breaches with expert insights from security professionals.
          </p>
          
          <div className="flex flex-wrap gap-4 mt-10">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-accent animate-pulse"></div>
              <span className="text-sm font-medium">Weekly Updates</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-accent animate-pulse"></div>
              <span className="text-sm font-medium">Expert Analysis</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-accent animate-pulse"></div>
              <span className="text-sm font-medium">Industry Trends</span>
            </div>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent opacity-50"></div>
    </section>
  );
};
