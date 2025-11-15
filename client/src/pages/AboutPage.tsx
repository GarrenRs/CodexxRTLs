import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground" dir="rtl">
      <Header />

      <div className="container mx-auto px-4 py-12 max-w-4xl flex-1">
        <h1 className="text-5xl font-bold text-foreground mb-8 text-right leading-tight">
          عن Codexx
        </h1>

        <div className="space-y-8">
          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold text-foreground mb-4 text-right">
                مجلة علم العقل والفلسفة الرمزية
              </h2>
              <div className="space-y-4 text-lg leading-relaxed text-right font-serif">
                <p className="text-foreground">
                  Codexx هي مجلة إلكترونية متقدمة متخصصة في استكشاف التناقضات النفسية والفكرية التي تشكل جوهر التجربة الإنسانية. نحن نؤمن بأن فهم التناقضات الداخلية هو المفتاح لفهم أعمق للذات والآخرين.
                </p>
                <p className="text-muted-foreground">
                  من خلال ستة مسارات سردية متميزة، نقدم محتوى علمياً ونفسياً وفلسفياً يهدف إلى تحفيز التفكير العميق والتأمل الذاتي. كل مقال مصمم ليكون تجربة قراءة تأملية تأخذك في رحلة داخل عقلك وروحك.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold text-foreground mb-4 text-right">
                فلسفتنا
              </h2>
              <div className="space-y-4 text-lg leading-relaxed text-right font-serif">
                <p className="text-muted-foreground">
                  نحن نرى أن كل إنسان يحمل في داخله تناقضات عديدة - الصامت الصاخب، العاقل المجنون، القائد التابع. هذه التناقضات ليست عيوباً، بل هي دلائل على عمق وتعقيد الطبيعة البشرية.
                </p>
                <p className="text-muted-foreground">
                  مهمتنا هي استكشاف هذه التناقضات بلغة علمية موضوعية، مع الحفاظ على نبرة قريبة من القارئ تجعله يشعر أنه يقرأ عن نفسه دون أن يُذكر اسمه.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold text-foreground mb-4 text-right">
                الفئات الستة
              </h2>
              <div className="space-y-3 text-right">
                <div className="border-r-4 border-primary pr-4">
                  <h3 className="font-bold text-foreground mb-1">تناقضات الذات</h3>
                  <p className="text-sm text-muted-foreground">السرد النفسي الداخلي - لغة هادئة تحليلية</p>
                </div>
                <div className="border-r-4 border-accent pr-4">
                  <h3 className="font-bold text-foreground mb-1">تناقضات الفكر والإدراك</h3>
                  <p className="text-sm text-muted-foreground">السرد الفلسفي التأملي - لغة فكرية عميقة</p>
                </div>
                <div className="border-r-4 border-primary pr-4">
                  <h3 className="font-bold text-foreground mb-1">تناقضات العلاقات</h3>
                  <p className="text-sm text-muted-foreground">السرد الاجتماعي الساخر - واقعي ونقدي</p>
                </div>
                <div className="border-r-4 border-accent pr-4">
                  <h3 className="font-bold text-foreground mb-1">تناقضات الطموح والقوة</h3>
                  <p className="text-sm text-muted-foreground">السرد التحفيزي المظلم - قيادي بواقعية مؤلمة</p>
                </div>
                <div className="border-r-4 border-primary pr-4">
                  <h3 className="font-bold text-foreground mb-1">تناقضات الزمن والهوية</h3>
                  <p className="text-sm text-muted-foreground">السرد الوجودي الحالم - لغوي وشاعري</p>
                </div>
                <div className="border-r-4 border-accent pr-4">
                  <h3 className="font-bold text-foreground mb-1">تناقضات الروح والمشاعر</h3>
                  <p className="text-sm text-muted-foreground">السرد العاطفي الغامض - رمزي وعاطفي</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <Footer />
    </div>
  );
}
