// Guarda la app en el celular. La página abre al instante desde lo guardado (lo nuevo entra la próxima vez);
// los datos se piden a la red y, si no hay señal o tarda más de 3 s, se usan los guardados.
const PRE="lema-4c513485472a-", C=PRE+"f3b0e446";
const TODO=["./","app.webmanifest","icono.png","datos.bin","img/fr-01.webp","img/fr-02.webp","img/fr-03.webp","img/fr-04.webp","img/fr-05.webp","img/fr-06.webp","img/fr-07.webp","img/fr-08.webp","img/fr-09.webp","img/fr-10.webp","img/fr-11.webp","img/fr-12.webp","img/fri-bandeja.webp","img/fri-botellas.webp","img/fri-clip.webp","img/fri-compresa.webp","img/fri-dulces.webp","img/fri-espejosonda.webp","img/fri-fichas.webp","img/fri-fruta.webp","img/fri-gasavaso.webp","img/fri-gel.webp","img/fri-higiene.webp","img/fri-hoja.webp","img/fri-instrumentos.webp","img/fri-lavamanos.webp","img/fri-lonchera.webp","img/fri-maqueta.webp","img/fri-maquetapapel.webp","img/fri-nino.webp","img/fri-pelirroja-asistente.webp","img/fri-pelirroja.webp","img/fri-pure.webp","img/fri-ultrasonido.webp","img/fri-vaso.webp","img/fri-vasomaqueta.webp","img/perfil.webp"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(k=>k.addAll(TODO.map(u=>new Request(u,{cache:"reload"})))).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(l=>Promise.all(l.filter(n=>(n.startsWith(PRE)&&n!==C)||n==="lema-v1").map(n=>caches.delete(n)))).then(()=>clients.claim())));
self.addEventListener("fetch",e=>{
 const r=e.request;
 if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
 const red=fetch(r,{cache:"no-cache"}).then(x=>{if(x.ok){const c=x.clone();caches.open(C).then(k=>k.put(r,c))}return x});
 const guardado=()=>caches.match(r,{ignoreSearch:true});
 const lento=new Promise(ok=>setTimeout(ok,3000)).then(guardado).then(x=>x||red);
 /* si el servidor responde con error, vale la copia guardada */
 const sana=Promise.race([red,lento]).then(async x=>x.ok?x:(await guardado())||x);
 e.respondWith(r.mode==="navigate"?guardado().then(x=>x||sana):sana.catch(()=>guardado()));
 e.waitUntil(red.catch(()=>{}));
});
