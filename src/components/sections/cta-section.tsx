"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CtaSection() {
  return (
    <section className="py-20 md:py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-secondary/10 to-accent-cyan/10" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(59,130,246,0.1),transparent_70%)]" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-primary mb-6">
            <Sparkles className="w-4 h-4" />
            <span>Ücretsiz Röntgen Testi</span>
          </div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Matematik Seviyenizi{" "}
            <span className="gradient-text">Hemen Öğrenin</span>
          </h2>

          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Röntgen testimizi çözerek matematik temelinizdeki güçlü ve zayıf yönleri keşfedin.
            Size özel analiz raporunuz hemen hazırlansın.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/roentgen">
              <Button variant="gradient" size="lg">
                Röntgen Testine Başla
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
            <Link href="/iletisim">
              <Button variant="outline" size="lg">
                İletişime Geç
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
