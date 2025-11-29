import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from '../components/Button';
import { Calendar, MapPin, Users, Clock, X } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

const pastEvents = [
  {
    id: 1,
    title: 'Cultural Night 2024',
    date: 'March 15, 2024',
    location: 'JECRC Campus',
    attendees: 200,
    image: 'https://images.unsplash.com/photo-1761124739933-009df5603fbf?w=800&h=600&fit=crop',
  },
  {
    id: 2,
    title: 'Pre-Departure Orientation',
    date: 'February 20, 2024',
    location: 'Conference Hall',
    attendees: 50,
    image: 'https://images.unsplash.com/photo-1760420940953-3958ad9f6287?w=800&h=600&fit=crop',
  },
  {
    id: 3,
    title: 'Alumni Meet & Greet',
    date: 'January 10, 2024',
    location: 'Online',
    attendees: 150,
    image: 'https://images.unsplash.com/photo-1543269865-cbf427effbad?w=800&h=600&fit=crop',
  },
  {
    id: 4,
    title: 'International Fair 2023',
    date: 'December 5, 2023',
    location: 'Main Auditorium',
    attendees: 300,
    image: 'https://images.unsplash.com/photo-1624555130296-e551faf8969b?w=800&h=600&fit=crop',
  },
  {
    id: 5,
    title: 'Technical Workshop Series',
    date: 'November 18, 2023',
    location: 'Lab Complex',
    attendees: 80,
    image: 'https://images.unsplash.com/photo-1567619863607-cb9e8f595a95?w=800&h=600&fit=crop',
  },
  {
    id: 6,
    title: 'Welcome Reception',
    date: 'October 1, 2023',
    location: 'JECRC Campus',
    attendees: 120,
    image: 'https://images.unsplash.com/photo-1758947313757-96ed52e4efb1?w=800&h=600&fit=crop',
  },
];

const upcomingEvents = [
  {
    id: 1,
    title: 'Summer Exchange Information Session',
    date: 'December 15, 2025',
    time: '5:00 PM - 7:00 PM',
    location: 'Main Auditorium, JECRC',
    description: 'Learn about summer exchange opportunities for 2026. Meet alumni and current participants.',
    image: 'https://images.unsplash.com/photo-1543269865-cbf427effbad?w=1200&h=800&fit=crop',
    spots: 150,
  },
  {
    id: 2,
    title: 'CV & Interview Preparation Workshop',
    date: 'December 22, 2025',
    time: '2:00 PM - 5:00 PM',
    location: 'Conference Room A',
    description: 'Prepare for international applications with expert guidance on CV writing and interview skills.',
    image: 'https://images.unsplash.com/photo-1760420940953-3958ad9f6287?w=1200&h=800&fit=crop',
    spots: 60,
  },
  {
    id: 3,
    title: 'New Year Cultural Fest',
    date: 'January 5, 2026',
    time: '4:00 PM - 9:00 PM',
    location: 'JECRC Campus Grounds',
    description: 'Celebrate diversity with performances, food stalls, and cultural exhibitions from around the world.',
    image: 'https://images.unsplash.com/photo-1761124739933-009df5603fbf?w=1200&h=800&fit=crop',
    spots: 300,
  },
];

export function Events() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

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
            <h1 className="mb-6 text-white">Events & Activities</h1>
            <p className="text-xl text-blue-100">
              Join us for exciting events that bring together students from around the world
            </p>
          </motion.div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="mb-4">Upcoming Events</h2>
            <p className="text-xl text-slate-600 dark:text-slate-400">
              Don't miss these exciting opportunities to connect and learn
            </p>
          </motion.div>

          <div className="space-y-8 max-w-5xl mx-auto">
            {upcomingEvents.map((event, index) => (
              <motion.div
                key={event.id}
                className="bg-slate-50 dark:bg-slate-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="grid md:grid-cols-3 gap-0">
                  <div className="relative h-64 md:h-auto overflow-hidden">
                    <ImageWithFallback
                      src={event.image}
                      alt={event.title}
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute top-4 right-4 px-3 py-1 bg-blue-600 text-white text-sm rounded-full">
                      {event.spots} spots
                    </div>
                  </div>

                  <div className="md:col-span-2 p-8">
                    <h3 className="mb-4">{event.title}</h3>
                    <div className="space-y-3 mb-6">
                      <div className="flex items-center gap-3 text-slate-600 dark:text-slate-400">
                        <Calendar className="w-5 h-5 text-blue-600" />
                        <span>{event.date}</span>
                      </div>
                      <div className="flex items-center gap-3 text-slate-600 dark:text-slate-400">
                        <Clock className="w-5 h-5 text-blue-600" />
                        <span>{event.time}</span>
                      </div>
                      <div className="flex items-center gap-3 text-slate-600 dark:text-slate-400">
                        <MapPin className="w-5 h-5 text-blue-600" />
                        <span>{event.location}</span>
                      </div>
                    </div>
                    <p className="text-slate-600 dark:text-slate-400 mb-6">
                      {event.description}
                    </p>
                    <Button>
                      Register Now
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Past Events Gallery */}
      <section className="py-20 bg-slate-50 dark:bg-slate-800">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="mb-4">Past Events</h2>
            <p className="text-xl text-slate-600 dark:text-slate-400">
              Memories from our previous events and gatherings
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pastEvents.map((event, index) => (
              <motion.div
                key={event.id}
                className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-shadow cursor-pointer"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                onClick={() => setSelectedImage(event.image)}
                whileHover={{ y: -5 }}
              >
                <div className="relative h-80 overflow-hidden">
                  <ImageWithFallback
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-6 group-hover:translate-y-0 transition-transform">
                  <h4 className="mb-2 text-white">{event.title}</h4>
                  <div className="flex items-center justify-between text-sm text-blue-100">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <span>{event.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4" />
                      <span>{event.attendees}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Event Types */}
      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="mb-4">Types of Events We Host</h2>
            <p className="text-xl text-slate-600 dark:text-slate-400">
              A diverse range of activities throughout the year
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'Cultural Nights', description: 'Celebrate diversity through music, dance, and food', icon: '🎭' },
              { title: 'Workshops', description: 'Skill development and professional training sessions', icon: '💼' },
              { title: 'Networking Events', description: 'Connect with alumni and industry professionals', icon: '🤝' },
              { title: 'Social Gatherings', description: 'Casual meetups and team building activities', icon: '🎉' },
            ].map((type, index) => (
              <motion.div
                key={type.title}
                className="bg-slate-50 dark:bg-slate-800 rounded-2xl p-6 text-center hover:shadow-lg transition-shadow"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <div className="text-5xl mb-4">{type.icon}</div>
                <h4 className="mb-2">{type.title}</h4>
                <p className="text-slate-600 dark:text-slate-400">{type.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-blue-600 to-blue-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="mb-6 text-white">Want to Stay Updated?</h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Subscribe to our newsletter to receive updates about upcoming events and opportunities
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-3 rounded-lg text-slate-900 dark:text-white bg-white dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-yellow-400"
              />
              <Button className="bg-yellow-600 hover:bg-yellow-700">
                Subscribe
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Lightbox for Gallery */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
          >
            <button
              className="absolute top-4 right-4 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
              onClick={() => setSelectedImage(null)}
            >
              <X className="w-6 h-6 text-white" />
            </button>
            <motion.img
              src={selectedImage}
              alt="Event"
              className="max-w-full max-h-full rounded-lg"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
