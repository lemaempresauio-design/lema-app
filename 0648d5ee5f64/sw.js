// Guarda la app en el celular. La página abre al instante desde lo guardado (lo nuevo entra la próxima vez);
// los datos se piden a la red y, si no hay señal o tarda más de 3 s, se usan los guardados.
const PRE="lema-0648d5ee5f64-", C=PRE+"3ddbf016";
const TODO=["./","app.webmanifest","icono.png","datos.bin","img/perfil.webp","img/rag-01.webp","img/rag-02.webp","img/rag-03.webp","img/rag-04.webp","img/rag-05.webp","img/rag-06.webp","img/rag-07.webp","img/rag-08.webp","img/rag-09.webp","img/rag-10.webp","img/rag-11.webp","img/rag-12.webp","img/rag-13.webp","img/rag-14.webp","img/rag-15.webp","img/rag-16.webp","img/ri-balanza.webp","img/ri-bebidas.webp","img/ri-burger.webp","img/ri-camarones.webp","img/ri-capturas.webp","img/ri-celular.webp","img/ri-cierre.webp","img/ri-cliente.webp","img/ri-cocinero.webp","img/ri-cocineros.webp","img/ri-combo.webp","img/ri-eduardo.webp","img/ri-gente.webp","img/ri-ingredientes.webp","img/ri-mermelada.webp","img/ri-mesa.webp","img/ri-mesero.webp","img/ri-noche.webp","img/ri-placa.webp","img/ri-salsa.webp","img/ri-varias.webp"];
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
