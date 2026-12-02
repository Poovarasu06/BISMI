export const escape = (value) => String(value).replace(/[&<>"']/g, (character) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[character]);

export const asset = (path) => `${import.meta.env.BASE_URL}${path}`;

export function photo(path, alt, lazy = true) {
  return `<img src="${escape(asset(path))}" alt="${escape(alt)}" ${lazy ? 'loading="lazy"' : 'fetchpriority="high"'} decoding="async">`;
}
