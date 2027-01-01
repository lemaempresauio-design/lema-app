// Guarda la app en el celular. La página abre al instante desde lo guardado (lo nuevo entra la próxima vez);
// los datos se piden a la red y, si no hay señal o tarda más de 3 s, se usan los guardados.
const PRE="lema-4d4a22fb380f-", C=PRE+"f34527ad";
const TODO=["./","app.webmanifest","icono.png","datos.bin","img/na-01.webp","img/na-02.webp","img/na-03.webp","img/na-04.webp","img/na-05.webp","img/na-06.webp","img/na-07.webp","img/na-08.webp","img/na-09.webp","img/na-10.webp","img/na-11.webp","img/na-12.webp","img/nai-agenda.webp","img/nai-barriga.webp","img/nai-bebemama.webp","img/nai-calendario.webp","img/nai-carpeta.webp","img/nai-ecografo.webp","img/nai-firma.webp","img/nai-gine.webp","img/nai-lista.webp","img/nai-maleta.webp","img/nai-monitor.webp","img/nai-movil.webp","img/nai-pareja.webp","img/nai-senora.webp","img/nai-silla.webp","img/nai-urologo.webp","img/nai-utero.webp","img/nai-vaso.webp","img/perfil.webp"];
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
