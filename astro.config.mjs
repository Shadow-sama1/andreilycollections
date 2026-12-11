// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';
import { loadEnv } from 'vite';

const fileEnv = loadEnv(process.env.NODE_ENV ?? 'development', process.cwd(), 'SITE_');

export default defineConfig({
  site: process.env.SITE_URL || fileEnv.SITE_URL || 'https://andreilycollections.com',
  output: 'server',
  adapter: vercel({ imageService: true }),
  integrations: [sitemap()],
});
