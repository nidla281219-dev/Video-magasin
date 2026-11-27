const {chromium}=require('playwright');const {spawn}=require('child_process');const fs=require('fs');
(async()=>{const srv=spawn('python3',['-m','http.server','8799','--bind','127.0.0.1'],{cwd:process.argv[2],stdio:'ignore'});await new Promise(r=>setTimeout(r,700));
const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});const p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('http://127.0.0.1:8799/index.html');await p.waitForFunction(()=>window.ready);
for(const t of [0,3]){const u=await p.evaluate(t=>window.frame(t),t);fs.writeFileSync(process.argv[2]+`/f_${t}.jpg`,Buffer.from(u.split(',')[1],'base64'));}
await b.close();srv.kill();})();
