"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Clock, Calendar, Tag, Share2, BookOpen } from "lucide-react";
import { Card } from "@/components/ui/card";
import { blogPosts } from "@/lib/data";

export default function BlogPost() {
  const params = useParams();
  const slug = params.slug as string;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="pt-24 pb-20 flex items-center justify-center min-h-screen">
        <div className="text-center">
          <h1 className="text-4xl font-bold gradient-text mb-4">Yazı Bulunamadı</h1>
          <p className="text-muted-foreground mb-8">Aradığınız blog yazısı bulunamadı.</p>
          <Link href="/blog" className="text-primary hover:text-primary-light">
            &larr; Blog&apos;a Dön
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-20">
      <section className="relative py-12 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(59,130,246,0.08),transparent_60%)]" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back */}
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary mb-8 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Blog&apos;a Dön
          </Link>

          <motion.article
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {/* Header */}
            <div className="mb-8">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary">
                  {post.category}
                </span>
                <span className="flex items-center gap-1 text-sm text-muted-foreground">
                  <Calendar className="w-4 h-4" />
                  {new Date(post.date).toLocaleDateString("tr-TR")}
                </span>
                <span className="flex items-center gap-1 text-sm text-muted-foreground">
                  <Clock className="w-4 h-4" />
                  {post.readTime} okuma
                </span>
              </div>

              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
                {post.title}
              </h1>

              <p className="text-lg text-muted-foreground">
                {post.excerpt}
              </p>
            </div>

            {/* Featured Image Placeholder */}
            <div className="h-64 md:h-80 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 mb-8 flex items-center justify-center">
              <BookOpen className="w-16 h-16 text-primary/30" />
            </div>

            {/* Content */}
            <Card className="mb-8">
              <div className="prose prose-invert max-w-none">
                <p>
                  {post.excerpt}
                </p>

                <h2>Giriş</h2>
                <p>
                  Bu yazıda {post.title.toLowerCase()} konusunu detaylıca inceleyeceğiz.
                  Matematikte başarılı olmanın temel kurallarından biri, konuları ezberlemek yerine
                  mantığını kavramaktır. Bu yaklaşımla hem sınavlarda hem de günlük hayatta
                  matematiksel düşünme becerinizi geliştirebilirsiniz.
                </p>

                <h2>Konunun Önemi</h2>
                <p>
                  {post.category} sınavında bu konu sıkça karşımıza çıkmaktadır. Son 5 yılın
                  sınav sorularını analiz ettiğimizde, bu konudan her yıl en az 2-3 soru
                  sorulduğunu görüyoruz. Bu nedenle konuyu iyi kavramak, sınav başarınız için
                  kritik öneme sahiptir.
                </p>

                <h2>Adım Adım Yaklaşım</h2>
                <p>
                  Konuyu öğrenirken aşağıdaki adımları takip etmenizi öneriyorum:
                </p>
                <ol>
                  <li>Temel kavramları iyi anlayın</li>
                  <li>Örnek soruları çözerek pekiştirin</li>
                  <li>Farklı soru tiplerini deneyimleyin</li>
                  <li>Zor sorulara geçmeden önce kolay soruları tamamlayın</li>
                  <li>Düzenli tekrar yaparak kalıcı öğrenme sağlayın</li>
                </ol>

                <h2>Örnek Soru Çözümü</h2>
                <p>
                  Aşağıda bu konudan çıkmış tipik bir soru örneğini ve çözümünü bulabilirsiniz.
                  Soruyu önce kendiniz çözmeyi deneyin, ardından çözümü kontrol edin.
                </p>

                <h2>Sonuç</h2>
                <p>
                  Bu konuyu düzenli pratik yaparak kolayca öğrenebilirsiniz. Unutmayın,
                  matematik sabır ve pratik işidir. Sorularınız olursa iletişim bölümünden
                  bana ulaşabilirsiniz.
                </p>
              </div>
            </Card>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-8">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="flex items-center gap-1 px-3 py-1.5 rounded-lg glass text-sm text-muted-foreground"
                >
                  <Tag className="w-3 h-3" />
                  {tag}
                </span>
              ))}
            </div>

            {/* Share */}
            <Card>
              <div className="flex items-center justify-between">
                <span className="font-medium flex items-center gap-2">
                  <Share2 className="w-4 h-4 text-primary" />
                  Bu Yazıyı Paylaş
                </span>
                <div className="flex gap-2">
                  <button className="px-4 py-2 rounded-lg bg-muted hover:bg-primary/10 hover:text-primary text-sm transition-colors">
                    Twitter
                  </button>
                  <button className="px-4 py-2 rounded-lg bg-muted hover:bg-primary/10 hover:text-primary text-sm transition-colors">
                    WhatsApp
                  </button>
                  <button className="px-4 py-2 rounded-lg bg-muted hover:bg-primary/10 hover:text-primary text-sm transition-colors">
                    Kopyala
                  </button>
                </div>
              </div>
            </Card>
          </motion.article>
        </div>
      </section>
    </div>
  );
}
