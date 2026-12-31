// Genera public/og-es.png y public/og-en.png a partir del edificio 3D real. Uso: node tools/og.mjs
import { createServer } from 'vite';
import { execFile } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('..', import.meta.url));
const browser = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const server = await createServer({ root, configFile: false, server: { port: 4620, host: '127.0.0.1' }, logLevel: 'error' });
await server.listen();
try {
  for (const lang of ['es', 'en']) await new Promise((ok, no) => execFile(browser, ['--headless=new', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--hide-scrollbars', '--force-device-scale-factor=1',
    '--window-size=1200,630', '--virtual-time-budget=15000', `--screenshot=${root}public/og-${lang}.png`, `http://127.0.0.1:4620/tools/og.html?${lang}`], { timeout: 90000 }, e => e ? no(e) : ok()));
} finally { await server.close(); }
