import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

interface Testimonial {
  id: number;
  name: string;
  role: string;
  country: string;
  image: string;
  text: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Maria Garcia',
    role: 'Engineering Student',
    country: 'Spain',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop',
    text: 'My exchange experience through IAESTE was life-changing. I gained invaluable international work experience and made friends from around the world.',
  },
  {
    id: 2,
    name: 'John Smith',
    role: 'Computer Science Student',
    country: 'Germany',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop',
    text: 'IAESTE opened doors I never knew existed. The professional network and cultural exposure have been instrumental in my career development.',
  },
  {
    id: 3,
    name: 'Priya Sharma',
    role: 'Mechanical Engineering',
    country: 'India',
    image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=200&h=200&fit=crop',
    text: 'The support from IAESTE LC JECRC was exceptional. They helped me every step of the way, from application to placement and beyond.',
  },
  {
    id: 4,
    name: 'Alex Chen',
    role: 'IT Student',
    country: 'Taiwan',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop',
    text: 'Working abroad through IAESTE gave me real-world experience that no classroom could provide. Highly recommended for every student!',
  },
];

export function TestimonialSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
    }),
  };

  const paginate = (newDirection: number) => {
    setDirection(newDirection);
    setCurrentIndex((prev) => {
      let next = prev + newDirection;
      if (next < 0) next = testimonials.length - 1;
      if (next >= testimonials.length) next = 0;
      return next;
    });
  };

  return (
    <div className="relative max-w-4xl mx-auto">
      <div className="relative overflow-hidden rounded-2xl bg-white dark:bg-slate-800 shadow-xl p-8 md:p-12 min-h-[400px]">
        <Quote className="absolute top-8 left-8 w-16 h-16 text-blue-100 dark:text-blue-900/30" />
        
        <AnimatePresence initial={false} custom={direction}>
          <motion.div
            key={currentIndex}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: 'spring', stiffness: 300, damping: 30 },
              opacity: { duration: 0.2 },
            }}
            className="flex flex-col items-center text-center"
          >
            <div className="w-24 h-24 rounded-full overflow-hidden mb-6 border-4 border-blue-100 dark:border-blue-900">
              <img
                src={testimonials[currentIndex].image}
                alt={testimonials[currentIndex].name}
                className="w-full h-full object-cover"
              />
            </div>

            <p className="text-lg md:text-xl text-slate-700 dark:text-slate-300 mb-6 italic max-w-2xl">
              "{testimonials[currentIndex].text}"
            </p>

            <div>
              <p className="text-slate-900 dark:text-white mb-1">
                {testimonials[currentIndex].name}
              </p>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                {testimonials[currentIndex].role} • {testimonials[currentIndex].country}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation Buttons */}
        <button
          onClick={() => paginate(-1)}
          className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white dark:bg-slate-700 shadow-lg hover:shadow-xl transition-shadow flex items-center justify-center"
          aria-label="Previous testimonial"
        >
          <ChevronLeft className="w-6 h-6 text-slate-700 dark:text-slate-300" />
        </button>

        <button
          onClick={() => paginate(1)}
          className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white dark:bg-slate-700 shadow-lg hover:shadow-xl transition-shadow flex items-center justify-center"
          aria-label="Next testimonial"
        >
          <ChevronRight className="w-6 h-6 text-slate-700 dark:text-slate-300" />
        </button>
      </div>

      {/* Dots Indicator */}
      <div className="flex justify-center gap-2 mt-6">
        {testimonials.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              setDirection(index > currentIndex ? 1 : -1);
              setCurrentIndex(index);
            }}
            className={`w-2 h-2 rounded-full transition-all ${
              index === currentIndex
                ? 'bg-blue-600 w-8'
                : 'bg-slate-300 dark:bg-slate-600'
            }`}
            aria-label={`Go to testimonial ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
