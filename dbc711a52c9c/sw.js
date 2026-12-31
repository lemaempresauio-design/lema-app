// Guarda la app en el celular. La página abre al instante desde lo guardado (lo nuevo entra la próxima vez);
// los datos se piden a la red y, si no hay señal o tarda más de 3 s, se usan los guardados.
const PRE="lema-dbc711a52c9c-", C=PRE+"ccbd82e4";
const TODO=["./","app.webmanifest","icono.png","datos.bin","img/or-01.webp","img/or-02.webp","img/or-03.webp","img/or-04.webp","img/or-05.webp","img/or-06.webp","img/or-07.webp","img/or-08.webp","img/or-09.webp","img/or-10.webp","img/or-11.webp","img/or-12.webp","img/ori-azucar.webp","img/ori-bebidas.webp","img/ori-camara.webp","img/ori-carpeta.webp","img/ori-cinco.webp","img/ori-cincovasos.webp","img/ori-diente.webp","img/ori-escritorio.webp","img/ori-hoja.webp","img/ori-libreta.webp","img/ori-medico.webp","img/ori-microfono.webp","img/ori-odontologa.webp","img/ori-paciente.webp","img/ori-protector.webp","img/ori-refri.webp","img/ori-silla.webp","img/ori-tenis.webp","img/ori-tensiometro.webp","img/ori-tresobjetos.webp","img/ori-vaso.webp","img/perfil.webp"];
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
