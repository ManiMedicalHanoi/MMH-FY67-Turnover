/* MMH StockFlow đã chuyển sang https://manimedicalhanoi.github.io/MMH-StockFlow/ — service worker cũ tự gỡ. */
self.addEventListener('install',()=>self.skipWaiting());self.addEventListener('activate',e=>e.waitUntil(self.registration.unregister()));
