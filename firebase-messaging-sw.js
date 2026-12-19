import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.3/firebase-app.js";
import { getMessaging, onBackgroundMessage } from "https://www.gstatic.com/firebasejs/10.12.3/firebase-messaging-sw.js";

// Ваша конфигурация Firebase
  const firebaseConfig = {
    apiKey: "AIzaSyBxPdG50W4MM50znuNXeN2GZmKchn6cRn4",
    authDomain: "college-6310c.firebaseapp.com",
    databaseURL: "https://college-6310c-default-rtdb.firebaseio.com",
    projectId: "college-6310c",
    storageBucket: "college-6310c.firebasestorage.app",
    messagingSenderId: "25474168630",
    appId: "1:25474168630:web:968c7e83aeee3bb389a597",
    measurementId: "G-Z50WP322MK"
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