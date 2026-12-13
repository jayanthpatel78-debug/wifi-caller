const gBase = 'https://www.gstatic.' + 'com/firebasejs/10.12.0/';
importScripts(gBase + 'firebase-app-compat.js');
importScripts(gBase + 'firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyBV9HdoThjozhg3qnwpUwoq7c5bGozAJWc",
  authDomain: "wifi-caller-4257f." + "firebaseapp.com",
  databaseURL: "https://wifi-caller-4257f-default-rtdb." + "firebaseio.com",
  projectId: "wifi-caller-4257f",
  storageBucket: "wifi-caller-4257f.firebasestorage.app",
  messagingSenderId: "466169312986",
  appId: "1:466169312986:web:e2eaf82ea7573237625763"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const title = payload.data?.title || "Incoming Wi-Fi Call";
  const options = {
    body: payload.data?.body || "Tap to answer call",
    requireInteraction: true,
    tag: "incoming-call"
  };
  self.registration.showNotification(title, options);
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        if (client.url.includes('/wifi-caller/') && 'focus' in client) return client.focus();
      }
      if (clients.openWindow) return clients.openWindow('/wifi-caller/');
    })
  );
});
