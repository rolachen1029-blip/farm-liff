// 然婕軒 交貨管理（電腦版）：只為了讓瀏覽器可以「安裝成桌面程式」。
// 不存任何資料、不快取，每次打開都是最新版。
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
