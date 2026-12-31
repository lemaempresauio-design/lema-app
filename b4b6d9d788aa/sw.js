// Guarda la app en el celular. La página abre al instante desde lo guardado (lo nuevo entra la próxima vez);
// los datos se piden a la red y, si no hay señal o tarda más de 3 s, se usan los guardados.
const PRE="lema-b4b6d9d788aa-", C=PRE+"224d5ca9";
const TODO=["./","app.webmanifest","icono.png","datos.bin","img/la-01.webp","img/la-02.webp","img/la-03.webp","img/la-04.webp","img/la-05.webp","img/la-06.webp","img/la-07.webp","img/la-08.webp","img/la-09.webp","img/la-10.webp","img/la-11.webp","img/la-12.webp","img/lai-antesdespues.webp","img/lai-cajasellada.webp","img/lai-confesiones.webp","img/lai-fichas.webp","img/lai-firma.webp","img/lai-guantes.webp","img/lai-laseaa-laseaa2.webp","img/lai-laseaa.webp","img/lai-lista.webp","img/lai-lista5.webp","img/lai-marcadores.webp","img/lai-material.webp","img/lai-mesa.webp","img/lai-modelo.webp","img/lai-silla.webp","img/lai-torre.webp","img/lai-vialcaja.webp","img/perfil.webp"];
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
