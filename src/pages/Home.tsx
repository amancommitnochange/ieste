import { motion } from 'motion/react';
import { Button } from '../components/Button';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { TestimonialSlider } from '../components/TestimonialSlider';
import { WorldMap } from '../components/WorldMap';
import { ArrowRight, Globe, Users, Award, TrendingUp, Building2, Calendar } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function Home() {
  const navigate = useNavigate();

  const stats = [
    { icon: Users, value: 500, suffix: '+', label: 'Students Exchanged' },
    { icon: Globe, value: 85, suffix: '+', label: 'Partner Countries' },
    { icon: Building2, value: 200, suffix: '+', label: 'Partner Companies' },
    { icon: Award, value: 75, suffix: '%', label: 'Success Rate' },
  ];

  const features = [
    {
      icon: Globe,
      title: 'Global Network',
      description: 'Connect with students and professionals from over 85 countries worldwide.',
    },
    {
      icon: TrendingUp,
      title: 'Career Growth',
      description: 'Gain international work experience that sets you apart in the job market.',
    },
    {
      icon: Users,
      title: 'Cultural Exchange',
      description: 'Immerse yourself in different cultures and broaden your perspective.',
    },
    {
      icon: Award,
      title: 'Quality Programs',
      description: 'Access to carefully curated internship opportunities with top companies.',
    },
  ];

  const partners = [
    'Microsoft', 'Google', 'Amazon', 'IBM', 'Siemens', 'Tesla', 'Intel', 'Samsung'
  ];

  const upcomingPrograms = [
    {
      title: 'Summer Exchange Program 2026',
      date: 'May - August 2026',
      spots: '50 positions',
      image: 'https://images.unsplash.com/photo-1543269865-cbf427effbad?w=800&h=600&fit=crop',
    },
    {
      title: 'Winter Internship 2026',
      date: 'December 2025 - February 2026',
      spots: '30 positions',
      image: 'https://images.unsplash.com/photo-1624555130296-e551faf8969b?w=800&h=600&fit=crop',
    },
    {
      title: 'Research Exchange Program',
      date: 'Ongoing Applications',
      spots: '20 positions',
      image: 'https://images.unsplash.com/photo-1567619863607-cb9e8f595a95?w=800&h=600&fit=crop',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900">
        {/* Animated Background */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
            backgroundSize: '40px 40px',
          }} />
        </div>

        <motion.div
          className="container mx-auto px-4 text-center text-white relative z-10"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            className="inline-block mb-6 px-6 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20"
          >
            <span className="text-sm">🌍 Connecting Students Globally Since 1948</span>
          </motion.div>

          <motion.h1
            className="mb-6 text-white"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            Experience the World Through
            <br />
            <span className="text-yellow-400">International Exchange</span>
          </motion.h1>

          <motion.p
            className="text-xl md:text-2xl text-blue-100 mb-12 max-w-3xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            Join IAESTE LC JECRC and unlock global internship opportunities that transform your career and broaden your horizons
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            <Button size="lg" onClick={() => navigate('/opportunities')}>
              Apply Now <ArrowRight className="w-5 h-5" />
            </Button>
            <Button size="lg" variant="outline" className="bg-white/10 border-white text-white hover:bg-white/20" onClick={() => navigate('/opportunities')}>
              Explore Opportunities
            </Button>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            className="absolute bottom-10 left-1/2 -translate-x-1/2"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center pt-2">
              <div className="w-1 h-2 bg-white/50 rounded-full" />
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-100 dark:bg-blue-900/30 mb-4">
                  <stat.icon className="w-8 h-8 text-blue-600 dark:text-blue-400" />
                </div>
                <div className="text-4xl md:text-5xl mb-2 text-blue-600 dark:text-blue-400">
                  <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                </div>
                <p className="text-slate-600 dark:text-slate-400">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* World Map Section */}
      <section className="py-20 bg-slate-50 dark:bg-slate-800">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="mb-4">Global Student Mobility</h2>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Our students work and learn across the globe, building connections that last a lifetime
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <WorldMap />
          </motion.div>
        </div>
      </section>

      {/* About IAESTE Section */}
      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="mb-6">About IAESTE</h2>
              <p className="text-lg text-slate-600 dark:text-slate-400 mb-6">
                The International Association for the Exchange of Students for Technical Experience (IAESTE) is a global network that provides students with paid, course-related traineeships abroad.
              </p>
              <p className="text-lg text-slate-600 dark:text-slate-400 mb-8">
                IAESTE LC JECRC is the local committee at JECRC Foundation, Jaipur, dedicated to facilitating international exchange opportunities for engineering and technical students.
              </p>
              <Button onClick={() => navigate('/about')}>
                Learn More <ArrowRight className="w-5 h-5" />
              </Button>
            </motion.div>

            <motion.div
              className="grid grid-cols-2 gap-4"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="space-y-4">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1543269865-cbf427effbad?w=800&h=600&fit=crop"
                  alt="Students collaborating"
                  className="rounded-2xl w-full h-48 object-cover shadow-lg"
                />
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1624555130296-e551faf8969b?w=800&h=600&fit=crop"
                  alt="Team meeting"
                  className="rounded-2xl w-full h-64 object-cover shadow-lg"
                />
              </div>
              <div className="space-y-4 pt-8">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1567619863607-cb9e8f595a95?w=800&h=600&fit=crop"
                  alt="Global network"
                  className="rounded-2xl w-full h-64 object-cover shadow-lg"
                />
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1760420940953-3958ad9f6287?w=800&h=600&fit=crop"
                  alt="Workshop"
                  className="rounded-2xl w-full h-48 object-cover shadow-lg"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-slate-50 dark:bg-slate-800">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="mb-4">What We Do</h2>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              We provide comprehensive support for international exchange experiences
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                className="bg-white dark:bg-slate-900 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-600 to-blue-700 flex items-center justify-center mb-6">
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <h4 className="mb-3">{feature.title}</h4>
                <p className="text-slate-600 dark:text-slate-400">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Partner Companies */}
      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="mb-4">Trusted by Global Leaders</h2>
            <p className="text-xl text-slate-600 dark:text-slate-400">
              Our students intern at world-renowned companies
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {partners.map((partner, index) => (
              <motion.div
                key={partner}
                className="flex items-center justify-center h-24 bg-slate-50 dark:bg-slate-800 rounded-xl hover:shadow-lg transition-shadow"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <p className="text-xl text-slate-700 dark:text-slate-300">{partner}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Programs */}
      <section className="py-20 bg-slate-50 dark:bg-slate-800">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="mb-4">Upcoming Programs</h2>
            <p className="text-xl text-slate-600 dark:text-slate-400">
              Don't miss out on these exciting opportunities
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {upcomingPrograms.map((program, index) => (
              <motion.div
                key={program.title}
                className="bg-white dark:bg-slate-900 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="relative h-48 overflow-hidden">
                  <ImageWithFallback
                    src={program.image}
                    alt={program.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="flex items-center gap-2 text-white text-sm">
                      <Calendar className="w-4 h-4" />
                      <span>{program.date}</span>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <h4 className="mb-2">{program.title}</h4>
                  <p className="text-slate-600 dark:text-slate-400 mb-4">{program.spots} available</p>
                  <Button size="sm" className="w-full" onClick={() => navigate('/opportunities')}>
                    Learn More
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="mb-4">Student Testimonials</h2>
            <p className="text-xl text-slate-600 dark:text-slate-400">
              Hear from our alumni about their exchange experiences
            </p>
          </motion.div>

          <TestimonialSlider />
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
            <h2 className="mb-6 text-white">Ready to Start Your Journey?</h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Join hundreds of students who have transformed their careers through international exchange
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50" onClick={() => navigate('/opportunities')}>
                Apply Now <ArrowRight className="w-5 h-5" />
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10" onClick={() => navigate('/contact')}>
                Contact Us
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
