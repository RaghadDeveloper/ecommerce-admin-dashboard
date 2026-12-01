export const env = {
  API_URL: import.meta.env.VITE_API_URL,
  MEDIA_BASE_URL: import.meta.env.VITE_MEDIA_BASE_URL,

  REVERB_APP_KEY: import.meta.env.VITE_REVERB_APP_KEY,
  REVERB_HOST: import.meta.env.VITE_REVERB_HOST,
  REVERB_PORT: Number(import.meta.env.VITE_REVERB_PORT),
  REVERB_SCHEME: import.meta.env.VITE_REVERB_SCHEME,

  BROADCAST_AUTH_URL: import.meta.env.VITE_BROADCAST_AUTH_URL,
} as const;
