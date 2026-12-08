'use strict';
(()=>{
 if(!/Android/i.test(navigator.userAgent))return;
 let fromNative=location.hash==='#native-payment';try{fromNative=fromNative||localStorage.getItem('copito-native-return')==='1'}catch{}
 if(location.hash==='#native-payment'){try{localStorage.setItem('copito-native-return','1')}catch{}}
 if(!fromNative)return;
 document.getElementById('native-return-note').hidden=false;
 document.getElementById('native-return').hidden=false;
})();