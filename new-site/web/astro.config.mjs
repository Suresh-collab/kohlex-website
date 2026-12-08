// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Port 5100 is this project's frozen port (see ~/.claude/CLAUDE.md port registry).
// strictPort: fail instead of drifting to 5101 if something else holds 5100.
export default defineConfig({
  server: { port: 5100, host: 'localhost' },
  devToolbar: { enabled: false },
  // Every legacy kohlex.com URL lands somewhere useful (audit: 301 redirect map).
  redirects: {
    '/kohlex-gallery': '/work/',
    '/info-brochure': '/capabilities/',
    '/downloads': '/capabilities/',
    '/overviews': '/about/',
    '/process': '/how-it-works/',
    '/what': '/how-it-works/',
    '/why': '/about/',
    '/comparison': '/how-it-works/',
    '/faq': '/how-it-works/#faq',
    '/books': '/about/',
    '/books_old': '/about/',
    '/blogs': '/about/',
    '/privacy-policy': '/privacy/',
  },
  vite: {
    plugins: [tailwindcss()],
    server: { strictPort: true },
    preview: { strictPort: true },
  },
});
