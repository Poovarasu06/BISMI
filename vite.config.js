import { defineConfig } from 'vite';
import { restaurant } from './src/restaurant.js';

const escape = (value) => value.replace(/[&<>"']/g, (character) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[character]);

export default defineConfig({
  root: 'src',
  base: './',
  publicDir: '../public',
  build: {
    outDir: '../dist',
    emptyOutDir: true,
  },
  plugins: [{
    name: 'restaurant-metadata',
    transformIndexHtml(html) {
      const schema = {
        '@context': 'https://schema.org',
        '@type': 'Restaurant',
        name: restaurant.name.en,
        description: restaurant.description.en,
        telephone: restaurant.call.replace('tel:', ''),
        address: { '@type': 'PostalAddress', ...restaurant.postalAddress },
        geo: { '@type': 'GeoCoordinates', ...restaurant.geo },
        hasMap: restaurant.maps,
        amenityFeature: restaurant.services.map((service) => ({
          '@type': 'LocationFeatureSpecification',
          name: service.en,
          value: true,
        })),
      };
      const title = [restaurant.name.en, restaurant.locality.en].map(escape).join(' · ');
      return html.replace('<!-- restaurant metadata -->', () => [
        `<title>${title}</title>`,
        `<meta name="description" content="${escape(restaurant.description.en)}">`,
        `<script type="application/ld+json">${JSON.stringify(schema).replace(/</g, '\\u003c')}</script>`,
      ].join('\n    '));
    },
  }],
});
