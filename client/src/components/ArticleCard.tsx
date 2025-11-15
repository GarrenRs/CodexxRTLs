import { Link } from "wouter";
import { Clock, Calendar } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { ArticleWithCategory } from "@shared/schema";

interface ArticleCardProps {
  article: ArticleWithCategory;
}

export default function ArticleCard({ article }: ArticleCardProps) {
  const publishDate = new Date(article.publishedAt).toLocaleDateString('ar-EG', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <Link href={`/article/${article.id}`}>
      <div data-testid={`card-article-${article.id}`} className="cursor-pointer">
        <Card className="group overflow-hidden border-l-4 border-l-transparent hover:border-l-primary transition-all duration-300 hover-elevate h-full">
          <CardContent className="p-0">
            {/* Cover Image */}
            {article.coverImage && (
              <div className="relative h-48 overflow-hidden">
                <img
                  src={article.coverImage}
                  alt={article.titleAr}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                
                {/* Category Badge */}
                <div className="absolute top-4 right-4">
                  <Badge className="bg-primary text-primary-foreground font-medium">
                    {article.category.nameAr}
                  </Badge>
                </div>
              </div>
            )}

            {/* Content */}
            <div className="p-6">
              {/* Contradiction Theme Title */}
              <h3 className="text-2xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors text-right leading-relaxed">
                {article.contradictionTheme}
              </h3>

              {/* Subtitle */}
              {article.subtitleAr && (
                <p className="text-sm text-muted-foreground mb-3 text-right">
                  {article.subtitleAr}
                </p>
              )}

              {/* Excerpt */}
              <p className="text-sm text-muted-foreground mb-4 line-clamp-3 text-right leading-relaxed">
                {article.excerptAr}
              </p>

              {/* Metadata */}
              <div className="flex flex-col gap-3 pt-4 border-t border-border">
                <div className="flex items-center justify-between gap-3 text-xs text-muted-foreground">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1">
                      <Clock className="h-3 w-3 text-accent" />
                      <span>{article.readingTimeMinutes} دقائق</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="h-3 w-3 text-accent" />
                      <span>{publishDate}</span>
                    </div>
                  </div>

                  {/* Narrative Style Badge */}
                  <Badge variant="outline" className="text-xs border-accent/30 text-accent">
                    {article.category.narrativeStyle === 'introspective' && 'تأملي'}
                    {article.category.narrativeStyle === 'reflective' && 'فلسفي'}
                    {article.category.narrativeStyle === 'social_behavioral' && 'اجتماعي'}
                    {article.category.narrativeStyle === 'dark_motivational' && 'تحفيزي'}
                    {article.category.narrativeStyle === 'poetic_existential' && 'وجودي'}
                    {article.category.narrativeStyle === 'emotional_psychological' && 'عاطفي'}
                  </Badge>
                </div>
                
                {/* Emotional Tone & Complexity */}
                <div className="flex items-center gap-2 flex-wrap">
                  <Badge variant="secondary" className="text-xs bg-primary/10 text-primary border-primary/20">
                    {article.emotionalTone === 'melancholic' && '🌙 كئيب'}
                    {article.emotionalTone === 'hopeful' && '✨ متفائل'}
                    {article.emotionalTone === 'intense' && '🔥 حاد'}
                    {article.emotionalTone === 'calm' && '🕊️ هادئ'}
                    {article.emotionalTone === 'balanced' && '⚖️ متوازن'}
                  </Badge>
                  <Badge variant="secondary" className="text-xs bg-secondary/50 text-muted-foreground">
                    {article.narrativeComplexity === 'simple' && '● بسيط'}
                    {article.narrativeComplexity === 'medium' && '●● متوسط'}
                    {article.narrativeComplexity === 'complex' && '●●● معقد'}
                  </Badge>
                  {article.seriesNumber && (
                    <Badge variant="outline" className="text-xs border-accent/30 text-accent">
                      السلسلة {article.seriesNumber}
                    </Badge>
                  )}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </Link>
  );
}
