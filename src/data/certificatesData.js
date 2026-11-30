// ============================================================================
// ARCHIVO DE DATOS: CERTIFICADOS Y DIPLOMAS
// ============================================================================
import { processImagePaths } from '@/utils/paths';
import { CERTIFICATE_IMAGES } from '@/data/config';
// Aquí agregas todos los certificados, diplomas y reconocimientos que has obtenido.
// Pueden ser de cursos online, talleres, conferencias, competencias, etc.
//
// CÓMO PERSONALIZAR:
// 1. Elimina el certificado de ejemplo si no lo tienes
// 2. Agrega tus propios certificados siguiendo la misma estructura
// 3. Sube las imágenes de tus certificados a public/images/
//
// CAMPOS:
// - id: Identificador único (usa-guiones-sin-espacios)
// - title: Nombre del certificado o curso
// - issuer: Institución u organización que lo otorgó
// - date: Fecha en que lo obtuviste (Mes Año)
// - imageUrl: Ruta a la imagen del certificado (/images/nombre.png)
//
// SOBRE LAS IMÁGENES:
// - Puedes tomar una captura de pantalla de tu certificado digital
// - O escanear tu certificado físico
// - Formato recomendado: PNG o JPG
// - Asegúrate de que el texto sea legible
// - Tamaño recomendado: No más de 2MB por imagen
//
// IMPORTANTE:
// - Solo incluye certificados REALES que hayas obtenido
// - Verifica que las imágenes estén en public/images/
// - Mantén el formato { es: "texto", en: "text" } para multiidioma
// ============================================================================

const certificatesDataRaw = [
  {
    id: 'aws-foundations',
    title: {
      es: 'AWS Foundations',
      en: 'AWS Foundations',
    },
    issuer: {
      es: 'Amazon Web Services (AWS)',
      en: 'Amazon Web Services (AWS)',
    },
    date: {
      es: 'Mayo 2026',
      en: 'May 2026',
    },
    imageUrl: `/images/${CERTIFICATE_IMAGES.awsFoundations}`,
  },
  {
    id: 'develop-solutions-azure',
    title: {
      es: 'Develop Solutions for Microsoft Azure',
      en: 'Develop Solutions for Microsoft Azure',
    },
    issuer: {
      es: 'Microsoft',
      en: 'Microsoft',
    },
    date: {
      es: '2026',
      en: '2026',
    },
    imageUrl: `/images/${CERTIFICATE_IMAGES.developAzure}`,
  },
  {
    id: 'data-integration-adf',
    title: {
      es: 'Data Integration at Scale — Azure Data Factory / Synapse',
      en: 'Data Integration at Scale — Azure Data Factory / Synapse',
    },
    issuer: {
      es: 'Microsoft',
      en: 'Microsoft',
    },
    date: {
      es: '2026',
      en: '2026',
    },
    imageUrl: `/images/${CERTIFICATE_IMAGES.dataIntegrationADF}`,
  },
  {
    id: 'create-ml-models',
    title: {
      es: 'Create Machine Learning Models',
      en: 'Create Machine Learning Models',
    },
    issuer: {
      es: 'Microsoft',
      en: 'Microsoft',
    },
    date: {
      es: '2026',
      en: '2026',
    },
    imageUrl: `/images/${CERTIFICATE_IMAGES.createMLModels}`,
  },
  {
    id: 'github-foundations',
    title: {
      es: 'GitHub Foundations',
      en: 'GitHub Foundations',
    },
    issuer: {
      es: 'GitHub',
      en: 'GitHub',
    },
    date: {
      es: '2026',
      en: '2026',
    },
    imageUrl: `/images/${CERTIFICATE_IMAGES.githubFoundations}`,
  },
  {
    id: 'gcp-professional-data-engineer',
    title: {
      es: 'Google Cloud Professional Data Engineer',
      en: 'Google Cloud Professional Data Engineer',
    },
    issuer: {
      es: 'Google Cloud',
      en: 'Google Cloud',
    },
    date: {
      es: 'En progreso',
      en: 'In progress',
    },
    imageUrl: `/images/${CERTIFICATE_IMAGES.gcpDataEngineer}`,
  },
  {
    id: 'aws-cloud-developer',
    title: {
      es: 'AWS Cloud Developer',
      en: 'AWS Cloud Developer',
    },
    issuer: {
      es: 'Amazon Web Services (AWS)',
      en: 'Amazon Web Services (AWS)',
    },
    date: {
      es: 'En progreso',
      en: 'In progress',
    },
    imageUrl: `/images/${CERTIFICATE_IMAGES.awsCloudDeveloper}`,
  },
];

export const CERTIFICATES_DATA = processImagePaths(certificatesDataRaw);
