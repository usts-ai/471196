import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Map from '../components/Map';
import PlaceCard from '../components/PlaceCard';
import NewsSection from '../components/NewsSection';

interface Place {
  id: number;
  name: string;
  type: string;
  description: string;
  image: string;
  rating: number;
  likes: number;
  address: string;
  lat: number;
  lng: number;
}

const HomePage: React.FC = () => {
  const [selectedPlace, setSelectedPlace] = useState<Place | null>(null);

  const places: Place[] = [
    {
      id: 1,
      name: 'Le Jardin des Sens',
      type: 'Restaurant',
      description: 'Restaurant gastronomique proposant une cuisine française raffinée avec des produits locaux et de saison.',
      image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=600&fit=crop',
      rating: 4.8,
      likes: 342,
      address: '15 Rue de la Paix, 75001 Paris',
      lat: 48.8686,
      lng: 2.3314,
    },
    {
      id: 2,
      name: 'Hôtel des Arts',
      type: 'Hôtel',
      description: 'Hôtel boutique élégant au cœur de la ville, offrant un service exceptionnel et des chambres design.',
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop',
      rating: 4.6,
      likes: 289,
      address: '22 Avenue des Champs, 75008 Paris',
      lat: 48.8698,
      lng: 2.3081,
    },
    {
      id: 3,
      name: 'Musée des Contemporains',
      type: 'Musée',
      description: 'Musée d\'art contemporain présentant des expositions temporaires d\'artistes internationaux renommés.',
      image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&h=600&fit=crop',
      rating: 4.7,
      likes: 456,
      address: '8 Rue de la Culture, 75003 Paris',
      lat: 48.8606,
      lng: 2.3622,
    },
    {
      id: 4,
      name: 'Parc Central',
      type: 'Parc',
      description: 'Grand parc urbain idéal pour les promenades, le jogging et les pique-niques en famille.',
      image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&h=600&fit=crop',
      rating: 4.5,
      likes: 523,
      address: 'Boulevard Central, 75012 Paris',
      lat: 48.8449,
      lng: 2.3730,
    },
    {
      id: 5,
      name: 'Café des Artistes',
      type: 'Café',
      description: 'Café cosy avec une ambiance chaleureuse, parfait pour travailler ou se détendre entre amis.',
      image: 'https://images.unsplash.com/photo-1501339847302-ac426a4c7c98?w=800&h=600&fit=crop',
      rating: 4.4,
      likes: 198,
      address: '45 Rue des Arts, 75006 Paris',
      lat: 48.8534,
      lng: 2.3376,
    },
    {
      id: 6,
      name: 'Le Rooftop',
      type: 'Bar',
      description: 'Bar panoramique avec vue imprenable sur la ville, cocktails créatifs et ambiance festive.',
      image: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=800&h=600&fit=crop',
      rating: 4.6,
      likes: 312,
      address: '30 Avenue Montaigne, 75008 Paris',
      lat: 48.8676,
      lng: 2.3034,
    },
    {
      id: 7,
      name: 'Galerie Shopping',
      type: 'Shopping',
      description: 'Centre commercial moderne avec de nombreuses boutiques de mode, accessoires et décoration.',
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=600&fit=crop',
      rating: 4.3,
      likes: 267,
      address: '12 Boulevard Haussmann, 75009 Paris',
      lat: 48.8738,
      lng: 2.3376,
    },
    {
      id: 8,
      name: 'Théâtre National',
      type: 'Culture',
      description: 'Théâtre historique proposant une programmation variée de spectacles et représentations.',
      image: 'https://images.unsplash.com/photo-1503095396549-807759245b35?w=800&h=600&fit=crop',
      rating: 4.7,
      likes: 389,
      address: '18 Place de la République, 75011 Paris',
      lat: 48.8676,
      lng: 2.3631,
    },
  ];

  const handlePlaceSelect = (place: Place) => {
    setSelectedPlace(place);
    const element = document.getElementById('carte');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <main>
        <section id="accueil" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-50 via-blue-50 to-cyan-100" />
          <div className="absolute inset-0">
            <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob" />
            <div className="absolute top-40 right-10 w-72 h-72 bg-blue-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000" />
            <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-cyan-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000" />
          </div>
          
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center max-w-4xl mx-auto">
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-cyan-600 via-blue-600 to-cyan-600 bg-clip-text text-transparent"
              >
                Découvrez les Lieux qui Comptent
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-xl md:text-2xl text-gray-700 mb-8"
              >
                Explorez, évaluez et partagez les meilleurs endroits autour de vous. 
                Une communauté passionnée qui fait la différence.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="flex flex-col sm:flex-row gap-4 justify-center"
              >
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    const element = document.getElementById('carte');
                    if (element) element.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transition-shadow"
                >
                  Explorer la Carte
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-white text-cyan-600 rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transition-shadow border-2 border-cyan-500"
                >
                  Proposer un Lieu
                </motion.button>
              </motion.div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-gray-600"
            >
              <span className="text-2xl">↓</span>
            </motion.div>
          </motion.div>
        </section>

        <NewsSection />

        <section id="carte" className="py-20 bg-gradient-to-b from-gray-50 to-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
                Carte Interactive
              </h2>
              <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                Explorez les lieux sur la carte et découvrez leurs détails en un clic
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Map
                places={places}
                selectedPlace={selectedPlace}
                onPlaceSelect={setSelectedPlace}
              />
            </motion.div>
          </div>
        </section>

        <section id="découvrir" className="py-20 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
                Lieux Populaires
              </h2>
              <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                Découvrez les endroits les plus appréciés par notre communauté
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {places.map((place, index) => (
                <PlaceCard
                  key={place.id}
                  place={place}
                  index={index}
                  onSelect={handlePlaceSelect}
                />
              ))}
            </div>
          </div>
        </section>

        <section id="proposer" className="py-20 bg-gradient-to-br from-cyan-50 to-blue-50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="max-w-3xl mx-auto text-center"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
                Rejoignez Notre Communauté
              </h2>
              <p className="text-gray-700 text-lg mb-8">
                Créez un compte pour liker vos lieux préférés, proposer de nouveaux endroits à référencer 
                et personnaliser votre expérience de découverte.
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transition-shadow"
              >
                Créer un Compte Gratuit
              </motion.button>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default HomePage;
