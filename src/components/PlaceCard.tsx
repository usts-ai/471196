import React from 'react';
import { motion } from 'framer-motion';

interface Place {
  id: number;
  name: string;
  type: string;
  description: string;
  image: string;
  rating: number;
  likes: number;
  address: string;
}

interface PlaceCardProps {
  place: Place;
  index: number;
  onSelect: (place: Place) => void;
}

const PlaceCard: React.FC<PlaceCardProps> = ({ place, index, onSelect }) => {
  const typeColors: { [key: string]: string } = {
    Restaurant: 'bg-red-500',
    Hôtel: 'bg-blue-500',
    Musée: 'bg-purple-500',
    Parc: 'bg-green-500',
    Café: 'bg-amber-500',
    Bar: 'bg-pink-500',
    Shopping: 'bg-indigo-500',
    Culture: 'bg-orange-500',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ y: -10, scale: 1.02 }}
      onClick={() => onSelect(place)}
      className="bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer group"
    >
      <div className="relative h-48 overflow-hidden">
        <motion.img
          src={place.image}
          alt={place.name}
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.3 }}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-4 right-4">
          <span
            className={`px-3 py-1 rounded-full text-white text-xs font-semibold ${
              typeColors[place.type] || 'bg-gray-500'
            }`}
          >
            {place.type}
          </span>
        </div>
        <div className="absolute bottom-4 left-4 flex items-center space-x-2 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full">
          <span className="text-yellow-500 text-sm">★</span>
          <span className="font-semibold text-sm">{place.rating}</span>
        </div>
      </div>
      <div className="p-5">
        <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-cyan-600 transition-colors">
          {place.name}
        </h3>
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">{place.description}</p>
        <div className="flex items-center justify-between">
          <span className="text-gray-500 text-xs">{place.address}</span>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="flex items-center space-x-1 text-cyan-600 hover:text-cyan-700"
          >
            <span className="text-sm">❤️</span>
            <span className="text-sm font-semibold">{place.likes}</span>
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default PlaceCard;
