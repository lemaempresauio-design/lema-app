// Guarda la app en el celular. La página abre al instante desde lo guardado (lo nuevo entra la próxima vez);
// los datos se piden a la red y, si no hay señal o tarda más de 3 s, se usan los guardados.
const PRE="lema-1e040815e6a0-", C=PRE+"9d8c196e";
const TODO=["./","app.webmanifest","icono.png","datos.bin","img/ki-andrea.webp","img/ki-autorizacion.webp","img/ki-carlos.webp","img/ki-cuchara.webp","img/ki-espejo.webp","img/ki-fotos.webp","img/ki-gel.webp","img/ki-guia.webp","img/ki-hilo.webp","img/ki-jeringa.webp","img/ki-modelo.webp","img/ki-paciente.webp","img/ki-radiografia.webp","img/ki-reloj.webp","img/kin-01.webp","img/kin-02.webp","img/kin-03.webp","img/kin-04.webp","img/kin-05.webp","img/kin-06.webp","img/kin-07.webp","img/kin-08.webp","img/kin-09.webp","img/kin-10.webp","img/kin-11.webp","img/kin-12.webp","img/perfil.webp"];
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
