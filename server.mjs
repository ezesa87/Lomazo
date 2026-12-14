import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';

const host = '127.0.0.1';
const port = Number(process.env.PORT || 3000);
const assets = new Map([
  ['/', ['index.html', 'text/html']],
  ['/app.js', ['app.js', 'text/javascript']],
  ['/demo.js', ['demo.js', 'text/javascript']],
  ['/style.css', ['style.css', 'text/css']],
  ['/gym-floor.svg', ['gym-floor.svg', 'image/svg+xml']],
  ['/dumbbell-cursor.svg', ['dumbbell-cursor.svg', 'image/svg+xml']],
  ['/lomazo-icon.svg', ['lomazo-icon.svg', 'image/svg+xml']],
  ['/lomazo-compartir.png', ['lomazo-compartir.png', 'image/png']],
  ['/lomazo-anatomia.png', ['lomazo-anatomia.png', 'image/png']],
  ['/lomazo-anatomia-femenina.png', ['lomazo-anatomia-femenina.png', 'image/png']],
  ...['biceps', 'dominada', 'flexion', 'puente', 'sentadilla'].map(name => {
    const filename = 'ejercicio-' + name + '.png';
    return ['/' + filename, [filename, 'image/png']];
  })
]);

createServer(async (request, response) => {
  const asset = assets.get(request.url.split('?')[0]);
  if (request.method !== 'GET' || !asset) {
    response.writeHead(404).end();
    return;
  }

  const [filename, type] = asset;
  try {
    const contents = await readFile(new URL('./public/' + filename, import.meta.url));
    response.writeHead(200, {
      'Content-Type': type + '; charset=utf-8',
      'Cache-Control': 'no-cache',
      'X-Content-Type-Options': 'nosniff',
      'Content-Security-Policy': [
        "default-src 'self'",
        "script-src 'self' https://cdn.jsdelivr.net",
        "connect-src 'self' https://agasofnybnxwtaizuvxe.supabase.co",
        "frame-ancestors 'none'",
        "base-uri 'none'",
        "form-action 'self'"
      ].join('; ')
    }).end(contents);
  } catch (error) {
    console.error(error);
    response.writeHead(500).end();
  }
}).listen(port, host, () => console.log(`Abre http://${host}:${port} en tu navegador.`));
