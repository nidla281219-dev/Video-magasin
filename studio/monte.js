// node monte.js <video> <sortie.mp4> [--test t1,t2] [--de a --a b] [--cadre]
// Montage d'images/clips Higgsfield (videos/<video>/montage.json) + textes + sous-titres ; puis mixage voix + bruitages.
const {chromium}=require('playwright');const {spawn,execFileSync}=require('child_process');const path=require('path');const fs=require('fs');
const a=process.argv.slice(2),opt=k=>{const i=a.indexOf(k);return i>=0?a[i+1]:null};
const [video,out]=a.filter((x,i)=>!x.startsWith('--')&&!a[i-1]?.startsWith('--'));
const root=path.join(__dirname,'..'),dir=path.join(root,'videos',video),fps=30;
const M=JSON.parse(fs.readFileSync(path.join(dir,'montage.json'),'utf8')),mots=JSON.parse(fs.readFileSync(path.join(dir,'mots.json'),'utf8'));
const de=+(opt('--de')||0),fin=+(opt('--a')||M.dur);
(async()=>{const srv=spawn('python3',['-m','http.server','8767','--bind','127.0.0.1'],{cwd:root,stdio:'ignore'});await new Promise(r=>setTimeout(r,800));
 const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log('ERR',e.message));
 await p.goto('http://127.0.0.1:8767/studio/montage.html');await p.evaluate(m=>{window.MOTS=m},mots);
 await p.evaluate(([m,base])=>window.setup(m,base),[M,`/videos/${video}/`]);
 const test=opt('--test')?opt('--test').split(',').map(Number):null;
 const times=test||Array.from({length:Math.round((fin-de)*fps)},(_,i)=>de+i/fps);
 const tmp=out+'.muet.mp4';let ff=null;if(!test)ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-c:v','libx264','-preset','medium','-crf','18','-pix_fmt','yuv420p',tmp],{stdio:['pipe','inherit','inherit']});
 const t0=Date.now();
 for(const [i,t] of times.entries()){let url=await p.evaluate(t=>window.frame(t),t);
  if(a.includes('--cadre'))url=await p.evaluate(()=>{const c=document.getElementById('out'),x=c.getContext('2d');x.strokeStyle='red';x.lineWidth=6;x.beginPath();x.moveTo(60,130);x.lineTo(1020,130);x.lineTo(1020,300);x.lineTo(960,300);x.lineTo(960,1600);x.lineTo(60,1600);x.closePath();x.stroke();return c.toDataURL('image/jpeg',.9)});
  const buf=Buffer.from(url.split(',')[1],'base64');if(test)fs.writeFileSync(`${out}_${t}.jpg`,buf);else if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r));
  if(i%300===0)console.log(i,'/',times.length,((Date.now()-t0)/1000).toFixed(0)+'s');}
 await b.close();srv.kill();if(!ff)return;ff.stdin.end();await new Promise(r=>ff.on('close',r));
 execFileSync('python3',[path.join(__dirname,'mix.py'),video,String(de),String(fin),out+'.wav'],{stdio:'inherit'});
 execFileSync('ffmpeg',['-v','error','-y','-i',tmp,'-i',out+'.wav','-c:v','copy','-c:a','aac','-b:a','192k','-shortest',out]);fs.unlinkSync(tmp);fs.unlinkSync(out+'.wav');console.log('ok',out);})();
