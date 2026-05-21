"use client";

import { SectionHeading } from "@/components/ui/section-heading";
import { Card } from "@/components/ui/card";

export default function KullanimKosullari() {
  return (
    <div className="pt-24 pb-20">
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(59,130,246,0.05),transparent_60%)]" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Kullanım Koşulları" />

          <Card className="prose prose-invert max-w-none">
            <h3>1. Genel Hükümler</h3>
            <p>
              Bu web sitesini kullanarak aşağıdaki kullanım koşullarını kabul etmiş sayılırsınız.
              Lütfen siteyi kullanmadan önce bu koşulları dikkatlice okuyunuz.
            </p>

            <h3>2. İçerik Kullanımı</h3>
            <p>
              Bu web sitesindeki tüm içerik (metin, görsel, video, PDF) Faruk Akpınar&apos;a aittir.
              İçeriklerin izinsiz kopyalanması, çoğaltılması veya dağıtılması yasaktır.
            </p>

            <h3>3. Sorumluluk Reddi</h3>
            <p>
              Web sitesindeki bilgiler &quot;olduğu gibi&quot; sunulmaktadır. Eğitim içerikleri
              bilgilendirme amaçlı olup, profesyonel tavsiye niteliği taşımaz.
            </p>

            <h3>4. Değişiklikler</h3>
            <p>
              Bu kullanım koşullarını herhangi bir zamanda değiştirme hakkını saklı tutarız.
              Değişiklikler web sitesinde yayınlandığı anda yürürlüğe girer.
            </p>

            <h3>5. İletişim</h3>
            <p>
              Kullanım koşulları hakkında sorularınız için info@farukakpinar.me adresinden
              bize ulaşabilirsiniz.
            </p>
          </Card>
        </div>
      </section>
    </div>
  );
}
