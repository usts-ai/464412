import React from 'react';
import { motion } from 'framer-motion';

interface StatCardProps {
  title: string;
  value: string | number;
  change?: string;
  isPositive?: boolean;
  icon: React.ReactNode;
  bgColor: string;
  textColor: string;
  delay?: number;
}

const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  change,
  isPositive = true,
  icon,
  bgColor,
  textColor,
  delay = 0
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ scale: 1.03, boxShadow: '0 10px 30px rgba(0, 0, 0, 0.15)' }}
      className={`${bgColor} ${textColor} rounded-xl p-6 shadow-lg relative overflow-hidden`}
    >
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-md font-medium opacity-80">{title}</h3>
          <div className="mt-2 flex items-baseline">
            <span className="text-3xl font-bold">{value}</span>
            {change && (
              <span className={`ml-2 text-sm font-medium ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
                {isPositive ? '▲' : '▼'} {change}
              </span>
            )}
          </div>
        </div>
        <div className="p-3 rounded-full bg-opacity-20 bg-white">
          {icon}
        </div>
      </div>
      
      <div className="absolute bottom-0 right-0 opacity-10 transform translate-x-4 translate-y-4">
        <svg width="100" height="100" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z" />
        </svg>
      </div>
      
      <motion.div
        className="absolute bottom-0 left-0 h-1 bg-white bg-opacity-30"
        initial={{ width: 0 }}
        animate={{ width: '100%' }}
        transition={{ duration: 1.5, delay: delay + 0.3 }}
      />
    </motion.div>
  );
};

export default StatCard;
