export const siteConfig = {
  name: "Faruk Akpınar",
  title: "Matematik Öğretmeni",
  description: "Matematiği ezberle değil, mantığını anlayarak öğren.",
  url: "https://farukakpinar.me",
  email: "info@farukakpinar.me",
  phone: "+90 555 555 55 55",
  address: "İstanbul, Türkiye",
  social: {
    youtube: "https://youtube.com/@farukakpinar",
    instagram: "https://instagram.com/farukakpinar",
    twitter: "https://twitter.com/farukakpinar",
    linkedin: "https://linkedin.com/in/farukakpinar",
  },
};

export const stats = [
  { label: "Yıllık Deneyim", value: "15+", suffix: "yıl" },
  { label: "Öğrenci", value: "5000+", suffix: "" },
  { label: "Başarı Oranı", value: "%95", suffix: "" },
  { label: "Blog Yazısı", value: "200+", suffix: "" },
];

export const navLinks = [
  { href: "/", label: "Ana Sayfa" },
  { href: "/hakkimda", label: "Hakkımda" },
  { href: "/blog", label: "Blog" },
  { href: "/kaynaklar", label: "Kaynaklar" },
  { href: "/galeri", label: "Galeri" },
  { href: "/yorumlar", label: "Yorumlar" },
  { href: "/roentgen", label: "Röntgen" },
  { href: "/iletisim", label: "İletişim" },
];

export const blogCategories = [
  "Tümü",
  "TYT",
  "AYT",
  "LGS",
  "Matematik Mantığı",
  "Çalışma Teknikleri",
  "Motivasyon",
  "Sınav Stratejileri",
];

export const blogPosts = [
  {
    id: 1,
    title: "TYT Matematik'te Yapılan 10 Kritik Hata",
    slug: "tyt-matematik-10-kritik-hata",
    excerpt: "TYT matematik sınavında öğrencilerin en sık yaptığı hataları ve bunlardan nasıl kaçınılacağını detaylıca inceliyoruz.",
    category: "TYT",
    tags: ["TYT", "Sınav", "Hata Analizi"],
    date: "2026-05-15",
    readTime: "8 dk",
    image: "/images/blog/tyt-hatalar.jpg",
  },
  {
    id: 2,
    title: "Fonksiyonlar Konusunu Nasıl Öğrenmeli?",
    slug: "fonksiyonlar-konusu-nasil-ogrenmeli",
    excerpt: "Fonksiyonlar, matematikteki en temel konulardan biridir. Bu yazıda adım adım fonksiyonları nasıl öğrenebileceğinizi anlatıyorum.",
    category: "AYT",
    tags: ["AYT", "Fonksiyonlar", "Konu Anlatımı"],
    date: "2026-05-10",
    readTime: "12 dk",
    image: "/images/blog/fonksiyonlar.jpg",
  },
  {
    id: 3,
    title: "LGS Matematik İçin 30 Günlük Çalışma Planı",
    slug: "lgs-matematik-30-gunluk-calisma-plani",
    excerpt: "LGS'ye hazırlanan öğrenciler için günlük planlanmış, uygulamaya hazır 30 günlük matematik çalışma programı.",
    category: "LGS",
    tags: ["LGS", "Çalışma Planı", "Hazırlık"],
    date: "2026-05-05",
    readTime: "10 dk",
    image: "/images/blog/lgs-plan.jpg",
  },
  {
    id: 4,
    title: "Matematikte Motivasyonu Nasıl Korursunuz?",
    slug: "matematikte-motivasyon-nasil-korunur",
    excerpt: "Matematik çalışırken motivasyonunuzu kaybetmemeniz için bilimsel yöntemler ve pratik öneriler.",
    category: "Motivasyon",
    tags: ["Motivasyon", "Psikoloji", "Başarı"],
    date: "2026-04-28",
    readTime: "6 dk",
    image: "/images/blog/motivasyon.jpg",
  },
  {
    id: 5,
    title: "Limit ve Süreklilik: Temel Kavramlar",
    slug: "limit-sureklilik-temel-kavramlar",
    excerpt: "AYT matematiğin kilit konusu limit ve sürekliliği sıfırdan anlatıyorum.",
    category: "AYT",
    tags: ["AYT", "Limit", "Süreklilik"],
    date: "2026-04-20",
    readTime: "15 dk",
    image: "/images/blog/limit.jpg",
  },
  {
    id: 6,
    title: "Sınav Stratejisi: Zaman Yönetimi",
    slug: "sinav-stratejisi-zaman-yonetimi",
    excerpt: "Sınavda süreyi etkin kullanarak net sayınızı nasıl artırırsınız? Pratik zaman yönetimi teknikleri.",
    category: "Sınav Stratejileri",
    tags: ["Sınav", "Zaman Yönetimi", "Strateji"],
    date: "2026-04-15",
    readTime: "7 dk",
    image: "/images/blog/zaman-yonetimi.jpg",
  },
];

export const testimonials = [
  {
    id: 1,
    name: "Ayşe Yılmaz",
    role: "Öğrenci - TYT 2025",
    content: "Faruk hocam sayesinde matematik korkumu yendim. TYT'de 35 net yaptım, geçen sene 12'ydi. Hayatımı değiştirdi!",
    rating: 5,
    image: "/images/testimonials/student-1.jpg",
  },
  {
    id: 2,
    name: "Mehmet Kaya",
    role: "Öğrenci - AYT 2025",
    content: "Fonksiyonları hiçbir zaman anlayamamıştım. Faruk hocamın yöntemiyle hem anladım hem de sevdim. AYT matematik 40 net!",
    rating: 5,
    image: "/images/testimonials/student-2.jpg",
  },
  {
    id: 3,
    name: "Zeynep Demir",
    role: "Veli",
    content: "Oğlum matematikten nefret ediyordu. Faruk bey ile çalıştıktan sonra matematik en sevdiği ders oldu. Çok teşekkür ederiz.",
    rating: 5,
    image: "/images/testimonials/parent-1.jpg",
  },
  {
    id: 4,
    name: "Ali Öztürk",
    role: "Öğrenci - LGS 2025",
    content: "LGS'de matematik full çektim! Faruk hocamın soru çözüm teknikleri inanılmaz. Herkese tavsiye ederim.",
    rating: 5,
    image: "/images/testimonials/student-3.jpg",
  },
  {
    id: 5,
    name: "Fatma Aydın",
    role: "Veli",
    content: "Kızım Faruk hocam ile çalıştıktan sonra özgüveni çok arttı. Sadece matematik değil, hayata bakışı da değişti.",
    rating: 5,
    image: "/images/testimonials/parent-2.jpg",
  },
];

export const faqItems = [
  {
    question: "Dersler online mı yapılıyor?",
    answer: "Evet, derslerim hem online hem de yüzyüze olarak yapılmaktadır. Online dersler için Zoom veya Google Meet kullanmaktayım. Yüzyüze dersler için İstanbul'daki dershanemde görüşebiliriz.",
  },
  {
    question: "PDF içerikleri ücretli mi?",
    answer: "Blog bölümündeki konu anlatımları ve bazı kaynaklar ücretsizdir. Detaylı soru bankaları ve deneme sınavları premium içerik olarak sunulmaktadır.",
  },
  {
    question: "Birebir ders veriliyor mu?",
    answer: "Evet, birebir özel ders veriyorum. Öğrencinin seviyesine göre kişiselleştirilmiş program oluşturuyorum. Detaylı bilgi için iletişime geçebilirsiniz.",
  },
  {
    question: "Röntgen testi nasıl çalışır?",
    answer: "Röntgen testimiz, öğrencinin matematik temelini analiz eden kapsamlı bir değerlendirme sistemidir. Online testi çözdükten sonra konu bazlı eksikleriniz grafiksel olarak gösterilir ve size özel bir rapor oluşturulur.",
  },
  {
    question: "Hangi sınıflara ders veriyorsunuz?",
    answer: "Ortaokul (6-8. sınıf), Lise (9-12. sınıf) ve üniversite hazırlık (TYT-AYT) öğrencilerine ders vermekteyim. LGS, TYT ve AYT sınavlarına hazırlık özel programlarım bulunmaktadır.",
  },
  {
    question: "Dersler ne kadar sürüyor?",
    answer: "Birebir derslerim 90 dakika sürmektedir. Grup dersleri ise 120 dakika olarak planlanmaktadır. Ders araları dahil değildir.",
  },
];

export const resources = [
  {
    id: 1,
    title: "TYT Matematik Deneme Sınavı 1",
    type: "PDF",
    category: "TYT",
    subject: "Genel Tekrar",
    difficulty: "Orta",
    description: "TYT formatında 40 soruluk deneme sınavı",
    downloadUrl: "#",
  },
  {
    id: 2,
    title: "Fonksiyonlar Konu Anlatımı",
    type: "PDF",
    category: "AYT",
    subject: "Fonksiyonlar",
    difficulty: "Başlangıç",
    description: "Fonksiyonlar konusunun detaylı anlatımı",
    downloadUrl: "#",
  },
  {
    id: 3,
    title: "LGS Geometri Soru Bankası",
    type: "PDF",
    category: "LGS",
    subject: "Geometri",
    difficulty: "İleri",
    description: "LGS düzeyinde 100 geometri sorusu",
    downloadUrl: "#",
  },
  {
    id: 4,
    title: "Limit ve Süreklilik Video Serisi",
    type: "Video",
    category: "AYT",
    subject: "Limit",
    difficulty: "Orta",
    description: "8 videoluk limit ve süreklilik serisi",
    downloadUrl: "#",
  },
  {
    id: 5,
    title: "TYT Matematik Soru Bankası",
    type: "PDF",
    category: "TYT",
    subject: "Genel",
    difficulty: "Orta",
    description: "200 soruluk kapsamlı TYT soru bankası",
    downloadUrl: "#",
  },
  {
    id: 6,
    title: "Sayılar Konu Anlatımı",
    type: "Video",
    category: "TYT",
    subject: "Sayılar",
    difficulty: "Başlangıç",
    description: "Temel sayılar konusu video anlatımı",
    downloadUrl: "#",
  },
];

export const projects = [
  {
    id: 1,
    title: "Matematik Röntgen Sistemi",
    description: "Öğrencilerin matematik seviyelerini analiz eden AI destekli platform",
    tags: ["Next.js", "AI", "Analiz"],
    image: "/images/projects/roentgen.jpg",
    link: "/roentgen",
  },
  {
    id: 2,
    title: "Online Sınav Sistemi",
    description: "Zamanlı, çoktan seçmeli online sınav uygulaması",
    tags: ["React", "Node.js", "MongoDB"],
    image: "/images/projects/exam.jpg",
    link: "#",
  },
  {
    id: 3,
    title: "Soru Bankası Uygulaması",
    description: "Konulara göre filtrelenen interaktif soru bankası",
    tags: ["TypeScript", "PostgreSQL"],
    image: "/images/projects/question-bank.jpg",
    link: "#",
  },
  {
    id: 4,
    title: "Öğrenci Takip Paneli",
    description: "Öğrenci ilerlemesini takip eden dashboard uygulaması",
    tags: ["Next.js", "Charts", "API"],
    image: "/images/projects/dashboard.jpg",
    link: "#",
  },
];

export const timeline = [
  {
    year: "2010",
    title: "İstanbul Üniversitesi - Matematik",
    description: "Matematik bölümünden onur derecesiyle mezun oldum.",
  },
  {
    year: "2011",
    title: "Formasyon Eğitimi",
    description: "Pedagojik formasyon eğitimimi tamamladım.",
  },
  {
    year: "2012",
    title: "İlk Görev Yeri",
    description: "İstanbul'da bir özel okulda matematik öğretmeni olarak göreve başladım.",
  },
  {
    year: "2015",
    title: "Yüksek Lisans",
    description: "Matematik Eğitimi alanında yüksek lisansımı tamamladım.",
  },
  {
    year: "2018",
    title: "Dijital Eğitim Girişimi",
    description: "Online matematik eğitim platformumu kurdum.",
  },
  {
    year: "2020",
    title: "5000+ Öğrenci",
    description: "Online ve yüzyüze toplam 5000'den fazla öğrenciye ulaştım.",
  },
  {
    year: "2024",
    title: "AI Destekli Analiz",
    description: "Matematik Röntgen sistemini geliştirdim.",
  },
];
