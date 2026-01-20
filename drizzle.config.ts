import 'dotenv/config'
import type { Config } from 'drizzle-kit'

export default {
  schema: './server/database/schemas.ts',
  out: './drizzle',
  dialect: 'mysql',
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
  strict: true,
} satisfies Config
