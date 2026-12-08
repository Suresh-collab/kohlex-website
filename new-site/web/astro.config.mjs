// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Port 5100 is this project's frozen port (see ~/.claude/CLAUDE.md port registry).
// strictPort: fail instead of drifting to 5101 if something else holds 5100.
export default defineConfig({
  server: { port: 5100, host: 'localhost' },
  devToolbar: { enabled: false },
  vite: {
    plugins: [tailwindcss()],
    server: { strictPort: true },
    preview: { strictPort: true },
  },
});
