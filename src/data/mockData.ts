import React from 'react';

// Données mockées pour le dashboard e-learning

export const statsData = [
  {
    title: "Apprenants Actifs",
    value: "1,648",
    change: "12%",
    isPositive: true,
    icon: React.createElement("svg", { xmlns: "http://www.w3.org/2000/svg", className: "h-6 w-6", fill: "none", viewBox: "0 0 24 24", stroke: "currentColor" },
      React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" })
    ),
    bgColor: "bg-gradient-to-br from-blue-500 to-[#003366]",
    textColor: "text-white"
  },
  {
    title: "Cours Complétés",
    value: "346",
    change: "8%",
    isPositive: true,
    icon: React.createElement("svg", { xmlns: "http://www.w3.org/2000/svg", className: "h-6 w-6", fill: "none", viewBox: "0 0 24 24", stroke: "currentColor" },
      React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" })
    ),
    bgColor: "bg-gradient-to-br from-[#40E0D0] to-cyan-600",
    textColor: "text-white"
  },
  {
    title: "Taux d'Engagement",
    value: "78%",
    change: "5%",
    isPositive: true,
    icon: React.createElement("svg", { xmlns: "http://www.w3.org/2000/svg", className: "h-6 w-6", fill: "none", viewBox: "0 0 24 24", stroke: "currentColor" },
      React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" })
    ),
    bgColor: "bg-gradient-to-br from-purple-500 to-[#7B1FA2]",
    textColor: "text-white"
  },
  {
    title: "Contenu Créé",
    value: "124",
    change: "3%",
    isPositive: false,
    icon: React.createElement("svg", { xmlns: "http://www.w3.org/2000/svg", className: "h-6 w-6", fill: "none", viewBox: "0 0 24 24", stroke: "currentColor" },
      React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" })
    ),
    bgColor: "bg-gradient-to-br from-amber-400 to-orange-500",
    textColor: "text-white"
  }
];

export const coursesData = [
  {
    id: 1,
    title: "Introduction au développement Full Stack",
    category: "Développement Web",
    progress: 75,
    students: 243,
    lessons: 18,
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1172&q=80"
  },
  {
    id: 2,
    title: "Intégration Salesforce CRM pour l'éducation",
    category: "CRM",
    progress: 45,
    students: 182,
    lessons: 12,
    image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80"
  },
  {
    id: 3,
    title: "Python pour l'analyse de données pédagogiques",
    category: "Data Science",
    progress: 30,
    students: 325,
    lessons: 24,
    image: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1176&q=80"
  },
  {
    id: 4,
    title: "Sage ERP : gestion des ressources éducatives",
    category: "ERP",
    progress: 60,
    students: 147,
    lessons: 15,
    image: "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1169&q=80"
  }
];

export const progressChartData = {
  labels: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil'],
  datasets: [
    {
      label: 'Inscriptions',
      data: [180, 350, 280, 450, 380, 560, 480],
      borderColor: '#40E0D0',
      backgroundColor: 'rgba(64, 224, 208, 0.3)',
      fill: true,
      tension: 0.4
    },
    {
      label: 'Cours Complétés',
      data: [120, 220, 180, 250, 210, 320, 280],
      borderColor: '#003366',
      backgroundColor: 'rgba(0, 51, 102, 0.3)',
      fill: true,
      tension: 0.4
    }
  ]
};

export const contentStatsData = {
  labels: ['Vidéos', 'Documents PDF', 'Quiz', 'Exercices', 'Webinaires'],
  datasets: [
    {
      data: [42, 28, 35, 22, 15],
      backgroundColor: [
        '#003366',
        '#40E0D0',
        '#7B1FA2',
        '#FF6D00',
        '#2E7D32'
      ],
      borderColor: ['#ffffff', '#ffffff', '#ffffff', '#ffffff', '#ffffff'],
      borderWidth: 2
    }
  ]
};

export const activitiesData = [
  {
    id: 1,
    user: 'Sophie Martin',
    action: 'a terminé le cours',
    target: 'Introduction au développement Full Stack',
    time: 'Il y a 5 minutes',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=922&q=80',
    color: 'bg-blue-500'
  },
  {
    id: 2,
    user: 'Thomas Dubois',
    action: 'a rejoint le cours',
    target: 'Sage ERP : gestion des ressources éducatives',
    time: 'Il y a 18 minutes',
    avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=774&q=80',
    color: 'bg-green-500'
  },
  {
    id: 3,
    user: 'Emilie Bernard',
    action: 'a posé une question sur',
    target: 'Python pour l\'analyse de données pédagogiques',
    time: 'Il y a 32 minutes',
    avatar: 'https://images.unsplash.com/photo-1607746882042-944635dfe10e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
    color: 'bg-purple-500'
  },
  {
    id: 4,
    user: 'Antoine Laurent',
    action: 'a obtenu la certification',
    target: 'Intégration Salesforce CRM pour l\'éducation',
    time: 'Il y a 1 heure',
    avatar: 'https://images.unsplash.com/photo-1633332755192-727a05c4013d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1160&q=80',
    color: 'bg-yellow-500'
  },
  {
    id: 5,
    user: 'Marie Lefevre',
    action: 'a commencé le module',
    target: 'API REST pour Salesforce et Sage',
    time: 'Il y a 2 heures',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=688&q=80',
    color: 'bg-pink-500'
  },
  {
    id: 6,
    user: 'Lucas Moreau',
    action: 'a participé au webinaire',
    target: 'Optimisation des performances Open edX',
    time: 'Il y a 3 heures',
    avatar: 'https://images.unsplash.com/photo-1639149888905-fb39731f2e6c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=764&q=80',
    color: 'bg-teal-500'
  }
];

export const upcomingEvents = [
  {
    id: 1,
    title: "Webinaire: Migration vers Open edX Teak",
    date: "15 Septembre 2025",
    time: "14:00 - 15:30",
    participants: 85,
    type: "Webinaire"
  },
  {
    id: 2,
    title: "Formation: Intégration CRM/ERP pour l'éducation",
    date: "18 Septembre 2025",
    time: "10:00 - 17:00",
    participants: 32,
    type: "Formation"
  },
  {
    id: 3,
    title: "Atelier: Création de contenu e-learning",
    date: "22 Septembre 2025",
    time: "15:00 - 17:30",
    participants: 48,
    type: "Atelier"
  }
];
