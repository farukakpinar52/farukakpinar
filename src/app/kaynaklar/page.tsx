"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Download, FileText, Video, Filter } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { resources } from "@/lib/data";

export default function Kaynaklar() {
  const [typeFilter, setTypeFilter] = useState<string>("Tümü");
  const [categoryFilter, setCategoryFilter] = useState<string>("Tümü");

  const types = ["Tümü", "PDF", "Video"];
  const categories = ["Tümü", "TYT", "AYT", "LGS"];

  const filtered = resources.filter((r) => {
    const matchesType = typeFilter === "Tümü" || r.type === typeFilter;
    const matchesCat = categoryFilter === "Tümü" || r.category === categoryFilter;
    return matchesType && matchesCat;
  });

  return (
    <div className="pt-24 pb-20">
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(6,182,212,0.1),transparent_60%)]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Kaynaklar"
            subtitle="PDF dokümanları, konu anlatımları, soru bankaları ve video kaynakları"
          />

          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Tür:</span>
              {types.map((t) => (
                <button
                  key={t}
                  onClick={() => setTypeFilter(t)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                    typeFilter === t
                      ? "bg-primary text-white"
                      : "glass text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">Kategori:</span>
              {categories.map((c) => (
                <button
                  key={c}
                  onClick={() => setCategoryFilter(c)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                    categoryFilter === c
                      ? "bg-secondary text-white"
                      : "glass text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          {/* Resources Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filtered.map((resource, i) => (
                <motion.div
                  key={resource.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card className="h-full flex flex-col">
                    <div className="flex items-start justify-between mb-4">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                        resource.type === "PDF" ? "bg-red-500/10" : "bg-blue-500/10"
                      }`}>
                        {resource.type === "PDF" ? (
                          <FileText className="w-6 h-6 text-red-400" />
                        ) : (
                          <Video className="w-6 h-6 text-blue-400" />
                        )}
                      </div>
                      <div className="flex gap-2">
                        <span className="px-2 py-1 rounded text-xs font-medium bg-primary/10 text-primary">
                          {resource.category}
                        </span>
                        <span className="px-2 py-1 rounded text-xs font-medium bg-secondary/10 text-secondary">
                          {resource.difficulty}
                        </span>
                      </div>
                    </div>

                    <h3 className="text-lg font-semibold mb-2">{resource.title}</h3>
                    <p className="text-sm text-muted-foreground mb-2">
                      <span className="font-medium">{resource.subject}</span>
                    </p>
                    <p className="text-sm text-muted-foreground mb-6 flex-1">
                      {resource.description}
                    </p>

                    <Button variant="outline" size="sm" className="w-full">
                      <Download className="w-4 h-4 mr-2" />
                      {resource.type === "PDF" ? "İndir" : "İzle"}
                    </Button>
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg">Seçilen filtrelere uygun kaynak bulunamadı.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
