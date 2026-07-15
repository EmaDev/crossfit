export const appConfig = {
  name: "CrossFit Team 19:30",
  version: process.env.NEXT_PUBLIC_APP_VERSION || "1.0.0",
  env: process.env.NEXT_PUBLIC_APP_ENV || "development",

  // Cambiar a "firebase" o "supabase" según el proyecto
  backend: "firebase" as "firebase" | "supabase",
} as const;