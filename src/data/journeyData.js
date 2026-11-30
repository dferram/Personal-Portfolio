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
      es: 'Planta Mission Hills (MX11), división Oral Care. Construyo las herramientas internas de Procurement y Quality: apps web serverless con Vue + Apps Script (PMO, hub de proveedores, monitor de no conformidades, trackers de certificaciones) y pipelines Snowflake/SQL hacia Domo.',
      en: 'Mission Hills plant (MX11), Oral Care division. I build the Procurement & Quality teams\' internal tooling: serverless Vue + Apps Script web apps (PMO, supplier hub, non-conformance monitor, certification trackers) and Snowflake/SQL pipelines into Domo.',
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
      es: 'Proyecto Heimdall · Top 12 de 98 equipos',
      en: 'Project Heimdall · Top 12 of 98 teams',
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
    title: {
      es: 'Freelance',
      en: 'Freelance',
    },
    role: {
      es: 'Desarrollador Web para clientes',
      en: 'Web Developer for clients',
    },
    date: {
      es: '2026',
      en: '2026',
    },
    description: {
      es: 'Honatu (plataforma de hidroponía) y el sitio de un negocio de decoración con globos.',
      en: 'Honatu (hydroponics platform) and a balloon-decoration business site.',
    },
    imageUrl: getImagePath('/logos/honatu.png'),
  },
  {
    id: 'razo-connect',
    marker: { es: '2025', en: '2025' },
    markerSub: { es: 'Dic', en: 'Dec' },
    title: {
      es: 'Razo Connect',
      en: 'Razo Connect',
    },
    role: {
      es: 'Full-Stack Developer & Data Architect',
      en: 'Full-Stack Developer & Data Architect',
    },
    date: {
      es: 'Diciembre 2025 - En desarrollo',
      en: 'December 2025 - In development',
    },
    description: {
      es: 'ERP y e-commerce B2B/B2C para Centro Mayorista.',
      en: 'ERP and B2B/B2C e-commerce for Centro Mayorista.',
    },
    imageUrl: getImagePath('/work/Logo_Razo.png'),
  },
  {
    id: 'universidad',
    marker: { es: '2022', en: '2022' },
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
      es: 'Ago 2022 — Dic 2027',
      en: 'Aug 2022 — Dec 2027',
    },
    description: {
      es: 'Backend para drones autónomos, análisis de datos con PySpark y hackathons.',
      en: 'Autonomous-drone backend, PySpark data analysis and hackathons.',
    },
    imageUrl: getImagePath('/logos/uaq.svg'),
  },
];
