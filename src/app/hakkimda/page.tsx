"use client";

import { motion } from "framer-motion";
import { GraduationCap, Award, BookOpen, Users, Calendar, CheckCircle } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Card } from "@/components/ui/card";
import { timeline } from "@/lib/data";

export default function Hakkimda() {
  return (
    <div className="pt-24 pb-20">
      {/* Hero */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(59,130,246,0.1),transparent_60%)]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                <span className="gradient-text">Hakkımda</span>
              </h1>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                15 yıllık deneyimimle binlerce öğrenciyi matematikte başarıya taşıdım.
                Amacım, matematiği ezberletmek değil, öğrencilerime mantığını kavratarak
                kalıcı öğrenme sağlamak.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                İstanbul Üniversitesi Matematik bölümü mezunuyum. Pedagojik formasyon
                eğitimim ve Matematik Eğitimi yüksek lisansım ile hem akademik hem de
                öğretmenlik donanımına sahibim.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex justify-center"
            >
              <div className="relative">
                <div className="w-80 h-96 rounded-3xl bg-gradient-to-br from-primary/20 to-secondary/20 border border-glass-border flex items-center justify-center glow">
                  <div className="text-center">
                    <div className="w-40 h-40 rounded-full bg-gradient-to-br from-primary to-secondary mx-auto mb-4 flex items-center justify-center">
                      <span className="text-6xl font-bold text-white">FA</span>
                    </div>
                    <h3 className="text-xl font-bold">Faruk Akpınar</h3>
                    <p className="text-muted-foreground text-sm mt-1">Mat.Öğrt. / Y.Lisans</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Qualities */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: GraduationCap, title: "Akademik Eğitim", desc: "İstanbul Üniversitesi Matematik bölümü ve Matematik Eğitimi yüksek lisans" },
              { icon: Award, title: "15+ Yıl Deneyim", desc: "Özel okul ve dershane deneyimi, binlerce öğrenci" },
              { icon: BookOpen, title: "Güncel Müfredat", desc: "TYT, AYT ve LGS müfredatına hakim, sürekli kendini geliştiren" },
              { icon: Users, title: "5000+ Öğrenci", desc: "Online ve yüzyüze toplam 5000'den fazla öğrenci" },
              { icon: Calendar, title: "Kişisel Program", desc: "Her öğrenciye özel, seviyesine uygun çalışma programı" },
              { icon: CheckCircle, title: "%95 Başarı", desc: "Öğrencilerimin %95'i hedeflediği puanı alıyor" },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="h-full">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                    <item.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                  <p className="text-muted-foreground text-sm">{item.desc}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Eğitim Yolculuğum" subtitle="Kariyerimdeki önemli kilometre taşları" />

          <div className="relative">
            {/* Line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-border" />

            {timeline.map((item, i) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`relative flex items-start gap-6 mb-8 ${
                  i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                <div className={`flex-1 ${i % 2 === 0 ? "md:text-right" : "md:text-left"} pl-12 md:pl-0`}>
                  <Card>
                    <span className="text-sm font-bold text-primary">{item.year}</span>
                    <h3 className="text-lg font-semibold mt-1">{item.title}</h3>
                    <p className="text-muted-foreground text-sm mt-2">{item.description}</p>
                  </Card>
                </div>
                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-primary border-2 border-background z-10" />
                <div className="flex-1 hidden md:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Approach */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Öğretim Yaklaşımım" />

          <div className="space-y-6">
            {[
              { title: "Anlama Odaklı Öğretim", desc: "Ezber yerine kavrama. Her formülün arkasındaki mantığı öğrencilerime anlatıyorum." },
              { title: "Adım Adım İlerleme", desc: "Temelden başlayarak konuyu adım adım inşa ediyoruz. Hiçbir noktayı atlamıyoruz." },
              { title: "Bol Pratik", desc: "Anladıktan sonra bol soru çözerek pekiştiriyoruz. Farklı soru tiplerini deneyimliyoruz." },
              { title: "Kişiselleştirilmiş Program", desc: "Her öğrencinin seviyesine ve hedefine özel program oluşturuyorum." },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card>
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <span className="text-sm font-bold text-primary">{i + 1}</span>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold mb-1">{item.title}</h3>
                      <p className="text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
