self.importScripts(
    "https://www.gstatic.com/firebasejs/9.0.0/firebase-app-compat.js",
    "https://www.gstatic.com/firebasejs/9.0.0/firebase-messaging-compat.js"
);

//     "https://www.gstatic.com/firebasejs/11.3.1/firebase-app-compat.js",
//     "https://www.gstatic.com/firebasejs/11.3.1/firebase-messaging-compat.js"

const firebaseConfig = {
    // 실제 프로젝트 설정
    // com.kbi.global
    apiKey: "AIzaSyBGtc-JmB1cm80uFErQa1naUGnEKAHcbBw",
    authDomain: "kbi-global-2388c.firebaseapp.com",
    projectId: "kbi-global-2388c",
    storageBucket: "kbi-global-2388c.firebasestorage.app",
    messagingSenderId: "906097673234",
    appId: "1:906097673234:web:c47d1c35f42b33a30544cb",
    measurementId: "G-VQ45LT58VK",
    vapidKey:
        "BLTjBDU9rtL0Gd9CQqaEiQC9Wmnzt7mQBDxQSuIR__btPBtQUGhGzzZsOyfzM8mD7lPpuaHOsxWh5vsQWq-PRFc",

    // 테스트 프로젝트 설정
    // com.star.kbiglobal
    // apiKey: "AIzaSyAUOGFzpDohq9k2gtTFowfFqYPmUAQQ470",
    // authDomain: "kbi-global.firebaseapp.com",
    // projectId: "kbi-global",
    // storageBucket: "kbi-global.firebasestorage.app",
    // messagingSenderId: "727086963980",
    // appId: "1:727086963980:web:d67e648ecb16831e6cbd29",
    // measurementId: "G-0NFMTGNK3V",
    // vapidKey:
    //     "BGw9pii25Amkc1_-_aetvWxWLwFat6syssJOEe7nWQ88cKLGrH_hvdOZuMkSZUjlQUOWEXhWQjJXeUZFYXrImsk",
};

firebase.initializeApp(firebaseConfig);

const messaging = firebase.messaging();

// 서비스 워커 활성화 즉시 처리
self.addEventListener("activate", (event) => {
    event.waitUntil(self.clients.claim());
});

// 서비스 워커 설치 즉시 처리
self.addEventListener("install", (event) => {
    event.waitUntil(self.skipWaiting());
});

// 중복된 이벤트 리스너 제거하고 하나로 통합
messaging.onBackgroundMessage((payload) => {
    console.log(
        "[firebase-messaging-sw.js] Received background message:",
        payload
    );

    return self.registration.showNotification(payload.notification.title, {
        body: payload.notification.body,
        icon: "/assets/icon/favicon.png",
        badge: "/assets/icon/favicon.png",
        tag: "notification-" + Date.now(), // 알림 중복 방지
        data: payload.data, // 추가 데이터 전달
    });
});
