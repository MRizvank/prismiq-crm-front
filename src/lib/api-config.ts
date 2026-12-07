const PROD_API_URL = 'https://prismq-crm-backend.onrender.com/api';
const DEV_API_URL = 'http://localhost:5000/api';

const envApiUrl = (import.meta.env['VITE_API_URL'] as string | undefined)?.trim();

export const API_BASE =
  envApiUrl && /^https?:\/\//i.test(envApiUrl)
    ? envApiUrl.replace(/\/+$/, '')
    : import.meta.env.DEV
      ? DEV_API_URL
      : PROD_API_URL;
