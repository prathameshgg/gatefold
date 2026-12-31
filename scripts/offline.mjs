// Run after Vite so an install caches a single consistent build, including figures.
import { readdirSync, writeFileSync, readFileSync } from "node:fs";
import { createHash } from "node:crypto";
const files = readdirSync("dist", { recursive: true, withFileTypes: true })
  .filter((f) => f.isFile())
  .map((f) => f.parentPath.slice(4).replaceAll("\\", "/") + "/" + f.name);
const hash = createHash("sha256");
for (const path of files) hash.update(path).update(readFileSync("dist" + path));
const version = "gatefold-" + hash.digest("hex").slice(0, 16);
writeFileSync(
  "dist/sw.js",
  `const version=${JSON.stringify(version)}
const urls=${JSON.stringify(files)}
self.addEventListener('install',event=>event.waitUntil(caches.open(version).then(cache=>cache.addAll(urls))))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  for(const name of await caches.keys())if(name.startsWith('gatefold-')&&name!==version)await caches.delete(name)
  await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url)
 if(url.origin!==self.location.origin||event.request.method!=='GET')return
 const path=url.pathname==='/'?'/index.html':url.pathname
 if(urls.includes(path))event.respondWith(caches.open(version).then(async cache=>(await cache.match(path))||fetch(event.request)))
})`,
);
