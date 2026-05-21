"use client";

import { SectionHeading } from "@/components/ui/section-heading";
import { Card } from "@/components/ui/card";

export default function Gizlilik() {
  return (
    <div className="pt-24 pb-20">
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(59,130,246,0.05),transparent_60%)]" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Gizlilik Politikası" />

          <Card className="prose prose-invert max-w-none">
            <h3>1. Toplanan Bilgiler</h3>
            <p>
              Web sitemizi ziyaret ettiğinizde, kişisel bilgilerinizi yalnızca sizin açık izninizle topluyoruz.
              İletişim formu aracılığıyla adınız, e-posta adresiniz ve mesajınız gibi bilgileri toplayabiliriz.
            </p>

            <h3>2. Bilgilerin Kullanımı</h3>
            <p>
              Toplanan bilgiler yalnızca sizinle iletişim kurmak, sorularınıza cevap vermek ve
              hizmetlerimizi iyileştirmek için kullanılır. Bilgileriniz üçüncü taraflarla paylaşılmaz.
            </p>

            <h3>3. Çerezler</h3>
            <p>
              Web sitemiz, kullanıcı deneyimini iyileştirmek için çerezler kullanabilir.
              Çerez tercihlerinizi tarayıcı ayarlarınızdan yönetebilirsiniz.
            </p>

            <h3>4. Veri Güvenliği</h3>
            <p>
              Kişisel verilerinizin güvenliğini sağlamak için uygun teknik ve idari önlemler alıyoruz.
            </p>

            <h3>5. Haklarınız</h3>
            <p>
              Kişisel verilerinizin düzeltilmesini, silinmesini veya işlenmesinin kısıtlanmasını talep etme
              hakkına sahipsiniz. Bu talepleriniz için bizimle iletişime geçebilirsiniz.
            </p>

            <h3>6. İletişim</h3>
            <p>
              Gizlilik politikamız hakkında sorularınız için info@farukakpinar.me adresinden bize ulaşabilirsiniz.
            </p>
          </Card>
        </div>
      </section>
    </div>
  );
}
