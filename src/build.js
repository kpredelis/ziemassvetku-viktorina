const fs=require('fs');const p=require('path');const nm=p.join(__dirname,'test/node_modules');
let h=fs.readFileSync(p.join(__dirname,'src.html'),'utf8');
const m=fs.readFileSync(nm+'/mqtt/dist/mqtt.min.js','utf8'),q=fs.readFileSync(nm+'/qrcode-generator/qrcode.js','utf8');
for(const [n,s] of [['mqtt',m],['qr',q]]) if(/<\/script/i.test(s)) throw n+' has </script';
h=h.replace('/*MQTT*/',()=>m).replace('/*QR*/',()=>q);
fs.mkdirSync(p.join(__dirname,'build'),{recursive:true});fs.writeFileSync(p.join(__dirname,'build/index.html'),h);console.log(h.length);
