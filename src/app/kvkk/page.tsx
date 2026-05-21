"use client";

import { SectionHeading } from "@/components/ui/section-heading";
import { Card } from "@/components/ui/card";

export default function KVKK() {
  return (
    <div className="pt-24 pb-20">
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(59,130,246,0.05),transparent_60%)]" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="KVKK Aydınlatma Metni" />

          <Card className="prose prose-invert max-w-none">
            <h3>1. Veri Sorumlusu</h3>
            <p>
              6698 sayılı Kişisel Verilerin Korunması Kanunu (&quot;KVKK&quot;) uyarınca, kişisel verileriniz
              veri sorumlusu sıfatıyla Faruk Akpınar tarafından aşağıda açıklanan kapsamda işlenecektir.
            </p>

            <h3>2. İşlenen Kişisel Veriler</h3>
            <p>
              İletişim formları aracılığıyla ad-soyad, e-posta adresi, telefon numarası ve mesaj içeriği
              gibi kişisel verileriniz işlenmektedir.
            </p>

            <h3>3. İşleme Amaçları</h3>
            <p>Kişisel verileriniz aşağıdaki amaçlarla işlenmektedir:</p>
            <ul>
              <li>Talep ve şikayetlerin takibi</li>
              <li>İletişim faaliyetlerinin yürütülmesi</li>
              <li>Hizmet kalitesinin artırılması</li>
            </ul>

            <h3>4. Aktarım</h3>
            <p>
              Kişisel verileriniz, yasal zorunluluklar hariç olmak üzere üçüncü kişilerle paylaşılmamaktadır.
            </p>

            <h3>5. Haklarınız</h3>
            <p>KVKK&apos;nın 11. maddesi uyarınca;</p>
            <ul>
              <li>Kişisel verilerinizin işlenip işlenmediğini öğrenme</li>
              <li>İşlenmişse buna ilişkin bilgi talep etme</li>
              <li>İşlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme</li>
              <li>Düzeltilmesini veya silinmesini isteme</li>
            </ul>

            <h3>6. İletişim</h3>
            <p>
              KVKK kapsamındaki taleplerinizi info@farukakpinar.me adresine iletebilirsiniz.
            </p>
          </Card>
        </div>
      </section>
    </div>
  );
}
