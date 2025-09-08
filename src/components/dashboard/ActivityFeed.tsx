import React from 'react';
import { motion } from 'framer-motion';

interface ActivityItem {
  id: number;
  user: string;
  action: string;
  target: string;
  time: string;
  avatar: string;
  color?: string;
}

interface ActivityFeedProps {
  activities: ActivityItem[];
  delay?: number;
}

const ActivityFeed: React.FC<ActivityFeedProps> = ({ activities, delay = 0 }) => {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: delay
      }
    }
  };

  const item = {
    hidden: { opacity: 0, x: -20 },
    show: { opacity: 1, x: 0 }
  };

  return (
    <motion.div 
      className="bg-white rounded-xl shadow-lg p-6 h-full"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
    >
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-bold text-[#002D62]">Activité Récente</h3>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="text-[#003366] hover:text-[#40E0D0] transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h.01M12 12h.01M19 12h.01M6 12a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0z" />
          </svg>
        </motion.button>
      </div>
      
      <motion.div 
        className="space-y-5 max-h-[400px] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100"
        variants={container}
        initial="hidden"
        animate="show"
      >
        {activities.map((activity) => (
          <motion.div
            key={activity.id}
            className="flex items-start"
            variants={item}
            whileHover={{ backgroundColor: 'rgba(0, 0, 0, 0.02)', borderRadius: '0.5rem' }}
          >
            <div className="flex-shrink-0 mr-3">
              <div className={`${activity.color || 'bg-[#003366]'} w-10 h-10 rounded-full flex items-center justify-center overflow-hidden border-2 border-white`}>
                <img 
                  src={activity.avatar} 
                  alt={activity.user}
                  className="w-full h-full object-cover" 
                />
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-800">
                <span className="font-semibold">{activity.user}</span> {activity.action}{" "}
                <span className="font-medium text-[#003366]">{activity.target}</span>
              </p>
              <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>
      
      <div className="mt-5 pt-4 border-t border-gray-100">
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="w-full text-center text-sm font-medium text-[#003366] hover:text-[#40E0D0] transition-colors"
        >
          Voir toutes les activités
        </motion.button>
      </div>
    </motion.div>
  );
};

export default ActivityFeed;
