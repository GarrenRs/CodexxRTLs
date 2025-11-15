import { useQuery } from "@tanstack/react-query";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CategoryCard from "@/components/CategoryCard";
import { Skeleton } from "@/components/ui/skeleton";
import type { Category } from "@shared/schema";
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

export default function CategoriesPage() {
  const { data: categories, isLoading } = useQuery<Category[]>({
    queryKey: ['/api/categories'],
  });

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground" dir="rtl">
      <Header />

      <div className="container mx-auto px-4 py-12 flex-1">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-foreground mb-4 leading-tight">
            جميع الفئات
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            استكشف التناقضات الإنسانية من خلال ستة مسارات سردية متميزة
          </p>
        </div>

        {isLoading ? (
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
      </div>

      <Footer />
    </div>
  );
}
