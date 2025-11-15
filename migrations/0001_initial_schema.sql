
-- إنشاء جدول الفئات
CREATE TABLE IF NOT EXISTS categories (
  id VARCHAR PRIMARY KEY,
  name_ar TEXT NOT NULL,
  name_en TEXT NOT NULL,
  description_ar TEXT NOT NULL,
  narrative_style TEXT NOT NULL,
  style_description_ar TEXT NOT NULL,
  "order" INTEGER NOT NULL
);

-- إنشاء جدول المقالات
CREATE TABLE IF NOT EXISTS articles (
  id VARCHAR PRIMARY KEY DEFAULT gen_random_uuid(),
  title_ar TEXT NOT NULL,
  subtitle_ar TEXT,
  excerpt_ar TEXT NOT NULL,
  content_ar TEXT NOT NULL,
  category_id VARCHAR NOT NULL REFERENCES categories(id),
  contradiction_theme TEXT NOT NULL,
  keywords TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  cover_image TEXT,
  published_at TIMESTAMP NOT NULL DEFAULT NOW(),
  reading_time_minutes INTEGER NOT NULL DEFAULT 5,
  series_number INTEGER,
  series_title TEXT,
  access_level TEXT NOT NULL DEFAULT 'public',
  emotional_tone TEXT NOT NULL DEFAULT 'balanced',
  narrative_complexity TEXT NOT NULL DEFAULT 'medium',
  "order" INTEGER NOT NULL,
  view_count INTEGER NOT NULL DEFAULT 0,
  is_featured TEXT NOT NULL DEFAULT 'false',
  meta_description TEXT,
  meta_keywords TEXT[] DEFAULT ARRAY[]::TEXT[]
);

-- إدراج الفئات
INSERT INTO categories (id, name_ar, name_en, description_ar, narrative_style, style_description_ar, "order") VALUES
('self-contradictions', 'تناقضات الذات', 'Self Contradictions', 'السرد النفسي الداخلي - استكشاف الازدواج النفسي والاضطراب الداخلي', 'introspective', 'لغة هادئة تحليلية تكشف الاضطراب الداخلي والازدواج النفسي', 1),
('thought-perception', 'تناقضات الفكر والإدراك', 'Thought & Perception Contradictions', 'السرد الفلسفي التأملي - المفارقة العقلية والدهشة الفكرية', 'reflective', 'لغة فكرية عميقة تعتمد على المفارقة العقلية والدهشة الفكرية', 2),
('relationships', 'تناقضات العلاقات', 'Relationship Contradictions', 'السرد الاجتماعي الساخر العاطفي - مفارقات التفاعل البشري', 'social_behavioral', 'واقعي ونقدي مليء بالمفارقات اليومية التي تُظهر تناقض البشر في العلاقات', 3),
('ambition-power', 'تناقضات الطموح والقوة', 'Ambition & Power Contradictions', 'السرد التحفيزي المظلم - الصراع بين النجاح والذات', 'dark_motivational', 'نغمة قيادية ملهمة بواقعية مؤلمة تصف الصراع بين النجاح والذات', 4),
('time-identity', 'تناقضات الزمن والهوية', 'Time & Identity Contradictions', 'السرد الوجودي الحالم - الزمن ككائن حي يعيش داخلنا', 'poetic_existential', 'لغوي وشاعري يخلط بين الواقع والذاكرة والرمز', 5),
('soul-emotions', 'تناقضات الروح والمشاعر', 'Soul & Emotions Contradictions', 'السرد العاطفي الغامض - الجانب العاطفي الأعمق', 'emotional_psychological', 'نصوص تعتمد على الحواس والعاطفة المكبوتة بلغة رمزية قوية', 6)
ON CONFLICT (id) DO NOTHING;

-- إنشاء فهارس للأداء الأفضل
CREATE INDEX IF NOT EXISTS idx_articles_category_id ON articles(category_id);
CREATE INDEX IF NOT EXISTS idx_articles_published_at ON articles(published_at DESC);
CREATE INDEX IF NOT EXISTS idx_articles_emotional_tone ON articles(emotional_tone);
CREATE INDEX IF NOT EXISTS idx_articles_narrative_complexity ON articles(narrative_complexity);
CREATE INDEX IF NOT EXISTS idx_articles_is_featured ON articles(is_featured);
