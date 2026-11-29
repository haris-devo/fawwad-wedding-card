export default {
  // Served from https://haris-devo.github.io/fawwad-wedding-card/ in production
  base: process.env.NODE_ENV === 'production' ? '/fawwad-wedding-card/' : '/',
  // Two pages: the full invitation and a Walima-only copy
  build: { rollupOptions: { input: { main: 'index.html', walima: 'walima.html' } } },
  // Raw music renders live in music-src; don't reload the page while they're written.
  server: { watch: { ignored: ['**/music-src/**'] } },
}
