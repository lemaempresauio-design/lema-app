// Guarda la app en el celular. La página abre al instante desde lo guardado (lo nuevo entra la próxima vez);
// los datos se piden a la red y, si no hay señal o tarda más de 3 s, se usan los guardados.
const PRE="lema-43e2c2b23670-", C=PRE+"2112e862";
const TODO=["./","app.webmanifest","icono.png","datos.bin","img/1.webp","img/10.webp","img/11.webp","img/12.webp","img/13.webp","img/14.webp","img/15.webp","img/16.webp","img/17.webp","img/18.webp","img/19.webp","img/2.webp","img/20.webp","img/21.webp","img/22.webp","img/23.webp","img/24.webp","img/25.webp","img/26.webp","img/27.webp","img/28.webp","img/29.webp","img/3.webp","img/30.webp","img/31.webp","img/32.webp","img/33.webp","img/34.webp","img/35.webp","img/36.webp","img/37.webp","img/38.webp","img/39.webp","img/4.webp","img/40.webp","img/41.webp","img/42.webp","img/43.webp","img/44.webp","img/45.webp","img/46.webp","img/47.webp","img/48.webp","img/49.webp","img/5.webp","img/50.webp","img/51.webp","img/52.webp","img/53.webp","img/54.webp","img/55.webp","img/56.webp","img/57.webp","img/58.webp","img/59.webp","img/6.webp","img/7.webp","img/8.webp","img/9.webp","img/perfil.webp"];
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
