import { getImagePath } from '@/utils/paths';

export const JOURNEY_DATA = [
  {
    id: 'colgate-palmolive',
    marker: { es: 'Hoy', en: 'Now' },
    markerSub: { es: 'Jun 2026', en: 'Jun 2026' },
    title: {
      es: 'Colgate-Palmolive',
      en: 'Colgate-Palmolive',
    },
    role: {
      es: 'Intern Procurement Data Analyst',
      en: 'Intern Procurement Data Analyst',
    },
    date: {
      es: 'Junio 2026 - Presente',
      en: 'June 2026 - Present',
    },
    description: {
      es: 'Planta Mission Hills · División Oral Care. Análisis de datos y automatización de procesos para los equipos de Procurement y Quality.',
      en: 'Mission Hills plant · Oral Care division. Data analysis and process automation for the Procurement & Quality teams.',
    },
    imageUrl: getImagePath('/work/colgate-palmolive.png'),
    invertLogo: true,
  },
  {
    id: 'nasa-space-apps',
    marker: { es: '2026', en: '2026' },
    markerSub: { es: 'Nov', en: 'Nov' },
    title: {
      es: 'NASA Space Apps Challenge',
      en: 'NASA Space Apps Challenge',
    },
    role: {
      es: 'Frontend & Backend · Heimdall — Top 12 de 97 equipos',
      en: 'Frontend & Backend · Heimdall — Top 12 of 97 teams',
    },
    date: {
      es: 'Noviembre 2026',
      en: 'November 2026',
    },
    description: {
      es: 'Dashboard de seguridad contra incendios para tripulaciones de naves espaciales.',
      en: 'Fire-safety monitoring dashboard for spacecraft crews.',
    },
    imageUrl: getImagePath('/logos/nasa.png'),
  },
  {
    id: 'freelance',
    marker: { es: '2026', en: '2026' },
    markerSub: { es: 'Oct', en: 'Oct' },
    title: {
      es: 'Freelance',
      en: 'Freelance',
    },
    role: {
      es: 'Full-Stack Developer para clientes',
      en: 'Full-Stack Developer for clients',
    },
    date: {
      es: 'Octubre 2026',
      en: 'October 2026',
    },
    description: {
      es: 'Honatu (plataforma de hidroponía) y el sitio de un negocio de decoración con globos.',
      en: 'Honatu (hydroponics platform) and a balloon-decoration business site.',
    },
    imageUrl: getImagePath('/logos/honatu.png'),
  },
  {
    id: 'devpal-ip',
    marker: { es: '2026', en: '2026' },
    markerSub: { es: 'Ago', en: 'Aug' },
    title: {
      es: 'DevPal',
      en: 'DevPal',
    },
    role: {
      es: 'Frontend Developer · Registro de propiedad intelectual',
      en: 'Frontend Developer · IP registration',
    },
    date: {
      es: 'Agosto 2026',
      en: 'August 2026',
    },
    description: {
      es: 'Plataforma de crecimiento para developers: retos algorítmicos diarios, evaluación automática de código y progreso gamificado — ahora con registro de propiedad intelectual.',
      en: 'Developer growth platform: daily algorithmic challenges, automated code evaluation and gamified progress — now with an IP registration.',
    },
    imageUrl: getImagePath('/logos/devpal.png'),
  },
  {
    id: 'visionfeast-hackathon',
    marker: { es: '2026', en: '2026' },
    markerSub: { es: 'Abr', en: 'Apr' },
    title: {
      es: 'Hackathon FIF · Vision Feast',
      en: 'FIF Hackathon · Vision Feast',
    },
    role: {
      es: 'Backend & DevOps · Equipo Cocktail',
      en: 'Backend & DevOps · Team Cocktail',
    },
    date: {
      es: 'Abril 2026',
      en: 'April 2026',
    },
    description: {
      es: 'App de salud y bienestar con Google Gemini AI y visión por computadora — hackathon de la Facultad de Informática, UAQ.',
      en: 'Health & wellness app powered by Google Gemini AI and computer vision — Faculty of Computer Science hackathon, UAQ.',
    },
    imageUrl: getImagePath('/logos/visionfeast.png'),
  },
  {
    id: 'github-course-sac',
    marker: { es: '2026', en: '2026' },
    markerSub: { es: 'Abr', en: 'Apr' },
    title: {
      es: 'Taller Git & GitHub',
      en: 'Git & GitHub Workshop',
    },
    role: {
      es: 'Instructor · Semana Académica FIF',
      en: 'Instructor · FIF Academic Week',
    },
    date: {
      es: 'Abril 2026',
      en: 'April 2026',
    },
    description: {
      es: 'Taller de Git y GitHub para estudiantes de todos los semestres durante la Semana Académica y Cultural de la FIF, UAQ.',
      en: 'Git & GitHub workshop for students across all semesters during the FIF Academic & Cultural Week, UAQ.',
    },
    imageUrl: getImagePath('/logos/sac-github-course.png'),
  },
  {
    id: 'razo-connect',
    marker: { es: '2025', en: '2025' },
    markerSub: { es: 'Oct', en: 'Oct' },
    title: {
      es: 'RazoConnect',
      en: 'RazoConnect',
    },
    role: {
      es: 'Full Stack Developer & System Architect',
      en: 'Full Stack Developer & System Architect',
    },
    date: {
      es: 'Octubre 2025 - Marzo 2026',
      en: 'October 2025 - March 2026',
    },
    description: {
      es: 'ERP y e-commerce B2B/B2C para Centro Mayorista. En producción.',
      en: 'ERP and B2B/B2C e-commerce for Centro Mayorista. Running in production.',
    },
    imageUrl: getImagePath('/work/Logo_Razo.png'),
  },
  {
    id: 'taskkey-troyano',
    marker: { es: '2025', en: '2025' },
    markerSub: { es: 'Oct', en: 'Oct' },
    title: {
      es: 'TaskKey',
      en: 'TaskKey',
    },
    role: {
      es: 'Desarrollador Backend · Ganador del Llamado Troyano',
      en: 'Backend Developer · Llamado Troyano winner',
    },
    date: {
      es: 'Octubre 2025',
      en: 'October 2025',
    },
    description: {
      es: 'App de control parental gamificado, hecha en un equipo de 7 con FastAPI, PostgreSQL en Azure y React Native. Ganadora del concurso Llamado Troyano de la FIF, UAQ.',
      en: 'Gamified parental-control app, built by a team of 7 with FastAPI, PostgreSQL on Azure and React Native. Winner of the FIF Llamado Troyano contest, UAQ.',
    },
    imageUrl: getImagePath('/logos/taskkey.png'),
    logoPeek: true,
  },
  {
    id: 'universidad',
    marker: { es: '2023', en: '2023' },
    markerSub: { es: 'Ago', en: 'Aug' },
    title: {
      es: 'Universidad Autónoma de Querétaro',
      en: 'Universidad Autónoma de Querétaro',
    },
    role: {
      es: 'Ingeniería de Software',
      en: 'Software Engineering',
    },
    date: {
      es: 'Ago 2023 — Dic 2027',
      en: 'Aug 2023 — Dec 2027',
    },
    description: {
      es: 'Backend para drones autónomos, análisis de datos con PySpark y hackathons.',
      en: 'Autonomous-drone backend, PySpark data analysis and hackathons.',
    },
    imageUrl: getImagePath('/logos/uaq.svg'),
  },
];
