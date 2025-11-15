import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function TermsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground" dir="rtl">
      <Header />

      <div className="container mx-auto px-4 py-12 max-w-4xl flex-1">
        <h1 className="text-5xl font-bold text-foreground mb-8 text-right leading-tight">
          شروط الاستخدام
        </h1>

        <div className="space-y-6 text-right font-serif">
          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">قبول الشروط</h2>
            <p className="text-lg leading-relaxed text-muted-foreground mb-4">
              باستخدامك لموقع Codexx، فإنك توافق على الالتزام بهذه الشروط والأحكام. إذا كنت لا توافق على أي جزء من هذه الشروط، يرجى عدم استخدام الموقع.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">حقوق الملكية الفكرية</h2>
            <p className="text-lg leading-relaxed text-muted-foreground mb-4">
              جميع المحتويات المنشورة على Codexx، بما في ذلك النصوص والصور والرسومات، محمية بحقوق الطبع والنشر. لا يجوز إعادة إنتاج أو توزيع أو نقل أي محتوى دون إذن كتابي مسبق.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">استخدام المحتوى</h2>
            <p className="text-lg leading-relaxed text-muted-foreground mb-4">
              يمكنك:
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground mr-4 mb-4">
              <li>قراءة ومشاركة المقالات للاستخدام الشخصي غير التجاري</li>
              <li>الاقتباس من المقالات مع ذكر المصدر</li>
              <li>مشاركة روابط المقالات على وسائل التواصل الاجتماعي</li>
            </ul>
            <p className="text-lg leading-relaxed text-muted-foreground mb-4">
              لا يمكنك:
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground mr-4">
              <li>نسخ المحتوى كاملاً ونشره في مكان آخر</li>
              <li>استخدام المحتوى لأغراض تجارية دون إذن</li>
              <li>تعديل أو تحريف المحتوى المنشور</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">المحتوى المقدم من المستخدمين</h2>
            <p className="text-lg leading-relaxed text-muted-foreground mb-4">
              إذا قمت بتقديم تعليقات أو محتوى على الموقع، فإنك تمنحنا حق استخدام ونشر هذا المحتوى. يجب أن يكون المحتوى المقدم محترماً وخالياً من أي محتوى مسيء أو غير قانوني.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">إخلاء المسؤولية</h2>
            <p className="text-lg leading-relaxed text-muted-foreground mb-4">
              المحتوى المنشور على Codexx يهدف للتثقيف والتأمل الفكري فقط. نحن لا نقدم نصائح طبية أو نفسية علاجية. إذا كنت بحاجة إلى مساعدة نفسية أو طبية، يرجى استشارة متخصص مؤهل.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">التعديلات</h2>
            <p className="text-lg leading-relaxed text-muted-foreground mb-4">
              نحتفظ بالحق في تعديل هذه الشروط في أي وقت. سيتم نشر أي تغييرات على هذه الصفحة، ويعتبر استمرارك في استخدام الموقع بمثابة موافقة على الشروط المعدلة.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">الاتصال</h2>
            <p className="text-lg leading-relaxed text-muted-foreground mb-4">
              إذا كان لديك أي أسئلة حول هذه الشروط، يرجى التواصل معنا عبر البريد الإلكتروني.
            </p>
          </section>

          <section className="pt-8 border-t border-border">
            <p className="text-sm text-muted-foreground">
              آخر تحديث: نوفمبر 2025
            </p>
          </section>
        </div>
      </div>

      <Footer />
    </div>
  );
}
