import {
  type Article,
  type InsertArticle,
  type Category,
  type InsertCategory,
  type ArticleWithCategory,
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Categories
  getAllCategories(): Promise<Category[]>;
  getCategoryById(id: string): Promise<Category | undefined>;

  // Articles
  getAllArticles(filters?: {
    categoryId?: string;
    keyword?: string;
    limit?: number;
    emotionalTone?: string;
    narrativeComplexity?: string;
    isFeatured?: boolean;
    sortBy?: 'date' | 'views' | 'reading_time';
  }): Promise<ArticleWithCategory[]>;
  getArticleById(id: string): Promise<ArticleWithCategory | undefined>;
  getArticlesByCategory(categoryId: string): Promise<ArticleWithCategory[]>;
  createArticle(article: InsertArticle): Promise<Article>;
}

export class MemStorage implements IStorage {
  private categories: Map<string, Category>;
  private articles: Map<string, Article>;

  constructor() {
    this.categories = new Map();
    this.articles = new Map();
    this.seedData();
  }

  private seedData() {
    // Seed Categories
    const categories: Category[] = [
      {
        id: "self-contradictions",
        nameAr: "تناقضات الذات",
        nameEn: "Self Contradictions",
        descriptionAr: "السرد النفسي الداخلي - استكشاف الازدواج النفسي والاضطراب الداخلي",
        narrativeStyle: "introspective",
        styleDescriptionAr: "لغة هادئة تحليلية تكشف الاضطراب الداخلي والازدواج النفسي",
        order: 1,
      },
      {
        id: "thought-perception",
        nameAr: "تناقضات الفكر والإدراك",
        nameEn: "Thought & Perception Contradictions",
        descriptionAr: "السرد الفلسفي التأملي - المفارقة العقلية والدهشة الفكرية",
        narrativeStyle: "reflective",
        styleDescriptionAr: "لغة فكرية عميقة تعتمد على المفارقة العقلية والدهشة الفكرية",
        order: 2,
      },
      {
        id: "relationships",
        nameAr: "تناقضات العلاقات",
        nameEn: "Relationship Contradictions",
        descriptionAr: "السرد الاجتماعي الساخر العاطفي - مفارقات التفاعل البشري",
        narrativeStyle: "social_behavioral",
        styleDescriptionAr: "واقعي ونقدي مليء بالمفارقات اليومية التي تُظهر تناقض البشر في العلاقات",
        order: 3,
      },
      {
        id: "ambition-power",
        nameAr: "تناقضات الطموح والقوة",
        nameEn: "Ambition & Power Contradictions",
        descriptionAr: "السرد التحفيزي المظلم - الصراع بين النجاح والذات",
        narrativeStyle: "dark_motivational",
        styleDescriptionAr: "نغمة قيادية ملهمة بواقعية مؤلمة تصف الصراع بين النجاح والذات",
        order: 4,
      },
      {
        id: "time-identity",
        nameAr: "تناقضات الزمن والهوية",
        nameEn: "Time & Identity Contradictions",
        descriptionAr: "السرد الوجودي الحالم - الزمن ككائن حي يعيش داخلنا",
        narrativeStyle: "poetic_existential",
        styleDescriptionAr: "لغوي وشاعري يخلط بين الواقع والذاكرة والرمز",
        order: 5,
      },
      {
        id: "soul-emotions",
        nameAr: "تناقضات الروح والمشاعر",
        nameEn: "Soul & Emotions Contradictions",
        descriptionAr: "السرد العاطفي الغامض - الجانب العاطفي الأعمق",
        narrativeStyle: "emotional_psychological",
        styleDescriptionAr: "نصوص تعتمد على الحواس والعاطفة المكبوتة بلغة رمزية قوية",
        order: 6,
      },
    ];

    categories.forEach((cat) => this.categories.set(cat.id, cat));

    // Seed Articles - 15 per category
    const articleTitles = {
      "self-contradictions": [
        "الصامت الصاخب",
        "الهادئ الغاضب",
        "المتواضع المتكبر",
        "الرحيم القاسي",
        "الجريء الخائف",
        "الطيب المؤذي",
        "المتسامح الحاقد",
        "الصادق الماكر",
        "المخلص الأناني",
        "الحنون البارد",
        "الضعيف القوي",
        "الغبي الذكي",
        "الواثق المرتبك",
        "الهادئ المنفجر",
        "الشجاع الحذر",
      ],
      "thought-perception": [
        "العاقل المجنون",
        "الفيلسوف الضائع",
        "المفكر الهادم",
        "الحكيم الطائش",
        "المتفائل الكئيب",
        "الواقعي الحالم",
        "الباحث التائه",
        "العارف الجاهل",
        "المثقف الفارغ",
        "المتبصّر الأعمى",
        "الحالم الواعي",
        "المنطقي العاطفي",
        "الناقد المنخدع",
        "المتدين الفاسق",
        "النقي الملوث",
      ],
      relationships: [
        "الودود البارد",
        "الصديق العابر",
        "المحب اللامبالي",
        "المستمع الأناني",
        "المتعاون المستغل",
        "المسالم المسيطر",
        "المبتسم الكاره",
        "المتعاطف القاسي",
        "الناصح الحاسد",
        "اللطيف العدواني",
        "الحامي المدمر",
        "المنقذ المتعب",
        "القريب البعيد",
        "المخلص المتقلب",
        "الداعم الهادم",
      ],
      "ambition-power": [
        "القائد التابع",
        "المنتصر المنهزم",
        "الغني الفقير",
        "الناجح الفارغ",
        "المبدع المنسوخ",
        "المجتهد العاجز",
        "الطموح المرهق",
        "المستقل المعتمد",
        "المنتج المستهلك",
        "المتفوّق المتردد",
        "الواثق المهزوز",
        "القوي الهشّ",
        "المتحكم المقيّد",
        "الثائر الهادئ",
        "الملهم المنطفئ",
      ],
      "time-identity": [
        "الحاضر الغائب",
        "الجديد القديم",
        "الطفل الحكيم",
        "الشيخ الحالم",
        "المتغير الثابت",
        "الراحل الحاضر",
        "القادم الراحل",
        "البعيد القريب",
        "الميت الحي",
        "العابر الخالد",
        "الذاكر الناسي",
        "الواقف المتحرك",
        "المستيقظ النائم",
        "الزائل الأبدي",
        "العائد المختلف",
      ],
      "soul-emotions": [
        "المحب الكاره",
        "الوديع الغاضب",
        "المشتاق المنطفئ",
        "المخلص الخائن",
        "العطوف المنتقم",
        "الصابر الناقم",
        "المتفائل المهزوم",
        "الهادئ الثائر",
        "السعيد الحزين",
        "النقي الغامض",
        "الراضي الساخط",
        "الحنون المتحجر",
        "النبيل الماكر",
        "المحترم المنحرف",
        "العاشق الهادئ",
      ],
    };

    const categoryImages: Record<string, string> = {
      "self-contradictions": "/attached_assets/generated_images/Category_1_Self_Contradictions_5222c03a.png",
      "thought-perception": "/attached_assets/generated_images/Category_2_Thought_Contradictions_66ed00dd.png",
      relationships: "/attached_assets/generated_images/Category_3_Relationship_Contradictions_315f693f.png",
      "ambition-power": "/attached_assets/generated_images/Category_4_Ambition_Contradictions_30ae24fd.png",
      "time-identity": "/attached_assets/generated_images/Category_5_Time_Identity_29088301.png",
      "soul-emotions": "/attached_assets/generated_images/Category_6_Soul_Emotions_5ad71c98.png",
    };

    const emotionalTones = ["melancholic", "hopeful", "intense", "calm", "balanced"];
    const complexities = ["simple", "medium", "complex"];
    
    let articleOrder = 1;
    Object.entries(articleTitles).forEach(([categoryId, titles]) => {
      titles.forEach((title, index) => {
        const isSeries = index < 5;
        const article: Article = {
          id: randomUUID(),
          titleAr: title,
          subtitleAr: `استكشاف عميق لتناقض ${title}`,
          excerptAr: `في عمق كل إنسان يكمن ${title}، تناقض يعكس تعقيد الطبيعة البشرية وثراءها. هذا المقال يستكشف الأبعاد النفسية والفلسفية لهذا التناقض الجوهري.`,
          contentAr: `# ${title}\n\n## مقدمة التناقض\n\nفي رحلة استكشاف الذات الإنسانية، نجد أن **${title}** ليس مجرد تناقض عابر، بل هو جوهر يعكس عمق التجربة الإنسانية. كل واحد منا يحمل في داخله هذا التناقض، وفهمه يقودنا إلى فهم أعمق لأنفسنا.\n\n### الجانب الأول: البعد النفسي\n\nالتناقض ليس ضعفاً، بل هو دليل على قدرتنا على احتواء الأضداد، على أن نكون متعددين في واحد، معقدين وبسيطين في آن. هذا التعدد هو ما يمنحنا القدرة على التكيف والنمو.\n\n> "في كل تناقض، تكمن فرصة للفهم الأعمق"\n\n### الجانب الثاني: البعد الفلسفي\n\nعندما نتأمل ${title}، نكتشف أن الحياة ليست خطاً مستقيماً، بل هي نسيج من المتناقضات المتداخلة التي تشكل هويتنا الفريدة. هذه المتناقضات لا تلغي بعضها، بل تكمّل بعضها.\n\n### الخلاصة\n\nفي النهاية، قبول هذا التناقض هو قبول لإنسانيتنا الكاملة، بكل ما فيها من نور وظلال، قوة وضعف، يقين وشك. إنه رحلة نحو فهم أعمق للذات والوجود.`,
          categoryId,
          contradictionTheme: title,
          keywords: [title, "تناقضات", "نفسي", "فلسفي", "تأمل"],
          coverImage: categoryImages[categoryId],
          publishedAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000),
          readingTimeMinutes: Math.floor(Math.random() * 5) + 3,
          seriesNumber: isSeries ? index + 1 : undefined,
          seriesTitle: isSeries ? `سلسلة ${categoryId === 'self-contradictions' ? 'الذات' : categoryId === 'thought-perception' ? 'الفكر' : categoryId === 'relationships' ? 'العلاقات' : categoryId === 'ambition-power' ? 'الطموح' : categoryId === 'time-identity' ? 'الزمن' : 'الروح'}` : undefined,
          accessLevel: "public",
          emotionalTone: emotionalTones[Math.floor(Math.random() * emotionalTones.length)],
          narrativeComplexity: complexities[Math.floor(Math.random() * complexities.length)],
          order: articleOrder++,
          viewCount: Math.floor(Math.random() * 1000),
          isFeatured: index < 3 ? "true" : "false",
          metaDescription: `اكتشف ${title} - تحليل نفسي وفلسفي عميق للتناقضات الإنسانية في ${categoryId}`,
          metaKeywords: [title, "تناقضات", categoryId, "فلسفة", "علم نفس"],
        };
        this.articles.set(article.id, article);
      });
    });
  }

  async getAllCategories(): Promise<Category[]> {
    return Array.from(this.categories.values()).sort((a, b) => a.order - b.order);
  }

  async getCategoryById(id: string): Promise<Category | undefined> {
    return this.categories.get(id);
  }

  async getAllArticles(filters?: {
    categoryId?: string;
    keyword?: string;
    limit?: number;
    emotionalTone?: string;
    narrativeComplexity?: string;
    isFeatured?: boolean;
    sortBy?: 'date' | 'views' | 'reading_time';
  }): Promise<ArticleWithCategory[]> {
    let articles = Array.from(this.articles.values());

    // Filter by category
    if (filters?.categoryId) {
      articles = articles.filter((a) => a.categoryId === filters.categoryId);
    }

    // Filter by keyword
    if (filters?.keyword) {
      const keyword = filters.keyword.toLowerCase();
      articles = articles.filter(
        (a) =>
          a.contradictionTheme.toLowerCase().includes(keyword) ||
          a.titleAr.toLowerCase().includes(keyword) ||
          a.excerptAr.toLowerCase().includes(keyword) ||
          a.keywords.some((kw) => kw.toLowerCase().includes(keyword))
      );
    }

    // Filter by emotional tone
    if (filters?.emotionalTone) {
      articles = articles.filter((a) => a.emotionalTone === filters.emotionalTone);
    }

    // Filter by narrative complexity
    if (filters?.narrativeComplexity) {
      articles = articles.filter((a) => a.narrativeComplexity === filters.narrativeComplexity);
    }

    // Filter by featured status
    if (filters?.isFeatured !== undefined) {
      const featuredValue = filters.isFeatured ? "true" : "false";
      articles = articles.filter((a) => a.isFeatured === featuredValue);
    }

    // Sort articles
    const sortBy = filters?.sortBy || 'date';
    if (sortBy === 'date') {
      articles.sort((a, b) => b.publishedAt.getTime() - a.publishedAt.getTime());
    } else if (sortBy === 'views') {
      articles.sort((a, b) => b.viewCount - a.viewCount);
    } else if (sortBy === 'reading_time') {
      articles.sort((a, b) => a.readingTimeMinutes - b.readingTimeMinutes);
    }

    // Limit results
    if (filters?.limit) {
      articles = articles.slice(0, filters.limit);
    }

    // Attach category data
    return articles.map((article) => ({
      ...article,
      category: this.categories.get(article.categoryId)!,
    }));
  }

  async getArticleById(id: string): Promise<ArticleWithCategory | undefined> {
    const article = this.articles.get(id);
    if (!article) return undefined;

    return {
      ...article,
      category: this.categories.get(article.categoryId)!,
    };
  }

  async getArticlesByCategory(categoryId: string): Promise<ArticleWithCategory[]> {
    return this.getAllArticles({ categoryId });
  }

  async createArticle(insertArticle: InsertArticle): Promise<Article> {
    const id = randomUUID();
    const article: Article = {
      ...insertArticle,
      id,
      publishedAt: new Date(),
    };
    this.articles.set(id, article);
    return article;
  }
}

export const storage = new MemStorage();
