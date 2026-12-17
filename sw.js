self.addEventListener('install', (e) => {
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  return self.clients.claim();
});

self.addEventListener('fetch', (e) => {
  // ส่งผ่านคำขอไปยังเครือข่ายตามปกติ
  e.respondWith(fetch(e.request));
});