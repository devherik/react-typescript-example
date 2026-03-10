import { z } from 'zod';

export const appSettingsSchema = z.object({
  theme: z.enum(['light', 'dark', 'system']).default('light'),
  language: z.enum(['en', 'es', 'fr', 'de', 'pt']).default('en'),
});


export type AppSettings = z.infer<typeof appSettingsSchema>;