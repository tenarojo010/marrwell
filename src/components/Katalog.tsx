import { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, MessageCircle, Filter } from 'lucide-react';

const Katalog = () => {
  const [activeCategory, setActiveCategory] = useState('Semua');

  const categories = [
    'Semua',
    'Spesial Foto',
    'Spesial Tanpa Foto',
    'Minimalist Luxury',
    'Premium Vintage',
    'Romantic Floral',
    'Adat',
    'Islamic Elegant',
  ];

  const whatsappNumber = '6281234567890';

  const catalogs = [
    {
      id: 1,
      title: 'MARRWELL SPESIAL 01',
      category: 'Spesial Foto',
      image: 'https://images.pexels.com/photos/2738071/pexels-photo-2738071.jpeg?auto=compress&cs=tinysrgb&w=800',
      previewLink: '#',
      badge: 'BEST SELLER',
      badgeColor: 'bg-emerald-deep text-ivory-warm'
    },
    {
      id: 2,
      title: 'MARRWELL SPESIAL 02',
      category: 'Spesial Foto',
      image: 'https://images.pexels.com/photos/2693208/pexels-photo-2693208.jpeg?auto=compress&cs=tinysrgb&w=800',
      previewLink: '#',
      badge: 'NEW',
      badgeColor: 'bg-gold-champagne text-emerald-deep'
    },
    {
      id: 3,
      title: 'MARRWELL SPESIAL 03',
      category: 'Spesial Foto',
      image: 'https://images.pexels.com/photos/2773804/pexels-photo-2773804.jpeg?auto=compress&cs=tinysrgb&w=800',
      previewLink: '#',
      badge: null,
      badgeColor: ''
    },
    {
      id: 4,
      title: 'MARRWELL ELEGANT 01',
      category: 'Spesial Tanpa Foto',
      image: 'https://images.pexels.com/photos/1462808/pexels-photo-1462808.jpeg?auto=compress&cs=tinysrgb&w=800',
      previewLink: '#',
      badge: 'POPULAR',
      badgeColor: 'bg-sage-soft text-emerald-deep'
    },
    {
      id: 5,
      title: 'MARRWELL ELEGANT 02',
      category: 'Spesial Tanpa Foto',
      image: 'https://images.pexels.com/photos/1721934/pexels-photo-1721934.jpeg?auto=compress&cs=tinysrgb&w=800',
      previewLink: '#',
      badge: 'NEW',
      badgeColor: 'bg-gold-champagne text-emerald-deep'
    },
    {
      id: 6,
      title: 'MARRWELL ELEGANT 03',
      category: 'Spesial Tanpa Foto',
      image: 'https://images.pexels.com/photos/1699895/pexels-photo-1699895.jpeg?auto=compress&cs=tinysrgb&w=800',
      previewLink: '#',
      badge: null,
      badgeColor: ''
    },
    {
      id: 7,
      title: 'MARRWELL MINIMAL 01',
      category: 'Minimalist Luxury',
      image: 'https://images.pexels.com/photos/2828857/pexels-photo-2828857.jpeg?auto=compress&cs=tinysrgb&w=800',
      previewLink: '#',
      badge: 'EXCLUSIVE',
      badgeColor: 'bg-emerald-deep text-ivory-warm'
    },
    {
      id: 8,
      title: 'MARRWELL MINIMAL 02',
      category: 'Minimalist Luxury',
      image: 'https://images.pexels.com/photos/2220316/pexels-photo-2220316.jpeg?auto=compress&cs=tinysrgb&w=800',
      previewLink: '#',
      badge: 'BEST SELLER',
      badgeColor: 'bg-emerald-deep text-ivory-warm'
    },
    {
      id: 9,
      title: 'MARRWELL MINIMAL 03',
      category: 'Minimalist Luxury',
      image: 'https://images.pexels.com/photos/2072179/pexels-photo-2072179.jpeg?auto=compress&cs=tinysrgb&w=800',
      previewLink: '#',
      badge: null,
      badgeColor: ''
    },
    {
      id: 10,
      title: 'MARRWELL VINTAGE 01',
      category: 'Premium Vintage',
      image: 'https://images.pexels.com/photos/2788792/pexels-photo-2788792.jpeg?auto=compress&cs=tinysrgb&w=800',
      previewLink: '#',
      badge: 'CLASSIC',
      badgeColor: 'bg-sage-soft text-emerald-deep'
    },
    {
      id: 11,
      title: 'MARRWELL VINTAGE 02',
      category: 'Premium Vintage',
      image: 'https://images.pexels.com/photos/2959192/pexels-photo-2959192.jpeg?auto=compress&cs=tinysrgb&w=800',
      previewLink: '#',
      badge: 'LIMITED',
      badgeColor: 'bg-gold-champagne text-emerald-deep'
    },
    {
      id: 12,
      title: 'MARRWELL VINTAGE 03',
      category: 'Premium Vintage',
      image: 'https://images.pexels.com/photos/3014856/pexels-photo-3014856.jpeg?auto=compress&cs=tinysrgb&w=800',
      previewLink: '#',
      badge: null,
      badgeColor: ''
    },
    {
      id: 13,
      title: 'MARRWELL FLORAL 01',
      category: 'Romantic Floral',
      image: 'https://images.pexels.com/photos/265722/pexels-photo-265722.jpeg?auto=compress&cs=tinysrgb&w=800',
      previewLink: '#',
      badge: 'ROMANTIC',
      badgeColor: 'bg-sage-soft text-emerald-deep'
    },
    {
      id: 14,
      title: 'MARRWELL FLORAL 02',
      category: 'Romantic Floral',
      image: 'https://images.pexels.com/photos/1729797/pexels-photo-1729797.jpeg?auto=compress&cs=tinysrgb&w=800',
      previewLink: '#',
      badge: 'NEW',
      badgeColor: 'bg-gold-champagne text-emerald-deep'
    },
    {
      id: 15,
      title: 'MARRWELL FLORAL 03',
      category: 'Romantic Floral',
      image: 'https://images.pexels.com/photos/1444442/pexels-photo-1444442.jpeg?auto=compress&cs=tinysrgb&w=800',
      previewLink: '#',
      badge: null,
      badgeColor: ''
    },
    {
      id: 16,
      title: 'MARRWELL ADAT 01',
      category: 'Adat',
      image: 'https://images.pexels.com/photos/2403568/pexels-photo-2403568.jpeg?auto=compress&cs=tinysrgb&w=800',
      previewLink: '#',
      badge: 'TRADITIONAL',
      badgeColor: 'bg-emerald-deep text-ivory-warm'
    },
    {
      id: 17,
      title: 'MARRWELL ADAT 02',
      category: 'Adat',
      image: 'https://images.pexels.com/photos/1661181/pexels-photo-1661181.jpeg?auto=compress&cs=tinysrgb&w=800',
      previewLink: '#',
      badge: 'CULTURAL',
      badgeColor: 'bg-sage-soft text-emerald-deep'
    },
    {
      id: 18,
      title: 'MARRWELL ADAT 03',
      category: 'Adat',
      image: 'https://images.pexels.com/photos/1616403/pexels-photo-1616403.jpeg?auto=compress&cs=tinysrgb&w=800',
      previewLink: '#',
      badge: null,
      badgeColor: ''
    },
    {
      id: 19,
      title: 'MARRWELL ISLAMIC 01',
      category: 'Islamic Elegant',
      image: 'https://images.pexels.com/photos/1729808/pexels-photo-1729808.jpeg?auto=compress&cs=tinysrgb&w=800',
      previewLink: '#',
      badge: 'ISLAMIC',
      badgeColor: 'bg-emerald-deep text-ivory-warm'
    },
    {
      id: 20,
      title: 'MARRWELL ISLAMIC 02',
      category: 'Islamic Elegant',
      image: 'https://images.pexels.com/photos/2526105/pexels-photo-2526105.jpeg?auto=compress&cs=tinysrgb&w=800',
      previewLink: '#',
      badge: 'NEW',
      badgeColor: 'bg-gold-champagne text-emerald-deep'
    },
  ];

  const filteredCatalogs = activeCategory === 'Semua'
    ? catalogs
    : catalogs.filter(catalog => catalog.category === activeCategory);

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
    hidden: { opacity: 0, scale: 0.9, y: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: 'easeOut',
      },
    },
  };

  const getWhatsAppLink = (catalogTitle: string) => {
    const message = encodeURIComponent(`Halo MarrWell! Saya tertarik dengan "${catalogTitle}". Bisa konsultasi lebih lanjut?`);
    return `https://wa.me/${whatsappNumber}?text=${message}`;
  };

  return (
    <section id="katalog" className="py-24 bg-ivory-warm relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="katalog-pattern" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M30 0 L60 30 L30 60 L0 30 Z" fill="none" stroke="#D6B37C" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#katalog-pattern)" />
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
              Katalog Undangan
            </h2>
            <div className="h-1 w-24 bg-gold-champagne mx-auto rounded-full mb-4"></div>
          </div>
          <p className="text-lg text-brown-mocha max-w-2xl mx-auto leading-relaxed">
            Pilih dari koleksi eksklusif undangan digital premium kami
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mb-12"
        >
          <div className="flex items-center justify-center gap-2 mb-6">
            <Filter className="w-5 h-5 text-gold-champagne" />
            <span className="text-emerald-deep font-semibold">Filter Kategori:</span>
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category, index) => {
              const isActive = activeCategory === category;
              return (
                <motion.button
                  key={index}
                  onClick={() => setActiveCategory(category)}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05, duration: 0.3 }}
                  className={`px-5 py-2.5 rounded-full font-medium transition-all duration-300 ${
                    isActive
                      ? 'bg-emerald-deep text-ivory-warm shadow-lg scale-105'
                      : 'bg-white text-emerald-deep hover:bg-emerald-deep/5 border border-emerald-deep/20 hover:border-emerald-deep/40'
                  }`}
                >
                  {category}
                </motion.button>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredCatalogs.map((catalog) => (
            <motion.div
              key={catalog.id}
              variants={itemVariants}
              className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-sage-soft/30 hover:border-gold-champagne/50"
            >
              <a
                href={catalog.previewLink}
                target="_blank"
                rel="noopener noreferrer"
                className="block relative h-72 overflow-hidden bg-gradient-to-br from-emerald-deep/10 to-gold-champagne/10"
              >
                <img
                  src={catalog.image}
                  alt={catalog.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                {catalog.badge && (
                  <div className={`absolute top-4 left-4 px-4 py-2 rounded-full font-bold text-xs uppercase tracking-widest ${catalog.badgeColor} shadow-lg`}>
                    {catalog.badge}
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
                  {catalog.title}
                </h3>

                <div className="flex flex-col gap-2">
                  <a
                    href={catalog.previewLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 bg-emerald-deep/10 text-emerald-deep px-4 py-2.5 rounded-lg font-semibold text-sm hover:bg-emerald-deep hover:text-ivory-warm transition-all duration-300"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Lihat Contoh</span>
                  </a>
                  <a
                    href={getWhatsAppLink(catalog.title)}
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

        {filteredCatalogs.length === 0 && (
          <div className="text-center py-16">
            <p className="text-brown-mocha text-lg">Tidak ada katalog yang tersedia untuk kategori ini.</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default Katalog;
