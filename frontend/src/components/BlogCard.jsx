import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Clock, Calendar } from 'lucide-react';

export const BlogCard = ({ post }) => {
  const navigate = useNavigate();
  
  const handleClick = () => {
    navigate(`/blog/${post.id}`);
  };
  
  return (
    <Card 
      className="overflow-hidden transition-card hover:shadow-[var(--shadow-card-hover)] border-border bg-card group h-full flex flex-col cursor-pointer"
      onClick={handleClick}
    >
      <div className="relative overflow-hidden aspect-[16/10]">
        <img
          src={post.image}
          alt={post.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-4 left-4">
          <Badge className="bg-accent text-accent-foreground font-medium shadow-md">
            {post.category}
          </Badge>
        </div>
      </div>
      
      <CardHeader className="space-y-3 pb-3">
        <h3 className="text-xl font-semibold leading-tight text-foreground group-hover:text-accent transition-colors duration-300 line-clamp-2">
          {post.title}
        </h3>
      </CardHeader>
      
      <CardContent className="flex-1 pb-4">
        <p className="text-muted-foreground leading-relaxed line-clamp-3">
          {post.excerpt}
        </p>
        
        <div className="flex flex-wrap gap-2 mt-4">
          {post.tags.slice(0, 3).map((tag, index) => (
            <Badge
              key={index}
              variant="secondary"
              className="text-xs font-normal bg-secondary text-secondary-foreground hover:bg-accent/10 hover:text-accent transition-colors"
            >
              {tag}
            </Badge>
          ))}
          {post.tags.length > 3 && (
            <Badge variant="secondary" className="text-xs font-normal">
              +{post.tags.length - 3}
            </Badge>
          )}
        </div>
      </CardContent>
      
      <CardFooter className="pt-4 border-t border-border mt-auto">
        <div className="flex items-center justify-between w-full">
          <div className="flex items-center gap-3">
            <Avatar className="h-8 w-8">
              <AvatarImage src={post.author.avatar} alt={post.author.name} />
              <AvatarFallback className="bg-accent text-accent-foreground text-xs">
                {post.author.name.substring(0, 2)}
              </AvatarFallback>
            </Avatar>
            <span className="text-sm font-medium text-foreground">
              {post.author.name}
            </span>
          </div>
          
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <div className="flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5" />
              <span>{post.date}</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              <span>{post.readTime}</span>
            </div>
          </div>
        </div>
      </CardFooter>
    </Card>
  );
};
