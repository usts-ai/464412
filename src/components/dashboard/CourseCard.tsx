import React from 'react';
import { motion } from 'framer-motion';

interface CourseCardProps {
  image: string;
  title: string;
  category: string;
  progress: number;
  students: number;
  lessons: number;
  delay?: number;
}

const CourseCard: React.FC<CourseCardProps> = ({
  image,
  title,
  category,
  progress,
  students,
  lessons,
  delay = 0
}) => {
  return (
    <motion.div
      className="bg-white rounded-xl overflow-hidden shadow-lg"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -5, boxShadow: '0 15px 30px rgba(0, 45, 98, 0.15)' }}
    >
      <div className="relative h-40 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform hover:scale-110 duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        <div className="absolute top-4 left-4 bg-[#40E0D0] text-[#003366] text-xs font-bold px-2 py-1 rounded">
          {category}
        </div>
      </div>
      
      <div className="p-5">
        <h3 className="font-bold text-lg text-[#002D62] mb-2 line-clamp-2">{title}</h3>
        
        <div className="flex justify-between items-center mb-3 text-sm text-gray-600">
          <div className="flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1 text-[#003366]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
            {lessons} leçons
          </div>
          <div className="flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1 text-[#003366]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            {students} étudiants
          </div>
        </div>
        
        <div className="mb-2">
          <div className="flex justify-between text-xs font-medium mb-1">
            <span>Progression</span>
            <span className="text-[#003366]">{progress}%</span>
          </div>
          <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-[#40E0D0] to-[#003366] rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 1, delay: delay + 0.3 }}
            />
          </div>
        </div>
        
        <div className="pt-3 flex justify-between items-center">
          <motion.button
            className="text-[#003366] hover:text-white border border-[#003366] hover:bg-[#003366] font-medium rounded-lg text-sm px-3 py-1.5 text-center transition-all duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Continuer
          </motion.button>
          <div className="flex space-x-1">
            {Array.from({ length: 3 }).map((_, i) => (
              <motion.div
                key={i}
                className={`w-2 h-2 rounded-full ${i === 0 ? 'bg-[#003366]' : 'bg-gray-300'}`}
                whileHover={{ backgroundColor: '#40E0D0' }}
              />
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default CourseCard;
