import { copyFile, writeFile } from 'node:fs/promises';

// GitHub Pages serves this file for deep links such as /Beauty_Booking/booking.
await copyFile(new URL('../docs/index.html', import.meta.url), new URL('../docs/404.html', import.meta.url));
console.log('GitHub Pages fallback created: docs/404.html');

await writeFile(new URL('../docs/.nojekyll', import.meta.url), '');
console.log('GitHub Pages .nojekyll marker created: docs/.nojekyll');
