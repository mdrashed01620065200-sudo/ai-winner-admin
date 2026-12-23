self.addEventListener('install',function(){self.skipWaiting()});
self.addEventListener('push',function(e){var d={};try{d=e.data.json().data||{}}catch(x){}
 e.waitUntil(self.registration.showNotification(d.title||'AI WINNER',{body:d.body||'নতুন মেসেজ এসেছে',icon:'icon-192.png'}))});
self.addEventListener('notificationclick',function(e){e.notification.close();e.waitUntil(clients.openWindow(new URL('./',self.location).href))});
