// Registro del Service Worker para PWA
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/service-worker.js')
            .then((registration) => {
                console.log('ServiceWorker registrado con éxito: ', registration.scope);
            })
            .catch((error) => {
                console.log('Error al registrar el ServiceWorker: ', error);
            });
    });
}

// Funcionalidad adicional para el formulario de contacto
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.querySelector('form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            M.toast({html: '¡Gracias por tu mensaje! Te contactaremos pronto.'});
            contactForm.reset();
        });
    }
});

const CACHE_NAME = "ecotech-cache-v1";
const urlsToCache = [
  "/index.html",
  "/styles/main.css",
  "/scripts/app.js",
  "/images/favicon.ico",
  // Puedes agregar más archivos estáticos que quieras cachear
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(urlsToCache);
    })
  );
});

self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    })
  );
});
