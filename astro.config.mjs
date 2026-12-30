// @ts-check
import { defineConfig } from 'astro/config';

// English lives at /, Italian at /it/.
export default defineConfig({
  i18n: { locales: ['en', 'it'], defaultLocale: 'en' },
});
