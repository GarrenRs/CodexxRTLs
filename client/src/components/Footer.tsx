import { Link } from "wouter";

export default function Footer() {
  return (
    <footer className="w-full border-t border-border bg-card mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-right">
          {/* About Section */}
          <div>
            <h3 className="text-lg font-bold text-primary mb-4">Codexx</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              مجلة إلكترونية متقدمة متخصصة في علم العقل والتواصل النفسي والفلسفة الرمزية
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold text-foreground mb-4">روابط سريعة</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-sm text-muted-foreground hover:text-primary transition-colors cursor-pointer" data-testid="footer-link-home">
                  الرئيسية
                </Link>
              </li>
              <li>
                <Link href="/categories" className="text-sm text-muted-foreground hover:text-primary transition-colors cursor-pointer" data-testid="footer-link-categories">
                  جميع الفئات
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-sm text-muted-foreground hover:text-primary transition-colors cursor-pointer" data-testid="footer-link-about">
                  عن المجلة
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-lg font-bold text-foreground mb-4">قانوني</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/privacy" className="text-sm text-muted-foreground hover:text-primary transition-colors cursor-pointer" data-testid="footer-link-privacy">
                  سياسة الخصوصية
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-sm text-muted-foreground hover:text-primary transition-colors cursor-pointer" data-testid="footer-link-terms">
                  شروط الاستخدام
                </Link>
              </li>
              <li>
                <Link href="/editorial" className="text-sm text-muted-foreground hover:text-primary transition-colors cursor-pointer" data-testid="footer-link-editorial">
                  القواعد التحريرية
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border text-center">
          <p className="text-sm text-muted-foreground">
            © 2025 Codexx. جميع الحقوق محفوظة.
          </p>
        </div>
      </div>
    </footer>
  );
}
