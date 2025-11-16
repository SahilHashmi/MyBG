import React, { useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { BlogHeader } from '@/components/BlogHeader';
import { BlogFooter } from '@/components/BlogFooter';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { blogPosts } from '@/data/blogData';
import { 
  Clock, 
  Calendar, 
  ArrowLeft, 
  Share2, 
  Bookmark,
  Twitter,
  Linkedin,
  Facebook,
  Link2,
  ChevronRight
} from 'lucide-react';
import { toast } from 'sonner';

const BlogDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const post = blogPosts.find(p => p.id === parseInt(id));
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);
  
  if (!post) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <BlogHeader />
        <main className="flex-1 container mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">Article Not Found</h1>
            <p className="text-muted-foreground mb-8">The article you're looking for doesn't exist.</p>
            <Button onClick={() => navigate('/')} className="bg-accent hover:bg-accent/90">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Blog
            </Button>
          </div>
        </main>
        <BlogFooter />
      </div>
    );
  }
  
  const relatedPosts = blogPosts
    .filter(p => p.id !== post.id && (p.category === post.category || p.tags.some(tag => post.tags.includes(tag))))
    .slice(0, 3);
  
  const handleShare = (platform) => {
    toast.success(`Shared on ${platform}!`);
  };
  
  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    toast.success('Link copied to clipboard!');
  };
  
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <BlogHeader />
      
      {/* Breadcrumb */}
      <div className="border-b border-border bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link to="/" className="hover:text-accent transition-colors">Home</Link>
            <ChevronRight className="h-4 w-4" />
            <Link to="/" className="hover:text-accent transition-colors">Blog</Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-foreground font-medium truncate max-w-[200px] sm:max-w-none">{post.category}</span>
          </div>
        </div>
      </div>
      
      <main className="flex-1">
        {/* Hero Section */}
        <article className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
          <div className="max-w-4xl mx-auto">
            <Button
              variant="ghost"
              onClick={() => navigate('/')}
              className="mb-6 text-muted-foreground hover:text-accent -ml-2"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Blog
            </Button>
            
            <Badge className="bg-accent text-accent-foreground font-medium mb-4">
              {post.category}
            </Badge>
            
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-tight mb-6">
              {post.title}
            </h1>
            
            {/* Author & Meta Info */}
            <div className="flex flex-wrap items-center gap-4 mb-8">
              <div className="flex items-center gap-3">
                <Avatar className="h-12 w-12">
                  <AvatarImage src={post.author.avatar} alt={post.author.name} />
                  <AvatarFallback className="bg-accent text-accent-foreground">
                    {post.author.name.substring(0, 2)}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold text-foreground">{post.author.name}</p>
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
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
              </div>
              
              <div className="ml-auto flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleShare('Twitter')}
                  className="hover:bg-accent/10 hover:text-accent hover:border-accent"
                >
                  <Twitter className="h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleShare('LinkedIn')}
                  className="hover:bg-accent/10 hover:text-accent hover:border-accent"
                >
                  <Linkedin className="h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleShare('Facebook')}
                  className="hover:bg-accent/10 hover:text-accent hover:border-accent"
                >
                  <Facebook className="h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleCopyLink}
                  className="hover:bg-accent/10 hover:text-accent hover:border-accent"
                >
                  <Link2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
            
            {/* Featured Image */}
            <div className="relative rounded-xl overflow-hidden mb-12 shadow-[var(--shadow-elegant)]">
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-auto aspect-[21/9] object-cover"
              />
            </div>
            
            {/* Article Content */}
            <div className="prose prose-lg max-w-none">
              <div className="text-xl text-muted-foreground leading-relaxed mb-8 font-medium">
                {post.excerpt}
              </div>
              
              <Separator className="my-8" />
              
              <div className="space-y-6 text-foreground leading-relaxed">
                <h2 className="text-2xl font-bold text-foreground mt-12 mb-4">Understanding the Landscape</h2>
                <p className="text-base leading-relaxed">
                  In today's rapidly evolving digital landscape, cybersecurity has become more critical than ever. Organizations face an unprecedented number of threats from sophisticated actors who continuously adapt their tactics to bypass traditional security measures. This dynamic environment requires a proactive and comprehensive approach to threat detection and response.
                </p>
                <p className="text-base leading-relaxed">
                  The challenge lies not just in identifying threats, but in understanding their context, impact, and potential for future exploitation. Security teams must balance the need for comprehensive monitoring with the practical limitations of time, resources, and expertise. This is where modern threat intelligence and digital risk monitoring solutions become invaluable.
                </p>
                
                <h2 className="text-2xl font-bold text-foreground mt-12 mb-4">Key Challenges Organizations Face</h2>
                <p className="text-base leading-relaxed">
                  Organizations today struggle with several critical challenges in their security operations. The sheer volume of potential threats makes it difficult to prioritize effectively, leading to alert fatigue and missed critical indicators. Additionally, the skill gap in cybersecurity means many teams lack the expertise needed to interpret complex threat intelligence and take appropriate action.
                </p>
                
                <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg my-8">
                  <p className="text-base font-semibold text-foreground mb-2">Key Insight</p>
                  <p className="text-base text-muted-foreground">
                    External threat actors are responsible for over 62% of data breaches globally, with that number rising to 71% in EMEA regions. Yet most organizations focus exclusively on internal network monitoring, leaving significant blind spots in their security posture.
                  </p>
                </div>
                
                <h2 className="text-2xl font-bold text-foreground mt-12 mb-4">Best Practices and Recommendations</h2>
                <p className="text-base leading-relaxed">
                  Implementing effective security measures requires a multi-layered approach that combines technology, processes, and people. Organizations should prioritize visibility across all potential attack surfaces, including dark web forums, social media, code repositories, and third-party vendors.
                </p>
                
                <ul className="list-disc pl-6 space-y-3 my-6">
                  <li className="text-base leading-relaxed">
                    <strong className="text-foreground">Continuous Monitoring:</strong> Implement 24/7 monitoring of both internal networks and external threat landscapes to identify potential risks before they materialize into actual breaches.
                  </li>
                  <li className="text-base leading-relaxed">
                    <strong className="text-foreground">Threat Intelligence Integration:</strong> Leverage multiple sources of threat intelligence to gain comprehensive visibility into emerging threats and adversary tactics.
                  </li>
                  <li className="text-base leading-relaxed">
                    <strong className="text-foreground">Automated Response:</strong> Deploy automated response capabilities to quickly contain and mitigate threats, reducing the window of exposure and potential damage.
                  </li>
                  <li className="text-base leading-relaxed">
                    <strong className="text-foreground">Regular Assessment:</strong> Conduct periodic security assessments to identify gaps in your defenses and ensure your security posture evolves with the threat landscape.
                  </li>
                </ul>
                
                <h2 className="text-2xl font-bold text-foreground mt-12 mb-4">The Path Forward</h2>
                <p className="text-base leading-relaxed">
                  As cyber threats continue to evolve in sophistication and scale, organizations must adapt their security strategies accordingly. This means moving beyond reactive approaches to embrace proactive threat hunting, continuous risk assessment, and comprehensive digital risk management.
                </p>
                <p className="text-base leading-relaxed">
                  The future of cybersecurity lies in leveraging advanced technologies like artificial intelligence and machine learning to process vast amounts of threat data, identify patterns, and predict potential attacks before they occur. However, technology alone is not enough – it must be combined with skilled security professionals, clear processes, and a culture of security awareness throughout the organization.
                </p>
                
                <div className="bg-muted/50 border border-border p-6 rounded-lg my-8">
                  <h3 className="text-lg font-semibold text-foreground mb-3">Conclusion</h3>
                  <p className="text-base text-muted-foreground leading-relaxed">
                    By implementing comprehensive threat intelligence and digital risk monitoring solutions, organizations can significantly improve their security posture and reduce the likelihood of successful attacks. The key is to maintain vigilance, continuously adapt to new threats, and invest in both technology and people to build a resilient security program.
                  </p>
                </div>
              </div>
              
              {/* Tags */}
              <Separator className="my-10" />
              <div className="flex flex-wrap gap-2 mb-8">
                <span className="text-sm font-semibold text-foreground mr-2">Tags:</span>
                {post.tags.map((tag, index) => (
                  <Badge
                    key={index}
                    variant="secondary"
                    className="text-sm font-normal bg-secondary hover:bg-accent/10 hover:text-accent cursor-pointer transition-colors"
                  >
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </article>
        
        {/* Related Articles */}
        {relatedPosts.length > 0 && (
          <section className="bg-muted/30 border-t border-border py-12 lg:py-16">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-6xl mx-auto">
                <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-8">Related Articles</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {relatedPosts.map((relatedPost) => (
                    <Card
                      key={relatedPost.id}
                      className="overflow-hidden transition-card hover:shadow-[var(--shadow-card-hover)] cursor-pointer group"
                      onClick={() => navigate(`/blog/${relatedPost.id}`)}
                    >
                      <div className="relative overflow-hidden aspect-video">
                        <img
                          src={relatedPost.image}
                          alt={relatedPost.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <Badge className="absolute top-3 left-3 bg-accent text-accent-foreground text-xs">
                          {relatedPost.category}
                        </Badge>
                      </div>
                      <CardContent className="p-4">
                        <h3 className="font-semibold text-foreground group-hover:text-accent transition-colors line-clamp-2 mb-2">
                          {relatedPost.title}
                        </h3>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <Clock className="h-3 w-3" />
                          <span>{relatedPost.readTime}</span>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}
      </main>
      
      <BlogFooter />
    </div>
  );
};

export default BlogDetailPage;
