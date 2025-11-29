import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Masonry from 'react-responsive-masonry';
import { X } from 'lucide-react';

const galleryItems = [
  { id: 1, src: 'https://images.unsplash.com/photo-1542684710-d9ce791b2724?w=800&h=1200&fit=crop', category: 'Travel', title: 'Mountain Adventure' },
  { id: 2, src: 'https://images.unsplash.com/photo-1543269865-cbf427effbad?w=800&h=600&fit=crop', category: 'Office', title: 'Team Collaboration' },
  { id: 3, src: 'https://images.unsplash.com/photo-1761124739933-009df5603fbf?w=600&h=900&fit=crop', category: 'Cultural', title: 'Cultural Festival' },
  { id: 4, src: 'https://images.unsplash.com/photo-1624555130296-e551faf8969b?w=800&h=800&fit=crop', category: 'Events', title: 'Team Meeting' },
  { id: 5, src: 'https://images.unsplash.com/photo-1567619863607-cb9e8f595a95?w=800&h=600&fit=crop', category: 'Office', title: 'Global Network' },
  { id: 6, src: 'https://images.unsplash.com/photo-1760420940953-3958ad9f6287?w=700&h=1000&fit=crop', category: 'Events', title: 'Workshop Session' },
  { id: 7, src: 'https://images.unsplash.com/photo-1758947313757-96ed52e4efb1?w=800&h=600&fit=crop', category: 'Exchange', title: 'Team Building' },
  { id: 8, src: 'https://images.unsplash.com/photo-1632834380561-d1e05839a33a?w=800&h=1000&fit=crop', category: 'Travel', title: 'Campus Life' },
  { id: 9, src: 'https://images.unsplash.com/photo-1724260793422-7754e5d06fbe?w=800&h=600&fit=crop', category: 'Office', title: 'Professional Work' },
  { id: 10, src: 'https://images.unsplash.com/photo-1686213011698-8e70cb7ed011?w=800&h=1100&fit=crop', category: 'Events', title: 'Graduation Ceremony' },
  { id: 11, src: 'https://images.unsplash.com/photo-1542684710-d9ce791b2724?w=900&h=600&fit=crop', category: 'Travel', title: 'International Journey' },
  { id: 12, src: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800&h=900&fit=crop', category: 'Office', title: 'Modern Workspace' },
  { id: 13, src: 'https://images.unsplash.com/photo-1761124739933-009df5603fbf?w=800&h=600&fit=crop', category: 'Cultural', title: 'Diversity Celebration' },
  { id: 14, src: 'https://images.unsplash.com/photo-1758947313757-96ed52e4efb1?w=700&h=1000&fit=crop', category: 'Exchange', title: 'Student Exchange' },
  { id: 15, src: 'https://images.unsplash.com/photo-1543269865-cbf427effbad?w=800&h=800&fit=crop', category: 'Events', title: 'Networking Event' },
];

const categories = ['All', 'Travel', 'Office', 'Events', 'Exchange', 'Cultural'];

export function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedImage, setSelectedImage] = useState<typeof galleryItems[0] | null>(null);

  const filteredItems = selectedCategory === 'All'
    ? galleryItems
    : galleryItems.filter(item => item.category === selectedCategory);

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-blue-600 to-blue-800 text-white">
        <div className="container mx-auto px-4">
          <motion.div
            className="max-w-4xl mx-auto text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="mb-6 text-white">Gallery</h1>
            <p className="text-xl text-blue-100">
              Capturing moments from our journey of global student exchange
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 sticky top-20 z-40">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <motion.button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full transition-all ${
                  selectedCategory === category
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {category}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Masonry Gallery */}
      <section className="py-12 bg-slate-50 dark:bg-slate-800">
        <div className="container mx-auto px-4">
          <Masonry columnsCount={3} gutter="1.5rem">
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                className="group relative overflow-hidden rounded-2xl shadow-lg cursor-pointer"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.02 }}
                onClick={() => setSelectedImage(item)}
              >
                <img
                  src={item.src}
                  alt={item.title}
                  className="w-full h-auto object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                  <div className="p-6 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform">
                    <h4 className="text-white mb-1">{item.title}</h4>
                    <p className="text-sm text-blue-200">{item.category}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </Masonry>

          {filteredItems.length === 0 && (
            <div className="text-center py-20">
              <p className="text-xl text-slate-600 dark:text-slate-400">
                No images found in this category.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 text-center max-w-4xl mx-auto">
            {[
              { number: '1000+', label: 'Photos Captured' },
              { number: '50+', label: 'Events Documented' },
              { number: '85+', label: 'Countries Featured' },
              { number: '500+', label: 'Students Captured' },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="text-4xl md:text-5xl mb-2 bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
                  {stat.number}
                </div>
                <p className="text-slate-600 dark:text-slate-400">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
          >
            <button
              className="absolute top-4 right-4 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors z-10"
              onClick={() => setSelectedImage(null)}
            >
              <X className="w-6 h-6 text-white" />
            </button>

            <motion.div
              className="relative max-w-5xl max-h-[90vh]"
              initial={{ scale: 0.8, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 50 }}
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selectedImage.src}
                alt={selectedImage.title}
                className="max-w-full max-h-[80vh] rounded-lg shadow-2xl"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 rounded-b-lg">
                <h3 className="text-white mb-1">{selectedImage.title}</h3>
                <p className="text-blue-200">{selectedImage.category}</p>
              </div>
            </motion.div>

            {/* Navigation Arrows */}
            <button
              className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
              onClick={(e) => {
                e.stopPropagation();
                const currentIndex = filteredItems.findIndex(item => item.id === selectedImage.id);
                const prevIndex = currentIndex > 0 ? currentIndex - 1 : filteredItems.length - 1;
                setSelectedImage(filteredItems[prevIndex]);
              }}
            >
              <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <button
              className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
              onClick={(e) => {
                e.stopPropagation();
                const currentIndex = filteredItems.findIndex(item => item.id === selectedImage.id);
                const nextIndex = currentIndex < filteredItems.length - 1 ? currentIndex + 1 : 0;
                setSelectedImage(filteredItems[nextIndex]);
              }}
            >
              <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
