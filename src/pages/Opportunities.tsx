import { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from '../components/Button';
import { Search, MapPin, Clock, DollarSign, Filter, CheckCircle } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

const opportunities = [
  {
    id: 1,
    title: 'Software Engineering Intern',
    company: 'Tech Solutions GmbH',
    country: 'Germany',
    city: 'Berlin',
    duration: '3 months',
    salary: '€1,200/month',
    field: 'Computer Science',
    image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800&h=600&fit=crop',
  },
  {
    id: 2,
    title: 'Mechanical Design Intern',
    company: 'AutoCorp Ltd',
    country: 'Japan',
    city: 'Tokyo',
    duration: '4 months',
    salary: '¥180,000/month',
    field: 'Mechanical Engineering',
    image: 'https://images.unsplash.com/photo-1724260793422-7754e5d06fbe?w=800&h=600&fit=crop',
  },
  {
    id: 3,
    title: 'Data Science Intern',
    company: 'Analytics Pro',
    country: 'USA',
    city: 'San Francisco',
    duration: '6 months',
    salary: '$3,500/month',
    field: 'Computer Science',
    image: 'https://images.unsplash.com/photo-1567619863607-cb9e8f595a95?w=800&h=600&fit=crop',
  },
  {
    id: 4,
    title: 'Civil Engineering Intern',
    company: 'Build Masters',
    country: 'UAE',
    city: 'Dubai',
    duration: '3 months',
    salary: 'AED 4,000/month',
    field: 'Civil Engineering',
    image: 'https://images.unsplash.com/photo-1760420940953-3958ad9f6287?w=800&h=600&fit=crop',
  },
  {
    id: 5,
    title: 'Electrical Engineering Intern',
    company: 'PowerTech Solutions',
    country: 'Sweden',
    city: 'Stockholm',
    duration: '5 months',
    salary: 'SEK 12,000/month',
    field: 'Electrical Engineering',
    image: 'https://images.unsplash.com/photo-1632834380561-d1e05839a33a?w=800&h=600&fit=crop',
  },
  {
    id: 6,
    title: 'Chemical Process Intern',
    company: 'ChemLab International',
    country: 'Switzerland',
    city: 'Zurich',
    duration: '4 months',
    salary: 'CHF 2,100/month',
    field: 'Chemical Engineering',
    image: 'https://images.unsplash.com/photo-1543269865-cbf427effbad?w=800&h=600&fit=crop',
  },
];

const steps = [
  {
    number: 1,
    title: 'Check Eligibility',
    description: 'Ensure you meet the basic requirements for IAESTE exchange programs.',
  },
  {
    number: 2,
    title: 'Browse Opportunities',
    description: 'Explore available internships in your field across different countries.',
  },
  {
    number: 3,
    title: 'Submit Application',
    description: 'Complete and submit your application with all required documents.',
  },
  {
    number: 4,
    title: 'Interview & Selection',
    description: 'Participate in interviews and await selection confirmation.',
  },
  {
    number: 5,
    title: 'Prepare for Departure',
    description: 'Complete visa formalities and attend pre-departure orientation.',
  },
  {
    number: 6,
    title: 'Begin Your Journey',
    description: 'Travel to your destination and start your international experience!',
  },
];

export function Opportunities() {
  const [selectedField, setSelectedField] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const fields = ['All', 'Computer Science', 'Mechanical Engineering', 'Electrical Engineering', 'Civil Engineering', 'Chemical Engineering'];

  const filteredOpportunities = opportunities.filter((opp) => {
    const matchesField = selectedField === 'All' || opp.field === selectedField;
    const matchesSearch = opp.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      opp.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      opp.country.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesField && matchesSearch;
  });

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
            <h1 className="mb-6 text-white">Global Opportunities</h1>
            <p className="text-xl text-blue-100 mb-8">
              Discover paid internships and exchange programs across the world
            </p>

            {/* Search Bar */}
            <div className="relative max-w-2xl mx-auto">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="text"
                placeholder="Search by position, company, or country..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 rounded-xl text-slate-900 dark:text-white bg-white dark:bg-slate-800 border-none focus:outline-none focus:ring-2 focus:ring-yellow-400"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 sticky top-20 z-40">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-4 overflow-x-auto pb-2">
            <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300 flex-shrink-0">
              <Filter className="w-5 h-5" />
              <span>Filter by:</span>
            </div>
            {fields.map((field) => (
              <button
                key={field}
                onClick={() => setSelectedField(field)}
                className={`px-4 py-2 rounded-lg transition-all whitespace-nowrap ${
                  selectedField === field
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {field}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Opportunities Grid */}
      <section className="py-20 bg-slate-50 dark:bg-slate-800">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredOpportunities.map((opportunity, index) => (
              <motion.div
                key={opportunity.id}
                className="bg-white dark:bg-slate-900 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <div className="relative h-48 overflow-hidden">
                  <ImageWithFallback
                    src={opportunity.image}
                    alt={opportunity.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 px-3 py-1 bg-blue-600 text-white text-sm rounded-full">
                    {opportunity.field}
                  </div>
                </div>

                <div className="p-6">
                  <h4 className="mb-2">{opportunity.title}</h4>
                  <p className="text-slate-600 dark:text-slate-400 mb-4">{opportunity.company}</p>

                  <div className="space-y-2 mb-6">
                    <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                      <MapPin className="w-4 h-4 text-blue-600" />
                      <span>{opportunity.city}, {opportunity.country}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                      <Clock className="w-4 h-4 text-blue-600" />
                      <span>{opportunity.duration}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                      <DollarSign className="w-4 h-4 text-blue-600" />
                      <span>{opportunity.salary}</span>
                    </div>
                  </div>

                  <Button size="sm" className="w-full">
                    Apply Now
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>

          {filteredOpportunities.length === 0 && (
            <div className="text-center py-12">
              <p className="text-xl text-slate-600 dark:text-slate-400">
                No opportunities found matching your criteria. Try adjusting your filters.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Application Process */}
      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="mb-4">Application Process</h2>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Follow these simple steps to apply for an international exchange
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                className="relative"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="bg-slate-50 dark:bg-slate-800 rounded-2xl p-6 hover:shadow-lg transition-shadow">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center text-white flex-shrink-0">
                      {step.number}
                    </div>
                    <h4>{step.title}</h4>
                  </div>
                  <p className="text-slate-600 dark:text-slate-400">{step.description}</p>
                </div>

                {/* Connector Line */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-10 -right-4 w-8 h-0.5 bg-blue-300 dark:bg-blue-700" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Eligibility Section */}
      <section className="py-20 bg-slate-50 dark:bg-slate-800">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="mb-6">Eligibility Criteria</h2>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <div>
                    <h5 className="mb-1">Academic Requirements</h5>
                    <p className="text-slate-600 dark:text-slate-400">
                      Currently enrolled in a technical degree program (Engineering, Science, etc.)
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <div>
                    <h5 className="mb-1">Year of Study</h5>
                    <p className="text-slate-600 dark:text-slate-400">
                      Completed at least 2 years of your undergraduate program
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <div>
                    <h5 className="mb-1">Language Proficiency</h5>
                    <p className="text-slate-600 dark:text-slate-400">
                      Good command of English; additional languages are a plus
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <div>
                    <h5 className="mb-1">Age Limit</h5>
                    <p className="text-slate-600 dark:text-slate-400">
                      Typically between 18-30 years old
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <div>
                    <h5 className="mb-1">Documents Required</h5>
                    <p className="text-slate-600 dark:text-slate-400">
                      CV, transcripts, letter of recommendation, and passport
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="relative"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1624555130296-e551faf8969b?w=1200&h=800&fit=crop"
                  alt="Students meeting"
                  className="w-full h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end">
                  <div className="p-8 text-white">
                    <h3 className="text-white mb-2">Ready to Apply?</h3>
                    <p className="text-blue-100 mb-4">Join hundreds of students who have already started their journey</p>
                    <Button className="bg-white text-blue-600 hover:bg-blue-50">
                      Start Your Application
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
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
            <h2 className="mb-6 text-white">Have Questions?</h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Our team is here to help you with your application and answer any questions
            </p>
            <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50">
              Contact Us
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
