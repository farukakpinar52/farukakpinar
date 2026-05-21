"use client";

import { SectionHeading } from "@/components/ui/section-heading";
import { Card } from "@/components/ui/card";

export default function CerezPolitikasi() {
  return (
    <div className="pt-24 pb-20">
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(59,130,246,0.05),transparent_60%)]" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Çerez Politikası" />

          <Card className="prose prose-invert max-w-none">
            <h3>1. Çerez Nedir?</h3>
            <p>
              Çerezler, web sitemizi ziyaret ettiğinizde tarayıcınız aracılığıyla cihazınıza
              yerleştirilen küçük metin dosyalarıdır.
            </p>

            <h3>2. Kullanılan Çerez Türleri</h3>
            <p><strong>Zorunlu Çerezler:</strong> Web sitesinin düzgün çalışması için gereklidir.</p>
            <p><strong>Analitik Çerezler:</strong> Ziyaretçi istatistiklerini toplamak için kullanılır.</p>
            <p><strong>Tercih Çerezler:</strong> Dil ve tema gibi tercihlerinizi hatırlar.</p>

            <h3>3. Çerez Yönetimi</h3>
            <p>
              Çerez tercihlerinizi tarayıcı ayarlarınızdan istediğiniz zaman değiştirebilir veya
              silebilirsiniz. Çerezleri devre dışı bırakmanız durumunda web sitesinin bazı özellikleri
              düzgün çalışmayabilir.
            </p>

            <h3>4. Üçüncü Taraf Çerezleri</h3>
            <p>
              Google Analytics ve benzeri analitik hizmetler aracılığıyla üçüncü taraf çerezleri
              kullanılabilir. Bu çerezler, web sitesi trafiğini analiz etmek için kullanılır.
            </p>
          </Card>
        </div>
      </section>
    </div>
  );
}
