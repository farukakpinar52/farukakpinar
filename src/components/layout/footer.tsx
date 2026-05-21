"use client";

import Link from "next/link";
import { GraduationCap, Mail, Phone, MapPin, Video, Camera, MessageCircle, Briefcase } from "lucide-react";
import { siteConfig, navLinks } from "@/lib/data";

export function Footer() {
  return (
    <footer className="border-t border-border bg-background/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="text-lg font-bold gradient-text">Faruk Akpınar</span>
                <span className="block text-xs text-muted-foreground -mt-1">Matematik Öğretmeni</span>
              </div>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Matematiği ezberle değil, mantığını anlayarak öğren. 15 yıllık deneyimimle öğrencilerimi başarıya taşıyorum.
            </p>
            <div className="flex gap-3">
              <a href={siteConfig.social.youtube} target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-lg bg-muted flex items-center justify-center hover:bg-primary/20 hover:text-primary transition-all">
                <Video className="w-4 h-4" />
              </a>
              <a href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-lg bg-muted flex items-center justify-center hover:bg-primary/20 hover:text-primary transition-all">
                <Camera className="w-4 h-4" />
              </a>
              <a href={siteConfig.social.twitter} target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-lg bg-muted flex items-center justify-center hover:bg-primary/20 hover:text-primary transition-all">
                <MessageCircle className="w-4 h-4" />
              </a>
              <a href={siteConfig.social.linkedin} target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-lg bg-muted flex items-center justify-center hover:bg-primary/20 hover:text-primary transition-all">
                <Briefcase className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider mb-4">Hızlı Bağlantılar</h3>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-muted-foreground hover:text-primary text-sm transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider mb-4">Blog Kategorileri</h3>
            <ul className="space-y-2">
              {["TYT", "AYT", "LGS", "Matematik Mantığı", "Çalışma Teknikleri", "Motivasyon"].map((cat) => (
                <li key={cat}>
                  <Link href="/blog" className="text-muted-foreground hover:text-primary text-sm transition-colors">
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider mb-4">İletişim</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                <a href={`mailto:${siteConfig.email}`} className="text-muted-foreground hover:text-primary text-sm transition-colors">
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                <a href={`tel:${siteConfig.phone}`} className="text-muted-foreground hover:text-primary text-sm transition-colors">
                  {siteConfig.phone}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                <span className="text-muted-foreground text-sm">{siteConfig.address}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground text-sm">
            &copy; {new Date().getFullYear()} Faruk Akpınar. Tüm hakları saklıdır.
          </p>
          <div className="flex gap-6">
            <Link href="/gizlilik" className="text-muted-foreground hover:text-primary text-sm transition-colors">
              Gizlilik
            </Link>
            <Link href="/kvkk" className="text-muted-foreground hover:text-primary text-sm transition-colors">
              KVKK
            </Link>
            <Link href="/cerez-politikasi" className="text-muted-foreground hover:text-primary text-sm transition-colors">
              Çerez Politikası
            </Link>
            <Link href="/kullanim-kosullari" className="text-muted-foreground hover:text-primary text-sm transition-colors">
              Kullanım Koşulları
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
