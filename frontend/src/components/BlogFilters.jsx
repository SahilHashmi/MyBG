import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Filter, X } from 'lucide-react';
import { categories } from '@/data/blogData';

export const BlogFilters = ({ selectedCategory, onCategoryChange, totalPosts }) => {
  const [showAllCategories, setShowAllCategories] = useState(false);
  
  const visibleCategories = showAllCategories ? categories : categories.slice(0, 6);
  
  return (
    <div className="border-b border-border bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-2">
            <Filter className="h-5 w-5 text-muted-foreground" />
            <h2 className="text-lg font-semibold text-foreground">
              Filter by Category
            </h2>
            <Badge variant="secondary" className="ml-2">
              {totalPosts} {totalPosts === 1 ? 'Article' : 'Articles'}
            </Badge>
          </div>
          
          {selectedCategory !== 'All' && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onCategoryChange('All')}
              className="text-muted-foreground hover:text-foreground"
            >
              <X className="h-4 w-4 mr-1" />
              Clear Filter
            </Button>
          )}
        </div>
        
        <div className="flex flex-wrap gap-2">
          {visibleCategories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? 'default' : 'outline'}
              size="sm"
              onClick={() => onCategoryChange(category)}
              className={
                selectedCategory === category
                  ? 'bg-accent hover:bg-accent/90 text-accent-foreground font-medium'
                  : 'bg-background hover:bg-accent/10 hover:text-accent hover:border-accent transition-colors'
              }
            >
              {category}
            </Button>
          ))}
          
          {categories.length > 6 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowAllCategories(!showAllCategories)}
              className="text-accent hover:text-accent hover:bg-accent/10"
            >
              {showAllCategories ? 'Show Less' : `+${categories.length - 6} More`}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};
