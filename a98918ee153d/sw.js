// Guarda la app en el celular. La página abre al instante desde lo guardado (lo nuevo entra la próxima vez);
// los datos se piden a la red y, si no hay señal o tarda más de 3 s, se usan los guardados.
const PRE="lema-a98918ee153d-", C=PRE+"048f0fbd";
const TODO=["./","app.webmanifest","icono.png","datos.bin","img/dc-01.webp","img/dc-02.webp","img/dc-03.webp","img/dc-04.webp","img/dc-05.webp","img/dc-06.webp","img/dc-07.webp","img/dc-08.webp","img/dc-09.webp","img/dc-10.webp","img/dc-11.webp","img/dc-12.webp","img/dci-brazo.webp","img/dci-chacon.webp","img/dci-comentario.webp","img/dci-escritorio.webp","img/dci-gotero.webp","img/dci-manos.webp","img/dci-peinesaco.webp","img/dci-senora.webp","img/dci-silencio.webp","img/dci-sillamesa.webp","img/dci-tenis.webp","img/dci-tensiometro.webp","img/dci-vasoplato.webp","img/perfil.webp"];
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
