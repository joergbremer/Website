import { defineConfig } from 'astro/config';
export default defineConfig({
  site: 'https://joergbremer.com',
  trailingSlash: 'always',
  // Die alten Adressen der bisherigen Website funktionieren weiter.
  redirects: { '/blog/': '/artikel/', '/meine-bucher/': '/autor/#buecher', '/kontakt/': '/#kontakt' },
});
