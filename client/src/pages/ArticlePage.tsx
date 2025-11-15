import { useQuery } from "@tanstack/react-query";
import { useRoute, Link } from "wouter";
import { useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Clock, Calendar, ArrowRight, Share2, BookOpen, Hash, Eye, Sparkles } from "lucide-react";
import type { ArticleWithCategory } from "@shared/schema";

export default function ArticlePage() {
  const [, params] = useRoute("/article/:id");
  const articleId = params?.id;

  const { data: article, isLoading } = useQuery<ArticleWithCategory>({
    queryKey: [`/api/articles/${articleId}`],
    enabled: !!articleId,
  });

  // Update SEO metadata when article loads
  useEffect(() => {
    if (article) {
      document.title = `${article.contradictionTheme} - Codexx Magazine`;
      
      // Meta description
      const metaDescription = document.querySelector('meta[name="description"]');
      if (metaDescription) {
        metaDescription.setAttribute('content', article.metaDescription || article.excerptAr);
      } else {
        const meta = document.createElement('meta');
        meta.name = 'description';
        meta.content = article.metaDescription || article.excerptAr;
        document.head.appendChild(meta);
      }

      // Meta keywords
      const metaKeywords = document.querySelector('meta[name="keywords"]');
      const keywordsContent = article.metaKeywords?.join(', ') || article.keywords.join(', ');
      if (metaKeywords) {
        metaKeywords.setAttribute('content', keywordsContent);
      } else {
        const meta = document.createElement('meta');
        meta.name = 'keywords';
        meta.content = keywordsContent;
        document.head.appendChild(meta);
      }

      // Structured data for article
      const structuredData = {
        "@context": "https://schema.org",
        "@type": "Article",
        "headline": article.contradictionTheme,
        "description": article.excerptAr,
        "author": {
          "@type": "Organization",
          "name": "Codexx Magazine"
        },
        "publisher": {
          "@type": "Organization",
          "name": "Codexx Magazine"
        },
        "datePublished": article.publishedAt,
        "image": article.coverImage,
        "articleSection": article.category.nameAr,
        "keywords": article.keywords.join(', '),
        "wordCount": article.contentAr.split(' ').length,
        "timeRequired": `PT${article.readingTimeMinutes}M`
      };

      let script = document.querySelector('script[type="application/ld+json"]');
      if (!script) {
        script = document.createElement('script');
        script.type = 'application/ld+json';
        document.head.appendChild(script);
      }
      script.textContent = JSON.stringify(structuredData);
    }
  }, [article]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col bg-background text-foreground" dir="rtl">
        <Header />
        <div className="container mx-auto px-4 py-12 max-w-4xl">
          <Skeleton className="h-96 w-full mb-8" />
          <Skeleton className="h-12 w-3/4 mb-4" />
          <Skeleton className="h-6 w-full mb-2" />
          <Skeleton className="h-6 w-full mb-2" />
          <Skeleton className="h-6 w-2/3" />
        </div>
        <Footer />
      </div>
    );
  }

  if (!article) {
    return (
      <div className="min-h-screen flex flex-col bg-background text-foreground" dir="rtl">
        <Header />
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="text-3xl font-bold mb-4">المقال غير موجود</h1>
          <Link href="/">
            <Button>العودة إلى الرئيسية</Button>
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const publishDate = new Date(article.publishedAt).toLocaleDateString('ar-EG', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground" dir="rtl">
      <Header />

      {/* Hero Cover Image */}
      {article.coverImage && (
        <div className="relative w-full h-[60vh] overflow-hidden">
          <img
            src={article.coverImage}
            alt={article.contradictionTheme}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
          
          {/* Title Overlay */}
          <div className="absolute bottom-0 left-0 right-0 p-8 backdrop-blur-lg bg-black/30">
            <div className="container mx-auto max-w-4xl">
              <Badge className="mb-3 bg-primary text-primary-foreground">
                {article.category.nameAr}
              </Badge>
              <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight" data-testid="text-article-title">
                {article.contradictionTheme}
              </h1>
            </div>
          </div>
        </div>
      )}

      {/* Article Content */}
      <article className="container mx-auto px-4 py-12 max-w-3xl flex-1">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
          <Link href="/">
            <a className="hover:text-primary transition-colors">الرئيسية</a>
          </Link>
          <ArrowRight className="h-4 w-4 rotate-180" />
          <Link href={`/category/${article.category.id}`}>
            <a className="hover:text-primary transition-colors">{article.category.nameAr}</a>
          </Link>
          <ArrowRight className="h-4 w-4 rotate-180" />
          <span className="text-foreground">{article.contradictionTheme}</span>
        </div>

        {/* Title (if no cover image) */}
        {!article.coverImage && (
          <div className="mb-8">
            <Badge className="mb-4 bg-primary text-primary-foreground text-sm px-4 py-1.5 inline-flex items-center gap-2">
              <Sparkles className="h-3.5 w-3.5" />
              {article.category.nameAr}
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground leading-tight mb-4 font-sans" data-testid="text-article-title">
              {article.contradictionTheme}
            </h1>
          </div>
        )}

        {/* Gold Accent Line with decorative elements */}
        <div className="flex items-center gap-3 mb-8">
          <div className="w-2 h-2 bg-primary rounded-full" />
          <div className="flex-1 h-0.5 bg-gradient-to-l from-primary to-transparent" />
          <div className="w-2 h-2 bg-primary rounded-full" />
        </div>

        {/* Metadata Bar - محسّن */}
        <div className="flex flex-wrap items-center gap-6 pb-6 mb-10 border-b-2 border-border/50">
          <div className="flex items-center gap-2.5 bg-card/50 px-4 py-2.5 rounded-lg border border-border/30">
            <Calendar className="h-4.5 w-4.5 text-primary" />
            <span className="text-sm font-medium text-foreground">{publishDate}</span>
          </div>
          <div className="flex items-center gap-2.5 bg-card/50 px-4 py-2.5 rounded-lg border border-border/30">
            <BookOpen className="h-4.5 w-4.5 text-primary" />
            <span className="text-sm font-medium text-foreground">{article.readingTimeMinutes} دقائق</span>
          </div>
          <div className="flex items-center gap-2.5 bg-card/50 px-4 py-2.5 rounded-lg border border-border/30">
            <Eye className="h-4.5 w-4.5 text-primary" />
            <span className="text-sm font-medium text-foreground">{article.viewCount || 0} مشاهدة</span>
          </div>
          {article.seriesNumber && (
            <Badge variant="outline" className="border-primary/40 text-primary px-4 py-2 text-sm font-medium">
              <Hash className="h-3.5 w-3.5 ml-1" />
              الجزء {article.seriesNumber}
            </Badge>
          )}
          <Button
            variant="ghost"
            size="sm"
            className="mr-auto hover:bg-primary/10 hover:text-primary transition-colors"
            data-testid="button-share"
          >
            <Share2 className="h-4 w-4 ml-2" />
            مشاركة
          </Button>
        </div>

        {/* Subtitle - محسّن */}
        {article.subtitleAr && (
          <div className="mb-10 pr-6 border-r-4 border-primary/60">
            <h2 className="text-2xl md:text-3xl font-semibold text-foreground leading-relaxed text-right font-sans">
              {article.subtitleAr}
            </h2>
          </div>
        )}

        {/* Article Content - محسّن بخط موحد */}
        <div className="prose prose-lg max-w-none text-right font-sans prose-invert" dir="rtl" data-testid="text-article-content">
          <div className="space-y-8">
            {article.contentAr.split('\n\n').map((block, index) => {
              // Handle H1
              if (block.startsWith('# ')) {
                return (
                  <div key={index} className="flex items-center gap-4 mb-10 mt-12">
                    <div className="w-1.5 h-12 bg-gradient-to-b from-primary to-primary/40 rounded-full" />
                    <h1 className="text-4xl md:text-5xl font-bold text-foreground font-sans flex-1">
                      {block.replace('# ', '')}
                    </h1>
                  </div>
                );
              }
              // Handle H2
              if (block.startsWith('## ')) {
                return (
                  <div key={index} className="flex items-start gap-4 mb-8 mt-10">
                    <Sparkles className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                    <h2 className="text-3xl md:text-4xl font-bold text-foreground font-sans flex-1">
                      {block.replace('## ', '')}
                    </h2>
                  </div>
                );
              }
              // Handle H3
              if (block.startsWith('### ')) {
                return (
                  <div key={index} className="flex items-center gap-3 mb-6 mt-8">
                    <div className="w-2 h-2 bg-primary rounded-full" />
                    <h3 className="text-2xl md:text-3xl font-semibold text-foreground font-sans">
                      {block.replace('### ', '')}
                    </h3>
                  </div>
                );
              }
              // Handle blockquote
              if (block.startsWith('> ')) {
                return (
                  <div key={index} className="relative my-10 pr-8 py-6 bg-card/30 rounded-lg border-r-4 border-primary">
                    <div className="absolute top-4 right-4 text-primary/20 text-6xl font-serif leading-none">"</div>
                    <blockquote className="relative text-xl md:text-2xl leading-relaxed text-foreground/90 font-medium italic">
                      {block.replace('> ', '')}
                    </blockquote>
                  </div>
                );
              }
              // Handle regular paragraph with bold support
              const renderWithBold = (text: string) => {
                const parts = text.split(/(\*\*.*?\*\*)/g);
                return parts.map((part, i) => {
                  if (part.startsWith('**') && part.endsWith('**')) {
                    return <strong key={i} className="text-primary font-bold bg-primary/5 px-1 rounded">{part.slice(2, -2)}</strong>;
                  }
                  return part;
                });
              };
              
              return (
                <p key={index} className="text-lg md:text-xl leading-loose mb-6 text-foreground/95 font-sans">
                  {renderWithBold(block)}
                </p>
              );
            })}
          </div>
        </div>

        {/* Keywords - محسّن */}
        {article.keywords && article.keywords.length > 0 && (
          <div className="mt-16 pt-8 border-t-2 border-border/50">
            <div className="flex items-center gap-2 mb-4">
              <Hash className="h-5 w-5 text-primary" />
              <p className="text-base font-semibold text-foreground">الكلمات المفتاحية</p>
            </div>
            <div className="flex flex-wrap gap-3">
              {article.keywords.map((keyword, index) => (
                <Badge 
                  key={index} 
                  variant="secondary" 
                  className="text-sm px-4 py-2 bg-card/50 hover:bg-primary/10 hover:text-primary transition-colors cursor-pointer border border-border/30"
                >
                  {keyword}
                </Badge>
              ))}
            </div>
          </div>
        )}

        {/* Back to Category - محسّن */}
        <div className="mt-16 text-center">
          <Link href={`/category/${article.category.id}`}>
            <Button 
              variant="outline" 
              size="lg" 
              className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 px-8 py-6 text-lg font-semibold group" 
              data-testid="button-back-category"
            >
              <ArrowRight className="h-5 w-5 mr-3 group-hover:translate-x-1 transition-transform" />
              العودة إلى {article.category.nameAr}
            </Button>
          </Link>
        </div>
      </article>

      <Footer />
    </div>
  );
}
