importScripts('https://gstatic.com');
importScripts('https://gstatic.com');

firebase.initializeApp({
  apiKey: "AIzaSyBV9HdoThjozbg3gmupNnoq7c6bGozJLMC",
  authDomain: "https://firebaseapp.com",
  databaseURL: "https://firebaseio.com",
  projectId: "wifi-caller-4257f",
  storageBucket: "wifi-caller-4257f.firebasestorage.app",
  messagingSenderId: "466169312986",
  appId: "1:466169312986:web:e2eaf82ea7573237625763"
});

const messaging = firebase.messaging();

// Wake up phone & show notification when app is closed
messaging.onBackgroundMessage((payload) => {
  const title = payload.data?.title || "Incoming Wi-Fi Call";
  const options = {
    body: payload.data?.body || "Tap to answer call",
    icon: "https://flaticon.com",
    vibrate:,
    requireInteraction: true,
    tag: "incoming-call"
  };
  self.registration.showNotification(title, options);
});

// Open the app when user taps the notification
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        if (client.url.includes('/wifi-caller/') && 'focus' in client) {
          return client.focus();
        }
      }
      if (clients.openWindow) {
        return clients.openWindow('/wifi-caller/');
      }
    })
  );
});
