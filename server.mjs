import { dev } from 'astro';

try {
  const server = await dev({
    root: '.',
    server: {
      port: 4321,
      host: true
    }
  });
  console.log('Astro Dev Server started successfully at http://localhost:4321');
} catch (err) {
  console.error('Failed to start server:', err);
}
