import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.3/firebase-app.js";
import { getMessaging, onBackgroundMessage } from "https://www.gstatic.com/firebasejs/10.12.3/firebase-messaging-sw.js";

// Ваша конфигурация Firebase
const firebaseConfig = {
  apiKey: "AIzaSyCfeV2ipeM0wtgwF-yiMmwb8vAEI3mDcOE",
  authDomain: "sergannn-apps-auth.firebaseapp.com",
  projectId: "sergannn-apps-auth",
  storageBucket: "sergannn-apps-auth.firebasestorage.app",
  messagingSenderId: "213737236358",
  appId: "1:213737236358:web:378f6a7ceb69cddb97ae07"
};

const app = initializeApp(firebaseConfig);
const messaging = getMessaging(app);

// Обработка входящих уведомлений в фоновом режиме
onBackgroundMessage(messaging, (payload) => {
  console.log('[sw] Получено фоновое сообщение:', payload);
  
  const notificationTitle = payload.notification.title;
  const notificationOptions = {
    body: payload.notification.body,
    icon: '/firebase-logo.png' // Путь к вашей иконке
  };

  self.registration.showNotification(notificationTitle, notificationOptions);
});