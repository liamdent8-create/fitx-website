// After `astro build`: copy the campaign landing pages (plain HTML in
// landing-pages/) into dist/, so one Netlify site serves the whole of
// fitxstudio.com.au: /, /studio, /classes ... plus /lockin/, /signature/, /online/.
import { cpSync, existsSync, readdirSync } from 'node:fs';

const from = 'landing-pages';
const keep = ['lockin', 'signature', 'online', 'assets', 'base.css', 'shared.js'];
for (const name of keep) {
  if (existsSync(`dist/${name}`)) throw new Error(`dist/${name} already exists: a main-site page or file clashes with the landing pages`);
  cpSync(`${from}/${name}`, `dist/${name}`, { recursive: true });
}
const skipped = readdirSync(from).filter((n) => !keep.includes(n));
console.log(`Landing pages added to dist: ${keep.join(', ')} (not copied: ${skipped.join(', ')})`);
