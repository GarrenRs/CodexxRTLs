import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ArticleCard from "@/components/ArticleCard";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Search, X } from "lucide-react";
import type { ArticleWithCategory, Category } from "@shared/schema";

export default function SearchPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedTone, setSelectedTone] = useState<string | null>(null);
  const [selectedComplexity, setSelectedComplexity] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<'date' | 'views' | 'reading_time'>('date');

  const { data: articles, isLoading: articlesLoading } = useQuery<ArticleWithCategory[]>({
    queryKey: ['/api/articles', { 
      categoryId: selectedCategory || undefined,
      emotionalTone: selectedTone || undefined,
      narrativeComplexity: selectedComplexity || undefined,
      sortBy 
    }],
  });

  const { data: categories } = useQuery<Category[]>({
    queryKey: ['/api/categories'],
  });

  const filteredArticles = articles?.filter(article => {
    const matchesSearch = searchQuery === "" || 
      article.contradictionTheme.includes(searchQuery) ||
      article.titleAr.includes(searchQuery) ||
      article.excerptAr.includes(searchQuery) ||
      article.keywords.some(kw => kw.includes(searchQuery));
    
    return matchesSearch;
  });

  const emotionalTones = [
    { value: 'melancholic', label: '🌙 كئيب' },
    { value: 'hopeful', label: '✨ متفائل' },
    { value: 'intense', label: '🔥 حاد' },
    { value: 'calm', label: '🕊️ هادئ' },
    { value: 'balanced', label: '⚖️ متوازن' },
  ];

  const complexityLevels = [
    { value: 'simple', label: '● بسيط' },
    { value: 'medium', label: '●● متوسط' },
    { value: 'complex', label: '●●● معقد' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground" dir="rtl">
      <Header />

      <div className="container mx-auto px-4 py-12 flex-1">
        {/* Search Header */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-6">البحث في المقالات</h1>
          
          {/* Search Input */}
          <div className="relative mb-8">
            <Search className="absolute right-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              type="search"
              placeholder="ابحث عن التناقضات، الأفكار، أو الكلمات المفتاحية..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pr-12 text-lg h-14 border-primary/30 focus:border-primary text-right"
              dir="rtl"
              data-testid="input-search-query"
            />
          </div>

          {/* Category Filters */}
          <div className="space-y-4">
            <div>
              <p className="text-sm text-muted-foreground mb-2">الفئات:</p>
              <div className="flex flex-wrap gap-2 justify-center">
                <Badge
                  className={`cursor-pointer transition-all ${!selectedCategory ? 'bg-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground hover-elevate'}`}
                  onClick={() => setSelectedCategory(null)}
                  data-testid="filter-all"
                >
                  الكل
                </Badge>
                {categories?.map((category) => (
                  <Badge
                    key={category.id}
                    className={`cursor-pointer transition-all ${selectedCategory === category.id ? 'bg-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground hover-elevate'}`}
                    onClick={() => setSelectedCategory(category.id)}
                    data-testid={`filter-category-${category.id}`}
                  >
                    {category.nameAr}
                    {selectedCategory === category.id && (
                      <X className="h-3 w-3 mr-1" />
                    )}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Emotional Tone Filters */}
            <div>
              <p className="text-sm text-muted-foreground mb-2">النبرة العاطفية:</p>
              <div className="flex flex-wrap gap-2 justify-center">
                <Badge
                  className={`cursor-pointer transition-all ${!selectedTone ? 'bg-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground hover-elevate'}`}
                  onClick={() => setSelectedTone(null)}
                >
                  الكل
                </Badge>
                {emotionalTones.map((tone) => (
                  <Badge
                    key={tone.value}
                    className={`cursor-pointer transition-all ${selectedTone === tone.value ? 'bg-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground hover-elevate'}`}
                    onClick={() => setSelectedTone(selectedTone === tone.value ? null : tone.value)}
                  >
                    {tone.label}
                    {selectedTone === tone.value && <X className="h-3 w-3 mr-1" />}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Complexity Filters */}
            <div>
              <p className="text-sm text-muted-foreground mb-2">التعقيد السردي:</p>
              <div className="flex flex-wrap gap-2 justify-center">
                <Badge
                  className={`cursor-pointer transition-all ${!selectedComplexity ? 'bg-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground hover-elevate'}`}
                  onClick={() => setSelectedComplexity(null)}
                >
                  الكل
                </Badge>
                {complexityLevels.map((level) => (
                  <Badge
                    key={level.value}
                    className={`cursor-pointer transition-all ${selectedComplexity === level.value ? 'bg-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground hover-elevate'}`}
                    onClick={() => setSelectedComplexity(selectedComplexity === level.value ? null : level.value)}
                  >
                    {level.label}
                    {selectedComplexity === level.value && <X className="h-3 w-3 mr-1" />}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Sort Options */}
            <div>
              <p className="text-sm text-muted-foreground mb-2">الترتيب:</p>
              <div className="flex flex-wrap gap-2 justify-center">
                <Badge
                  className={`cursor-pointer transition-all ${sortBy === 'date' ? 'bg-accent text-accent-foreground' : 'bg-secondary text-secondary-foreground hover-elevate'}`}
                  onClick={() => setSortBy('date')}
                >
                  الأحدث
                </Badge>
                <Badge
                  className={`cursor-pointer transition-all ${sortBy === 'views' ? 'bg-accent text-accent-foreground' : 'bg-secondary text-secondary-foreground hover-elevate'}`}
                  onClick={() => setSortBy('views')}
                >
                  الأكثر مشاهدة
                </Badge>
                <Badge
                  className={`cursor-pointer transition-all ${sortBy === 'reading_time' ? 'bg-accent text-accent-foreground' : 'bg-secondary text-secondary-foreground hover-elevate'}`}
                  onClick={() => setSortBy('reading_time')}
                >
                  الأقصر
                </Badge>
              </div>
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="max-w-6xl mx-auto">
          {articlesLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <Skeleton key={i} className="h-96 w-full" />
              ))}
            </div>
          ) : filteredArticles && filteredArticles.length > 0 ? (
            <>
              <p className="text-sm text-muted-foreground mb-6 text-right">
                {filteredArticles.length} نتيجة
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredArticles.map((article) => (
                  <ArticleCard key={article.id} article={article} />
                ))}
              </div>
            </>
          ) : (
            <div className="text-center py-20">
              <Search className="h-16 w-16 text-muted-foreground mx-auto mb-4 opacity-50" />
              <p className="text-xl text-muted-foreground mb-2">لم يتم العثور على نتائج</p>
              <p className="text-sm text-muted-foreground">جرب كلمات بحث مختلفة أو تصفح الفئات</p>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}
