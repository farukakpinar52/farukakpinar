"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, BookOpen, BarChart3, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { stats } from "@/lib/data";
import { AnimatedCounter } from "@/components/ui/animated-counter";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 gradient-bg">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(59,130,246,0.15),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(139,92,246,0.1),transparent_50%)]" />
      </div>

      {/* Floating orbs */}
      <div className="absolute top-20 right-20 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 left-20 w-96 h-96 bg-secondary/10 rounded-full blur-3xl animate-pulse" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-primary mb-6"
            >
              <Star className="w-4 h-4" />
              <span>15 Yıllık Deneyim</span>
            </motion.div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight mb-6">
              Matematiği{" "}
              <span className="gradient-text">ezberle değil,</span>
              <br />
              mantığını anlayarak öğren.
            </h1>

            <p className="text-lg text-muted-foreground mb-8 max-w-lg">
              TYT, AYT ve LGS hazırlıkta uzman matematik öğretmeni. Kişiselleştirilmiş eğitim yaklaşımıyla öğrencilerimi hedeflerine taşıyorum.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link href="/roentgen">
                <Button variant="gradient" size="lg">
                  <BarChart3 className="w-5 h-5 mr-2" />
                  Röntgen Testi Çöz
                </Button>
              </Link>
              <Link href="/blog">
                <Button variant="outline" size="lg">
                  <BookOpen className="w-5 h-5 mr-2" />
                  Blog Yazılarını Oku
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>
          </motion.div>

          {/* Right Content - Profile Card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            className="hidden lg:flex justify-center"
          >
            <div className="relative">
              <div className="w-80 h-80 rounded-3xl bg-gradient-to-br from-primary/20 to-secondary/20 border border-glass-border flex items-center justify-center glow overflow-hidden">
                <div className="text-center">
                  <div className="w-32 h-32 rounded-full bg-gradient-to-br from-primary to-secondary mx-auto mb-4 flex items-center justify-center">
                    <span className="text-5xl font-bold text-white">FA</span>
                  </div>
                  <h3 className="text-xl font-bold">Faruk Akpınar</h3>
                  <p className="text-muted-foreground text-sm mt-1">Matematik Öğretmeni</p>
                </div>
              </div>
              {/* Floating badges */}
              <motion.div
                animate={{ y: [-5, 5, -5] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -top-4 -right-4 px-4 py-2 glass-card text-sm font-semibold text-primary"
              >
                %95 Başarı
              </motion.div>
              <motion.div
                animate={{ y: [5, -5, 5] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -bottom-4 -left-4 px-4 py-2 glass-card text-sm font-semibold text-secondary"
              >
                5000+ Öğrenci
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className="glass-card p-6 text-center hover:border-primary/30 transition-all duration-300"
            >
              <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">
                <AnimatedCounter value={stat.value} suffix={stat.value.includes("%") ? "" : stat.suffix} />
                {stat.value.includes("%") && "%"}
              </div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
