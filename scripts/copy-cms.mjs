// Copies Sveltia CMS from node_modules into public/admin/cms/ so the admin page is served
// from the site itself (no CDN). Runs before every build and dev server start.
import { cpSync, rmSync, existsSync } from 'node:fs';

const from = 'node_modules/@sveltia/cms/dist';
const to = 'public/admin/cms';
if (!existsSync(from)) throw new Error('Sveltia CMS is not installed. Run npm install first.');
rmSync(to, { recursive: true, force: true });
cpSync(from, to, { recursive: true, filter: (path) => !path.endsWith('.map') });
console.log('Copied Sveltia CMS to', to);
