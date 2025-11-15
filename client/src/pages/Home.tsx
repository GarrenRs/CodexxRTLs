import { useQuery } from "@tanstack/react-query";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ArticleCard from "@/components/ArticleCard";
import CategoryCard from "@/components/CategoryCard";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "wouter";
import type { ArticleWithCategory, Category } from "@shared/schema";
import heroImage from "@assets/generated_images/Hero_section_background_7d53ad8e.png";
import category1Image from "@assets/generated_images/Category_1_Self_Contradictions_5222c03a.png";
import category2Image from "@assets/generated_images/Category_2_Thought_Contradictions_66ed00dd.png";
import category3Image from "@assets/generated_images/Category_3_Relationship_Contradictions_315f693f.png";
import category4Image from "@assets/generated_images/Category_4_Ambition_Contradictions_30ae24fd.png";
import category5Image from "@assets/generated_images/Category_5_Time_Identity_29088301.png";
import category6Image from "@assets/generated_images/Category_6_Soul_Emotions_5ad71c98.png";

const categoryImages: Record<string, string> = {
  'self-contradictions': category1Image,
  'thought-perception': category2Image,
  'relationships': category3Image,
  'ambition-power': category4Image,
  'time-identity': category5Image,
  'soul-emotions': category6Image
};

export default function Home() {
  const { data: categories, isLoading: categoriesLoading } = useQuery<Category[]>({
    queryKey: ['/api/categories'],
  });

  // جلب المقالات مرة واحدة فقط بدلاً من طلبين منفصلين
  const { data: allArticles, isLoading: articlesLoading } = useQuery<ArticleWithCategory[]>({
    queryKey: ['/api/articles', { limit: 9, sortBy: 'date' }],
  });

  // تقسيم المقالات بعد جلبها
  const featuredArticles = allArticles?.filter(a => a.isFeatured === 'true').slice(0, 3);
  const latestArticles = allArticles?.slice(0, 6);

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground" dir="rtl">
      <Header />

      {/* Hero Section */}
      <section className="relative w-full h-[80vh] overflow-hidden">
        <img
          src={heroImage}
          alt="Codexx Magazine Hero"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-black/30" />
        
        <div className="relative container mx-auto px-4 h-full flex items-center justify-center">
          <div className="text-center max-w-4xl">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight" data-testid="text-hero-title">
              Codexx
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 mb-4 leading-relaxed font-serif">
              مجلة علم العقل والتواصل النفسي والفلسفة الرمزية
            </p>
            <p className="text-lg text-gray-300 mb-8 leading-relaxed max-w-2xl mx-auto">
              استكشف التناقضات النفسية والفكرية من خلال ستة مسارات سردية متميزة
            </p>
            <Link href="/categories">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-8" data-testid="button-explore-categories">
                استكشف الفئات
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4">الفئات الستة</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            كل فئة تحمل أسلوباً سردياً فريداً لاستكشاف التناقضات الإنسانية
          </p>
        </div>

        {categoriesLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <Skeleton key={i} className="h-64 w-full" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories?.map((category) => (
              <CategoryCard
                key={category.id}
                category={category}
                coverImage={categoryImages[category.id]}
              />
            ))}
          </div>
        )}
      </section>

      {/* Latest Articles */}
      <section className="container mx-auto px-4 py-20 border-t border-border">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4">أحدث المقالات</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            اكتشف أحدث التناقضات التي تم نشرها
          </p>
        </div>

        {articlesLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <Skeleton key={i} className="h-96 w-full" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {latestArticles?.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        )}

        <div className="text-center mt-12">
          <Link href="/categories">
            <Button variant="outline" size="lg" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground" data-testid="button-view-all">
              عرض جميع المقالات
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
