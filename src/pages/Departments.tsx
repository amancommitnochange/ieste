import { motion } from 'motion/react';
import { Button } from '../components/Button';
import { Users, Megaphone, Building2, Calendar, Code, Palette, CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const departments = [
  {
    id: 'hr',
    name: 'Human Resources',
    icon: Users,
    color: 'from-blue-600 to-blue-800',
    description: 'Manages recruitment, training, and welfare of committee members.',
    responsibilities: [
      'Recruitment of new members',
      'Conducting interviews and selections',
      'Organizing training sessions',
      'Member welfare and engagement',
      'Performance evaluation',
    ],
    skills: [
      'Communication',
      'Leadership',
      'Organization',
      'Team Building',
    ],
  },
  {
    id: 'pr',
    name: 'Public Relations',
    icon: Megaphone,
    color: 'from-purple-600 to-purple-800',
    description: 'Handles publicity, social media, and communication with stakeholders.',
    responsibilities: [
      'Social media management',
      'Content creation and marketing',
      'Media relations and press releases',
      'Brand building and awareness',
      'Event promotion',
    ],
    skills: [
      'Creative Writing',
      'Social Media',
      'Design',
      'Photography',
    ],
  },
  {
    id: 'cra',
    name: 'Corporate Relations & Alumni',
    icon: Building2,
    color: 'from-green-600 to-green-800',
    description: 'Builds relationships with companies and maintains alumni network.',
    responsibilities: [
      'Partner company outreach',
      'Sponsorship acquisition',
      'Alumni networking and engagement',
      'Industry collaboration',
      'Internship placement coordination',
    ],
    skills: [
      'Networking',
      'Negotiation',
      'Business Communication',
      'Relationship Management',
    ],
  },
  {
    id: 'events',
    name: 'Event Management',
    icon: Calendar,
    color: 'from-orange-600 to-orange-800',
    description: 'Plans and executes all IAESTE events and activities.',
    responsibilities: [
      'Event planning and coordination',
      'Logistics management',
      'Vendor coordination',
      'Budget management',
      'Post-event analysis',
    ],
    skills: [
      'Planning',
      'Organization',
      'Budget Management',
      'Problem Solving',
    ],
  },
  {
    id: 'tech',
    name: 'Technical Team',
    icon: Code,
    color: 'from-red-600 to-red-800',
    description: 'Manages website, applications, and technical infrastructure.',
    responsibilities: [
      'Website development and maintenance',
      'Application development',
      'Database management',
      'Technical support',
      'System administration',
    ],
    skills: [
      'Web Development',
      'Programming',
      'Database Management',
      'Problem Solving',
    ],
  },
  {
    id: 'design',
    name: 'Design & Creative',
    icon: Palette,
    color: 'from-pink-600 to-pink-800',
    description: 'Creates visual content and maintains brand identity.',
    responsibilities: [
      'Graphic design for events',
      'Social media creatives',
      'Brand identity management',
      'Video editing',
      'Photography',
    ],
    skills: [
      'Graphic Design',
      'Video Editing',
      'Photography',
      'Creative Thinking',
    ],
  },
];

export function Departments() {
  const navigate = useNavigate();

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
            <h1 className="mb-6 text-white">Our Departments</h1>
            <p className="text-xl text-blue-100">
              Dedicated teams working together to make IAESTE LC JECRC a success
            </p>
          </motion.div>
        </div>
      </section>

      {/* Departments Grid */}
      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {departments.map((dept, index) => (
              <motion.div
                key={dept.id}
                className="bg-slate-50 dark:bg-slate-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8 }}
              >
                {/* Header with Icon */}
                <div className={`bg-gradient-to-br ${dept.color} p-6 text-white relative overflow-hidden`}>
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16" />
                  <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full -ml-12 -mb-12" />
                  <div className="relative">
                    <motion.div
                      className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center mb-4"
                      animate={{ y: [0, -10, 0] }}
                      transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                    >
                      <dept.icon className="w-8 h-8" />
                    </motion.div>
                    <h3 className="text-white">{dept.name}</h3>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <p className="text-slate-600 dark:text-slate-400 mb-6">
                    {dept.description}
                  </p>

                  <div className="mb-6">
                    <h5 className="mb-3">Key Responsibilities</h5>
                    <ul className="space-y-2">
                      {dept.responsibilities.map((resp, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-400">
                          <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                          <span>{resp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mb-6">
                    <h5 className="mb-3">Skills Required</h5>
                    <div className="flex flex-wrap gap-2">
                      {dept.skills.map((skill, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs rounded-full"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How to Join */}
      <section className="py-20 bg-slate-50 dark:bg-slate-800">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="mb-4">How to Join Our Team</h2>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Become part of the IAESTE LC JECRC family and contribute to global student mobility
            </p>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {[
              {
                step: '01',
                title: 'Watch for Announcements',
                description: 'We announce recruitment drives on our social media and campus.',
              },
              {
                step: '02',
                title: 'Submit Application',
                description: 'Fill out the application form with your details and preferences.',
              },
              {
                step: '03',
                title: 'Attend Interview',
                description: 'Participate in department-specific interviews and tasks.',
              },
              {
                step: '04',
                title: 'Start Contributing',
                description: 'Get onboarded and start making a difference!',
              },
            ].map((step, index) => (
              <motion.div
                key={step.step}
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-blue-600 to-blue-800 text-white text-2xl mb-4">
                  {step.step}
                </div>
                <h4 className="mb-2">{step.title}</h4>
                <p className="text-slate-600 dark:text-slate-400">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Join Section */}
      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="mb-4">Why Join IAESTE LC JECRC?</h2>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Benefits of being part of our committee
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                title: 'Skill Development',
                description: 'Gain practical experience in your field while developing soft skills like leadership and communication.',
                icon: '🎯',
              },
              {
                title: 'Global Network',
                description: 'Connect with IAESTE members and students from over 85 countries around the world.',
                icon: '🌍',
              },
              {
                title: 'Leadership Opportunities',
                description: 'Take on leadership roles and make real impact in the student exchange ecosystem.',
                icon: '🚀',
              },
              {
                title: 'Resume Boost',
                description: 'Add valuable international organization experience to your CV and stand out to employers.',
                icon: '📄',
              },
              {
                title: 'Cultural Exchange',
                description: 'Interact with international students and experience diverse cultures without leaving campus.',
                icon: '🎭',
              },
              {
                title: 'Exclusive Events',
                description: 'Get priority access to workshops, conferences, and networking events.',
                icon: '🎉',
              },
            ].map((benefit, index) => (
              <motion.div
                key={benefit.title}
                className="bg-slate-50 dark:bg-slate-800 rounded-2xl p-6 hover:shadow-lg transition-shadow"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <div className="text-5xl mb-4">{benefit.icon}</div>
                <h4 className="mb-3">{benefit.title}</h4>
                <p className="text-slate-600 dark:text-slate-400">{benefit.description}</p>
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
            <h2 className="mb-6 text-white">Ready to Make a Difference?</h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Join our team and be part of something bigger. Applications open soon!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50" onClick={() => navigate('/contact')}>
                Get Notified
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10" onClick={() => navigate('/about')}>
                Learn More About Us
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
