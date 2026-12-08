const fs=require('fs'),path=require('path'),crypto=require('crypto');
const dest=process.argv[2];if(!dest)throw Error('Private local key directory required');
const priv=path.join(dest,'android-pilot-private.pem'),pub=path.join(dest,'android-pilot-public.der');
if(fs.existsSync(priv)||fs.existsSync(pub)){if(!fs.existsSync(priv)||!fs.existsSync(pub))throw Error('Incomplete keypair');console.log('Existing pilot keypair retained');process.exit(0)}
const kp=crypto.generateKeyPairSync('rsa',{modulusLength:2048,publicExponent:65537,privateKeyEncoding:{type:'pkcs8',format:'pem'},publicKeyEncoding:{type:'spki',format:'der'}});
fs.writeFileSync(priv,kp.privateKey,{flag:'wx',mode:0o600});fs.writeFileSync(pub,kp.publicKey,{flag:'wx'});console.log('Pilot keypair generated; private key not printed');