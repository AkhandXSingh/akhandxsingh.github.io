// Serve the checked-in GitHub Pages folder on localhost.
import './build.mjs';
import { createServer } from 'node:http';
import { createReadStream, existsSync, statSync } from 'node:fs';
import { resolve, sep, extname } from 'node:path';

const base=resolve('docs');
const mime={
  '.html':'text/html; charset=utf-8', '.css':'text/css', '.js':'text/javascript',
  '.woff2':'font/woff2', '.svg':'image/svg+xml', '.webp':'image/webp',
  '.jpg':'image/jpeg', '.pdf':'application/pdf', '.xml':'application/xml', '.txt':'text/plain'
};
const port=Number(process.env.PORT || 4173);
createServer((req,res)=>{
  let route;
  try {route=decodeURIComponent(new URL(req.url,'http://localhost').pathname)}
  catch {res.writeHead(400).end();return}
  if(!extname(route)) route=route.replace(/\/$/,'')+'/index.html';
  let file=resolve(base,'.'+route);
  if(!file.startsWith(base+sep) || !existsSync(file) || !statSync(file).isFile()){
    res.statusCode=404;
    file=resolve(base,'404.html');
  }
  res.setHeader('Content-Type',mime[extname(file)] || 'application/octet-stream');
  createReadStream(file).pipe(res);
}).listen(port,'127.0.0.1',()=>console.log('Portfolio at http://127.0.0.1:'+port));
