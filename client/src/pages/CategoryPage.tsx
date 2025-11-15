import { useQuery } from "@tanstack/react-query";
import { useRoute } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ArticleCard from "@/components/ArticleCard";
import { Skeleton } from "@/components/ui/skeleton";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search } from "lucide-react";
import { useState } from "react";
import type { ArticleWithCategory, Category } from "@shared/schema";

export default function CategoryPage() {
  const [, params] = useRoute("/category/:id");
  const categoryId = params?.id;
  const [searchQuery, setSearchQuery] = useState("");

  const { data: category, isLoading: categoryLoading } = useQuery<Category>({
    queryKey: [`/api/categories/${categoryId}`],
    enabled: !!categoryId,
  });

  const { data: articles, isLoading: articlesLoading } = useQuery<ArticleWithCategory[]>({
    queryKey: [`/api/categories/${categoryId}/articles`],
    enabled: !!categoryId,
  });

  const filteredArticles = articles?.filter(article =>
    article.contradictionTheme.includes(searchQuery) ||
    article.titleAr.includes(searchQuery) ||
    article.excerptAr.includes(searchQuery)
  );

  const narrativeStyleMap: Record<string, string> = {
    'introspective': 'تأملي داخلي',
    'reflective': 'فلسفي عميق',
    'social_behavioral': 'اجتماعي ساخر',
    'dark_motivational': 'تحفيزي مظلم',
    'poetic_existential': 'وجودي حالم',
    'emotional_psychological': 'عاطفي غامض'
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground" dir="rtl">
      <Header />

      {/* Category Header */}
      {categoryLoading ? (
        <div className="w-full bg-gradient-to-b from-secondary to-background py-20">
          <div className="container mx-auto px-4">
            <Skeleton className="h-12 w-64 mb-4 mx-auto" />
            <Skeleton className="h-6 w-96 mx-auto" />
          </div>
        </div>
      ) : category ? (
        <div className="w-full bg-gradient-to-b from-secondary to-background py-20 border-b border-border">
          <div className="container mx-auto px-4 text-center">
            <Badge className="mb-4 bg-accent text-accent-foreground text-sm px-4 py-1">
              {narrativeStyleMap[category.narrativeStyle] || category.narrativeStyle}
            </Badge>
            <h1 className="text-5xl font-bold text-foreground mb-4 leading-tight" data-testid="text-category-title">
              {category.nameAr}
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-6 leading-relaxed">
              {category.descriptionAr}
            </p>
            <p className="text-sm text-muted-foreground italic max-w-2xl mx-auto leading-relaxed">
              الأسلوب: {category.styleDescriptionAr}
            </p>
          </div>
        </div>
      ) : null}

      {/* Search Bar */}
      <div className="container mx-auto px-4 py-8">
        <div className="relative max-w-2xl mx-auto">
          <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            type="search"
            placeholder="ابحث في التناقضات..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pr-10 text-right border-primary/30 focus:border-primary"
            dir="rtl"
            data-testid="input-category-search"
          />
        </div>
      </div>

      {/* Articles Grid */}
      <section className="container mx-auto px-4 py-8 flex-1">
        {articlesLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <Skeleton key={i} className="h-96 w-full" />
            ))}
          </div>
        ) : filteredArticles && filteredArticles.length > 0 ? (
          <>
            <p className="text-sm text-muted-foreground mb-6 text-right">
              {filteredArticles.length} مقال
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredArticles.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          </>
        ) : (
          <div className="text-center py-20">
            <p className="text-xl text-muted-foreground">لم يتم العثور على مقالات</p>
          </div>
        )}
      </section>

      <Footer />
    </div>
  );
}
