import { motion } from 'motion/react';
import { useRef } from 'react';
import { useInView } from 'motion/react';

interface TimelineEvent {
  year: string;
  title: string;
  description: string;
}

const events: TimelineEvent[] = [
  {
    year: '2010',
    title: 'IAESTE LC JECRC Founded',
    description: 'Established the local committee at JECRC Foundation to facilitate international student exchange programs.',
  },
  {
    year: '2012',
    title: 'First International Exchange',
    description: 'Successfully placed 10 students in international internships across 5 countries.',
  },
  {
    year: '2015',
    title: '100+ Students Milestone',
    description: 'Celebrated sending our 100th student abroad, marking a significant achievement in our journey.',
  },
  {
    year: '2018',
    title: 'Expanded Partner Network',
    description: 'Established partnerships with 50+ companies globally, opening more opportunities for students.',
  },
  {
    year: '2020',
    title: 'Digital Transformation',
    description: 'Adapted to virtual exchanges and online collaboration during the pandemic, keeping our mission alive.',
  },
  {
    year: '2022',
    title: 'Record Breaking Year',
    description: 'Achieved our highest number of placements with 150+ students exchanged in a single year.',
  },
  {
    year: '2024',
    title: 'Excellence Award',
    description: 'Received the IAESTE Excellence Award for outstanding contribution to student mobility.',
  },
  {
    year: '2025',
    title: 'Looking Forward',
    description: 'Continuing our mission to provide world-class exchange opportunities to students worldwide.',
  },
];

export function Timeline() {
  return (
    <div className="relative">
      {/* Center Line */}
      <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-600 via-blue-400 to-blue-600 transform -translate-x-1/2 hidden md:block" />

      <div className="space-y-12">
        {events.map((event, index) => {
          const ref = useRef(null);
          const isInView = useInView(ref, { once: true, margin: '-100px' });
          const isLeft = index % 2 === 0;

          return (
            <motion.div
              key={event.year}
              ref={ref}
              className={`relative flex items-center ${
                isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
              } flex-col`}
              initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              {/* Content */}
              <div className={`md:w-1/2 ${isLeft ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
                <motion.div
                  className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow"
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="text-3xl mb-2 bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
                    {event.year}
                  </div>
                  <h4 className="mb-2">{event.title}</h4>
                  <p className="text-slate-600 dark:text-slate-400">{event.description}</p>
                </motion.div>
              </div>

              {/* Center Dot */}
              <div className="absolute left-1/2 transform -translate-x-1/2 hidden md:block">
                <motion.div
                  className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-600 to-blue-800 border-4 border-white dark:border-slate-900 shadow-lg"
                  initial={{ scale: 0 }}
                  animate={isInView ? { scale: 1 } : {}}
                  transition={{ duration: 0.4, delay: 0.2 }}
                />
              </div>

              {/* Spacer for alternating layout */}
              <div className="md:w-1/2 hidden md:block" />
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
