importScripts(
  "https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js"
);

importScripts(
  "https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js"
);

firebase.initializeApp({
  apiKey: "AIzaSyDRq0Db9IOg4zxeeq1EOsdSWBQwrqp8o9g",
  authDomain: "our-own-universe.firebaseapp.com",
  projectId: "our-own-universe",
  storageBucket: "our-own-universe.firebasestorage.app",
  messagingSenderId: "517818350189",
  appId: "1:517818350189:web:fc03ec0450e38cb466dd64"
});

const messaging = firebase.messaging();

// Background notification
messaging.onBackgroundMessage((payload) => {
  const title =
    payload.notification?.title || "Our Own Universe";

  const options = {
    body:
      payload.notification?.body ||
      "စာအသစ်လေး ရောက်နေပါတယ် 💗",

    icon: "/our-own-universe/icon-192.png",

    data: {
      url: "/our-own-universe/"
    }
  };

  self.registration.showNotification(title, options);
});

// Notification click
self.addEventListener("notificationclick", (event) => {
  event.notification.close();

  event.waitUntil(
    clients.openWindow("/our-own-universe/")
  );
});
