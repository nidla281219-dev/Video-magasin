// node render.js <video> <sortie> [--test t1,t2] [--de a --a b] [--fps 30] [--cadre]
// Charge scene.html + ../videos/<video>/plans.js + mots.json ; --test écrit des JPG, sinon une vidéo (avec la voix si présente).
const {chromium}=require('playwright');const {spawn}=require('child_process');const path=require('path');const fs=require('fs');
const a=process.argv.slice(2),opt=k=>{const i=a.indexOf(k);return i>=0?a[i+1]:null};
const [video,out]=a.filter((x,i)=>!x.startsWith('--')&&!a[i-1]?.startsWith('--'));
const dir=path.join(__dirname,'..','videos',video),fps=+(opt('--fps')||30),cadre=a.includes('--cadre');
const mots=JSON.parse(fs.readFileSync(path.join(dir,'mots.json'),'utf8'));
const de=+(opt('--de')||0),fin=+(opt('--a')||mots.at(-1).e+1.5);
(async()=>{const srv=spawn('python3',['-m','http.server','8766','--bind','127.0.0.1'],{cwd:path.join(__dirname,'..'),stdio:'ignore'});await new Promise(r=>setTimeout(r,800));
 const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});const p=await b.newPage({viewport:{width:1080,height:1920}});
 p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>{if(m.type()==='error')console.log('CONSOLE',m.text())});
 await p.goto('http://127.0.0.1:8766/studio/scene.html');await p.waitForFunction(()=>window.ready);await p.evaluate(()=>document.fonts.load('80px L'));
 await p.evaluate(m=>{window.MOTS=m},mots);
 await p.addScriptTag({content:fs.readFileSync(path.join(dir,'plans.js'),'utf8')});
 const test=opt('--test')?opt('--test').split(',').map(Number):null;
 const times=test||Array.from({length:Math.round((fin-de)*fps)},(_,i)=>de+i/fps);
 let ff=null;if(!test){const voix=path.join(dir,'voix.mp3');const args=['-v','error','-y','-f','image2pipe','-framerate',String(fps),'-c:v','mjpeg','-i','-'];
  if(fs.existsSync(voix))args.push('-ss',String(de),'-t',String(fin-de),'-i',voix,'-c:a','aac','-b:a','160k');
  args.push('-c:v','libx264','-preset','veryfast','-crf','19','-pix_fmt','yuv420p','-shortest',out);ff=spawn('ffmpeg',args,{stdio:['pipe','inherit','inherit']});}
 const t0=Date.now();
 for(const [i,t] of times.entries()){let url=await p.evaluate(t=>window.frame(t),t);
  if(cadre)url=await p.evaluate(()=>{const c=document.getElementById('out'),x=c.getContext('2d');x.strokeStyle='red';x.lineWidth=6;x.beginPath();x.moveTo(60,130);x.lineTo(1020,130);x.lineTo(1020,300);x.lineTo(960,300);x.lineTo(960,1600);x.lineTo(60,1600);x.closePath();x.stroke();return c.toDataURL('image/jpeg',.9)});
  const buf=Buffer.from(url.split(',')[1],'base64');if(test)fs.writeFileSync(`${out}_${t}.jpg`,buf);else if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r));
  if(i%60===0)console.log(i,'/',times.length,((Date.now()-t0)/1000).toFixed(0)+'s');}
 if(ff){ff.stdin.end();await new Promise(r=>ff.on('close',r));}await b.close();srv.kill();})();
