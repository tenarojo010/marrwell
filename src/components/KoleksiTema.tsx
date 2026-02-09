import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, CameraOff, Gem, Clock, Flower2, Landmark, Moon, Sparkles, ExternalLink, MessageCircle } from 'lucide-react';

const KoleksiTema = () => {
  const [activeCategory, setActiveCategory] = useState('Semua');

  const categories = [
    { name: 'Semua', icon: Sparkles },
    { name: 'Spesial Foto', icon: Camera },
    { name: 'Spesial Tanpa Foto', icon: CameraOff },
    { name: 'Minimalist Luxury', icon: Gem },
    { name: 'Premium Vintage', icon: Clock },
    { name: 'Romantic Floral', icon: Flower2 },
    { name: 'Adat', icon: Landmark },
    { name: 'Islamic Elegant', icon: Moon },
  ];

  const whatsappNumber = '6281234567890';

  const themesData = [
    {
      id: 1,
      title: 'MARRWELL SPESIAL 01',
      category: 'Spesial Foto',
      image: 'https://images.pexels.com/photos/2072179/pexels-photo-2072179.jpeg?auto=compress&cs=tinysrgb&w=800',
      previewLink: '#',
      badge: 'BEST SELLER'
    },
    {
      id: 2,
      title: 'MARRWELL SPESIAL 02',
      category: 'Spesial Foto',
      image: 'https://images.pexels.com/photos/2788792/pexels-photo-2788792.jpeg?auto=compress&cs=tinysrgb&w=800',
      previewLink: '#',
      badge: 'NEW'
    },
    {
      id: 3,
      title: 'MARRWELL SPESIAL 03',
      category: 'Spesial Foto',
      image: 'https://images.pexels.com/photos/2959192/pexels-photo-2959192.jpeg?auto=compress&cs=tinysrgb&w=800',
      previewLink: '#',
      badge: null
    },
    {
      id: 4,
      title: 'MARRWELL ELEGANT 01',
      category: 'Spesial Tanpa Foto',
      image: 'https://images.pexels.com/photos/3014856/pexels-photo-3014856.jpeg?auto=compress&cs=tinysrgb&w=800',
      previewLink: '#',
      badge: 'POPULAR'
    },
    {
      id: 5,
      title: 'MARRWELL ELEGANT 02',
      category: 'Spesial Tanpa Foto',
      image: 'https://images.pexels.com/photos/265722/pexels-photo-265722.jpeg?auto=compress&cs=tinysrgb&w=800',
      previewLink: '#',
      badge: null
    },
    {
      id: 6,
      title: 'MARRWELL ELEGANT 03',
      category: 'Spesial Tanpa Foto',
      image: 'https://images.pexels.com/photos/1729797/pexels-photo-1729797.jpeg?auto=compress&cs=tinysrgb&w=800',
      previewLink: '#',
      badge: 'NEW'
    },
    {
      id: 7,
      title: 'MARRWELL MINIMAL 01',
      category: 'Minimalist Luxury',
      image: 'https://images.pexels.com/photos/1444442/pexels-photo-1444442.jpeg?auto=compress&cs=tinysrgb&w=800',
      previewLink: '#',
      badge: 'EXCLUSIVE'
    },
    {
      id: 8,
      title: 'MARRWELL MINIMAL 02',
      category: 'Minimalist Luxury',
      image: 'https://images.pexels.com/photos/2403568/pexels-photo-2403568.jpeg?auto=compress&cs=tinysrgb&w=800',
      previewLink: '#',
      badge: null
    },
    {
      id: 9,
      title: 'MARRWELL MINIMAL 03',
      category: 'Minimalist Luxury',
      image: 'https://images.pexels.com/photos/1661181/pexels-photo-1661181.jpeg?auto=compress&cs=tinysrgb&w=800',
      previewLink: '#',
      badge: 'BEST SELLER'
    },
    {
      id: 10,
      title: 'MARRWELL VINTAGE 01',
      category: 'Premium Vintage',
      image: 'https://images.pexels.com/photos/1616403/pexels-photo-1616403.jpeg?auto=compress&cs=tinysrgb&w=800',
      previewLink: '#',
      badge: 'CLASSIC'
    },
    {
      id: 11,
      title: 'MARRWELL VINTAGE 02',
      category: 'Premium Vintage',
      image: 'https://images.pexels.com/photos/1729808/pexels-photo-1729808.jpeg?auto=compress&cs=tinysrgb&w=800',
      previewLink: '#',
      badge: null
    },
    {
      id: 12,
      title: 'MARRWELL VINTAGE 03',
      category: 'Premium Vintage',
      image: 'https://images.pexels.com/photos/2526105/pexels-photo-2526105.jpeg?auto=compress&cs=tinysrgb&w=800',
      previewLink: '#',
      badge: 'LIMITED'
    },
    {
      id: 13,
      title: 'MARRWELL FLORAL 01',
      category: 'Romantic Floral',
      image: 'https://images.pexels.com/photos/2397388/pexels-photo-2397388.jpeg?auto=compress&cs=tinysrgb&w=800',
      previewLink: '#',
      badge: 'ROMANTIC'
    },
    {
      id: 14,
      title: 'MARRWELL FLORAL 02',
      category: 'Romantic Floral',
      image: 'https://images.pexels.com/photos/1030945/pexels-photo-1030945.jpeg?auto=compress&cs=tinysrgb&w=800',
      previewLink: '#',
      badge: null
    },
    {
      id: 15,
      title: 'MARRWELL FLORAL 03',
      category: 'Romantic Floral',
      image: 'https://images.pexels.com/photos/2306281/pexels-photo-2306281.jpeg?auto=compress&cs=tinysrgb&w=800',
      previewLink: '#',
      badge: 'NEW'
    },
    {
      id: 16,
      title: 'MARRWELL ADAT 01',
      category: 'Adat',
      image: 'https://images.pexels.com/photos/3014856/pexels-photo-3014856.jpeg?auto=compress&cs=tinysrgb&w=800',
      previewLink: '#',
      badge: 'TRADITIONAL'
    },
    {
      id: 17,
      title: 'MARRWELL ADAT 02',
      category: 'Adat',
      image: 'https://images.pexels.com/photos/1699895/pexels-photo-1699895.jpeg?auto=compress&cs=tinysrgb&w=800',
      previewLink: '#',
      badge: null
    },
    {
      id: 18,
      title: 'MARRWELL ADAT 03',
      category: 'Adat',
      image: 'https://images.pexels.com/photos/2959192/pexels-photo-2959192.jpeg?auto=compress&cs=tinysrgb&w=800',
      previewLink: '#',
      badge: 'CULTURAL'
    },
    {
      id: 19,
      title: 'MARRWELL ISLAMIC 01',
      category: 'Islamic Elegant',
      image: 'https://images.pexels.com/photos/2828857/pexels-photo-2828857.jpeg?auto=compress&cs=tinysrgb&w=800',
      previewLink: '#',
      badge: 'ISLAMIC'
    },
    {
      id: 20,
      title: 'MARRWELL ISLAMIC 02',
      category: 'Islamic Elegant',
      image: 'https://images.pexels.com/photos/3014856/pexels-photo-3014856.jpeg?auto=compress&cs=tinysrgb&w=800',
      previewLink: '#',
      badge: null
    },
    {
      id: 21,
      title: 'MARRWELL ISLAMIC 03',
      category: 'Islamic Elegant',
      image: 'https://images.pexels.com/photos/1729797/pexels-photo-1729797.jpeg?auto=compress&cs=tinysrgb&w=800',
      previewLink: '#',
      badge: 'NEW'
    },
  ];

  const filteredThemes = activeCategory === 'Semua'
    ? themesData
    : themesData.filter(theme => theme.category === activeCategory);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.4,
        ease: 'easeOut',
      },
    },
  };

  const getWhatsAppLink = (themeName: string) => {
    const message = encodeURIComponent(`Halo MarrWell! Saya tertarik dengan tema "${themeName}". Bisa konsultasi lebih lanjut?`);
    return `https://wa.me/${whatsappNumber}?text=${message}`;
  };

  return (
    <section id="koleksi-tema" className="py-24 bg-ivory-warm relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="tema-pattern" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
              <circle cx="40" cy="40" r="1" fill="#D6B37C" />
              <circle cx="0" cy="0" r="1" fill="#D6B37C" />
              <circle cx="80" cy="0" r="1" fill="#D6B37C" />
              <circle cx="0" cy="80" r="1" fill="#D6B37C" />
              <circle cx="80" cy="80" r="1" fill="#D6B37C" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#tema-pattern)" />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <div className="inline-block">
            <h2 className="text-4xl md:text-5xl font-serif font-semibold text-emerald-deep mb-4">
              Koleksi Tema MarrWell
            </h2>
            <div className="h-1 w-24 bg-gold-champagne mx-auto rounded-full mb-4"></div>
          </div>
          <p className="text-lg text-brown-mocha max-w-2xl mx-auto leading-relaxed">
            Setiap tema dirancang dengan detail dan estetika kelas premium
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="flex flex-wrap justify-center gap-3 mb-16"
        >
          {categories.map((category, index) => {
            const Icon = category.icon;
            const isActive = activeCategory === category.name;
            return (
              <motion.button
                key={index}
                onClick={() => setActiveCategory(category.name)}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05, duration: 0.3 }}
                className={`group relative px-6 py-3 rounded-full font-medium transition-all duration-300 flex items-center gap-2 ${
                  isActive
                    ? 'bg-emerald-deep text-ivory-warm shadow-lg scale-105'
                    : 'bg-white text-emerald-deep hover:bg-emerald-deep/5 border border-emerald-deep/20 hover:border-emerald-deep/40'
                }`}
              >
                <Icon className={`w-4 h-4 transition-transform duration-300 ${isActive ? 'scale-110' : 'group-hover:scale-110'}`} />
                <span>{category.name}</span>
                {isActive && (
                  <motion.div
                    layoutId="activeCategory"
                    className="absolute inset-0 bg-emerald-deep rounded-full -z-10"
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                  />
                )}
              </motion.button>
            );
          })}
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredThemes.map((theme) => (
              <motion.div
                key={theme.id}
                variants={itemVariants}
                className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-sage-soft/30 hover:border-gold-champagne/50"
              >
                <a
                  href={theme.previewLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block relative h-64 overflow-hidden bg-gradient-to-br from-emerald-deep/10 to-gold-champagne/10"
                >
                  <img
                    src={theme.image}
                    alt={theme.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                  {theme.badge && (
                    <div className="absolute top-4 left-4 bg-emerald-deep text-ivory-warm px-4 py-2 rounded-full font-bold text-xs uppercase tracking-widest shadow-lg">
                      {theme.badge}
                    </div>
                  )}

                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="bg-white/90 backdrop-blur-sm rounded-full p-3">
                      <ExternalLink className="w-6 h-6 text-emerald-deep" />
                    </div>
                  </div>
                </a>

                <div className="p-6">
                  <h3 className="text-lg font-serif font-semibold text-emerald-deep group-hover:text-gold-champagne transition-colors duration-300 mb-4">
                    {theme.title}
                  </h3>

                  <div className="flex flex-col gap-2">
                    <a
                      href={theme.previewLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 bg-emerald-deep/10 text-emerald-deep px-4 py-2.5 rounded-lg font-semibold text-sm hover:bg-emerald-deep hover:text-ivory-warm transition-all duration-300"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>Lihat Contoh</span>
                    </a>
                    <a
                      href={getWhatsAppLink(theme.title)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 bg-gold-champagne text-emerald-deep px-4 py-2.5 rounded-lg font-semibold text-sm hover:bg-gold-champagne/90 transition-all duration-300 shadow-md hover:shadow-lg"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Order via WhatsApp</span>
                    </a>
                  </div>
                </div>

                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-deep via-gold-champagne to-emerald-deep transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {filteredThemes.length === 0 && (
          <div className="text-center py-16">
            <p className="text-brown-mocha text-lg">Tidak ada tema yang tersedia untuk kategori ini.</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default KoleksiTema;
