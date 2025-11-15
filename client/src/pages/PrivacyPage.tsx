import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground" dir="rtl">
      <Header />

      <div className="container mx-auto px-4 py-12 max-w-4xl flex-1">
        <h1 className="text-5xl font-bold text-foreground mb-8 text-right leading-tight">
          سياسة الخصوصية
        </h1>

        <div className="space-y-6 text-right font-serif">
          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">المقدمة</h2>
            <p className="text-lg leading-relaxed text-muted-foreground mb-4">
              نحن في Codexx نحترم خصوصيتك ونلتزم بحماية بياناتك الشخصية. توضح هذه السياسة كيفية جمع واستخدام وحماية المعلومات التي تقدمها عند استخدام موقعنا.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">جمع المعلومات</h2>
            <p className="text-lg leading-relaxed text-muted-foreground mb-4">
              نقوم بجمع المعلومات التي تقدمها طوعاً عند التسجيل في الموقع أو الاشتراك في النشرة الإخبارية. قد تشمل هذه المعلومات:
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground mr-4">
              <li>الاسم والبريد الإلكتروني</li>
              <li>تفضيلات القراءة والاهتمامات</li>
              <li>بيانات التصفح والتفاعل مع المحتوى</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">استخدام المعلومات</h2>
            <p className="text-lg leading-relaxed text-muted-foreground mb-4">
              نستخدم المعلومات المجمعة للأغراض التالية:
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground mr-4">
              <li>تحسين تجربة المستخدم وتخصيص المحتوى</li>
              <li>إرسال تحديثات حول المقالات الجديدة (إذا اخترت الاشتراك)</li>
              <li>تحليل استخدام الموقع لتحسين خدماتنا</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">حماية البيانات</h2>
            <p className="text-lg leading-relaxed text-muted-foreground mb-4">
              نتخذ جميع التدابير الأمنية المناسبة لحماية معلوماتك الشخصية من الوصول غير المصرح به أو التغيير أو الكشف أو التدمير.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">ملفات تعريف الارتباط (Cookies)</h2>
            <p className="text-lg leading-relaxed text-muted-foreground mb-4">
              نستخدم ملفات تعريف الارتباط لتحسين تجربتك وتذكر تفضيلاتك. يمكنك تعطيل ملفات تعريف الارتباط من إعدادات المتصفح، ولكن قد يؤثر ذلك على وظائف الموقع.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">حقوقك</h2>
            <p className="text-lg leading-relaxed text-muted-foreground mb-4">
              لديك الحق في الوصول إلى بياناتك الشخصية وتصحيحها أو حذفها في أي وقت. للقيام بذلك، يرجى التواصل معنا.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">التحديثات</h2>
            <p className="text-lg leading-relaxed text-muted-foreground mb-4">
              قد نقوم بتحديث هذه السياسة من وقت لآخر. سنقوم بإخطارك بأي تغييرات جوهرية عبر البريد الإلكتروني أو إشعار على الموقع.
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
