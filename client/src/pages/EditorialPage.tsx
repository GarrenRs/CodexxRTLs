import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";

export default function EditorialPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground" dir="rtl">
      <Header />

      <div className="container mx-auto px-4 py-12 max-w-4xl flex-1">
        <h1 className="text-5xl font-bold text-foreground mb-8 text-right leading-tight">
          القواعد التحريرية
        </h1>

        <div className="space-y-6">
          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold text-foreground mb-4 text-right">
                المبادئ الأساسية
              </h2>
              <div className="space-y-4 text-lg leading-relaxed text-right font-serif">
                <p className="text-muted-foreground">
                  Codexx مجلة علمية نفسية وفلسفية. نحن ملتزمون بتقديم محتوى يجمع بين الدقة العلمية والعمق الفلسفي مع الحفاظ على لغة قريبة من القارئ.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold text-foreground mb-4 text-right">
                المحتوى المقبول
              </h2>
              <div className="space-y-3 text-right">
                <div className="border-r-4 border-primary pr-4">
                  <h3 className="font-bold text-foreground mb-2">النصوص العلمية والنفسية والفلسفية</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    جميع المقالات يجب أن تستند إلى أسس علمية أو فلسفية موثقة، مع تجنب الخلط بين المحتوى العلمي والممارسات الدينية.
                  </p>
                </div>
                <div className="border-r-4 border-accent pr-4">
                  <h3 className="font-bold text-foreground mb-2">اللغة الموضوعية</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    اللغة العربية الفصيحة مع نبرة قريبة من القارئ - موضوعية، متطورة، ورمزية عند الحاجة.
                  </p>
                </div>
                <div className="border-r-4 border-primary pr-4">
                  <h3 className="font-bold text-foreground mb-2">الإشارات الثقافية</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    الإشارات الأخلاقية أو الثقافية مقبولة، ولكن لا نقدم نصائح طبية أو نفسية علاجية دون تحذير واضح ومصادر موثقة.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold text-foreground mb-4 text-right">
                المحتوى المرفوض
              </h2>
              <ul className="space-y-2 text-right list-disc list-inside text-muted-foreground">
                <li>المحتوى المسيء أو العنصري أو الذي يحرض على الكراهية</li>
                <li>النصائح الطبية أو النفسية العلاجية غير الموثقة</li>
                <li>المحتوى الذي يخلط بين العلم والخرافات دون توضيح</li>
                <li>الادعاءات غير المدعومة بمصادر علمية</li>
                <li>المحتوى الذي ينتهك حقوق الملكية الفكرية</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold text-foreground mb-4 text-right">
                عملية المراجعة
              </h2>
              <div className="space-y-4 text-lg leading-relaxed text-right font-serif">
                <p className="text-muted-foreground">
                  كل مقال يمر بعملية مراجعة شاملة قبل النشر للتأكد من:
                </p>
                <ul className="space-y-2 list-disc list-inside text-muted-foreground mr-4">
                  <li>الدقة العلمية والفلسفية</li>
                  <li>الجودة اللغوية والأسلوبية</li>
                  <li>خلو المحتوى من أي محتوى حساس أو مسيء</li>
                  <li>التوافق مع الأسلوب السردي المحدد للفئة</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold text-foreground mb-4 text-right">
                الأساليب السردية الستة
              </h2>
              <div className="space-y-3 text-right text-sm">
                <div>
                  <span className="font-bold text-foreground">Introspective (تأملي): </span>
                  <span className="text-muted-foreground">لغة هادئة تحليلية تكشف الاضطراب الداخلي</span>
                </div>
                <div>
                  <span className="font-bold text-foreground">Reflective (فلسفي): </span>
                  <span className="text-muted-foreground">لغة فكرية عميقة تعتمد على المفارقة العقلية</span>
                </div>
                <div>
                  <span className="font-bold text-foreground">Social & Behavioral (اجتماعي): </span>
                  <span className="text-muted-foreground">واقعي ونقدي مع مفارقات يومية</span>
                </div>
                <div>
                  <span className="font-bold text-foreground">Dark Motivational (تحفيزي مظلم): </span>
                  <span className="text-muted-foreground">قيادي ملهم بواقعية مؤلمة</span>
                </div>
                <div>
                  <span className="font-bold text-foreground">Poetic Existential (وجودي): </span>
                  <span className="text-muted-foreground">لغوي وشاعري يخلط الواقع والذاكرة</span>
                </div>
                <div>
                  <span className="font-bold text-foreground">Emotional Psychological (عاطفي): </span>
                  <span className="text-muted-foreground">يعتمد على الحواس والعاطفة المكبوتة</span>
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
