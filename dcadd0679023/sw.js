// Guarda la app en el celular. La página abre al instante desde lo guardado (lo nuevo entra la próxima vez);
// los datos se piden a la red y, si no hay señal o tarda más de 3 s, se usan los guardados.
const PRE="lema-dcadd0679023-", C=PRE+"7a58b166";
const TODO=["./","app.webmanifest","icono.png","datos.bin","img/perfil.webp","img/vi-01.webp","img/vi-02.webp","img/vi-03.webp","img/vi-04.webp","img/vi-05.webp","img/vi-06.webp","img/vi-07.webp","img/vi-08.webp","img/vi-09.webp","img/vi-10.webp","img/vi-11.webp","img/vi-12.webp","img/vii-asesora.webp","img/vii-boletos.webp","img/vii-bus.webp","img/vii-datos.webp","img/vii-fotos2.webp","img/vii-huevo.webp","img/vii-laptop.webp","img/vii-permiso.webp","img/vii-postal_playa.webp","img/vii-postal_tortuga.webp","img/vii-sobres.webp","img/vii-tres_postales.webp"];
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
