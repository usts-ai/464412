import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <footer className="bg-[#002D62] text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
        >
          {/* Colonne 1 - Logo et description */}
          <motion.div variants={itemVariants}>
            <div className="flex items-center mb-4">
              <div className="text-white font-bold text-2xl mr-2">eduTEAK</div>
              <span className="bg-[#40E0D0] text-[#003366] text-xs px-2 py-1 rounded-md font-semibold">TEAK</span>
            </div>
            <p className="text-gray-300 mb-4">
              Notre plateforme éducative nouvelle génération optimisée pour offrir une expérience d'apprentissage de qualité.
            </p>
            <div className="flex space-x-4">
              {['facebook', 'twitter', 'linkedin', 'instagram'].map((social) => (
                <motion.a
                  key={social}
                  href="#"
                  className="text-gray-400 hover:text-[#40E0D0] transition-colors"
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                  </svg>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Colonne 2 - Liens rapides */}
          <motion.div variants={itemVariants}>
            <h4 className="text-xl font-bold mb-5 text-[#40E0D0]">Liens Rapides</h4>
            <ul className="space-y-3">
              {['Accueil', 'À propos', 'Cours', 'Formateurs', 'Tarifs'].map((item) => (
                <li key={item}>
                  <motion.a 
                    href="#" 
                    className="text-gray-300 hover:text-[#40E0D0] transition-colors flex items-center"
                    whileHover={{ x: 5 }}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                    {item}
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Colonne 3 - Nos services */}
          <motion.div variants={itemVariants}>
            <h4 className="text-xl font-bold mb-5 text-[#40E0D0]">Nos Services</h4>
            <ul className="space-y-3">
              {['E-learning', 'Cours en direct', 'Certification', 'Mentorat', 'Ressources gratuites'].map((item) => (
                <li key={item}>
                  <motion.a 
                    href="#" 
                    className="text-gray-300 hover:text-[#40E0D0] transition-colors flex items-center"
                    whileHover={{ x: 5 }}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                    {item}
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Colonne 4 - Contact */}
          <motion.div variants={itemVariants}>
            <h4 className="text-xl font-bold mb-5 text-[#40E0D0]">Contact</h4>
            <ul className="space-y-4">
              {[
                { icon: 'M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z', icon2: 'M15 11a3 3 0 11-6 0 3 3 0 016 0z', text: '123 Rue de l\'Education, 75001 Paris' },
                { icon: 'M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z', text: '+33 1 23 45 67 89' },
                { icon: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z', text: 'contact@eduteak.fr' }
              ].map((item, index) => (
                <li key={index} className="flex items-start">
                  <div className="text-[#40E0D0] mr-3 mt-1">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
                      {item.icon2 && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon2} />}
                    </svg>
                  </div>
                  <span className="text-gray-300">{item.text}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
        
        {/* Séparateur */}
        <motion.div 
          className="border-t border-gray-700 mt-12 pt-8 text-center text-gray-400 text-sm"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          viewport={{ once: true }}
        >
          <p>© 2025 eduTEAK. Tous droits réservés. Plateforme e-learning Open edX Teak.</p>
          <div className="flex justify-center mt-4 space-x-4">
            <a href="#" className="hover:text-[#40E0D0] transition-colors">Mentions légales</a>
            <span>|</span>
            <a href="#" className="hover:text-[#40E0D0] transition-colors">Politique de confidentialité</a>
            <span>|</span>
            <a href="#" className="hover:text-[#40E0D0] transition-colors">CGU</a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
