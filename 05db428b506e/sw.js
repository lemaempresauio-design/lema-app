// Guarda la app en el celular. La página abre al instante desde lo guardado (lo nuevo entra la próxima vez);
// los datos se piden a la red y, si no hay señal o tarda más de 3 s, se usan los guardados.
const PRE="lema-05db428b506e-", C=PRE+"d44b859c";
const TODO=["./","app.webmanifest","icono.png","datos.bin","img/co-01.webp","img/co-02.webp","img/co-03.webp","img/co-04.webp","img/co-05.webp","img/co-06.webp","img/co-07.webp","img/co-08.webp","img/co-09.webp","img/co-10.webp","img/co-11.webp","img/co-12.webp","img/coi-alitas.webp","img/coi-aros.webp","img/coi-banderacuchillo.webp","img/coi-banderave.webp","img/coi-bolas.webp","img/coi-carne.webp","img/coi-carne2.webp","img/coi-carnes2.webp","img/coi-cheddarpan.webp","img/coi-chef.webp","img/coi-chorizo.webp","img/coi-cocinero.webp","img/coi-cortar.webp","img/coi-cuatro.webp","img/coi-dos.webp","img/coi-dosus.webp","img/coi-extras.webp","img/coi-guarnicion.webp","img/coi-hambplatos.webp","img/coi-huevomix.webp","img/coi-ingredientes.webp","img/coi-mesasllenas.webp","img/coi-nuggets.webp","img/coi-papasbebida.webp","img/coi-pulgar.webp","img/coi-ribeye.webp","img/coi-salchi.webp","img/coi-salsas.webp","img/coi-tabla.webp","img/coi-teque.webp","img/coi-tequecanaima.webp","img/coi-tequeno.webp","img/coi-tres.webp","img/perfil.webp"];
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
