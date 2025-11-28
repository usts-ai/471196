import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { motion, AnimatePresence } from 'framer-motion';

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

interface MapProps {
  places: Place[];
  selectedPlace: Place | null;
  onPlaceSelect: (place: Place | null) => void;
}

const MapController: React.FC<{ center: [number, number] }> = ({ center }) => {
  const map = useMap();
  useEffect(() => {
    map.setView(center, map.getZoom());
  }, [center, map]);
  return null;
};

const Map: React.FC<MapProps> = ({ places, selectedPlace, onPlaceSelect }) => {
  const [mapCenter, setMapCenter] = useState<[number, number]>([48.8566, 2.3522]);

  useEffect(() => {
    delete (L.Icon.Default.prototype as any)._getIconUrl;
    L.Icon.Default.mergeOptions({
      iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
      iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
      shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
    });
  }, []);

  const typeColors: { [key: string]: string } = {
    Restaurant: '#ef4444',
    Hôtel: '#3b82f6',
    Musée: '#a855f7',
    Parc: '#22c55e',
    Café: '#f59e0b',
    Bar: '#ec4899',
    Shopping: '#6366f1',
    Culture: '#f97316',
  };

  const createCustomIcon = (type: string) => {
    const color = typeColors[type] || '#6b7280';
    return L.divIcon({
      className: 'custom-marker',
      html: `<div style="background-color: ${color}; width: 30px; height: 30px; border-radius: 50% 50% 50% 0; transform: rotate(-45deg); border: 3px solid white; box-shadow: 0 2px 8px rgba(0,0,0,0.3);"></div>`,
      iconSize: [30, 30],
      iconAnchor: [15, 30],
    });
  };

  useEffect(() => {
    if (selectedPlace) {
      setMapCenter([selectedPlace.lat, selectedPlace.lng]);
    }
  }, [selectedPlace]);

  return (
    <div className="relative w-full h-[600px] md:h-[700px] rounded-2xl overflow-hidden shadow-2xl">
      <MapContainer
        center={mapCenter}
        zoom={13}
        style={{ height: '100%', width: '100%' }}
        scrollWheelZoom={true}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <MapController center={mapCenter} />
        {places.map((place) => (
          <Marker
            key={place.id}
            position={[place.lat, place.lng]}
            icon={createCustomIcon(place.type)}
            eventHandlers={{
              click: () => onPlaceSelect(place),
            }}
          >
            <Popup>
              <div className="p-2">
                <h3 className="font-bold text-sm mb-1">{place.name}</h3>
                <p className="text-xs text-gray-600">{place.type}</p>
                <p className="text-xs text-gray-500 mt-1">⭐ {place.rating}</p>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>

      <AnimatePresence>
        {selectedPlace && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="absolute bottom-4 left-4 right-4 md:right-auto md:w-96 bg-white rounded-xl shadow-2xl p-4 z-[1000]"
          >
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="text-xl font-bold text-gray-800">{selectedPlace.name}</h3>
                <span className="inline-block mt-1 px-2 py-1 bg-cyan-100 text-cyan-700 text-xs font-semibold rounded">
                  {selectedPlace.type}
                </span>
              </div>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => onPlaceSelect(null)}
                className="text-gray-400 hover:text-gray-600"
              >
                ✕
              </motion.button>
            </div>
            <img
              src={selectedPlace.image}
              alt={selectedPlace.name}
              className="w-full h-32 object-cover rounded-lg mb-3"
            />
            <p className="text-sm text-gray-600 mb-2">{selectedPlace.description}</p>
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center space-x-2">
                <span className="text-yellow-500">★</span>
                <span className="font-semibold">{selectedPlace.rating}</span>
                <span className="text-gray-500">•</span>
                <span className="text-gray-600">❤️ {selectedPlace.likes}</span>
              </div>
              <span className="text-gray-500 text-xs">{selectedPlace.address}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-lg p-3 shadow-lg z-[1000]">
        <h4 className="font-bold text-sm mb-2 text-gray-800">Légende</h4>
        <div className="space-y-1.5">
          {Object.entries(typeColors).slice(0, 4).map(([type, color]) => (
            <div key={type} className="flex items-center space-x-2 text-xs">
              <div
                className="w-4 h-4 rounded-full border-2 border-white shadow-sm"
                style={{ backgroundColor: color }}
              />
              <span className="text-gray-700">{type}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Map;
