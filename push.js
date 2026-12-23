/* এই দুটি মান বসান (দুই রিপোতে একই) */
var PUSH_WORKER='https://winner-push.mdrashedmastargmail.workers.dev';   // যেমন https://winner-push.xxx.workers.dev (শেষে / নয়)
var VAPID_KEY='BJ28gaaH15Vx8_ynuuApdvgu3D3-ClE4XHmzx55mFfiFb9E5eFUEC75BNkSsChToAiziFM3L1c_Ldro6DfQQTZ0';
(function(){
var app,btn=document.createElement('button');
btn.textContent='🔔 নোটিফিকেশন চালু করুন';btn.hidden=true;
btn.style.cssText='position:fixed;left:50%;transform:translateX(-50%);bottom:calc(84px + env(safe-area-inset-bottom));z-index:99999;padding:12px 18px;border:0;border-radius:24px;background:#f2b134;color:#1a1204;font-weight:700;white-space:nowrap';
document.body.appendChild(btn);
function call(path,data){var u=app.auth().currentUser;if(!u)return Promise.resolve();return u.getIdToken().then(function(t){data.idToken=t;return fetch(PUSH_WORKER+path,{method:'POST',body:JSON.stringify(data),keepalive:true})}).then(function(r){if(!r.ok)throw new Error('সার্ভার '+r.status)})}
function register(){return navigator.serviceWorker.register('firebase-messaging-sw.js',{scope:'./fcm/'}).then(function(reg){
 return new Promise(function(ok){(function w(){reg.active?ok(reg):setTimeout(w,100)})()})})
 .then(function(reg){return firebase.messaging(app).getToken({vapidKey:VAPID_KEY,serviceWorkerRegistration:reg})})
 .then(function(token){return call('/register',{token:token})})}
window.AWinit=function(a){app=a;app.auth().onAuthStateChanged(function(u){
 var can=u&&'Notification' in window&&'PushManager' in window;
 btn.hidden=!can||Notification.permission!=='default';
 if(can&&Notification.permission==='granted')register().catch(console.warn)})};
window.AWpush=function(to){call('/send',{to:to||''}).catch(console.warn)};
btn.onclick=function(){Notification.requestPermission().then(function(p){btn.hidden=true;if(p==='granted')return register().then(function(){alert('নোটিফিকেশন চালু হয়েছে।')})}).catch(function(e){btn.hidden=false;alert('চালু হয়নি: '+e.message)})};
})();
