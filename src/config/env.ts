import { z } from 'zod'

const EnvSchema = z.object({
  VITE_API_BASE_URL: z.string().url().default('https://api.example.com'),
  VITE_APP_NAME: z.string().default('React Enterprise Template')
})

type Env = z.infer<typeof EnvSchema>
const rawEnv = import.meta.env as unknown as Record<string, string | undefined>
export const env: Env = EnvSchema.parse(rawEnv)
