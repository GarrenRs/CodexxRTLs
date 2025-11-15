import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft } from "lucide-react";
import type { Category } from "@shared/schema";

interface CategoryCardProps {
  category: Category;
  coverImage?: string;
}

export default function CategoryCard({ category, coverImage }: CategoryCardProps) {
  const narrativeStyleMap: Record<string, string> = {
    'introspective': 'تأملي داخلي',
    'reflective': 'فلسفي عميق',
    'social_behavioral': 'اجتماعي ساخر',
    'dark_motivational': 'تحفيزي مظلم',
    'poetic_existential': 'وجودي حالم',
    'emotional_psychological': 'عاطفي غامض'
  };

  return (
    <Link href={`/category/${category.id}`}>
      <div data-testid={`card-category-${category.id}`} className="cursor-pointer">
        <Card className="group overflow-hidden hover-elevate transition-all duration-300 h-full">
          <CardContent className="p-0">
            {/* Cover Image with Gradient Overlay */}
            <div className="relative h-56 overflow-hidden">
              {coverImage ? (
                <img
                  src={coverImage}
                  alt={category.nameAr}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-card to-secondary" />
              )}
              
              {/* Dark overlay for text readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

              {/* Content Overlay */}
              <div className="absolute inset-0 p-6 flex flex-col justify-end text-right">
                {/* Narrative Style Badge */}
                <Badge className="self-end mb-3 bg-accent text-accent-foreground border-0 font-medium">
                  {narrativeStyleMap[category.narrativeStyle] || category.narrativeStyle}
                </Badge>

                {/* Category Title */}
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-2 leading-relaxed">
                  {category.nameAr}
                </h3>

                {/* Description */}
                <p className="text-sm text-gray-200 mb-4 line-clamp-2 leading-relaxed">
                  {category.descriptionAr}
                </p>

                {/* Style Description */}
                <p className="text-xs text-gray-300 italic leading-relaxed">
                  {category.styleDescriptionAr}
                </p>

                {/* Hover Arrow */}
                <div className="flex items-center gap-2 mt-4 text-primary group-hover:gap-3 transition-all">
                  <span className="text-sm font-medium">استكشف التناقضات</span>
                  <ArrowLeft className="h-4 w-4 rotate-180" />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </Link>
  );
}
