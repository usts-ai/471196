import React from 'react';
import { motion } from 'framer-motion';

interface News {
  id: number;
  title: string;
  excerpt: string;
  image: string;
  date: string;
  category: string;
}

const NewsSection: React.FC = () => {
  const news: News[] = [
    {
      id: 1,
      title: 'Nouveaux lieux à découvrir ce mois-ci',
      excerpt: 'Découvrez notre sélection des meilleurs nouveaux établissements ajoutés à la plateforme.',
      image: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=800&h=600&fit=crop',
      date: '15 Jan 2024',
      category: 'Actualités',
    },
    {
      id: 2,
      title: 'Top 10 des restaurants les plus appréciés',
      excerpt: 'Notre communauté a voté pour ses restaurants préférés. Découvrez le classement !',
      image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=600&fit=crop',
      date: '12 Jan 2024',
      category: 'Gastronomie',
    },
    {
      id: 3,
      title: 'Guide des meilleurs spots culturels',
      excerpt: 'Explorez les musées, galeries et lieux culturels incontournables de votre région.',
      image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&h=600&fit=crop',
      date: '10 Jan 2024',
      category: 'Culture',
    },
  ];

  return (
    <section className="py-16 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
            À la Une
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Restez informé des dernières actualités et découvrez les lieux qui font l\'actualité
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {news.map((item, index) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.5 }}
              whileHover={{ y: -10 }}
              className="bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer group"
            >
              <div className="relative h-48 overflow-hidden">
                <motion.img
                  src={item.image}
                  alt={item.title}
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-cyan-500 text-white text-xs font-semibold rounded-full">
                    {item.category}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <span className="text-gray-500 text-sm">{item.date}</span>
                <h3 className="text-xl font-bold text-gray-800 mt-2 mb-3 group-hover:text-cyan-600 transition-colors">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">{item.excerpt}</p>
                <motion.a
                  href="#"
                  whileHover={{ x: 5 }}
                  className="inline-flex items-center text-cyan-600 font-semibold text-sm group-hover:text-cyan-700"
                >
                  Lire la suite →
                </motion.a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewsSection;
