src/App.jsx
import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { motion } from "framer-motion";

export default function Website() {
  const [lang, setLang] = useState("tr");
  const [reviews, setReviews] = useState([]);

  const phone = "+77089505229";
  const waLink = `https://wa.me/${phone.replace(/[^0-9]/g, "")}`;

  const [posts] = useState([
    {
      id: 1,
      tr: { title: "Saç Ekimi Nedir?", content: "Saç ekimi modern bir mikrocerrahi işlemdir..." },
      en: { title: "What is Hair Transplant?", content: "Hair transplant is a modern microsurgical procedure..." },
      ru: { title: "Что такое пересадка волос?", content: "Пересадка волос — это микрохирургическая процедура..." },
      ar: { title: "ما هو زراعة الشعر؟", content: "زراعة الشعر هي عملية جراحية دقيقة حديثة..." }
    },
    {
      id: 2,
      tr: { title: "Diş Tedavisinde Yeni Yöntemler", content: "Günümüzde dijital diş hekimliği gelişmiştir..." },
      en: { title: "Modern Dental Treatments", content: "Digital dentistry has evolved significantly..." },
      ru: { title: "Современные стоматологические методы", content: "Цифровая стоматология значительно развилась..." },
      ar: { title: "أحدث علاجات الأسنان", content: "تطورت طب الأسنان الرقمي بشكل كبير..." }
    }
  ]);

  useEffect(() => {
    setReviews([
      { name: "Anna K.", text: "Harika bir deneyimdi." },
      { name: "Mohammed A.", text: "Çok profesyonel hizmet." },
      { name: "Elena V.", text: "Sonuçlar mükemmel." },
    ]);
  }, []);

  const translations = {
    tr: {
      title: "Sağlığınız için en doğru adres",
      desc: "Uluslararası hastalara premium sağlık hizmeti sunuyoruz.",
      contact: "İletişime Geç",
      services: "Hizmetlerimiz",
      why: "Neden Biz?",
      form: "Randevu Al",
      reviews: "Hasta Yorumları",
      blog: "Sağlık Blogu",
      whatsapp: "WhatsApp"
    },
    en: {
      title: "Your trusted partner in healthcare",
      desc: "We provide premium healthcare services for international patients.",
      contact: "Contact",
      services: "Services",
      why: "Why Us?",
      form: "Appointment",
      reviews: "Reviews",
      blog: "Health Blog",
      whatsapp: "WhatsApp"
    },
    ru: {
      title: "Ваш надежный партнер",
      desc: "Премиальные медицинские услуги",
      contact: "Контакт",
      services: "Услуги",
      why: "Почему мы",
      form: "Запись",
      reviews: "Отзывы",
      blog: "Блог",
      whatsapp: "WhatsApp"
    },
    ar: {
      title: "شريكك الطبي الموثوق",
      desc: "خدمات طبية متميزة",
      contact: "تواصل",
      services: "الخدمات",
      why: "لماذا نحن",
      form: "حجز",
      reviews: "التقييمات",
      blog: "مدونة صحية",
      whatsapp: "واتساب"
    }
  };

  const t = translations[lang];

  return (
    <div className="min-h-screen bg-white text-gray-800" dir={lang === "ar" ? "rtl" : "ltr"}>

      {/* Navbar */}
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="flex justify-between items-center p-4 shadow-md sticky top-0 bg-white z-50"
      >
        <h1 className="text-xl font-bold">ALATAO HEALTH</h1>
        <div className="space-x-2">
          {['tr','en','ru','ar'].map(l => (
            <Button key={l} onClick={() => setLang(l)}>{l.toUpperCase()}</Button>
          ))}
        </div>
      </motion.div>

      {/* Hero */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="text-center py-24 px-6 bg-gradient-to-r from-blue-50 to-blue-100"
      >
        <h2 className="text-5xl font-bold mb-4">{t.title}</h2>
        <p className="mb-6 text-lg">{t.desc}</p>
        <a href={waLink} target="_blank">
          <Button className="bg-green-500 text-white px-6 py-3 hover:scale-105 transition">
            {t.whatsapp}
          </Button>
        </a>
      </motion.div>

      {/* Blog */}
      <div className="p-10">
        <h2 className="text-3xl font-bold mb-6 text-center">{t.blog}</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {posts.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <Card className="hover:shadow-xl transition">
                <CardContent className="p-6">
                  <h3 className="font-bold text-xl mb-2">{p[lang].title}</h3>
                  <p className="text-sm text-gray-600">{p[lang].content}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Reviews */}
      <div className="p-10 bg-gray-50">
        <h2 className="text-3xl font-bold mb-6 text-center">{t.reviews}</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <motion.div key={i} whileHover={{ scale: 1.05 }}>
              <Card>
                <CardContent className="p-6">
                  <p>“{r.text}”</p>
                  <h4 className="font-bold mt-2">- {r.name}</h4>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Form */}
      <div className="bg-blue-50 p-10">
        <h2 className="text-3xl font-bold mb-6 text-center">{t.form}</h2>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-xl mx-auto space-y-4">
          <Input placeholder="Ad Soyad" />
          <Input placeholder="Telefon" />
          <Textarea placeholder="Mesaj" />
          <Button className="w-full hover:scale-105 transition">{t.contact}</Button>
        </motion.div>
      </div>

      {/* WhatsApp */}
      <a href={waLink} target="_blank" className="fixed bottom-5 right-5">
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="bg-green-500 text-white px-5 py-3 rounded-full shadow-lg"
        >
          WhatsApp
        </motion.div>
      </a>

      {/* Footer */}
      <div className="text-center p-6 bg-gray-100">
        <p>© 2026 ALATAO HEALTH</p>
      </div>
    </div>
  );
}
