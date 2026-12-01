// Copies the PWA files (which live at the repo root for GitHub Pages) into www/,
// the folder Capacitor bundles into the iOS app. In the app copy, index.html also
// loads capacitor.js so the page can reach native plugins (local notifications).
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';

const OUT = 'www';
const FILES = ['index.html', 'manifest.webmanifest', 'icons'];

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT);
for (const f of FILES) cpSync(f, `${OUT}/${f}`, { recursive: true });

cpSync('node_modules/@capacitor/core/dist/capacitor.js', `${OUT}/capacitor.js`);
const html = readFileSync(`${OUT}/index.html`, 'utf8');
if (!html.includes('<script>')) throw new Error('index.html: inline <script> not found');
writeFileSync(`${OUT}/index.html`, html.replace('<script>', '<script src="capacitor.js"></script>\n<script>'));

console.log(`web files copied to ${OUT}/`);
