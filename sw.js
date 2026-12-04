const V='gf-1796347786',F=['./','manifest.json','icon-180.png','icon-192.png','icon-512.png','model.json','model.onnx','ort/ort.wasm.min.js','ort/ort-wasm.js','ort/ort-wasm-simd-threaded.wasm'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('gf-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// 화면은 인터넷이 되면 새것, 안 되면 저장된 것. 나머지 큰 파일은 저장된 것 먼저
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;e.respondWith(e.request.mode==='navigate'?fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(V).then(x=>x.put('./',c))}return r}).catch(()=>caches.match('./')):caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
