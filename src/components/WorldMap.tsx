import { motion } from 'motion/react';
import { useEffect, useState } from 'react';

export function WorldMap() {
  const [connections, setConnections] = useState<number[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setConnections(prev => {
        const newConnections = [...prev, prev.length];
        if (newConnections.length > 5) newConnections.shift();
        return newConnections;
      });
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const locations = [
    { x: 20, y: 35, name: 'USA' },
    { x: 50, y: 28, name: 'Europe' },
    { x: 65, y: 40, name: 'India' },
    { x: 75, y: 45, name: 'Asia' },
    { x: 85, y: 60, name: 'Australia' },
  ];

  return (
    <div className="relative w-full h-[400px] bg-gradient-to-br from-blue-50 to-blue-100 dark:from-slate-800 dark:to-slate-900 rounded-2xl overflow-hidden">
      {/* Simplified World Map Background */}
      <svg
        viewBox="0 0 1000 500"
        className="absolute inset-0 w-full h-full opacity-20"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Continents (simplified shapes) */}
        <path
          d="M 150 200 Q 200 180 250 200 L 280 250 Q 250 270 200 260 L 150 240 Z"
          fill="currentColor"
          className="text-blue-600 dark:text-blue-400"
        />
        <path
          d="M 400 150 Q 500 140 600 160 L 620 250 Q 550 270 450 250 L 400 200 Z"
          fill="currentColor"
          className="text-blue-600 dark:text-blue-400"
        />
        <path
          d="M 650 220 Q 720 200 780 230 L 800 300 Q 730 320 660 300 L 650 260 Z"
          fill="currentColor"
          className="text-blue-600 dark:text-blue-400"
        />
        <path
          d="M 850 350 Q 900 340 930 360 L 940 400 Q 890 420 850 400 Z"
          fill="currentColor"
          className="text-blue-600 dark:text-blue-400"
        />
      </svg>

      {/* Connection Lines */}
      <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
        {connections.map((conn, index) => {
          const from = locations[index % locations.length];
          const to = locations[(index + 1) % locations.length];
          return (
            <motion.line
              key={conn}
              x1={`${from.x}%`}
              y1={`${from.y}%`}
              x2={`${to.x}%`}
              y2={`${to.y}%`}
              stroke="url(#gradient)"
              strokeWidth="2"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.5 }}
            />
          );
        })}
        <defs>
          <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0" />
            <stop offset="50%" stopColor="#3b82f6" stopOpacity="1" />
            <stop offset="100%" stopColor="#d4af37" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>

      {/* Location Markers */}
      {locations.map((location, index) => (
        <motion.div
          key={location.name}
          className="absolute"
          style={{
            left: `${location.x}%`,
            top: `${location.y}%`,
            transform: 'translate(-50%, -50%)',
          }}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: index * 0.2, type: 'spring', stiffness: 200 }}
        >
          <div className="relative">
            <motion.div
              className="w-4 h-4 bg-blue-600 dark:bg-blue-400 rounded-full shadow-lg"
              animate={{
                scale: [1, 1.3, 1],
                boxShadow: [
                  '0 0 0 0 rgba(59, 130, 246, 0.7)',
                  '0 0 0 10px rgba(59, 130, 246, 0)',
                  '0 0 0 0 rgba(59, 130, 246, 0)',
                ],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                repeatDelay: 1,
              }}
            />
            <div className="absolute top-6 left-1/2 -translate-x-1/2 whitespace-nowrap text-xs bg-white dark:bg-slate-800 px-2 py-1 rounded shadow-lg">
              {location.name}
            </div>
          </div>
        </motion.div>
      ))}

      {/* Floating Particles */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-blue-400 dark:bg-blue-300 rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -20, 0],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 2,
          }}
        />
      ))}
    </div>
  );
}
